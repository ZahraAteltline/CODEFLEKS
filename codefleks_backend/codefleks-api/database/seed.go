package database

import (
	"crypto/rand"
	"encoding/hex"
	"log"

	"codefleks-api/config"
	"codefleks-api/helpers"
	"codefleks-api/models"
)

// Kata sandi admin bawaan versi lama. Dipakai hanya untuk mendeteksi akun lama yang belum diganti.
const legacyAdminPassword = "admin123"

func Seed() {
	var count int64

	DB.Model(&models.User{}).Where("role = ?", "admin").Count(&count)
	if count == 0 {
		// Kata sandi admin diambil dari ADMIN_PASSWORD. Jika kosong, dibuat acak dan dicetak SEKALI di log server.
		email := config.GetEnv("ADMIN_EMAIL", "admin@codefleks.id")
		pass := config.GetEnv("ADMIN_PASSWORD", "")
		generated := false
		if pass == "" {
			b := make([]byte, 9)
			rand.Read(b)
			pass = hex.EncodeToString(b)
			generated = true
		}
		hash, _ := helpers.HashPassword(pass)
		DB.Create(&models.User{
			Username: "admin", Email: email,
			PasswordHash: hash, Role: "admin",
		})
		if generated {
			log.Printf("[SEED] Akun admin dibuat. Email: %s | Kata sandi sementara: %s (catat sekarang, tidak ditampilkan lagi)", email, pass)
		} else {
			log.Printf("[SEED] Akun admin dibuat. Email: %s (kata sandi dari ADMIN_PASSWORD)", email)
		}
	} else {
		// Peringatan untuk database lama yang masih memakai admin/admin123.
		var admins []models.User
		DB.Where("role = ?", "admin").Find(&admins)
		for _, a := range admins {
			if helpers.CheckPassword(a.PasswordHash, legacyAdminPassword) {
				log.Printf("[PERINGATAN] Akun admin %s masih memakai kata sandi bawaan lama. Segera ganti sebelum dibagikan/deploy.", a.Email)
			}
		}
	}

	DB.Model(&models.Level{}).Count(&count)
	if count == 0 {
		l1 := models.Level{OrderNo: 1, Title: "Dasar HTML", Description: "Struktur, heading, paragraf", Difficulty: "basic"}
		l2 := models.Level{OrderNo: 2, Title: "HTML Lanjutan", Description: "List, tautan, tabel, gambar", Difficulty: "basic"}
		DB.Create(&l1)
		DB.Create(&l2)

		DB.Create(&models.Challenge{
			LevelID: l1.ID, OrderNo: 1,
			Title:           "Buat Heading Pertamamu",
			Instructions:    "Buat halaman dengan satu elemen <h1> dan satu <p>.",
			StarterCode:     "<!-- tulis kode di sini -->",
			ValidationRules: `{"must_have":["h1","p"]}`,
			XPReward:        10,
			Hint:            "Gunakan <h1> untuk judul dan <p> untuk paragraf.",
		})
	}
}
