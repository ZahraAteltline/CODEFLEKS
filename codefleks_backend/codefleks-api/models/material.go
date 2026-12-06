package models

type Material struct {
	ID      uint   `gorm:"primaryKey" json:"id"`
	LevelID uint   `gorm:"not null" json:"level_id"`
	Level   Level  `gorm:"constraint:OnDelete:CASCADE" json:"-"`
	OrderNo int    `gorm:"not null" json:"order_no"`
	Title   string `gorm:"not null;size:100" json:"title"`
	Content string `gorm:"type:text;not null" json:"content"`
}
