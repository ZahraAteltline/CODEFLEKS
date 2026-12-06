package main

import (
	"strings"

	"codefleks-api/config"
	"codefleks-api/database"
	"codefleks-api/routes"

	"github.com/gin-contrib/cors"
	"github.com/gin-gonic/gin"
)

func main() {
	config.LoadEnv()
	config.RequireJWTSecret()
	database.InitDB()
	database.SeedContent() // level 3-4, materi, tantangan, dan daftar bab + aturan validasi

	r := gin.Default()
	r.Use(cors.New(cors.Config{
		AllowOrigins: allowedOrigins(), // alamat React (Vite); atur lewat CORS_ORIGINS di .env
		AllowMethods: []string{"GET", "POST", "PUT", "DELETE"},
		AllowHeaders: []string{"Origin", "Content-Type", "Authorization"},
	}))

	routes.SetupRoutes(r)
	port := config.GetEnv("PORT", config.GetEnv("APP_PORT", "3000"))
	r.Run(":" + port)
}

// allowedOrigins membaca CORS_ORIGINS (dipisah koma). Bawaan: alamat Vite di komputer lokal.
func allowedOrigins() []string {
	raw := config.GetEnv("CORS_ORIGINS", "http://localhost:5173,http://127.0.0.1:5173")
	var out []string
	for _, o := range strings.Split(raw, ",") {
		if o = strings.TrimSpace(o); o != "" {
			out = append(out, o)
		}
	}
	return out
}