package controllers

import (
	"net/http"

	"codefleks-api/database"
	"codefleks-api/helpers"
	"codefleks-api/models"
	"codefleks-api/structs"

	"github.com/gin-gonic/gin"
)

func GetMe(c *gin.Context) {
	var user models.User
	if err := database.DB.First(&user, c.GetUint("user_id")).Error; err != nil {
		c.JSON(http.StatusNotFound, gin.H{"error": "Pengguna tidak ditemukan"})
		return
	}
	c.JSON(http.StatusOK, gin.H{"data": user})
}

func UpdateMe(c *gin.Context) {
	var req structs.UpdateProfileRequest
	if err := c.ShouldBindJSON(&req); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
		return
	}

	var user models.User
	if err := database.DB.First(&user, c.GetUint("user_id")).Error; err != nil {
		c.JSON(http.StatusNotFound, gin.H{"error": "Pengguna tidak ditemukan"})
		return
	}

	if req.Username != "" {
		user.Username = req.Username
	}
	if req.Avatar != "" {
		user.Avatar = req.Avatar
	}
	if req.Gender != "" {
		user.Gender = req.Gender
	}
	if req.Password != "" {
		hash, _ := helpers.HashPassword(req.Password)
		user.PasswordHash = hash
	}

	if err := database.DB.Save(&user).Error; err != nil {
		c.JSON(http.StatusConflict, gin.H{"error": "Username sudah dipakai"})
		return
	}
	c.JSON(http.StatusOK, gin.H{"message": "Profil diperbarui", "data": user})
}

// ===== khusus admin / guru =====

func ListUsers(c *gin.Context) {
	var users []models.User
	database.DB.Order("id asc").Find(&users)
	c.JSON(http.StatusOK, gin.H{"data": users})
}

func UpdateUserRole(c *gin.Context) {
	var req struct {
		Role string `json:"role" binding:"required,oneof=siswa guru admin"`
	}
	if err := c.ShouldBindJSON(&req); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
		return
	}
	result := database.DB.Model(&models.User{}).Where("id = ?", c.Param("id")).Update("role", req.Role)
	if result.RowsAffected == 0 {
		c.JSON(http.StatusNotFound, gin.H{"error": "Pengguna tidak ditemukan"})
		return
	}
	c.JSON(http.StatusOK, gin.H{"message": "Role diperbarui"})
}

func DeleteUser(c *gin.Context) {
	result := database.DB.Delete(&models.User{}, c.Param("id"))
	if result.RowsAffected == 0 {
		c.JSON(http.StatusNotFound, gin.H{"error": "Pengguna tidak ditemukan"})
		return
	}
	c.JSON(http.StatusOK, gin.H{"message": "Pengguna dihapus"})
}
