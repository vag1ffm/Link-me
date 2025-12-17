package link_service

import (
	"context"
	"errors"

	linkModel "link-me-backend/internal/models/link"
	"link-me-backend/internal/repository/active_plan"
	"link-me-backend/internal/repository/link"
)

// Plan limits
const (
	FreePlanLinkLimit = 5
	ProPlanID         = 2 // Assuming plan_id 2 is Pro plan
)

var (
	ErrLinkNotFound     = errors.New("link not found")
	ErrNotOwner         = errors.New("you don't own this link")
	ErrLinkLimitReached = errors.New("link limit reached for your plan")
)

type LinkService struct {
	linkRepo       *link.LinkRepository
	activePlanRepo *active_plan.ActivePlanRepository
}

func NewLinkService(linkRepo *link.LinkRepository, activePlanRepo *active_plan.ActivePlanRepository) *LinkService {
	return &LinkService{
		linkRepo:       linkRepo,
		activePlanRepo: activePlanRepo,
	}
}

// GetLinks returns all links for the user
func (s *LinkService) GetLinks(ctx context.Context, userID int64) ([]linkModel.Link, error) {
	links, err := s.linkRepo.GetByUserID(ctx, userID)
	if err != nil {
		return nil, err
	}
	if links == nil {
		return []linkModel.Link{}, nil
	}
	return links, nil
}

// GetLink returns a specific link
func (s *LinkService) GetLink(ctx context.Context, userID int64, linkID int64) (*linkModel.Link, error) {
	link, err := s.linkRepo.GetByID(ctx, linkID)
	if err != nil {
		return nil, err
	}
	if link == nil {
		return nil, ErrLinkNotFound
	}
	if link.UserID != userID {
		return nil, ErrNotOwner
	}
	return link, nil
}

// CreateLink creates a new link with plan limit check
func (s *LinkService) CreateLink(ctx context.Context, userID int64, req *linkModel.CreateLinkRequest) (*linkModel.Link, error) {
	// Check link limit
	canCreate, err := s.canCreateLink(ctx, userID)
	if err != nil {
		return nil, err
	}
	if !canCreate {
		return nil, ErrLinkLimitReached
	}

	return s.linkRepo.Create(ctx, userID, req)
}

// UpdateLink updates an existing link
func (s *LinkService) UpdateLink(ctx context.Context, userID int64, linkID int64, req *linkModel.UpdateLinkRequest) (*linkModel.Link, error) {
	// Verify ownership
	existing, err := s.linkRepo.GetByID(ctx, linkID)
	if err != nil {
		return nil, err
	}
	if existing == nil {
		return nil, ErrLinkNotFound
	}
	if existing.UserID != userID {
		return nil, ErrNotOwner
	}

	return s.linkRepo.Update(ctx, linkID, req)
}

// DeleteLink deletes a link
func (s *LinkService) DeleteLink(ctx context.Context, userID int64, linkID int64) error {
	// Verify ownership
	existing, err := s.linkRepo.GetByID(ctx, linkID)
	if err != nil {
		return err
	}
	if existing == nil {
		return ErrLinkNotFound
	}
	if existing.UserID != userID {
		return ErrNotOwner
	}

	return s.linkRepo.Delete(ctx, linkID)
}

// ReorderLinks reorders the user's links
func (s *LinkService) ReorderLinks(ctx context.Context, userID int64, linkIDs []int64) error {
	return s.linkRepo.Reorder(ctx, userID, linkIDs)
}

// ToggleLink toggles the active status of a link
func (s *LinkService) ToggleLink(ctx context.Context, userID int64, linkID int64, isActive bool) (*linkModel.Link, error) {
	// Verify ownership
	existing, err := s.linkRepo.GetByID(ctx, linkID)
	if err != nil {
		return nil, err
	}
	if existing == nil {
		return nil, ErrLinkNotFound
	}
	if existing.UserID != userID {
		return nil, ErrNotOwner
	}

	return s.linkRepo.ToggleActive(ctx, linkID, isActive)
}

// GetLinkLimit returns the link limit for user's plan
func (s *LinkService) GetLinkLimit(ctx context.Context, userID int64) (int, error) {
	activePlan, err := s.activePlanRepo.GetByUserID(ctx, userID)
	if err != nil {
		return FreePlanLinkLimit, err
	}

	// No active plan or free plan = limited links
	if activePlan == nil || activePlan.PlanID == 1 {
		return FreePlanLinkLimit, nil
	}

	// Pro plan = unlimited (-1 means unlimited)
	return -1, nil
}

// canCreateLink checks if user can create more links
func (s *LinkService) canCreateLink(ctx context.Context, userID int64) (bool, error) {
	limit, err := s.GetLinkLimit(ctx, userID)
	if err != nil {
		// If error getting plan, use free limit as fallback
		limit = FreePlanLinkLimit
	}

	// Unlimited
	if limit == -1 {
		return true, nil
	}

	currentCount, err := s.linkRepo.CountByUserID(ctx, userID)
	if err != nil {
		return false, err
	}

	return currentCount < limit, nil
}

// GetLinkStats returns link count and limit for user
func (s *LinkService) GetLinkStats(ctx context.Context, userID int64) (count int, limit int, err error) {
	count, err = s.linkRepo.CountByUserID(ctx, userID)
	if err != nil {
		return 0, 0, err
	}

	limit, err = s.GetLinkLimit(ctx, userID)
	if err != nil {
		limit = FreePlanLinkLimit
	}

	return count, limit, nil
}
