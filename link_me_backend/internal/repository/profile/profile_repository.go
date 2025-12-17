package profile

import (
	"context"
	"database/sql"
	"errors"

	profileModel "link-me-backend/internal/models/profile"
)

type ProfileRepository struct {
	db *sql.DB
}

func NewProfileRepository(db *sql.DB) *ProfileRepository {
	return &ProfileRepository{db: db}
}

type execer interface {
	ExecContext(ctx context.Context, query string, args ...any) (sql.Result, error)
	QueryRowContext(ctx context.Context, query string, args ...any) *sql.Row
}

// Create creates a new profile for user
func (r *ProfileRepository) Create(ctx context.Context, userID int64) (*profileModel.Profile, error) {
	return r.createWith(ctx, r.db, userID)
}

// CreateTx creates a new profile within transaction
func (r *ProfileRepository) CreateTx(ctx context.Context, tx *sql.Tx, userID int64) (*profileModel.Profile, error) {
	return r.createWith(ctx, tx, userID)
}

func (r *ProfileRepository) createWith(ctx context.Context, q execer, userID int64) (*profileModel.Profile, error) {
	query := `
		INSERT INTO profiles (user_id, theme, created_at, updated_at)
		VALUES ($1, 'default', CURRENT_TIMESTAMP, CURRENT_TIMESTAMP)
		RETURNING profile_id, user_id, title, bio, avatar_url, theme, created_at, updated_at
	`

	var p profileModel.Profile
	err := q.QueryRowContext(ctx, query, userID).Scan(
		&p.ID,
		&p.UserID,
		&p.Title,
		&p.Bio,
		&p.AvatarURL,
		&p.Theme,
		&p.CreatedAt,
		&p.UpdatedAt,
	)
	if err != nil {
		return nil, err
	}
	return &p, nil
}

// GetByUserID retrieves profile by user ID
func (r *ProfileRepository) GetByUserID(ctx context.Context, userID int64) (*profileModel.Profile, error) {
	query := `
		SELECT profile_id, user_id, title, bio, avatar_url, theme, created_at, updated_at
		FROM profiles
		WHERE user_id = $1
	`

	var p profileModel.Profile
	err := r.db.QueryRowContext(ctx, query, userID).Scan(
		&p.ID,
		&p.UserID,
		&p.Title,
		&p.Bio,
		&p.AvatarURL,
		&p.Theme,
		&p.CreatedAt,
		&p.UpdatedAt,
	)
	if err != nil {
		if errors.Is(err, sql.ErrNoRows) {
			return nil, nil
		}
		return nil, err
	}
	return &p, nil
}

// Update updates profile fields
func (r *ProfileRepository) Update(ctx context.Context, userID int64, req *profileModel.UpdateProfileRequest) (*profileModel.Profile, error) {
	query := `
		UPDATE profiles 
		SET title = COALESCE($1, title),
		    bio = COALESCE($2, bio),
		    avatar_url = COALESCE($3, avatar_url),
		    theme = COALESCE($4, theme),
		    updated_at = CURRENT_TIMESTAMP
		WHERE user_id = $5
		RETURNING profile_id, user_id, title, bio, avatar_url, theme, created_at, updated_at
	`

	var p profileModel.Profile
	err := r.db.QueryRowContext(ctx, query,
		req.Title,
		req.Bio,
		req.AvatarURL,
		req.Theme,
		userID,
	).Scan(
		&p.ID,
		&p.UserID,
		&p.Title,
		&p.Bio,
		&p.AvatarURL,
		&p.Theme,
		&p.CreatedAt,
		&p.UpdatedAt,
	)
	if err != nil {
		if errors.Is(err, sql.ErrNoRows) {
			return nil, nil
		}
		return nil, err
	}
	return &p, nil
}
