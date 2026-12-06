package models

import "time"

type UserProgress struct {
	ID          uint       `gorm:"primaryKey" json:"id"`
	UserID      uint       `gorm:"not null;uniqueIndex:idx_user_level" json:"user_id"`
	User        User       `gorm:"constraint:OnDelete:CASCADE" json:"-"`
	LevelID     uint       `gorm:"not null;uniqueIndex:idx_user_level" json:"level_id"`
	Level       Level      `gorm:"constraint:OnDelete:CASCADE" json:"-"`
	Status      string     `gorm:"size:10;default:berjalan" json:"status"` // berjalan | selesai
	CompletedAt *time.Time `json:"completed_at"`
}
