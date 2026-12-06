package models

import "time"

type UserBadge struct {
	ID       uint      `gorm:"primaryKey" json:"id"`
	UserID   uint      `gorm:"not null" json:"user_id"`
	User     User      `gorm:"constraint:OnDelete:CASCADE" json:"-"`
	BadgeID  uint      `gorm:"not null" json:"badge_id"`
	Badge    Badge     `gorm:"constraint:OnDelete:CASCADE" json:"badge"`
	EarnedAt time.Time `json:"earned_at"`
}
