package routes

import (
	"net/http"

	"codefleks-api/controllers"
	"codefleks-api/middlewares"

	"github.com/gin-gonic/gin"
)

func SetupRoutes(r *gin.Engine) {
	// Health check untuk server hosting
	r.GET("/", func(c *gin.Context) {
		c.JSON(http.StatusOK, gin.H{
			"status": "ok",
			"app":    "codefleks-api",
		})
	})

	api := r.Group("/api")

	// publik
	api.POST("/auth/register", controllers.Register)
	api.POST("/auth/login", controllers.Login)

	// wajib login
	auth := api.Group("", middlewares.AuthRequired())
	auth.GET("/users/me", controllers.GetMe)
	auth.PUT("/users/me", controllers.UpdateMe)
	auth.GET("/users/me/badges", controllers.GetMyBadges)
	auth.GET("/levels", controllers.GetLevels)
	auth.GET("/challenges/:id", controllers.GetChallenge)
	auth.GET("/learn/path", controllers.GetLearningPath)
	auth.POST("/learn/challenges/:id/submit", controllers.SubmitChallenge)
	auth.GET("/learn/lessons", controllers.GetLessonProgress)
	auth.POST("/learn/lessons/check", controllers.CheckLesson)
	auth.POST("/learn/lessons/complete", controllers.CompleteLesson)
	auth.GET("/leaderboard", controllers.GetLeaderboard)

	// guru dan admin
	staff := auth.Group("", middlewares.RoleRequired("admin", "guru"))
	staff.GET("/users", controllers.ListUsers)
	staff.GET("/learn/students", controllers.GetStudentProgress)

	// khusus admin
	admin := auth.Group("", middlewares.RoleRequired("admin"))
	admin.PUT("/users/:id/role", controllers.UpdateUserRole)
	admin.DELETE("/users/:id", controllers.DeleteUser)
}