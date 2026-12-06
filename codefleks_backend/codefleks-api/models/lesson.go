package models

// Lesson adalah satu bab materi (video + kode + kuis) di dalam sebuah level.
// Daftar bab yang sah disimpan di server agar XP tidak bisa diklaim untuk bab yang tidak ada.
type Lesson struct {
	ID              uint   `gorm:"primaryKey" json:"id"`
	LevelID         uint   `gorm:"not null;uniqueIndex:idx_level_lesson" json:"level_id"`
	Level           Level  `gorm:"constraint:OnDelete:CASCADE" json:"-"`
	LessonNo        int    `gorm:"not null;uniqueIndex:idx_level_lesson" json:"lesson_no"`
	Title           string `gorm:"not null;size:150" json:"title"`
	StarterHash     string `gorm:"size:64" json:"-"`          // sidik jari kode awal, untuk memeriksa kode sudah diubah
	ValidationRules string `gorm:"type:text" json:"-"`        // aturan validasi kode (JSON)
}
