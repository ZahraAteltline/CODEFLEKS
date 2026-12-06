package models

type Challenge struct {
	ID              uint   `gorm:"primaryKey" json:"id"`
	LevelID         uint   `gorm:"not null" json:"level_id"`
	Level           Level  `gorm:"constraint:OnDelete:CASCADE" json:"-"`
	OrderNo         int    `gorm:"not null" json:"order_no"`
	Title           string `gorm:"not null;size:150" json:"title"`
	Instructions    string `gorm:"type:text;not null" json:"instructions"`
	StarterCode     string `gorm:"type:text" json:"starter_code"`
	ValidationRules string `gorm:"type:text" json:"-"` // dipakai Devinna untuk validasi otomatis
	XPReward        int    `gorm:"default:10" json:"xp_reward"`
	Hint            string `gorm:"type:text" json:"hint"`
}
