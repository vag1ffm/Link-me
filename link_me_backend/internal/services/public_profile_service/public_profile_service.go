package public_profile_service

import (
	"context"
	"errors"

	linkRepo "link-me-backend/internal/repository/link"
	projectRepo "link-me-backend/internal/repository/project"
	techStackRepo "link-me-backend/internal/repository/tech_stack"
	userRepo "link-me-backend/internal/repository/user"

	publicProfileModel "link-me-backend/internal/models/public_profile"
)

var ErrUserNotFound = errors.New("user not found")

type PublicProfileService struct {
	userRepo      *userRepo.UserRepository
	linkRepo      *linkRepo.LinkRepository
	projectRepo   *projectRepo.ProjectRepository
	techStackRepo *techStackRepo.TechStackRepository
}

func NewPublicProfileService(
	userRepo *userRepo.UserRepository,
	linkRepo *linkRepo.LinkRepository,
	projectRepo *projectRepo.ProjectRepository,
	techStackRepo *techStackRepo.TechStackRepository,
) *PublicProfileService {
	return &PublicProfileService{
		userRepo:      userRepo,
		linkRepo:      linkRepo,
		projectRepo:   projectRepo,
		techStackRepo: techStackRepo,
	}
}

// GetPublicProfile returns the public profile for a username
func (s *PublicProfileService) GetPublicProfile(ctx context.Context, username string) (*publicProfileModel.PublicProfile, error) {
	// Get user by username
	user, err := s.userRepo.GetByUsername(username)
	if err != nil {
		return nil, err
	}
	if user == nil {
		return nil, ErrUserNotFound
	}

	// Get active links
	links, err := s.linkRepo.GetActiveByUserID(ctx, user.UserID)
	if err != nil {
		return nil, err
	}

	// Get active projects
	projects, err := s.projectRepo.GetActiveByUserID(ctx, user.UserID)
	if err != nil {
		return nil, err
	}

	// Get tech stack (all categories with technologies)
	techStack, err := s.techStackRepo.GetCategoriesByUserID(ctx, user.UserID)
	if err != nil {
		return nil, err
	}

	return &publicProfileModel.PublicProfile{
		Username:  user.Username,
		FirstName: user.FirstName,
		LastName:  user.LastName,
		AvatarURL: user.AvatarURL,
		Links:     links,
		Projects:  projects,
		TechStack: techStack,
	}, nil
}

