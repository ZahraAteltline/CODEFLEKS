package controllers

import (
	"crypto/sha1"
	"encoding/hex"
	"encoding/json"
	"fmt"
	"net/http"
	"regexp"
	"sort"
	"strings"
	"time"

	"codefleks-api/database"
	"codefleks-api/models"

	"github.com/gin-gonic/gin"
	"gorm.io/gorm"
)

// ===== DTO (bentuk data yang dikirim ke React) =====

type materialDTO struct {
	ID      uint   `json:"id"`
	OrderNo int    `json:"order_no"`
	Title   string `json:"title"`
	Content string `json:"content"`
}

type challengeDTO struct {
	ID           uint   `json:"id"`
	OrderNo      int    `json:"order_no"`
	Title        string `json:"title"`
	Instructions string `json:"instructions"`
	StarterCode  string `json:"starter_code"`
	XPReward     int    `json:"xp_reward"`
	Hint         string `json:"hint"`
	Passed       bool   `json:"passed"`
}

type levelDTO struct {
	ID          uint           `json:"id"`
	OrderNo     int            `json:"order_no"`
	Title       string         `json:"title"`
	Description string         `json:"description"`
	VideoURL    string         `json:"video_url"`
	Difficulty  string         `json:"difficulty"`
	Status      string         `json:"status"` // selesai | berjalan | terkunci
	Total       int            `json:"total"`
	Passed      int            `json:"passed"`
	Materials   []materialDTO  `json:"materials"`
	Challenges  []challengeDTO `json:"challenges"`
}

// buildPath menyusun jalur belajar milik satu pengguna.
// Level terbuka jika semua tantangan di level sebelumnya sudah lulus.
func buildPath(uid uint) []levelDTO {
	var levels []models.Level
	var mats []models.Material
	var chs []models.Challenge
	database.DB.Order("order_no asc").Find(&levels)
	database.DB.Order("order_no asc").Find(&mats)
	database.DB.Order("order_no asc").Find(&chs)

	var ids []uint
	database.DB.Model(&models.Submission{}).
		Where("user_id = ? AND is_passed = ?", uid, true).
		Distinct().Pluck("challenge_id", &ids)
	passed := map[uint]bool{}
	for _, id := range ids {
		passed[id] = true
	}

	out := make([]levelDTO, 0, len(levels))
	unlocked := true
	for _, l := range levels {
		d := levelDTO{
			ID: l.ID, OrderNo: l.OrderNo, Title: l.Title, Description: l.Description,
			VideoURL: l.VideoURL, Difficulty: l.Difficulty,
			Materials: []materialDTO{}, Challenges: []challengeDTO{},
		}
		for _, m := range mats {
			if m.LevelID == l.ID {
				d.Materials = append(d.Materials, materialDTO{ID: m.ID, OrderNo: m.OrderNo, Title: m.Title, Content: m.Content})
			}
		}
		for _, c := range chs {
			if c.LevelID == l.ID {
				p := passed[c.ID]
				d.Challenges = append(d.Challenges, challengeDTO{
					ID: c.ID, OrderNo: c.OrderNo, Title: c.Title, Instructions: c.Instructions,
					StarterCode: c.StarterCode, XPReward: c.XPReward, Hint: c.Hint, Passed: p,
				})
				d.Total++
				if p {
					d.Passed++
				}
			}
		}
		done := d.Passed == d.Total
		switch {
		case done:
			d.Status = "selesai"
		case unlocked:
			d.Status = "berjalan"
		default:
			d.Status = "terkunci"
		}
		if !done {
			unlocked = false
		}
		out = append(out, d)
	}
	return out
}

// GET /api/learn/path
func GetLearningPath(c *gin.Context) {
	c.JSON(http.StatusOK, gin.H{"data": gin.H{"levels": buildPath(c.GetUint("user_id"))}})
}

