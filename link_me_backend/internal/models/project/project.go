package project

import (
	"time"
)

// ProjectStatus represents the status of a project
type ProjectStatus string

const (
	StatusInProgress ProjectStatus = "in_progress"
	StatusCompleted  ProjectStatus = "completed"
	StatusOnHold     ProjectStatus = "on_hold"
)

// Project represents a portfolio project
type Project struct {
	ID           int64          `json:"project_id" db:"project_id"`
	UserID       int64          `json:"user_id" db:"user_id"`
	Title        string         `json:"title" db:"title"`
	Description  *string        `json:"description,omitempty" db:"description"`
	URL          *string        `json:"url,omitempty" db:"url"`
	ThumbnailURL *string        `json:"thumbnail_url,omitempty" db:"thumbnail_url"` // Base64 image
	Tags         *string        `json:"tags,omitempty" db:"tags"`                   // Comma-separated tags
	Role         *string        `json:"role,omitempty" db:"role"`                   // User's role in project
	Status       ProjectStatus  `json:"status" db:"status"`
	StartDate    *time.Time     `json:"start_date,omitempty" db:"start_date"`
	EndDate      *time.Time     `json:"end_date,omitempty" db:"end_date"`
	Position     int            `json:"position" db:"position"`
	IsActive     bool           `json:"is_active" db:"is_active"`
	CreatedAt    time.Time      `json:"created_at" db:"created_at"`
	UpdatedAt    time.Time      `json:"updated_at" db:"updated_at"`
}

// CreateProjectRequest is the request payload for creating a project
type CreateProjectRequest struct {
	Title        string  `json:"title" validate:"required,max=100"`
	Description  *string `json:"description,omitempty"`
	URL          *string `json:"url,omitempty" validate:"omitempty,url"`
	ThumbnailURL *string `json:"thumbnail_url,omitempty"`
	Tags         *string `json:"tags,omitempty"`
	Role         *string `json:"role,omitempty" validate:"omitempty,max=100"`
	Status       *string `json:"status,omitempty"`
	StartDate    *string `json:"start_date,omitempty"` // ISO format
	EndDate      *string `json:"end_date,omitempty"`   // ISO format
}

// UpdateProjectRequest is the request payload for updating a project
type UpdateProjectRequest struct {
	Title        *string `json:"title,omitempty" validate:"omitempty,max=100"`
	Description  *string `json:"description,omitempty"`
	URL          *string `json:"url,omitempty" validate:"omitempty,url"`
	ThumbnailURL *string `json:"thumbnail_url,omitempty"`
	Tags         *string `json:"tags,omitempty"`
	Role         *string `json:"role,omitempty" validate:"omitempty,max=100"`
	Status       *string `json:"status,omitempty"`
	StartDate    *string `json:"start_date,omitempty"`
	EndDate      *string `json:"end_date,omitempty"`
	IsActive     *bool   `json:"is_active,omitempty"`
}

// ReorderRequest is the request payload for reordering projects
type ReorderRequest struct {
	ProjectIDs []int64 `json:"project_ids" validate:"required,min=1"`
}

// ToggleRequest is the request payload for toggling project active state
type ToggleRequest struct {
	IsActive bool `json:"is_active"`
}

