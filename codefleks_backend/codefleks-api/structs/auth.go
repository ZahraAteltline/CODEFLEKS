package structs

type RegisterRequest struct {
	Username string `json:"username" binding:"required,min=3"`
	Email    string `json:"email" binding:"required,email"`
	Password string `json:"password" binding:"required,min=6"`
	Role     string `json:"role" binding:"omitempty,oneof=siswa guru"` // admin tidak bisa dipilih dari form
	GuruCode string `json:"guru_code"`                                 // wajib bila GURU_CODE diisi di .env
}

type LoginRequest struct {
	Email    string `json:"email" binding:"required,email"`
	Password string `json:"password" binding:"required"`
}

type UpdateProfileRequest struct {
	Username string `json:"username" binding:"omitempty,min=3"`
	Password string `json:"password" binding:"omitempty,min=6"`
	Avatar   string `json:"avatar" binding:"omitempty,oneof=avatar1 avatar2 avatar3"`
	Gender   string `json:"gender" binding:"omitempty,oneof=cewek cowok"`
}
