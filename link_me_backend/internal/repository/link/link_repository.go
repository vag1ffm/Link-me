package link

import (
	"context"
	"database/sql"
	"errors"
	"fmt"

	linkModel "link-me-backend/internal/models/link"
)

type LinkRepository struct {
	db *sql.DB
}

func NewLinkRepository(db *sql.DB) *LinkRepository {
	return &LinkRepository{db: db}
}

// GetByID returns a link by ID
func (r *LinkRepository) GetByID(ctx context.Context, linkID int64) (*linkModel.Link, error) {
	query := `
		SELECT link_id, user_id, title, url, icon, thumbnail_url, position, is_active, created_at, updated_at
		FROM links
		WHERE link_id = $1
	`

	var l linkModel.Link
	err := r.db.QueryRowContext(ctx, query, linkID).Scan(
		&l.ID,
		&l.UserID,
		&l.Title,
		&l.URL,
		&l.Icon,
		&l.ThumbnailURL,
		&l.Position,
		&l.IsActive,
		&l.CreatedAt,
		&l.UpdatedAt,
	)
	if err != nil {
		if errors.Is(err, sql.ErrNoRows) {
			return nil, nil
		}
		return nil, err
	}
	return &l, nil
}

// GetByUserID returns all links for a user ordered by position
func (r *LinkRepository) GetByUserID(ctx context.Context, userID int64) ([]linkModel.Link, error) {
	query := `
		SELECT link_id, user_id, title, url, icon, thumbnail_url, position, is_active, created_at, updated_at
		FROM links
		WHERE user_id = $1
		ORDER BY position ASC
	`

	rows, err := r.db.QueryContext(ctx, query, userID)
	if err != nil {
		return nil, err
	}
	defer rows.Close()

	var links []linkModel.Link
	for rows.Next() {
		var l linkModel.Link
		err := rows.Scan(
			&l.ID,
			&l.UserID,
			&l.Title,
			&l.URL,
			&l.Icon,
			&l.ThumbnailURL,
			&l.Position,
			&l.IsActive,
			&l.CreatedAt,
			&l.UpdatedAt,
		)
		if err != nil {
			return nil, err
		}
		links = append(links, l)
	}

	if err := rows.Err(); err != nil {
		return nil, err
	}

	return links, nil
}

// GetActiveByUserID returns only active links for a user (for public profile)
func (r *LinkRepository) GetActiveByUserID(ctx context.Context, userID int64) ([]linkModel.Link, error) {
	query := `
		SELECT link_id, user_id, title, url, icon, thumbnail_url, position, is_active, created_at, updated_at
		FROM links
		WHERE user_id = $1 AND is_active = true
		ORDER BY position ASC
	`

	rows, err := r.db.QueryContext(ctx, query, userID)
	if err != nil {
		return nil, err
	}
	defer rows.Close()

	var links []linkModel.Link
	for rows.Next() {
		var l linkModel.Link
		err := rows.Scan(
			&l.ID,
			&l.UserID,
			&l.Title,
			&l.URL,
			&l.Icon,
			&l.ThumbnailURL,
			&l.Position,
			&l.IsActive,
			&l.CreatedAt,
			&l.UpdatedAt,
		)
		if err != nil {
			return nil, err
		}
		links = append(links, l)
	}

	if err := rows.Err(); err != nil {
		return nil, err
	}

	return links, nil
}

// CountByUserID returns the count of links for a user
func (r *LinkRepository) CountByUserID(ctx context.Context, userID int64) (int, error) {
	query := `SELECT COUNT(*) FROM links WHERE user_id = $1`
	var count int
	err := r.db.QueryRowContext(ctx, query, userID).Scan(&count)
	return count, err
}

