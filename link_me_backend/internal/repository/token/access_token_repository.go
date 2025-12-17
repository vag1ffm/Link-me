package token

import (
	"context"
	"database/sql"
	"errors"

	authModel "link-me-backend/internal/models/auth"
)

type execer interface {
	ExecContext(ctx context.Context, query string, args ...any) (sql.Result, error)
	QueryRowContext(ctx context.Context, query string, args ...any) *sql.Row
}

type AccessTokenRepository struct {
	db *sql.DB
}

func NewAccessTokenRepository(db *sql.DB) *AccessTokenRepository {
	return &AccessTokenRepository{db: db}
}

func (r *AccessTokenRepository) Create(ctx context.Context, t *authModel.AccessToken) error {
	return r.createWith(ctx, r.db, t)
}

func (r *AccessTokenRepository) CreateTx(ctx context.Context, tx *sql.Tx, t *authModel.AccessToken) error {
	return r.createWith(ctx, tx, t)
}

func (r *AccessTokenRepository) createWith(ctx context.Context, q execer, t *authModel.AccessToken) error {
	const stmt = `
		INSERT INTO access_token (
			email,
			access_token_hash,
			refresh_token_hash,
			access_token_expires_at,
			refresh_token_expires_at,
			domain,
			storage_token_access
		)
		VALUES ($1,$2,$3,$4,$5,$6,$7)
		RETURNING access_token_id
	`
	return q.QueryRowContext(
		ctx,
		stmt,
		t.Email,
		t.AccessTokenHash,
		t.RefreshTokenHash,
		t.AccessTokenExpiresAt,
		t.RefreshTokenExpiresAt,
		t.Domain,
		t.StorageTokenAccess,
	).Scan(&t.ID)
}

func (r *AccessTokenRepository) GetEmailByRefreshHash(ctx context.Context, refreshHash string) (string, error) {
	const q = `
		SELECT email
		FROM access_token
		WHERE refresh_token_hash = $1
		  AND refresh_token_expires_at > NOW()
		ORDER BY access_token_id DESC
		LIMIT 1
	`
	var email string
	err := r.db.QueryRowContext(ctx, q, refreshHash).Scan(&email)
	if err != nil {
		if errors.Is(err, sql.ErrNoRows) {
			return "", nil
		}
		return "", err
	}
	return email, nil
}

func (r *AccessTokenRepository) DeleteByEmail(ctx context.Context, email string) error {
	_, err := r.db.ExecContext(ctx, `DELETE FROM access_token WHERE email = $1`, email)
	return err
}

func (r *AccessTokenRepository) DeleteByEmailTx(ctx context.Context, tx *sql.Tx, email string) error {
	_, err := tx.ExecContext(ctx, `DELETE FROM access_token WHERE email = $1`, email)
	return err
}