// ===== Validasi jawaban =====
// Contoh aturan (semua kunci opsional):
// {"must_change":true, "must_have":["h1","p"], "min_count":{"li":3},
//  "min_total":[{"tags":["h1","p"],"n":3}], "css_has":["color"], "css_contains":["display:flex"],
//  "contains":[{"text":"href=","label":"Ada atribut href","min":1}],
//  "contains_any":[{"texts":["width","height"],"label":"Ukuran diatur"}]}
// Teks pada contains / contains_any dibandingkan tanpa spasi dan tanpa membedakan huruf besar-kecil.

type containRule struct {
	Text  string `json:"text"`
	Label string `json:"label"`
	Min   int    `json:"min"`
}

type anyRule struct {
	Texts []string `json:"texts"`
	Label string   `json:"label"`
}

type regexRule struct {
	Pattern string `json:"pattern"`
	Label   string `json:"label"`
	Min     int    `json:"min"`
}

type totalRule struct {
	Tags []string `json:"tags"`
	N    int      `json:"n"`
}

type rules struct {
	MustChange  bool           `json:"must_change"`
	MustHave    []string       `json:"must_have"`
	MinCount    map[string]int `json:"min_count"`
	MinTotal    []totalRule    `json:"min_total"`
	CSSHas      []string       `json:"css_has"`
	CSSContains []string       `json:"css_contains"`
	Contains    []containRule  `json:"contains"`
	ContainsAny []anyRule      `json:"contains_any"`
	Regex       []regexRule    `json:"regex"` // untuk kode JavaScript; komentar diabaikan
}

var styleRe = regexp.MustCompile(`(?is)<style[^>]*>(.*?)</style>`)

var (
	htmlCommentRe  = regexp.MustCompile(`(?s)<!--.*?-->`)
	blockCommentRe = regexp.MustCompile(`(?s)/\*.*?\*/`)
	lineCommentRe  = regexp.MustCompile(`(^|[^:'"\\])//[^\n]*`)
)

// stripComments membuang komentar HTML dan JavaScript agar aturan tidak bisa dipenuhi lewat komentar.
func stripComments(code string) string {
	code = htmlCommentRe.ReplaceAllString(code, "")
	code = blockCommentRe.ReplaceAllString(code, "")
	return lineCommentRe.ReplaceAllString(code, "$1")
}

func tagCount(html, tag string) int {
	re := regexp.MustCompile(`(?i)<` + regexp.QuoteMeta(tag) + `[\s>/]`)
	return len(re.FindAllString(html, -1))
}

func compact(s string) string { return strings.Join(strings.Fields(strings.ToLower(s)), "") }

