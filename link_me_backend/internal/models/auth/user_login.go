package auth

import (
	"time"
)

type UserLogin struct {
	ID             int64      `json:"user_login_id" db:"user_login_id"`
	Email          string     `json:"email" db:"email"`
	PasswordHash   string     `json:"-" db:"password_hash"`
	FailedAttempts int        `json:"failed_attempts" db:"failed_attempts"`
	IsActive       bool       `json:"is_active" db:"is_active"`
	UserID         int64      `json:"user_id" db:"user_id"`
	LastLogin      *time.Time `json:"last_login,omitempty" db:"last_login"`
	CreatedAt      time.Time  `json:"created_at" db:"created_at"`
}

func (UserLogin) TableName() string {
	return "user_login"
}
