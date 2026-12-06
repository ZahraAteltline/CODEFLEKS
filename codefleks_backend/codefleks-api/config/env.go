package config

import (
	"log"
	"os"

	"github.com/joho/godotenv"
)

func LoadEnv() {
	godotenv.Load()
}

func GetEnv(key, fallback string) string {
	if value := os.Getenv(key); value != "" {
		return value
	}
	return fallback
}

// Nilai bawaan lama yang tidak boleh dipakai sebagai rahasia JWT.
const legacyJWTSecret = "default-secret-key"

// JWTSecret mengembalikan kunci penanda tangan token.
func JWTSecret() []byte {
	return []byte(os.Getenv("JWT_SECRET"))
}

// RequireJWTSecret dipanggil di main.go: server menolak berjalan tanpa JWT_SECRET
// yang kuat, supaya token tidak bisa dipalsukan memakai kunci bawaan yang diketahui umum.
func RequireJWTSecret() string {
	s := os.Getenv("JWT_SECRET")
	if s == "" || s == legacyJWTSecret || len(s) < 32 {
		log.Fatal("JWT_SECRET belum diatur atau terlalu lemah. Isi JWT_SECRET di file .env dengan acak minimal 32 karakter " +
			"(contoh perintah: openssl rand -hex 32). Lihat .env.example.")
	}
	return s
}