// validate memeriksa kode terhadap aturan JSON. starterHash (boleh kosong) dipakai oleh aturan must_change.
func validate(raw, code, starterHash string) ([]gin.H, bool) {
	results := []gin.H{}
	var r rules
	if err := json.Unmarshal([]byte(raw), &r); err != nil {
		return results, false
	}

	css := ""
	for _, m := range styleRe.FindAllStringSubmatch(code, -1) {
		css += m[1] + "\n"
	}
	html := styleRe.ReplaceAllString(code, "")
	compactCSS := compact(css)
	compactAll := compact(code)

	// Tag <style> ikut dihitung dari kode utuh; tag lain dihitung di luar blok <style>.
	count := func(tag string) int {
		if tag == "style" {
			return tagCount(code, tag)
		}
		return tagCount(html, tag)
	}

	all := true
	add := func(label string, ok bool) {
		results = append(results, gin.H{"label": label, "ok": ok})
		if !ok {
			all = false
		}
	}

	if r.MustChange && starterHash != "" {
		sum := sha1.Sum([]byte(strings.Join(strings.Fields(code), " ")))
		add("Ubah kode dari contoh awal", hex.EncodeToString(sum[:]) != starterHash)
	}
	for _, t := range r.MustHave {
		add("Ada elemen <"+t+">", count(t) >= 1)
	}
	tags := make([]string, 0, len(r.MinCount))
	for t := range r.MinCount {
		tags = append(tags, t)
	}
	sort.Strings(tags)
	for _, t := range tags {
		n := r.MinCount[t]
		add(fmt.Sprintf("Minimal %d elemen <%s>", n, t), count(t) >= n)
	}
	for _, mt := range r.MinTotal {
		total := 0
		for _, t := range mt.Tags {
			total += count(t)
		}
		add(fmt.Sprintf("Minimal %d elemen dari: <%s>", mt.N, strings.Join(mt.Tags, ">, <")), total >= mt.N)
	}
	for _, p := range r.CSSHas {
		re := regexp.MustCompile(`(?i)(?:^|[\s;{])` + regexp.QuoteMeta(p) + `\s*:`)
		add("CSS mengatur "+p, re.MatchString(css))
	}
	for _, p := range r.CSSContains {
		add("CSS memakai "+p, strings.Contains(compactCSS, compact(p)))
	}
	for _, c := range r.Contains {
		min := c.Min
		if min < 1 {
			min = 1
		}
		label := c.Label
		if label == "" {
			label = "Memakai " + c.Text
		}
		add(label, strings.Count(compactAll, compact(c.Text)) >= min)
	}
	for _, a := range r.ContainsAny {
		ok := false
		for _, t := range a.Texts {
			if strings.Contains(compactAll, compact(t)) {
				ok = true
				break
			}
		}
		add(a.Label, ok)
	}
	if len(r.Regex) > 0 {
		clean := stripComments(code)
		for _, rr := range r.Regex {
			min := rr.Min
			if min < 1 {
				min = 1
			}
			re, err := regexp.Compile(rr.Pattern)
			if err != nil {
				add(rr.Label+" (aturan rusak, hubungi admin)", false)
				continue
			}
			add(rr.Label, len(re.FindAllStringIndex(clean, -1)) >= min)
		}
	}
	return results, all && len(results) > 0
}

// ===== Kirim jawaban =====

type submitReq struct {
	Code string `json:"code" binding:"required"`
}

// POST /api/learn/challenges/:id/submit
func SubmitChallenge(c *gin.Context) {
	var req submitReq
	if err := c.ShouldBindJSON(&req); err != nil || len(req.Code) > 30000 {
		c.JSON(http.StatusBadRequest, gin.H{"error": "Kode kosong atau terlalu panjang"})
		return
	}

	var ch models.Challenge
	if err := database.DB.First(&ch, c.Param("id")).Error; err != nil {
		c.JSON(http.StatusNotFound, gin.H{"error": "Tantangan tidak ditemukan"})
		return
	}

	uid := c.GetUint("user_id")
	for _, l := range buildPath(uid) {
		if l.ID == ch.LevelID && l.Status == "terkunci" {
			c.JSON(http.StatusForbidden, gin.H{"error": "Level ini masih terkunci"})
			return
		}
	}

	results, ok := validate(ch.ValidationRules, req.Code, "")

	earned := 0
	if ok {
		var n int64
		database.DB.Model(&models.Submission{}).
			Where("user_id = ? AND challenge_id = ? AND is_passed = ?", uid, ch.ID, true).Count(&n)
		if n == 0 { // XP hanya diberikan saat pertama kali lulus
			earned = ch.XPReward
		}
	}

	sub := models.Submission{UserID: uid, ChallengeID: ch.ID, Code: req.Code, IsPassed: ok, XPEarned: earned}
	if err := database.DB.Omit("User", "Challenge").Create(&sub).Error; err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Gagal menyimpan jawaban"})
		return
	}

	newBadge := ""
	if ok {
		if earned > 0 {
			database.DB.Model(&models.User{}).Where("id = ?", uid).
				UpdateColumn("total_xp", gorm.Expr("total_xp + ?", earned))
		}
		updateStreak(uid)
		newBadge = updateLevelProgress(uid, ch.LevelID)
	}

	c.JSON(http.StatusOK, gin.H{"data": gin.H{
		"passed": ok, "results": results, "xp_earned": earned, "new_badge": newBadge,
	}})
}

