package tech_stack_service

import (
	"context"
	"errors"

	techStackModel "link-me-backend/internal/models/tech_stack"
	"link-me-backend/internal/repository/active_plan"
	"link-me-backend/internal/repository/tech_stack"
)

// Plan limits
const (
	FreePlanTechLimit = 7 // Free plan can have max 7 technologies
)

var (
	ErrCategoryNotFound   = errors.New("category not found")
	ErrTechnologyNotFound = errors.New("technology not found")
	ErrNotOwner           = errors.New("you don't own this resource")
	ErrTechLimitReached   = errors.New("technology limit reached for your plan")
)

type TechStackService struct {
	techStackRepo  *tech_stack.TechStackRepository
	activePlanRepo *active_plan.ActivePlanRepository
}

func NewTechStackService(techStackRepo *tech_stack.TechStackRepository, activePlanRepo *active_plan.ActivePlanRepository) *TechStackService {
	return &TechStackService{
		techStackRepo:  techStackRepo,
		activePlanRepo: activePlanRepo,
	}
}

// ==================== CATEGORIES ====================

// GetTechStack returns all categories with their technologies
func (s *TechStackService) GetTechStack(ctx context.Context, userID int64) (*techStackModel.TechStackResponse, error) {
	categories, err := s.techStackRepo.GetCategoriesByUserID(ctx, userID)
	if err != nil {
		return nil, err
	}
	if categories == nil {
		categories = []techStackModel.TechCategory{}
	}

	count, limit, _ := s.GetTechStats(ctx, userID)

	return &techStackModel.TechStackResponse{
		Categories: categories,
		TechCount:  count,
		TechLimit:  limit,
	}, nil
}

// GetCategory returns a specific category
func (s *TechStackService) GetCategory(ctx context.Context, userID int64, categoryID int64) (*techStackModel.TechCategory, error) {
	category, err := s.techStackRepo.GetCategoryByID(ctx, categoryID)
	if err != nil {
		return nil, err
	}
	if category == nil {
		return nil, ErrCategoryNotFound
	}
	if category.UserID != userID {
		return nil, ErrNotOwner
	}
	return category, nil
}

// CreateCategory creates a new category
func (s *TechStackService) CreateCategory(ctx context.Context, userID int64, req *techStackModel.CreateCategoryRequest) (*techStackModel.TechCategory, error) {
	return s.techStackRepo.CreateCategory(ctx, userID, req)
}

// UpdateCategory updates an existing category
func (s *TechStackService) UpdateCategory(ctx context.Context, userID int64, categoryID int64, req *techStackModel.UpdateCategoryRequest) (*techStackModel.TechCategory, error) {
	// Verify ownership
	existing, err := s.techStackRepo.GetCategoryByID(ctx, categoryID)
	if err != nil {
		return nil, err
	}
	if existing == nil {
		return nil, ErrCategoryNotFound
	}
	if existing.UserID != userID {
		return nil, ErrNotOwner
	}

	return s.techStackRepo.UpdateCategory(ctx, categoryID, req)
}

// DeleteCategory deletes a category
func (s *TechStackService) DeleteCategory(ctx context.Context, userID int64, categoryID int64) error {
	// Verify ownership
	existing, err := s.techStackRepo.GetCategoryByID(ctx, categoryID)
	if err != nil {
		return err
	}
	if existing == nil {
		return ErrCategoryNotFound
	}
	if existing.UserID != userID {
		return ErrNotOwner
	}

	return s.techStackRepo.DeleteCategory(ctx, categoryID)
}

// ReorderCategories reorders the user's categories
func (s *TechStackService) ReorderCategories(ctx context.Context, userID int64, categoryIDs []int64) error {
	return s.techStackRepo.ReorderCategories(ctx, userID, categoryIDs)
}

// ==================== TECHNOLOGIES ====================

// CreateTechnology creates a new technology with plan limit check
func (s *TechStackService) CreateTechnology(ctx context.Context, userID int64, req *techStackModel.CreateTechnologyRequest) (*techStackModel.Technology, error) {
	// Verify category ownership
	category, err := s.techStackRepo.GetCategoryByID(ctx, req.CategoryID)
	if err != nil {
		return nil, err
	}
	if category == nil {
		return nil, ErrCategoryNotFound
	}
	if category.UserID != userID {
		return nil, ErrNotOwner
	}

	// Check technology limit
	canCreate, err := s.canCreateTechnology(ctx, userID)
	if err != nil {
		return nil, err
	}
	if !canCreate {
		return nil, ErrTechLimitReached
	}

	return s.techStackRepo.CreateTechnology(ctx, userID, req)
}

// DeleteTechnology deletes a technology
func (s *TechStackService) DeleteTechnology(ctx context.Context, userID int64, techID int64) error {
	// Verify ownership
	existing, err := s.techStackRepo.GetTechnologyByID(ctx, techID)
	if err != nil {
		return err
	}
	if existing == nil {
		return ErrTechnologyNotFound
	}
	if existing.UserID != userID {
		return ErrNotOwner
	}

	return s.techStackRepo.DeleteTechnology(ctx, techID)
}

// ReorderTechnologies reorders technologies within a category
func (s *TechStackService) ReorderTechnologies(ctx context.Context, userID int64, categoryID int64, techIDs []int64) error {
	// Verify category ownership
	category, err := s.techStackRepo.GetCategoryByID(ctx, categoryID)
	if err != nil {
		return err
	}
	if category == nil {
		return ErrCategoryNotFound
	}
	if category.UserID != userID {
		return ErrNotOwner
	}

	return s.techStackRepo.ReorderTechnologies(ctx, userID, categoryID, techIDs)
}

// ==================== LIMITS ====================

// GetTechLimit returns the technology limit for user's plan
func (s *TechStackService) GetTechLimit(ctx context.Context, userID int64) (int, error) {
	activePlan, err := s.activePlanRepo.GetByUserID(ctx, userID)
	if err != nil {
		return FreePlanTechLimit, err
	}

	// No active plan or free plan = limited technologies
	if activePlan == nil || activePlan.PlanID == 1 {
		return FreePlanTechLimit, nil
	}

	// Pro plan = unlimited (-1 means unlimited)
	return -1, nil
}

// canCreateTechnology checks if user can create more technologies
func (s *TechStackService) canCreateTechnology(ctx context.Context, userID int64) (bool, error) {
	limit, err := s.GetTechLimit(ctx, userID)
	if err != nil {
		// If error getting plan, use free limit as fallback
		limit = FreePlanTechLimit
	}

	// Unlimited
	if limit == -1 {
		return true, nil
	}

	currentCount, err := s.techStackRepo.CountTechnologiesByUserID(ctx, userID)
	if err != nil {
		return false, err
	}

	return currentCount < limit, nil
}

// GetTechStats returns technology count and limit for user
func (s *TechStackService) GetTechStats(ctx context.Context, userID int64) (count int, limit int, err error) {
	count, err = s.techStackRepo.CountTechnologiesByUserID(ctx, userID)
	if err != nil {
		return 0, 0, err
	}

	limit, err = s.GetTechLimit(ctx, userID)
	if err != nil {
		limit = FreePlanTechLimit
	}

	return count, limit, nil
}

