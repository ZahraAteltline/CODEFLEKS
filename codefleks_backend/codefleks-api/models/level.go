package models

type Level struct {
	ID          uint   `gorm:"primaryKey" json:"id"`
	OrderNo     int    `gorm:"unique;not null" json:"order_no"`
	Title       string `gorm:"not null;size:100" json:"title"`
	Description string `gorm:"type:text" json:"description"`
	VideoURL    string `gorm:"size:255" json:"video_url"`
	Difficulty  string `gorm:"size:15" json:"difficulty"` // basic | intermediate | advanced
}
