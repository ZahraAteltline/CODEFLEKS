package database

import (
	"fmt"
	"log"

	"codefleks-api/config"
	"codefleks-api/models"

	"gorm.io/driver/mysql"
	"gorm.io/gorm"
)

var DB *gorm.DB

func InitDB() {
	host := config.GetEnv("DB_HOST", "127.0.0.1")
	tlsParam := ""
	if host != "127.0.0.1" && host != "localhost" {
		tlsParam = "&tls=true"
	}

	dsn := fmt.Sprintf("%s:%s@tcp(%s:%s)/%s?charset=utf8mb4&parseTime=True&loc=Local%s",
		config.GetEnv("DB_USER", "root"),
		config.GetEnv("DB_PASS", ""),
		host,
		config.GetEnv("DB_PORT", "3306"),
		config.GetEnv("DB_NAME", "codefleks"),
		tlsParam,
	)

	db, err := gorm.Open(mysql.Open(dsn), &gorm.Config{})
	if err != nil {
		log.Fatal("Gagal koneksi database: ", err)
	}
	DB = db
	log.Println("Database terhubung")

	// Migrasi 8 tabel
	err = DB.AutoMigrate(
		&models.User{},
		&models.Level{},
		&models.Material{},
		&models.Challenge{},
		&models.Submission{},
		&models.UserProgress{},
		&models.Badge{},
		&models.UserBadge{},
	)
	if err != nil {
		log.Fatal("Gagal migrasi: ", err)
	}
	log.Println("Migrasi selesai")

	Seed()
}