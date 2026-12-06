package controllers

import (
	"net/http"

	"codefleks-api/database"
	"codefleks-api/models"

	"github.com/gin-gonic/gin"
)

func isLevelUnlocked(userID uint, level models.Level) bool {
	var prev models.Level
	err := database.DB.Where("order_no < ?", level.OrderNo).Order("order_no desc").First(&prev).Error
	if err != nil {
		return true // tidak ada level sebelumnya, berarti level pertama
	}
	var p models.UserProgress
	err = database.DB.Where("user_id = ? AND level_id = ? AND status = ?", userID, prev.ID, "selesai").First(&p).Error
	return err == nil
}

func GetChallenge(c *gin.Context) {
	var ch models.Challenge
	if err := database.DB.First(&ch, c.Param("id")).Error; err != nil {
		c.JSON(http.StatusNotFound, gin.H{"error": "Tantangan tidak ditemukan"})
		return
	}

	var level models.Level
	database.DB.First(&level, ch.LevelID)

	if c.GetString("role") == "siswa" && !isLevelUnlocked(c.GetUint("user_id"), level) {
		c.JSON(http.StatusForbidden, gin.H{"error": "Level masih terkunci"})
		return
	}

	// validation_rules sengaja tidak dikirim ke siswa
	c.JSON(http.StatusOK, gin.H{"data": gin.H{
		"id":           ch.ID,
		"level_id":     ch.LevelID,
		"order_no":     ch.OrderNo,
		"title":        ch.Title,
		"instructions": ch.Instructions,
		"starter_code": ch.StarterCode,
		"xp_reward":    ch.XPReward,
		"hint":         ch.Hint,
	}})
}
