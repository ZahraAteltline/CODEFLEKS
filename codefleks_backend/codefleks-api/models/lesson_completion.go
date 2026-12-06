package models

import "time"

// LessonCompletion mencatat bab materi (video + kode + kuis) yang sudah diselesaikan siswa.
// Satu bab hanya bisa tercatat satu kali per pengguna, sehingga XP tidak bisa diambil berulang.
type LessonCompletion struct {
	ID        uint      `gorm:"primaryKey" json:"id"`
	UserID    uint      `gorm:"not null;uniqueIndex:idx_user_lesson" json:"user_id"`
	User      User      `gorm:"constraint:OnDelete:CASCADE" json:"-"`
	LevelNo   int       `gorm:"not null;uniqueIndex:idx_user_lesson" json:"level_no"`
	LessonID  string    `gorm:"size:20;not null;uniqueIndex:idx_user_lesson" json:"lesson_id"`
	XPEarned  int       `gorm:"default:0" json:"xp_earned"`
	CreatedAt time.Time `json:"created_at"`
}
