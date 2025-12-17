package public_profile

import (
	linkModel "link-me-backend/internal/models/link"
	projectModel "link-me-backend/internal/models/project"
	techStackModel "link-me-backend/internal/models/tech_stack"
)

// PublicProfile represents the public-facing user profile
type PublicProfile struct {
	Username  string                        `json:"username"`
	FirstName string                        `json:"first_name"`
	LastName  string                        `json:"last_name"`
	AvatarURL *string                       `json:"avatar_url,omitempty"`
	Links     []linkModel.Link              `json:"links"`
	Projects  []projectModel.Project        `json:"projects"`
	TechStack []techStackModel.TechCategory `json:"tech_stack"`
}
