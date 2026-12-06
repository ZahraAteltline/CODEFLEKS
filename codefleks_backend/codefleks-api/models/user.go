package models

import "time"

type User struct {
	ID           uint      `gorm:"primaryKey" json:"id"`
	Username     string    `gorm:"unique;not null;size:50" json:"username"`
	Email        string    `gorm:"unique;not null;size:100" json:"email"`
	PasswordHash string    `gorm:"not null" json:"-"`
	Role         string    `gorm:"size:10;default:siswa" json:"role"`
	Avatar       string    `gorm:"size:20;default:avatar1" json:"avatar"`
	Gender       string    `gorm:"size:10;default:''" json:"gender"` // "cewek" / "cowok" / kosong
	TotalXP      int       `gorm:"default:0" json:"total_xp"`
	Streak       int       `gorm:"default:0" json:"streak"`
	CreatedAt    time.Time `json:"created_at"`
}
