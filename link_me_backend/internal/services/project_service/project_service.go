package project_service

import (
	"context"
	"errors"

	projectModel "link-me-backend/internal/models/project"
	"link-me-backend/internal/repository/active_plan"
	"link-me-backend/internal/repository/project"
)

// Plan limits
const (
	FreePlanProjectLimit = 3
)

var (
	ErrProjectNotFound     = errors.New("project not found")
	ErrNotOwner            = errors.New("you don't own this project")
	ErrProjectLimitReached = errors.New("project limit reached for your plan")
)

type ProjectService struct {
	projectRepo    *project.ProjectRepository
	activePlanRepo *active_plan.ActivePlanRepository
}

func NewProjectService(projectRepo *project.ProjectRepository, activePlanRepo *active_plan.ActivePlanRepository) *ProjectService {
	return &ProjectService{
		projectRepo:    projectRepo,
		activePlanRepo: activePlanRepo,
	}
}

// GetProjects returns all projects for the user
func (s *ProjectService) GetProjects(ctx context.Context, userID int64) ([]projectModel.Project, error) {
	projects, err := s.projectRepo.GetByUserID(ctx, userID)
	if err != nil {
		return nil, err
	}
	if projects == nil {
		return []projectModel.Project{}, nil
	}
	return projects, nil
}

// GetProject returns a specific project
func (s *ProjectService) GetProject(ctx context.Context, userID int64, projectID int64) (*projectModel.Project, error) {
	proj, err := s.projectRepo.GetByID(ctx, projectID)
	if err != nil {
		return nil, err
	}
	if proj == nil {
		return nil, ErrProjectNotFound
	}
	if proj.UserID != userID {
		return nil, ErrNotOwner
	}
	return proj, nil
}

// CreateProject creates a new project with plan limit check
func (s *ProjectService) CreateProject(ctx context.Context, userID int64, req *projectModel.CreateProjectRequest) (*projectModel.Project, error) {
	// Check project limit
	canCreate, err := s.canCreateProject(ctx, userID)
	if err != nil {
		return nil, err
	}
	if !canCreate {
		return nil, ErrProjectLimitReached
	}

	return s.projectRepo.Create(ctx, userID, req)
}

// UpdateProject updates an existing project
func (s *ProjectService) UpdateProject(ctx context.Context, userID int64, projectID int64, req *projectModel.UpdateProjectRequest) (*projectModel.Project, error) {
	// Verify ownership
	existing, err := s.projectRepo.GetByID(ctx, projectID)
	if err != nil {
		return nil, err
	}
	if existing == nil {
		return nil, ErrProjectNotFound
	}
	if existing.UserID != userID {
		return nil, ErrNotOwner
	}

	return s.projectRepo.Update(ctx, projectID, req)
}

// DeleteProject deletes a project
func (s *ProjectService) DeleteProject(ctx context.Context, userID int64, projectID int64) error {
	// Verify ownership
	existing, err := s.projectRepo.GetByID(ctx, projectID)
	if err != nil {
		return err
	}
	if existing == nil {
		return ErrProjectNotFound
	}
	if existing.UserID != userID {
		return ErrNotOwner
	}

	return s.projectRepo.Delete(ctx, projectID)
}

// ReorderProjects reorders the user's projects
func (s *ProjectService) ReorderProjects(ctx context.Context, userID int64, projectIDs []int64) error {
	return s.projectRepo.Reorder(ctx, userID, projectIDs)
}

// ToggleProject toggles the active status of a project
func (s *ProjectService) ToggleProject(ctx context.Context, userID int64, projectID int64, isActive bool) (*projectModel.Project, error) {
	// Verify ownership
	existing, err := s.projectRepo.GetByID(ctx, projectID)
	if err != nil {
		return nil, err
	}
	if existing == nil {
		return nil, ErrProjectNotFound
	}
	if existing.UserID != userID {
		return nil, ErrNotOwner
	}

	return s.projectRepo.ToggleActive(ctx, projectID, isActive)
}

// GetProjectLimit returns the project limit for user's plan
func (s *ProjectService) GetProjectLimit(ctx context.Context, userID int64) (int, error) {
	activePlan, err := s.activePlanRepo.GetByUserID(ctx, userID)
	if err != nil {
		return FreePlanProjectLimit, err
	}

	// No active plan or free plan = limited projects
	if activePlan == nil || activePlan.PlanID == 1 {
		return FreePlanProjectLimit, nil
	}

	// Pro plan = unlimited (-1 means unlimited)
	return -1, nil
}

// canCreateProject checks if user can create more projects
func (s *ProjectService) canCreateProject(ctx context.Context, userID int64) (bool, error) {
	limit, err := s.GetProjectLimit(ctx, userID)
	if err != nil {
		// If error getting plan, use free limit as fallback
		limit = FreePlanProjectLimit
	}

	// Unlimited
	if limit == -1 {
		return true, nil
	}

	currentCount, err := s.projectRepo.CountByUserID(ctx, userID)
	if err != nil {
		return false, err
	}

	return currentCount < limit, nil
}

// GetProjectStats returns project count and limit for user
func (s *ProjectService) GetProjectStats(ctx context.Context, userID int64) (count int, limit int, err error) {
	count, err = s.projectRepo.CountByUserID(ctx, userID)
	if err != nil {
		return 0, 0, err
	}

	limit, err = s.GetProjectLimit(ctx, userID)
	if err != nil {
		limit = FreePlanProjectLimit
	}

	return count, limit, nil
}
