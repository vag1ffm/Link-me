package tech_stack

import (
	"time"
)

// TechCategory represents a user's tech stack category
type TechCategory struct {
	ID           int64        `json:"category_id" db:"category_id"`
	UserID       int64        `json:"user_id" db:"user_id"`
	Name         string       `json:"name" db:"name"`
	Icon         string       `json:"icon" db:"icon"` // Lucide icon name (e.g., "Code", "Server", "Palette")
	Position     int          `json:"position" db:"position"`
	Technologies []Technology `json:"technologies,omitempty"` // Nested technologies
	CreatedAt    time.Time    `json:"created_at" db:"created_at"`
	UpdatedAt    time.Time    `json:"updated_at" db:"updated_at"`
}

// Technology represents a technology within a category
type Technology struct {
	ID         int64     `json:"tech_id" db:"tech_id"`
	UserID     int64     `json:"user_id" db:"user_id"`
	CategoryID int64     `json:"category_id" db:"category_id"`
	Name       string    `json:"name" db:"name"`
	Position   int       `json:"position" db:"position"`
	CreatedAt  time.Time `json:"created_at" db:"created_at"`
	UpdatedAt  time.Time `json:"updated_at" db:"updated_at"`
}

// CreateCategoryRequest is the request payload for creating a category
type CreateCategoryRequest struct {
	Name string `json:"name" validate:"required,max=50"`
	Icon string `json:"icon" validate:"max=50"` // Defaults to "Code" if empty
}

// UpdateCategoryRequest is the request payload for updating a category
type UpdateCategoryRequest struct {
	Name *string `json:"name,omitempty" validate:"omitempty,max=50"`
	Icon *string `json:"icon,omitempty" validate:"omitempty,max=50"`
}

// ReorderCategoriesRequest is the request payload for reordering categories
type ReorderCategoriesRequest struct {
	CategoryIDs []int64 `json:"category_ids" validate:"required,min=1"`
}

// CreateTechnologyRequest is the request payload for creating a technology
type CreateTechnologyRequest struct {
	CategoryID int64  `json:"category_id" validate:"required"`
	Name       string `json:"name" validate:"required,max=100"`
}

// ReorderTechnologiesRequest is the request payload for reordering technologies within a category
type ReorderTechnologiesRequest struct {
	CategoryID int64   `json:"category_id" validate:"required"`
	TechIDs    []int64 `json:"tech_ids" validate:"required,min=1"`
}

// TechStackResponse is the response for getting full tech stack
type TechStackResponse struct {
	Categories []TechCategory `json:"categories"`
	TechCount  int            `json:"tech_count"` // Total technologies count
	TechLimit  int            `json:"tech_limit"` // -1 means unlimited
}

