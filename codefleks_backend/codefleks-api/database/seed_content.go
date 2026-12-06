package database

import "codefleks-api/models"

// SeedContent melengkapi level 3-4, materi, dan tantangan. Aman dijalankan berulang kali
// (data yang sudah ada tidak diduplikasi). Panggil setelah InitDB() di main.go.
func SeedContent() {
	// Tabel bab dan pencatat bab selesai (dibuat otomatis jika belum ada).
	DB.AutoMigrate(&models.Lesson{}, &models.LessonCompletion{})

	for _, l := range []models.Level{
		{OrderNo: 1, Title: "Dasar HTML", Description: "Pengenalan HTML, struktur halaman, heading, dan format teks", Difficulty: "basic"},
		{OrderNo: 2, Title: "HTML Lanjutan", Description: "Tautan, atribut, tabel, form, gambar, video, dan audio", Difficulty: "basic"},
		{OrderNo: 3, Title: "Dasar CSS", Description: "Selector, cascade, warna, font, dan gaya teks", Difficulty: "intermediate"},
		{OrderNo: 4, Title: "Tata Letak CSS", Description: "Box model, display, tabel, form, dan Grid Layout", Difficulty: "intermediate"},
		{OrderNo: 5, Title: "Dasar JavaScript", Description: "Variabel, tipe data, string, operator, dan percabangan", Difficulty: "basic"},
		{OrderNo: 6, Title: "JavaScript Lanjutan", Description: "Array, perulangan, dan fungsi", Difficulty: "intermediate"},
	} {
		var x models.Level
		q := DB.Where(models.Level{OrderNo: l.OrderNo})
		// Judul/deskripsi level mengikuti materi frontend, jadi data lama di database ikut diperbarui.
		q = q.Assign(l)
		q.FirstOrCreate(&x)
	}

	// Level 1
	material(1, 1, "Apa itu HTML?", "HTML (HyperText Markup Language) adalah bahasa untuk menyusun struktur halaman web. Setiap elemen ditulis dengan tag pembuka dan tag penutup.\n\nContoh:\n<h1>Halo Dunia</h1>\n<p>Ini paragraf pertamaku.</p>\n\n<h1> adalah judul utama dan <p> adalah paragraf.")
	material(1, 2, "Teks tebal dan miring", "Gunakan <strong> untuk teks tebal dan <em> untuk teks miring.\n\nContoh:\n<p>Belajar <strong>HTML</strong> itu <em>seru</em>.</p>")
	challenge(1, 2, "Tebal dan Miring", "Buat satu paragraf <p> yang memuat <strong> dan <em>.", "<p></p>",
		`{"must_have":["p","strong","em"]}`, 10, "Letakkan <strong>...</strong> dan <em>...</em> di dalam <p>.")

	// Level 2
	material(2, 1, "Daftar (List)", "<ul> membuat daftar berpoin dan <li> adalah itemnya. Gunakan <ol> untuk daftar bernomor.\n\nContoh:\n<ul>\n  <li>Apel</li>\n  <li>Jeruk</li>\n</ul>")
	material(2, 2, "Tautan dan tabel", "Tautan memakai <a href=\"https://contoh.com\">teks</a>. Tabel memakai <table>, baris <tr>, judul kolom <th>, dan sel <td>.\n\nContoh:\n<table>\n  <tr><th>Hari</th></tr>\n  <tr><td>Senin</td></tr>\n</table>")
	challenge(2, 1, "Daftar Belanja", "Buat daftar <ul> berisi minimal 3 item <li>.", "<!-- buat daftar di sini -->",
		`{"must_have":["ul"],"min_count":{"li":3}}`, 15, "Satu <ul> membungkus tiga <li>.")
	challenge(2, 2, "Tabel Jadwal", "Buat <table> dengan minimal 3 baris <tr> dan memakai <th> pada judul kolom.", "<!-- buat tabel di sini -->",
		`{"must_have":["table","th"],"min_count":{"tr":3}}`, 15, "Baris pertama berisi <th>, dua baris berikutnya berisi <td>.")

	// Level 3 (CSS ditulis pada tab style.css)
	material(3, 1, "Mengenal CSS", "CSS mengatur tampilan elemen HTML. Aturannya berbentuk selector { properti: nilai; }. Tulis CSS pada tab style.css.\n\nContoh:\nh1 {\n  color: red;\n  font-size: 32px;\n}")
	material(3, 2, "Warna dan jarak", "color mengatur warna teks, background-color warna latar, padding jarak di dalam, dan margin jarak di luar.\n\nContoh:\np {\n  background-color: yellow;\n  padding: 10px;\n}")
	challenge(3, 1, "Warnai Judulmu", "Pada tab style.css, atur color dan font-size untuk h1.", "<h1>Halo CSS</h1>",
		`{"must_have":["h1"],"css_has":["color","font-size"]}`, 20, "Tulis h1 { color: ...; font-size: ...; }")
	challenge(3, 2, "Kotak Berjarak", "Beri paragraf background-color dan padding.", "<p>Kotak pesan</p>",
		`{"must_have":["p"],"css_has":["background-color","padding"]}`, 20, "Tulis p { background-color: ...; padding: ...; }")

	// Level 4
	material(4, 1, "Flexbox", "Flexbox menyejajarkan elemen. Beri display: flex pada pembungkus, dan gap untuk jarak antar elemen.\n\nContoh:\n.wadah {\n  display: flex;\n  gap: 12px;\n}")
	material(4, 2, "Mengatur posisi", "justify-content mengatur posisi horizontal, misalnya flex-start, center, atau space-between.\n\nContoh:\n.wadah {\n  display: flex;\n  justify-content: center;\n}")
	box := "<div class=\"wadah\">\n  <div>Satu</div>\n  <div>Dua</div>\n  <div>Tiga</div>\n</div>"
	challenge(4, 1, "Kartu Sejajar", "Sejajarkan tiga kotak memakai display: flex dan beri jarak dengan gap pada .wadah.", box,
		`{"must_have":["div"],"css_contains":["display:flex"],"css_has":["gap"]}`, 30, ".wadah { display: flex; gap: 12px; }")
	challenge(4, 2, "Tengahkan Kotak", "Tengahkan tiga kotak secara horizontal memakai display: flex dan justify-content: center.", box,
		`{"must_have":["div"],"css_contains":["display:flex","justify-content:center"]}`, 30, ".wadah { display: flex; justify-content: center; }")

	// Daftar bab + aturan validasi kode (dibuat dari materi frontend).
	SeedLessons()
}

func levelByOrder(orderNo int) (models.Level, bool) {
	var lv models.Level
	err := DB.Where("order_no = ?", orderNo).First(&lv).Error
	return lv, err == nil
}

func material(levelNo, no int, title, content string) {
	lv, ok := levelByOrder(levelNo)
	if !ok {
		return
	}
	var m models.Material
	DB.Where(models.Material{LevelID: lv.ID, OrderNo: no}).
		Attrs(models.Material{Title: title, Content: content}).FirstOrCreate(&m)
}

func challenge(levelNo, no int, title, instructions, starter, rules string, xp int, hint string) {
	lv, ok := levelByOrder(levelNo)
	if !ok {
		return
	}
	var ch models.Challenge
	DB.Where(models.Challenge{LevelID: lv.ID, OrderNo: no}).
		Attrs(models.Challenge{Title: title, Instructions: instructions, StarterCode: starter,
			ValidationRules: rules, XPReward: xp, Hint: hint}).FirstOrCreate(&ch)
}
