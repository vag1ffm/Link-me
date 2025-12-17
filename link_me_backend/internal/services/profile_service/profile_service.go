package profile_service

import (
	"link-me-backend/internal/repository/profile"
)

type ProfileService struct {
	profileRepo *profile.ProfileRepository
}

func NewProfileService(profileRepo *profile.ProfileRepository) *ProfileService {
	return &ProfileService{profileRepo: profileRepo}
}

// TODO: Implement profile service methods
// - GetProfile
// - UpdateProfile
// - GetPublicProfile