// updateStreak menghitung jumlah hari berturut-turut (sampai hari ini atau kemarin)
// dengan aktivitas lulus: jawaban tantangan atau bab materi yang selesai.
func updateStreak(uid uint) {
	var dates []string
	database.DB.Raw(`SELECT DISTINCT d FROM (
		SELECT DATE_FORMAT(created_at, '%Y-%m-%d') AS d FROM submissions WHERE user_id = ? AND is_passed = ?
		UNION
		SELECT DATE_FORMAT(created_at, '%Y-%m-%d') AS d FROM lesson_completions WHERE user_id = ?
	) t`, uid, true, uid).Scan(&dates)
	days := map[string]bool{}
	for _, d := range dates {
		days[d] = true
	}

	const layout = "2006-01-02"
	day := time.Now()
	if !days[day.Format(layout)] {
		day = day.AddDate(0, 0, -1)
	}
	streak := 0
	for days[day.Format(layout)] {
		streak++
		day = day.AddDate(0, 0, -1)
	}
	database.DB.Model(&models.User{}).Where("id = ?", uid).UpdateColumn("streak", streak)
}

// updateLevelProgress mencatat progres level dari tantangan kode dan memanggil finishLevel saat level tuntas.
// Mengembalikan nama badge baru (kosong jika tidak ada).
func updateLevelProgress(uid, levelID uint) string {
	for _, l := range buildPath(uid) {
		if l.ID != levelID {
			continue
		}
		if l.Status != "selesai" {
			var up models.UserProgress
			database.DB.Where(models.UserProgress{UserID: uid, LevelID: l.ID}).
				Attrs(models.UserProgress{Status: "berjalan"}).FirstOrCreate(&up)
			return ""
		}
		return finishLevel(uid, l.ID, l.OrderNo, l.Title)
	}
	return ""
}

// finishLevel menandai level selesai (hanya sekali) dan memberi badge "Level N Selesai".
func finishLevel(uid, levelID uint, orderNo int, title string) string {
	var up models.UserProgress
	database.DB.Where(models.UserProgress{UserID: uid, LevelID: levelID}).
		Attrs(models.UserProgress{Status: "berjalan"}).FirstOrCreate(&up)
	if up.Status == "selesai" {
		return ""
	}
	database.DB.Model(&up).Updates(map[string]interface{}{"status": "selesai", "completed_at": time.Now()})

	name := fmt.Sprintf("Level %d Selesai", orderNo)
	var badge models.Badge
	database.DB.Where(models.Badge{Name: name}).
		Attrs(models.Badge{Description: "Menyelesaikan semua materi dan tantangan " + title}).FirstOrCreate(&badge)

	var ub models.UserBadge
	if database.DB.Where("user_id = ? AND badge_id = ?", uid, badge.ID).First(&ub).Error != nil {
		database.DB.Omit("Badge").Create(&models.UserBadge{UserID: uid, BadgeID: badge.ID, EarnedAt: time.Now()})
		return name
	}
	return ""
}

// ===== Badge dan papan peringkat =====

// GET /api/users/me/badges
func GetMyBadges(c *gin.Context) {
	ubs := []models.UserBadge{}
	database.DB.Preload("Badge").Where("user_id = ?", c.GetUint("user_id")).Order("earned_at desc").Find(&ubs)
	c.JSON(http.StatusOK, gin.H{"data": ubs})
}

type leaderboardRow struct {
	ID       uint   `json:"id"`
	Username string `json:"username"`
	Avatar   string `json:"avatar"`
	Gender   string `json:"gender"`
	TotalXP  int    `json:"total_xp"`
}

// GET /api/leaderboard (hanya siswa)
func GetLeaderboard(c *gin.Context) {
	rows := []leaderboardRow{}
	database.DB.Model(&models.User{}).Where("role = ?", "siswa").
		Select("id, username, avatar, gender, total_xp").Order("total_xp desc, id asc").Limit(20).Scan(&rows)
	c.JSON(http.StatusOK, gin.H{"data": rows})
}
