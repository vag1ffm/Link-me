package project

import (
	"context"
	"database/sql"
	"errors"
	"fmt"
	"time"

	projectModel "link-me-backend/internal/models/project"
)

type ProjectRepository struct {
	db *sql.DB
}

func NewProjectRepository(db *sql.DB) *ProjectRepository {
	return &ProjectRepository{db: db}
}

// GetByID returns a project by ID
func (r *ProjectRepository) GetByID(ctx context.Context, projectID int64) (*projectModel.Project, error) {
	query := `
		SELECT project_id, user_id, title, description, url, thumbnail_url, tags, role, status, 
		       start_date, end_date, position, is_active, created_at, updated_at
		FROM projects
		WHERE project_id = $1
	`

	var p projectModel.Project
	err := r.db.QueryRowContext(ctx, query, projectID).Scan(
		&p.ID,
		&p.UserID,
		&p.Title,
		&p.Description,
		&p.URL,
		&p.ThumbnailURL,
		&p.Tags,
		&p.Role,
		&p.Status,
		&p.StartDate,
		&p.EndDate,
		&p.Position,
		&p.IsActive,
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

// GetByUserID returns all projects for a user ordered by position
func (r *ProjectRepository) GetByUserID(ctx context.Context, userID int64) ([]projectModel.Project, error) {
	query := `
		SELECT project_id, user_id, title, description, url, thumbnail_url, tags, role, status,
		       start_date, end_date, position, is_active, created_at, updated_at
		FROM projects
		WHERE user_id = $1
		ORDER BY position ASC
	`

	rows, err := r.db.QueryContext(ctx, query, userID)
	if err != nil {
		return nil, err
	}
	defer rows.Close()

	var projects []projectModel.Project
	for rows.Next() {
		var p projectModel.Project
		err := rows.Scan(
			&p.ID,
			&p.UserID,
			&p.Title,
			&p.Description,
			&p.URL,
			&p.ThumbnailURL,
			&p.Tags,
			&p.Role,
			&p.Status,
			&p.StartDate,
			&p.EndDate,
			&p.Position,
			&p.IsActive,
			&p.CreatedAt,
			&p.UpdatedAt,
		)
		if err != nil {
			return nil, err
		}
		projects = append(projects, p)
	}

	if err := rows.Err(); err != nil {
		return nil, err
	}

	return projects, nil
}

// GetActiveByUserID returns only active projects for a user (for public profile)
func (r *ProjectRepository) GetActiveByUserID(ctx context.Context, userID int64) ([]projectModel.Project, error) {
	query := `
		SELECT project_id, user_id, title, description, url, thumbnail_url, tags, role, status,
		       start_date, end_date, position, is_active, created_at, updated_at
		FROM projects
		WHERE user_id = $1 AND is_active = true
		ORDER BY position ASC
	`

	rows, err := r.db.QueryContext(ctx, query, userID)
	if err != nil {
		return nil, err
	}
	defer rows.Close()

	var projects []projectModel.Project
	for rows.Next() {
		var p projectModel.Project
		err := rows.Scan(
			&p.ID,
			&p.UserID,
			&p.Title,
			&p.Description,
			&p.URL,
			&p.ThumbnailURL,
			&p.Tags,
			&p.Role,
			&p.Status,
			&p.StartDate,
			&p.EndDate,
			&p.Position,
			&p.IsActive,
			&p.CreatedAt,
			&p.UpdatedAt,
		)
		if err != nil {
			return nil, err
		}
		projects = append(projects, p)
	}

	if err := rows.Err(); err != nil {
		return nil, err
	}

	return projects, nil
}

// CountByUserID returns the count of projects for a user
func (r *ProjectRepository) CountByUserID(ctx context.Context, userID int64) (int, error) {
	query := `SELECT COUNT(*) FROM projects WHERE user_id = $1`
	var count int
	err := r.db.QueryRowContext(ctx, query, userID).Scan(&count)
	return count, err
}

// Create creates a new project
func (r *ProjectRepository) Create(ctx context.Context, userID int64, req *projectModel.CreateProjectRequest) (*projectModel.Project, error) {
	// Get the next position
	var maxPosition sql.NullInt64
	err := r.db.QueryRowContext(ctx, `SELECT MAX(position) FROM projects WHERE user_id = $1`, userID).Scan(&maxPosition)
	if err != nil {
		return nil, err
	}

	nextPosition := 0
	if maxPosition.Valid {
		nextPosition = int(maxPosition.Int64) + 1
	}

	// Parse dates if provided
	var startDate, endDate *time.Time
	if req.StartDate != nil && *req.StartDate != "" {
		t, err := time.Parse("2006-01-02", *req.StartDate)
		if err == nil {
			startDate = &t
		}
	}
	if req.EndDate != nil && *req.EndDate != "" {
		t, err := time.Parse("2006-01-02", *req.EndDate)
		if err == nil {
			endDate = &t
		}
	}

	// Default status
	status := projectModel.StatusInProgress
	if req.Status != nil {
		status = projectModel.ProjectStatus(*req.Status)
	}

	query := `
		INSERT INTO projects (user_id, title, description, url, thumbnail_url, tags, role, status, 
		                      start_date, end_date, position, is_active, created_at, updated_at)
		VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, true, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP)
		RETURNING project_id, user_id, title, description, url, thumbnail_url, tags, role, status,
		          start_date, end_date, position, is_active, created_at, updated_at
	`

	var p projectModel.Project
	err = r.db.QueryRowContext(ctx, query,
		userID,
		req.Title,
		req.Description,
		req.URL,
		req.ThumbnailURL,
		req.Tags,
		req.Role,
		status,
		startDate,
		endDate,
		nextPosition,
	).Scan(
		&p.ID,
		&p.UserID,
		&p.Title,
		&p.Description,
		&p.URL,
		&p.ThumbnailURL,
		&p.Tags,
		&p.Role,
		&p.Status,
		&p.StartDate,
		&p.EndDate,
		&p.Position,
		&p.IsActive,
		&p.CreatedAt,
		&p.UpdatedAt,
	)
	if err != nil {
		return nil, err
	}

	return &p, nil
}

// Update updates a project
func (r *ProjectRepository) Update(ctx context.Context, projectID int64, req *projectModel.UpdateProjectRequest) (*projectModel.Project, error) {
	// Parse dates if provided
	var startDate, endDate *time.Time
	if req.StartDate != nil && *req.StartDate != "" {
		t, err := time.Parse("2006-01-02", *req.StartDate)
		if err == nil {
			startDate = &t
		}
	}
	if req.EndDate != nil && *req.EndDate != "" {
		t, err := time.Parse("2006-01-02", *req.EndDate)
		if err == nil {
			endDate = &t
		}
	}

	query := `
		UPDATE projects 
		SET title = COALESCE($1, title),
		    description = COALESCE($2, description),
		    url = COALESCE($3, url),
		    thumbnail_url = COALESCE($4, thumbnail_url),
		    tags = COALESCE($5, tags),
		    role = COALESCE($6, role),
		    status = COALESCE($7, status),
		    start_date = COALESCE($8, start_date),
		    end_date = COALESCE($9, end_date),
		    is_active = COALESCE($10, is_active),
		    updated_at = CURRENT_TIMESTAMP
		WHERE project_id = $11
		RETURNING project_id, user_id, title, description, url, thumbnail_url, tags, role, status,
		          start_date, end_date, position, is_active, created_at, updated_at
	`

	var p projectModel.Project
	err := r.db.QueryRowContext(ctx, query,
		req.Title,
		req.Description,
		req.URL,
		req.ThumbnailURL,
		req.Tags,
		req.Role,
		req.Status,
		startDate,
		endDate,
		req.IsActive,
		projectID,
	).Scan(
		&p.ID,
		&p.UserID,
		&p.Title,
		&p.Description,
		&p.URL,
		&p.ThumbnailURL,
		&p.Tags,
		&p.Role,
		&p.Status,
		&p.StartDate,
		&p.EndDate,
		&p.Position,
		&p.IsActive,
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

// Delete deletes a project
func (r *ProjectRepository) Delete(ctx context.Context, projectID int64) error {
	query := `DELETE FROM projects WHERE project_id = $1`
	result, err := r.db.ExecContext(ctx, query, projectID)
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

// Reorder updates the positions of projects
func (r *ProjectRepository) Reorder(ctx context.Context, userID int64, projectIDs []int64) error {
	tx, err := r.db.BeginTx(ctx, nil)
	if err != nil {
		return err
	}
	defer tx.Rollback()

	for position, projectID := range projectIDs {
		query := `UPDATE projects SET position = $1, updated_at = CURRENT_TIMESTAMP WHERE project_id = $2 AND user_id = $3`
		result, err := tx.ExecContext(ctx, query, position, projectID, userID)
		if err != nil {
			return err
		}

		rowsAffected, err := result.RowsAffected()
		if err != nil {
			return err
		}

		if rowsAffected == 0 {
			return fmt.Errorf("project %d not found or doesn't belong to user", projectID)
		}
	}

	return tx.Commit()
}

// ToggleActive toggles the is_active status of a project
func (r *ProjectRepository) ToggleActive(ctx context.Context, projectID int64, isActive bool) (*projectModel.Project, error) {
	query := `
		UPDATE projects 
		SET is_active = $1, updated_at = CURRENT_TIMESTAMP
		WHERE project_id = $2
		RETURNING project_id, user_id, title, description, url, thumbnail_url, tags, role, status,
		          start_date, end_date, position, is_active, created_at, updated_at
	`

	var p projectModel.Project
	err := r.db.QueryRowContext(ctx, query, isActive, projectID).Scan(
		&p.ID,
		&p.UserID,
		&p.Title,
		&p.Description,
		&p.URL,
		&p.ThumbnailURL,
		&p.Tags,
		&p.Role,
		&p.Status,
		&p.StartDate,
		&p.EndDate,
		&p.Position,
		&p.IsActive,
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
