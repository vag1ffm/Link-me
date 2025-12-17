package auth

import (
	"context"
	"database/sql"
	"errors"
	"time"
)

type UserLogin struct {
	ID             int64      `db:"user_login_id"`
	Email          string     `db:"email"`
	PasswordHash   string     `db:"password_hash"`
	FailedAttempts int        `db:"failed_attempts"`
	IsActive       bool       `db:"is_active"`
	UserID         int64      `db:"user_id"`
	LastLogin      *time.Time `db:"last_login"`
	CreatedAt      *time.Time `db:"created_at"`
}

type execer interface {
	ExecContext(ctx context.Context, query string, args ...any) (sql.Result, error)
	QueryRowContext(ctx context.Context, query string, args ...any) *sql.Row
}

type UserLoginRepository struct {
	db *sql.DB
}

func NewUserLoginRepository(db *sql.DB) *UserLoginRepository {
	return &UserLoginRepository{db: db}
}

func (r *UserLoginRepository) Create(ctx context.Context, email, passwordHash string, userID int64) (*UserLogin, error) {
	return r.createWith(ctx, r.db, email, passwordHash, userID)
}

func (r *UserLoginRepository) CreateTx(ctx context.Context, tx *sql.Tx, email, passwordHash string, userID int64) (*UserLogin, error) {
	return r.createWith(ctx, tx, email, passwordHash, userID)
}

func (r *UserLoginRepository) createWith(ctx context.Context, q execer, email, passwordHash string, userID int64) (*UserLogin, error) {
	const stmt = `
		INSERT INTO user_login (email, password_hash, failed_attempts, is_active, user_id, created_at)
		VALUES ($1, $2, 0, true, $3, CURRENT_TIMESTAMP)
		RETURNING user_login_id, email, password_hash, failed_attempts, is_active, user_id, last_login, created_at
	`

	var ul UserLogin
	err := q.QueryRowContext(ctx, stmt, email, passwordHash, userID).Scan(
		&ul.ID,
		&ul.Email,
		&ul.PasswordHash,
		&ul.FailedAttempts,
		&ul.IsActive,
		&ul.UserID,
		&ul.LastLogin,
		&ul.CreatedAt,
	)
	if err != nil {
		return nil, err
	}
	return &ul, nil
}

func (r *UserLoginRepository) GetByEmail(ctx context.Context, email string) (*UserLogin, error) {
	const stmt = `
		SELECT user_login_id, email, password_hash, failed_attempts, is_active, user_id, last_login, created_at
		FROM user_login
		WHERE email = $1
	`

	var ul UserLogin
	err := r.db.QueryRowContext(ctx, stmt, email).Scan(
		&ul.ID,
		&ul.Email,
		&ul.PasswordHash,
		&ul.FailedAttempts,
		&ul.IsActive,
		&ul.UserID,
		&ul.LastLogin,
		&ul.CreatedAt,
	)
	if err != nil {
		if errors.Is(err, sql.ErrNoRows) {
			return nil, nil
		}
		return nil, err
	}
	return &ul, nil
}

func (r *UserLoginRepository) UpdatePasswordHash(ctx context.Context, userLoginID int64, newHash string) error {
	_, err := r.db.ExecContext(ctx, `
		UPDATE user_login
		SET password_hash = $1
		WHERE user_login_id = $2
	`, newHash, userLoginID)
	return err
}

func (r *UserLoginRepository) SetFailedAttempts(ctx context.Context, userLoginID int64, failedAttempts int) error {
	_, err := r.db.ExecContext(ctx, `
		UPDATE user_login
		SET failed_attempts = $1
		WHERE user_login_id = $2
	`, failedAttempts, userLoginID)
	return err
}

func (r *UserLoginRepository) TouchLastLogin(ctx context.Context, userLoginID int64) error {
	_, err := r.db.ExecContext(ctx, `
		UPDATE user_login
		SET last_login = CURRENT_TIMESTAMP
		WHERE user_login_id = $1
	`, userLoginID)
	return err
}
