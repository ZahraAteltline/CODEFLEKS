package controllers

import (
	"net/http"
	"strconv"
	"strings"

	"codefleks-api/config"
	"codefleks-api/database"
	"codefleks-api/models"

	"github.com/gin-gonic/gin"
	"gorm.io/gorm"
)

const xpPerLesson = 20 // XP untuk setiap bab yang selesai

// lockEnabled: level dikunci berurutan kecuali LOCK_LEVELS=false di .env.
func lockEnabled() bool {
	return strings.ToLower(config.GetEnv("LOCK_LEVELS", "true")) != "false"
}

// lessonFor mencari level dan bab yang sah. Bab yang tidak ada di database ditolak.
func lessonFor(levelNo int, lessonID string) (models.Level, models.Lesson, bool) {
	var lv models.Level
	var ls models.Lesson
	no, err := strconv.Atoi(lessonID)
	if err != nil {
		return lv, ls, false
	}
	if database.DB.Where("order_no = ?", levelNo).First(&lv).Error != nil {
		return lv, ls, false
	}
	if database.DB.Where("level_id = ? AND lesson_no = ?", lv.ID, no).First(&ls).Error != nil {
		return lv, ls, false
	}
	return lv, ls, true
}

// unlockedLevels mengembalikan nomor level yang terbuka: level pertama selalu terbuka,
// level berikutnya terbuka jika semua bab di level sebelumnya selesai.
func unlockedLevels(uid uint) []int {
	var levels []models.Level
	database.DB.Order("order_no asc").Find(&levels)

	var totalRows []struct {
		LevelID uint
		N       int
	}
	database.DB.Model(&models.Lesson{}).Select("level_id, COUNT(*) AS n").Group("level_id").Scan(&totalRows)
	total := map[uint]int{}
	for _, r := range totalRows {
		total[r.LevelID] = r.N
	}

	var doneRows []struct {
		LevelNo int
		N       int
	}
	database.DB.Model(&models.LessonCompletion{}).Where("user_id = ?", uid).
		Select("level_no, COUNT(*) AS n").Group("level_no").Scan(&doneRows)
	done := map[int]int{}
	for _, r := range doneRows {
		done[r.LevelNo] = r.N
	}

	out := []int{}
	prevComplete := true
	for _, l := range levels {
		if !lockEnabled() || prevComplete {
			out = append(out, l.OrderNo)
		}
		prevComplete = prevComplete && done[l.OrderNo] >= total[l.ID]
	}
	return out
}

func levelUnlocked(uid uint, levelNo int) bool {
	for _, n := range unlockedLevels(uid) {
		if n == levelNo {
			return true
		}
	}
	return false
}

// GET /api/learn/lessons -> bab selesai, level yang terbuka, dan status penguncian
func GetLessonProgress(c *gin.Context) {
	uid := c.GetUint("user_id")
	var rows []models.LessonCompletion
	database.DB.Where("user_id = ?", uid).Order("id asc").Find(&rows)

	completed := make([]gin.H, 0, len(rows))
	for _, r := range rows {
		completed = append(completed, gin.H{"level_no": r.LevelNo, "lesson_id": r.LessonID})
	}
	c.JSON(http.StatusOK, gin.H{"data": gin.H{
		"completed":       completed,
		"unlocked_levels": unlockedLevels(uid),
		"lock_levels":     lockEnabled(),
	}})
}

type lessonCodeReq struct {
	LevelNo  int    `json:"level_no" binding:"required,min=1,max=20"`
	LessonID string `json:"lesson_id" binding:"required,max=20"`
	Code     string `json:"code" binding:"required"`
}

func bindLessonReq(c *gin.Context) (lessonCodeReq, models.Level, models.Lesson, bool) {
	var req lessonCodeReq
	var lv models.Level
	var ls models.Lesson
	if err := c.ShouldBindJSON(&req); err != nil || len(req.Code) > 30000 {
		c.JSON(http.StatusBadRequest, gin.H{"error": "Data bab tidak valid"})
		return req, lv, ls, false
	}
	lv, ls, ok := lessonFor(req.LevelNo, req.LessonID)
	if !ok {
		c.JSON(http.StatusNotFound, gin.H{"error": "Bab tidak ditemukan"})
		return req, lv, ls, false
	}
	// Guru dan admin boleh membuka semua level; penguncian hanya untuk siswa.
	if c.GetString("role") == "siswa" && !levelUnlocked(c.GetUint("user_id"), req.LevelNo) {
		c.JSON(http.StatusForbidden, gin.H{"error": "Level ini masih terkunci. Selesaikan level sebelumnya dulu."})
		return req, lv, ls, false
	}
	return req, lv, ls, true
}

// POST /api/learn/lessons/check -> memeriksa kode siswa terhadap aturan bab (umpan balik per langkah)
func CheckLesson(c *gin.Context) {
	req, _, ls, ok := bindLessonReq(c)
	if !ok {
		return
	}
	results, passed := validate(ls.ValidationRules, req.Code, ls.StarterHash)
	c.JSON(http.StatusOK, gin.H{"data": gin.H{"passed": passed, "results": results}})
}

// POST /api/learn/lessons/complete
// Server memeriksa ulang kode, mencatat bab selesai, memberi XP (sekali saja), memperbarui streak,
// dan memberi badge saat semua bab di level selesai.
func CompleteLesson(c *gin.Context) {
	req, lv, ls, ok := bindLessonReq(c)
	if !ok {
		return
	}
	uid := c.GetUint("user_id")

	var exist int64
	database.DB.Model(&models.LessonCompletion{}).
		Where("user_id = ? AND level_no = ? AND lesson_id = ?", uid, req.LevelNo, req.LessonID).Count(&exist)
	if exist > 0 {
		c.JSON(http.StatusOK, gin.H{"data": gin.H{"already_done": true, "xp_earned": 0, "new_badge": ""}})
		return
	}

	if _, passed := validate(ls.ValidationRules, req.Code, ls.StarterHash); !passed {
		c.JSON(http.StatusUnprocessableEntity, gin.H{"error": "Kode belum memenuhi syarat bab ini. Tekan Periksa Kode untuk melihat yang kurang."})
		return
	}

	rec := models.LessonCompletion{UserID: uid, LevelNo: req.LevelNo, LessonID: req.LessonID, XPEarned: xpPerLesson}
	if err := database.DB.Omit("User").Create(&rec).Error; err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Gagal menyimpan progres"})
		return
	}

	database.DB.Model(&models.User{}).Where("id = ?", uid).
		UpdateColumn("total_xp", gorm.Expr("total_xp + ?", xpPerLesson))
	updateStreak(uid)

	newBadge := ""
	var total, done int64
	database.DB.Model(&models.Lesson{}).Where("level_id = ?", ls.LevelID).Count(&total)
	database.DB.Model(&models.LessonCompletion{}).Where("user_id = ? AND level_no = ?", uid, req.LevelNo).Count(&done)
	if done >= total {
		newBadge = finishLevel(uid, lv.ID, lv.OrderNo, lv.Title)
	}

	c.JSON(http.StatusOK, gin.H{"data": gin.H{
		"already_done": false, "xp_earned": xpPerLesson, "new_badge": newBadge, "level_completed": done >= total,
	}})
}