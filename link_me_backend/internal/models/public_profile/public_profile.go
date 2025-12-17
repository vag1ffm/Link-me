package public_profile

import (
	"time"

	projectModel "link-me-backend/internal/models/project"
	techStackModel "link-me-backend/internal/models/tech_stack"
)

// PublicLink mirrors link.Link but without omitempty, so fields are stable in JSON.
type PublicLink struct {
	ID           int64     `json:"link_id"`
	UserID       int64     `json:"user_id"`
	Title        string    `json:"title"`
	URL          string    `json:"url"`
	Icon         *string   `json:"icon"`
	ThumbnailURL *string   `json:"thumbnail_url"`
	Position     int       `json:"position"`
	IsActive     bool      `json:"is_active"`
	CreatedAt    time.Time `json:"created_at"`
	UpdatedAt    time.Time `json:"updated_at"`
}

// PublicProject mirrors project.Project but without omitempty, so fields are stable in JSON.
type PublicProject struct {
	ID           int64                      `json:"project_id"`
	UserID       int64                      `json:"user_id"`
	Title        string                     `json:"title"`
	Description  *string                    `json:"description"`
	URL          *string                    `json:"url"`
	ThumbnailURL *string                    `json:"thumbnail_url"`
	Tags         *string                    `json:"tags"`
	Role         *string                    `json:"role"`
	Status       projectModel.ProjectStatus `json:"status"`
	StartDate    *time.Time                 `json:"start_date"`
	EndDate      *time.Time                 `json:"end_date"`
	Position     int                        `json:"position"`
	IsActive     bool                       `json:"is_active"`
	CreatedAt    time.Time                  `json:"created_at"`
	UpdatedAt    time.Time                  `json:"updated_at"`
}

// PublicTechCategory mirrors tech_stack.TechCategory but always includes technologies.
type PublicTechCategory struct {
	ID           int64                       `json:"category_id"`
	UserID       int64                       `json:"user_id"`
	Name         string                      `json:"name"`
	Icon         string                      `json:"icon"`
	Position     int                         `json:"position"`
	Technologies []techStackModel.Technology `json:"technologies"`
	CreatedAt    time.Time                   `json:"created_at"`
	UpdatedAt    time.Time                   `json:"updated_at"`
}

// PublicProfile represents the public-facing user profile
type PublicProfile struct {
	UserID    int64                `json:"user_id"`
	ProfileID *int64               `json:"profile_id"`
	Username  string               `json:"username"`
	FirstName string               `json:"first_name"`
	LastName  string               `json:"last_name"`
	Title     *string              `json:"title,omitempty"`
	Bio       *string              `json:"bio,omitempty"`
	AvatarURL *string              `json:"avatar_url,omitempty"`
	Theme     *string              `json:"theme,omitempty"`
	Links     []PublicLink         `json:"links"`
	Projects  []PublicProject      `json:"projects"`
	TechStack []PublicTechCategory `json:"tech_stack"`
}
