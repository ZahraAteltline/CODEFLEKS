package controllers

import (
	"net/http"

	"github.com/gin-gonic/gin"
)

func GetStudentProgress(c *gin.Context) {
	c.JSON(http.StatusOK, gin.H{
		"message": "Berhasil mengambil data progress student",
	})
}