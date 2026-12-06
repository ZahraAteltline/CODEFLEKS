package models

import "time"

type Submission struct {
	ID          uint      `gorm:"primaryKey" json:"id"`
	UserID      uint      `gorm:"not null" json:"user_id"`
	User        User      `gorm:"constraint:OnDelete:CASCADE" json:"-"`
	ChallengeID uint      `gorm:"not null" json:"challenge_id"`
	Challenge   Challenge `gorm:"constraint:OnDelete:CASCADE" json:"-"`
	Code        string    `gorm:"type:text" json:"code"`
	IsPassed    bool      `json:"is_passed"`
	XPEarned    int       `gorm:"default:0" json:"xp_earned"`
	CreatedAt   time.Time `json:"created_at"`
}
