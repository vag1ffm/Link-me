package auth

import "time"

type AccessToken struct {
	ID                    int64     `json:"access_token_id" db:"access_token_id"`
	Email                 string    `json:"email" db:"email"`
	AccessTokenHash       string    `json:"-" db:"access_token_hash"`
	RefreshTokenHash      string    `json:"-" db:"refresh_token_hash"`
	AccessTokenExpiresAt  time.Time `json:"access_token_expires_at" db:"access_token_expires_at"`
	RefreshTokenExpiresAt time.Time `json:"refresh_token_expires_at" db:"refresh_token_expires_at"`

	Domain *string `json:"domain,omitempty" db:"domain"`

	// В БД храним хэш (если надо), наружу отдаём RAW. NULL допустим.
	StorageTokenAccess *string `json:"storage_token_access,omitempty" db:"storage_token_access"`
}

func (AccessToken) TableName() string {
	return "access_token"
}
