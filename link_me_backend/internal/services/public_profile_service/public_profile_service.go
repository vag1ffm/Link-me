package public_profile_service

import (
	"context"
	"errors"

	linkRepo "link-me-backend/internal/repository/link"
	profileRepo "link-me-backend/internal/repository/profile"
	projectRepo "link-me-backend/internal/repository/project"
	techStackRepo "link-me-backend/internal/repository/tech_stack"
	userRepo "link-me-backend/internal/repository/user"

	publicProfileModel "link-me-backend/internal/models/public_profile"
	techStackModel "link-me-backend/internal/models/tech_stack"
)

var ErrUserNotFound = errors.New("user not found")

type PublicProfileService struct {
	userRepo      *userRepo.UserRepository
	profileRepo   *profileRepo.ProfileRepository
	linkRepo      *linkRepo.LinkRepository
	projectRepo   *projectRepo.ProjectRepository
	techStackRepo *techStackRepo.TechStackRepository
}

func NewPublicProfileService(
	userRepo *userRepo.UserRepository,
	profileRepo *profileRepo.ProfileRepository,
	linkRepo *linkRepo.LinkRepository,
	projectRepo *projectRepo.ProjectRepository,
	techStackRepo *techStackRepo.TechStackRepository,
) *PublicProfileService {
	return &PublicProfileService{
		userRepo:      userRepo,
		profileRepo:   profileRepo,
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

	// Get profile (for avatar/title/bio/theme)
	p, err := s.profileRepo.GetByUserID(ctx, user.UserID)
	if err != nil {
		return nil, err
	}

	// Get active links
	links, err := s.linkRepo.GetActiveByUserID(ctx, user.UserID)
	if err != nil {
		return nil, err
	}
	publicLinks := make([]publicProfileModel.PublicLink, 0, len(links))
	for _, l := range links {
		publicLinks = append(publicLinks, publicProfileModel.PublicLink{
			ID:           l.ID,
			UserID:       l.UserID,
			Title:        l.Title,
			URL:          l.URL,
			Icon:         l.Icon,
			ThumbnailURL: l.ThumbnailURL,
			Position:     l.Position,
			IsActive:     l.IsActive,
			CreatedAt:    l.CreatedAt,
			UpdatedAt:    l.UpdatedAt,
		})
	}

	// Get active projects
	projects, err := s.projectRepo.GetActiveByUserID(ctx, user.UserID)
	if err != nil {
		return nil, err
	}
	publicProjects := make([]publicProfileModel.PublicProject, 0, len(projects))
	for _, pjt := range projects {
		publicProjects = append(publicProjects, publicProfileModel.PublicProject{
			ID:           pjt.ID,
			UserID:       pjt.UserID,
			Title:        pjt.Title,
			Description:  pjt.Description,
			URL:          pjt.URL,
			ThumbnailURL: pjt.ThumbnailURL,
			Tags:         pjt.Tags,
			Role:         pjt.Role,
			Status:       pjt.Status,
			StartDate:    pjt.StartDate,
			EndDate:      pjt.EndDate,
			Position:     pjt.Position,
			IsActive:     pjt.IsActive,
			CreatedAt:    pjt.CreatedAt,
			UpdatedAt:    pjt.UpdatedAt,
		})
	}

	// Get tech stack (all categories with technologies)
	techStack, err := s.techStackRepo.GetCategoriesByUserID(ctx, user.UserID)
	if err != nil {
		return nil, err
	}
	publicTech := make([]publicProfileModel.PublicTechCategory, 0, len(techStack))
	for _, c := range techStack {
		techs := c.Technologies
		if techs == nil {
			techs = []techStackModel.Technology{}
		}
		publicTech = append(publicTech, publicProfileModel.PublicTechCategory{
			ID:           c.ID,
			UserID:       c.UserID,
			Name:         c.Name,
			Icon:         c.Icon,
			Position:     c.Position,
			Technologies: techs,
			CreatedAt:    c.CreatedAt,
			UpdatedAt:    c.UpdatedAt,
		})
	}

	var avatarURL *string
	var title *string
	var bio *string
	var theme *string
	var profileID *int64
	if p != nil {
		avatarURL = p.AvatarURL
		title = p.Title
		bio = p.Bio
		theme = &p.Theme
		profileID = &p.ID
	} else {
		// fallback (in case avatar is stored on users table)
		avatarURL = user.AvatarURL
	}

	return &publicProfileModel.PublicProfile{
		UserID:    user.UserID,
		ProfileID: profileID,
		Username:  user.Username,
		FirstName: user.FirstName,
		LastName:  user.LastName,
		Title:     title,
		Bio:       bio,
		AvatarURL: avatarURL,
		Theme:     theme,
		Links:     publicLinks,
		Projects:  publicProjects,
		TechStack: publicTech,
	}, nil
}
