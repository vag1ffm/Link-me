package user

import (
	"strings"
	"time"
)

type User struct {
	UserID              int64      `json:"user_id" db:"user_id"`
	FirstName           string     `json:"first_name" db:"first_name"`
	LastName            string     `json:"last_name" db:"last_name"`
	MiddleName          *string    `json:"middle_name,omitempty" db:"middle_name"`
	DOB                 *time.Time `json:"dob,omitempty" db:"dob"`
	Email               string     `json:"email" db:"email"`
	Phone               string     `json:"phone" db:"phone"`
	Username            string     `json:"username" db:"username"`
	MailingSubscription bool       `json:"mailing_subscription" db:"mailing_subscription"`
	SMSSubscription     bool       `json:"sms_subscription" db:"sms_subscription"`
	AvatarURL           *string    `json:"avatar_url,omitempty" db:"avatar_url"`
	UserKey             string     `json:"user_key" db:"user_key"`
}

func (User) TableName() string {
	return "users"
}

func (u *User) BeforeSave() error {
	u.Email = strings.TrimSpace(strings.ToLower(u.Email))
	u.Phone = strings.TrimSpace(u.Phone)
	u.Username = strings.TrimSpace(u.Username)
	return nil
}

// CreateUserRequest is used by registration.
type CreateUserRequest struct {
	FirstName string `json:"first_name"`
	LastName  string `json:"last_name"`
	Username  string `json:"username"`
	Email     string `json:"email"`
	Phone     string `json:"phone"`
	Password  string `json:"password"`
}