// Create creates a new link
func (r *LinkRepository) Create(ctx context.Context, userID int64, req *linkModel.CreateLinkRequest) (*linkModel.Link, error) {
	// Get the next position
	var maxPosition sql.NullInt64
	err := r.db.QueryRowContext(ctx, `SELECT MAX(position) FROM links WHERE user_id = $1`, userID).Scan(&maxPosition)
	if err != nil {
		return nil, err
	}

	nextPosition := 0
	if maxPosition.Valid {
		nextPosition = int(maxPosition.Int64) + 1
	}

	query := `
		INSERT INTO links (user_id, title, url, icon, thumbnail_url, position, is_active, created_at, updated_at)
		VALUES ($1, $2, $3, $4, $5, $6, true, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP)
		RETURNING link_id, user_id, title, url, icon, thumbnail_url, position, is_active, created_at, updated_at
	`

	var l linkModel.Link
	err = r.db.QueryRowContext(ctx, query,
		userID,
		req.Title,
		req.URL,
		req.Icon,
		req.ThumbnailURL,
		nextPosition,
	).Scan(
		&l.ID,
		&l.UserID,
		&l.Title,
		&l.URL,
		&l.Icon,
		&l.ThumbnailURL,
		&l.Position,
		&l.IsActive,
		&l.CreatedAt,
		&l.UpdatedAt,
	)
	if err != nil {
		return nil, err
	}

	return &l, nil
}

// Update updates a link
func (r *LinkRepository) Update(ctx context.Context, linkID int64, req *linkModel.UpdateLinkRequest) (*linkModel.Link, error) {
	query := `
		UPDATE links 
		SET title = COALESCE($1, title),
		    url = COALESCE($2, url),
		    icon = COALESCE($3, icon),
		    thumbnail_url = COALESCE($4, thumbnail_url),
		    is_active = COALESCE($5, is_active),
		    updated_at = CURRENT_TIMESTAMP
		WHERE link_id = $6
		RETURNING link_id, user_id, title, url, icon, thumbnail_url, position, is_active, created_at, updated_at
	`

	var l linkModel.Link
	err := r.db.QueryRowContext(ctx, query,
		req.Title,
		req.URL,
		req.Icon,
		req.ThumbnailURL,
		req.IsActive,
		linkID,
	).Scan(
		&l.ID,
		&l.UserID,
		&l.Title,
		&l.URL,
		&l.Icon,
		&l.ThumbnailURL,
		&l.Position,
		&l.IsActive,
		&l.CreatedAt,
		&l.UpdatedAt,
	)
	if err != nil {
		if errors.Is(err, sql.ErrNoRows) {
			return nil, nil
		}
		return nil, err
	}

	return &l, nil
}

// Delete deletes a link
func (r *LinkRepository) Delete(ctx context.Context, linkID int64) error {
	query := `DELETE FROM links WHERE link_id = $1`
	result, err := r.db.ExecContext(ctx, query, linkID)
	if err != nil {
		return err
	}

	rowsAffected, err := result.RowsAffected()
	if err != nil {
		return err
	}

	if rowsAffected == 0 {
		return sql.ErrNoRows
	}

	return nil
}

// Reorder updates the positions of links
func (r *LinkRepository) Reorder(ctx context.Context, userID int64, linkIDs []int64) error {
	tx, err := r.db.BeginTx(ctx, nil)
	if err != nil {
		return err
	}
	defer tx.Rollback()

	// Update positions based on the order in linkIDs
	for position, linkID := range linkIDs {
		query := `UPDATE links SET position = $1, updated_at = CURRENT_TIMESTAMP WHERE link_id = $2 AND user_id = $3`
		result, err := tx.ExecContext(ctx, query, position, linkID, userID)
		if err != nil {
			return err
		}

		rowsAffected, err := result.RowsAffected()
		if err != nil {
			return err
		}

		if rowsAffected == 0 {
			return fmt.Errorf("link %d not found or doesn't belong to user", linkID)
		}
	}

	return tx.Commit()
}

// ToggleActive toggles the is_active status of a link
func (r *LinkRepository) ToggleActive(ctx context.Context, linkID int64, isActive bool) (*linkModel.Link, error) {
	query := `
		UPDATE links 
		SET is_active = $1, updated_at = CURRENT_TIMESTAMP
		WHERE link_id = $2
		RETURNING link_id, user_id, title, url, icon, thumbnail_url, position, is_active, created_at, updated_at
	`

	var l linkModel.Link
	err := r.db.QueryRowContext(ctx, query, isActive, linkID).Scan(
		&l.ID,
		&l.UserID,
		&l.Title,
		&l.URL,
		&l.Icon,
		&l.ThumbnailURL,
		&l.Position,
		&l.IsActive,
		&l.CreatedAt,
		&l.UpdatedAt,
	)
	if err != nil {
		if errors.Is(err, sql.ErrNoRows) {
			return nil, nil
		}
		return nil, err
	}

	return &l, nil
}
