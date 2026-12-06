package controllers

import (
	"net/http"

	"codefleks-api/database"
	"codefleks-api/models"

	"github.com/gin-gonic/gin"
)

func GetLevels(c *gin.Context) {
	userID := c.GetUint("user_id")

	var levels []models.Level
	database.DB.Order("order_no asc").Find(&levels)

	var progress []models.UserProgress
	database.DB.Where("user_id = ?", userID).Find(&progress)

	finished := map[uint]bool{}
	for _, p := range progress {
		if p.Status == "selesai" {
			finished[p.LevelID] = true
		}
	}

	result := []gin.H{}
	prevDone := true // level pertama selalu terbuka
	for _, l := range levels {
		status := "terkunci"
		if finished[l.ID] {
			status = "selesai"
		} else if prevDone {
			status = "berjalan"
		}
		result = append(result, gin.H{
			"id":          l.ID,
			"order_no":    l.OrderNo,
			"title":       l.Title,
			"description": l.Description,
			"video_url":   l.VideoURL,
			"difficulty":  l.Difficulty,
			"status":      status,
		})
		prevDone = status == "selesai"
	}

	c.JSON(http.StatusOK, gin.H{"data": result})
}
