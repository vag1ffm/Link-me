package tech_stack

import (
	"context"
	"database/sql"
	"errors"
	"fmt"

	techStackModel "link-me-backend/internal/models/tech_stack"
)

type TechStackRepository struct {
	db *sql.DB
}

func NewTechStackRepository(db *sql.DB) *TechStackRepository {
	return &TechStackRepository{db: db}
}

// ==================== CATEGORIES ====================

// GetCategoriesByUserID returns all categories for a user with their technologies
func (r *TechStackRepository) GetCategoriesByUserID(ctx context.Context, userID int64) ([]techStackModel.TechCategory, error) {
	query := `
		SELECT category_id, user_id, name, icon, position, created_at, updated_at
		FROM user_tech_categories
		WHERE user_id = $1
		ORDER BY position ASC
	`

	rows, err := r.db.QueryContext(ctx, query, userID)
	if err != nil {
		return nil, err
	}
	defer rows.Close()

	var categories []techStackModel.TechCategory
	for rows.Next() {
		var c techStackModel.TechCategory
		err := rows.Scan(
			&c.ID,
			&c.UserID,
			&c.Name,
			&c.Icon,
			&c.Position,
			&c.CreatedAt,
			&c.UpdatedAt,
		)
		if err != nil {
			return nil, err
		}
		categories = append(categories, c)
	}

	if err := rows.Err(); err != nil {
		return nil, err
	}

	// Load technologies for each category
	for i := range categories {
		techs, err := r.GetTechnologiesByCategoryID(ctx, categories[i].ID)
		if err != nil {
			return nil, err
		}
		categories[i].Technologies = techs
	}

	return categories, nil
}

// GetCategoryByID returns a category by ID
func (r *TechStackRepository) GetCategoryByID(ctx context.Context, categoryID int64) (*techStackModel.TechCategory, error) {
	query := `
		SELECT category_id, user_id, name, icon, position, created_at, updated_at
		FROM user_tech_categories
		WHERE category_id = $1
	`

	var c techStackModel.TechCategory
	err := r.db.QueryRowContext(ctx, query, categoryID).Scan(
		&c.ID,
		&c.UserID,
		&c.Name,
		&c.Icon,
		&c.Position,
		&c.CreatedAt,
		&c.UpdatedAt,
	)
	if err != nil {
		if errors.Is(err, sql.ErrNoRows) {
			return nil, nil
		}
		return nil, err
	}

	// Load technologies
	techs, err := r.GetTechnologiesByCategoryID(ctx, c.ID)
	if err != nil {
		return nil, err
	}
	c.Technologies = techs

	return &c, nil
}

// CreateCategory creates a new category
func (r *TechStackRepository) CreateCategory(ctx context.Context, userID int64, req *techStackModel.CreateCategoryRequest) (*techStackModel.TechCategory, error) {
	// Get the next position
	var maxPosition sql.NullInt64
	err := r.db.QueryRowContext(ctx, `SELECT MAX(position) FROM user_tech_categories WHERE user_id = $1`, userID).Scan(&maxPosition)
	if err != nil {
		return nil, err
	}

	nextPosition := 0
	if maxPosition.Valid {
		nextPosition = int(maxPosition.Int64) + 1
	}

	icon := req.Icon
	if icon == "" {
		icon = "Code"
	}

	query := `
		INSERT INTO user_tech_categories (user_id, name, icon, position, created_at, updated_at)
		VALUES ($1, $2, $3, $4, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP)
		RETURNING category_id, user_id, name, icon, position, created_at, updated_at
	`

	var c techStackModel.TechCategory
	err = r.db.QueryRowContext(ctx, query,
		userID,
		req.Name,
		icon,
		nextPosition,
	).Scan(
		&c.ID,
		&c.UserID,
		&c.Name,
		&c.Icon,
		&c.Position,
		&c.CreatedAt,
		&c.UpdatedAt,
	)
	if err != nil {
		return nil, err
	}

	c.Technologies = []techStackModel.Technology{}
	return &c, nil
}

// UpdateCategory updates a category
func (r *TechStackRepository) UpdateCategory(ctx context.Context, categoryID int64, req *techStackModel.UpdateCategoryRequest) (*techStackModel.TechCategory, error) {
	query := `
		UPDATE user_tech_categories 
		SET name = COALESCE($1, name),
		    icon = COALESCE($2, icon),
		    updated_at = CURRENT_TIMESTAMP
		WHERE category_id = $3
		RETURNING category_id, user_id, name, icon, position, created_at, updated_at
	`

	var c techStackModel.TechCategory
	err := r.db.QueryRowContext(ctx, query,
		req.Name,
		req.Icon,
		categoryID,
	).Scan(
		&c.ID,
		&c.UserID,
		&c.Name,
		&c.Icon,
		&c.Position,
		&c.CreatedAt,
		&c.UpdatedAt,
	)
	if err != nil {
		if errors.Is(err, sql.ErrNoRows) {
			return nil, nil
		}
		return nil, err
	}

	// Load technologies
	techs, err := r.GetTechnologiesByCategoryID(ctx, c.ID)
	if err != nil {
		return nil, err
	}
	c.Technologies = techs

	return &c, nil
}

