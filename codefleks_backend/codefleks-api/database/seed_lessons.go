package database

import "codefleks-api/models"

// SeedLessons mengisi/memperbarui daftar bab dan aturan validasinya dari lessonSpecs
// (lihat lesson_specs.go). Aman dijalankan berulang kali.
func SeedLessons() {
	for _, s := range lessonSpecs {
		lv, ok := levelByOrder(s.Level)
		if !ok {
			continue
		}
		var l models.Lesson
		DB.Where(models.Lesson{LevelID: lv.ID, LessonNo: s.No}).
			Assign(models.Lesson{Title: s.Title, StarterHash: s.Hash, ValidationRules: s.Rules}).
			FirstOrCreate(&l)
	}
}
