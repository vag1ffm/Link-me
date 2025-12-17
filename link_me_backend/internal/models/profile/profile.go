package profile

import "time"

type Profile struct {
	ID        int64     `json:"profile_id" db:"profile_id"`
	UserID    int64     `json:"user_id" db:"user_id"`
	Title     *string   `json:"title,omitempty" db:"title"`
	Bio       *string   `json:"bio,omitempty" db:"bio"`
	AvatarURL *string   `json:"avatar_url,omitempty" db:"avatar_url"`
	Theme     string    `json:"theme" db:"theme"`
	CreatedAt time.Time `json:"created_at" db:"created_at"`
	UpdatedAt time.Time `json:"updated_at" db:"updated_at"`
}

func (Profile) TableName() string {
	return "profiles"
}

// UpdateProfileRequest - поля которые можно обновить
type UpdateProfileRequest struct {
	Title     *string `json:"title"`
	Bio       *string `json:"bio"`
	AvatarURL *string `json:"avatar_url"`
	Theme     *string `json:"theme"`
}