// DeleteCategory deletes a category (cascades to technologies)
func (r *TechStackRepository) DeleteCategory(ctx context.Context, categoryID int64) error {
	query := `DELETE FROM user_tech_categories WHERE category_id = $1`
	result, err := r.db.ExecContext(ctx, query, categoryID)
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

// ReorderCategories updates the positions of categories
func (r *TechStackRepository) ReorderCategories(ctx context.Context, userID int64, categoryIDs []int64) error {
	tx, err := r.db.BeginTx(ctx, nil)
	if err != nil {
		return err
	}
	defer tx.Rollback()

	for position, categoryID := range categoryIDs {
		query := `UPDATE user_tech_categories SET position = $1, updated_at = CURRENT_TIMESTAMP WHERE category_id = $2 AND user_id = $3`
		result, err := tx.ExecContext(ctx, query, position, categoryID, userID)
		if err != nil {
			return err
		}

		rowsAffected, err := result.RowsAffected()
		if err != nil {
			return err
		}

		if rowsAffected == 0 {
			return fmt.Errorf("category %d not found or doesn't belong to user", categoryID)
		}
	}

	return tx.Commit()
}

// ==================== TECHNOLOGIES ====================

// GetTechnologiesByCategoryID returns all technologies for a category
func (r *TechStackRepository) GetTechnologiesByCategoryID(ctx context.Context, categoryID int64) ([]techStackModel.Technology, error) {
	query := `
		SELECT tech_id, user_id, category_id, name, position, created_at, updated_at
		FROM user_technologies
		WHERE category_id = $1
		ORDER BY position ASC
	`

	rows, err := r.db.QueryContext(ctx, query, categoryID)
	if err != nil {
		return nil, err
	}
	defer rows.Close()

	var technologies []techStackModel.Technology
	for rows.Next() {
		var t techStackModel.Technology
		err := rows.Scan(
			&t.ID,
			&t.UserID,
			&t.CategoryID,
			&t.Name,
			&t.Position,
			&t.CreatedAt,
			&t.UpdatedAt,
		)
		if err != nil {
			return nil, err
		}
		technologies = append(technologies, t)
	}

	if err := rows.Err(); err != nil {
		return nil, err
	}

	if technologies == nil {
		return []techStackModel.Technology{}, nil
	}

	return technologies, nil
}

// GetTechnologyByID returns a technology by ID
func (r *TechStackRepository) GetTechnologyByID(ctx context.Context, techID int64) (*techStackModel.Technology, error) {
	query := `
		SELECT tech_id, user_id, category_id, name, position, created_at, updated_at
		FROM user_technologies
		WHERE tech_id = $1
	`

	var t techStackModel.Technology
	err := r.db.QueryRowContext(ctx, query, techID).Scan(
		&t.ID,
		&t.UserID,
		&t.CategoryID,
		&t.Name,
		&t.Position,
		&t.CreatedAt,
		&t.UpdatedAt,
	)
	if err != nil {
		if errors.Is(err, sql.ErrNoRows) {
			return nil, nil
		}
		return nil, err
	}
	return &t, nil
}

// CountTechnologiesByUserID returns the count of technologies for a user
func (r *TechStackRepository) CountTechnologiesByUserID(ctx context.Context, userID int64) (int, error) {
	query := `SELECT COUNT(*) FROM user_technologies WHERE user_id = $1`
	var count int
	err := r.db.QueryRowContext(ctx, query, userID).Scan(&count)
	return count, err
}

// CreateTechnology creates a new technology
func (r *TechStackRepository) CreateTechnology(ctx context.Context, userID int64, req *techStackModel.CreateTechnologyRequest) (*techStackModel.Technology, error) {
	// Get the next position within the category
	var maxPosition sql.NullInt64
	err := r.db.QueryRowContext(ctx, `SELECT MAX(position) FROM user_technologies WHERE category_id = $1`, req.CategoryID).Scan(&maxPosition)
	if err != nil {
		return nil, err
	}

	nextPosition := 0
	if maxPosition.Valid {
		nextPosition = int(maxPosition.Int64) + 1
	}

	query := `
		INSERT INTO user_technologies (user_id, category_id, name, position, created_at, updated_at)
		VALUES ($1, $2, $3, $4, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP)
		RETURNING tech_id, user_id, category_id, name, position, created_at, updated_at
	`

	var t techStackModel.Technology
	err = r.db.QueryRowContext(ctx, query,
		userID,
		req.CategoryID,
		req.Name,
		nextPosition,
	).Scan(
		&t.ID,
		&t.UserID,
		&t.CategoryID,
		&t.Name,
		&t.Position,
		&t.CreatedAt,
		&t.UpdatedAt,
	)
	if err != nil {
		return nil, err
	}

	return &t, nil
}

// DeleteTechnology deletes a technology
func (r *TechStackRepository) DeleteTechnology(ctx context.Context, techID int64) error {
	query := `DELETE FROM user_technologies WHERE tech_id = $1`
	result, err := r.db.ExecContext(ctx, query, techID)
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

// ReorderTechnologies updates the positions of technologies within a category
func (r *TechStackRepository) ReorderTechnologies(ctx context.Context, userID int64, categoryID int64, techIDs []int64) error {
	tx, err := r.db.BeginTx(ctx, nil)
	if err != nil {
		return err
	}
	defer tx.Rollback()

	for position, techID := range techIDs {
		query := `UPDATE user_technologies SET position = $1, updated_at = CURRENT_TIMESTAMP WHERE tech_id = $2 AND user_id = $3 AND category_id = $4`
		result, err := tx.ExecContext(ctx, query, position, techID, userID, categoryID)
		if err != nil {
			return err
		}

		rowsAffected, err := result.RowsAffected()
		if err != nil {
			return err
		}

		if rowsAffected == 0 {
			return fmt.Errorf("technology %d not found or doesn't belong to user/category", techID)
		}
	}

	return tx.Commit()
}

