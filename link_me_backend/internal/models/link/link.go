package link

import (
	"time"
)

type Link struct {
	ID           int64     `json:"link_id" db:"link_id"`
	UserID       int64     `json:"user_id" db:"user_id"`
	Title        string    `json:"title" db:"title"`
	URL          string    `json:"url" db:"url"`
	Icon         *string   `json:"icon,omitempty" db:"icon"`                   // Lucide icon name (e.g., "Twitter", "Instagram")
	ThumbnailURL *string   `json:"thumbnail_url,omitempty" db:"thumbnail_url"` // Custom image
	Position     int       `json:"position" db:"position"`
	IsActive     bool      `json:"is_active" db:"is_active"`
	CreatedAt    time.Time `json:"created_at" db:"created_at"`
	UpdatedAt    time.Time `json:"updated_at" db:"updated_at"`
}

// CreateLinkRequest is the request payload for creating a link
type CreateLinkRequest struct {
	Title        string  `json:"title" validate:"required,max=100"`
	URL          string  `json:"url" validate:"required,url"`
	Icon         *string `json:"icon,omitempty"`
	ThumbnailURL *string `json:"thumbnail_url,omitempty"`
}

// UpdateLinkRequest is the request payload for updating a link
type UpdateLinkRequest struct {
	Title        *string `json:"title,omitempty" validate:"omitempty,max=100"`
	URL          *string `json:"url,omitempty" validate:"omitempty,url"`
	Icon         *string `json:"icon,omitempty"`
	ThumbnailURL *string `json:"thumbnail_url,omitempty"`
	IsActive     *bool   `json:"is_active,omitempty"`
}

// ReorderRequest is the request payload for reordering links
type ReorderRequest struct {
	LinkIDs []int64 `json:"link_ids" validate:"required,min=1"`
}

// ToggleRequest is the request payload for toggling link active state
type ToggleRequest struct {
	IsActive bool `json:"is_active"`
}
