package controllers

import (
	"crypto/subtle"
	"net/http"

	"codefleks-api/config"
	"codefleks-api/database"
	"codefleks-api/helpers"
	"codefleks-api/models"
	"codefleks-api/structs"

	"github.com/gin-gonic/gin"
)

func Register(c *gin.Context) {
	var req structs.RegisterRequest
	if err := c.ShouldBindJSON(&req); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
		return
	}

	hash, err := helpers.HashPassword(req.Password)
	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Gagal memproses password"})
		return
	}

	// Peran dipilih saat daftar. Admin tidak bisa dipilih. Jika GURU_CODE diisi di .env, pendaftar guru harus memasukkannya.
	role := "siswa"
	if req.Role == "guru" {
		if code := config.GetEnv("GURU_CODE", ""); code != "" &&
			subtle.ConstantTimeCompare([]byte(req.GuruCode), []byte(code)) != 1 {
			c.JSON(http.StatusForbidden, gin.H{"error": "Kode guru salah atau belum diisi"})
			return
		}
		role = "guru"
	}

	user := models.User{Username: req.Username, Email: req.Email, PasswordHash: hash, Role: role}
	if err := database.DB.Create(&user).Error; err != nil {
		c.JSON(http.StatusConflict, gin.H{"error": "Username atau email sudah terdaftar"})
		return
	}

	c.JSON(http.StatusCreated, gin.H{"message": "Registrasi berhasil", "data": user})
}

func Login(c *gin.Context) {
	var req structs.LoginRequest
	if err := c.ShouldBindJSON(&req); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
		return
	}

	var user models.User
	if err := database.DB.Where("email = ?", req.Email).First(&user).Error; err != nil ||
		!helpers.CheckPassword(user.PasswordHash, req.Password) {
		c.JSON(http.StatusUnauthorized, gin.H{"error": "Email atau password salah"})
		return
	}

	token, err := helpers.GenerateToken(user.ID, user.Role)
	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Gagal membuat token"})
		return
	}

	c.JSON(http.StatusOK, gin.H{"message": "Login berhasil", "token": token, "user": user})
}
