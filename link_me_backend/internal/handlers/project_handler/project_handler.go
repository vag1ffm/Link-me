package project_handler

import (
	"encoding/json"
	"errors"
	"net/http"
	"strconv"

	"link-me-backend/internal/middleware"
	projectModel "link-me-backend/internal/models/project"
	"link-me-backend/internal/repository/user"
	"link-me-backend/internal/services/project_service"
	"link-me-backend/pkg/httputil"

	"github.com/gorilla/mux"
)

type Handler struct {
	projectService *project_service.ProjectService
	userRepo       *user.UserRepository
}

func NewHandler(projectService *project_service.ProjectService, userRepo *user.UserRepository) *Handler {
	return &Handler{
		projectService: projectService,
		userRepo:       userRepo,
	}
}

// ProjectsResponse is the response for getting projects with stats
type ProjectsResponse struct {
	Projects []projectModel.Project `json:"projects"`
	Count    int                    `json:"count"`
	Limit    int                    `json:"limit"` // -1 means unlimited
}

// getUserID extracts user ID from email in context
func (h *Handler) getUserID(r *http.Request) (int64, error) {
	email := middleware.GetEmailFromContext(r.Context())
	if email == "" {
		return 0, errors.New("unauthorized")
	}

	u, err := h.userRepo.GetByEmail(email)
	if err != nil {
		return 0, err
	}
	if u == nil {
		return 0, errors.New("user not found")
	}

	return u.UserID, nil
}

// GetProjects handles getting all projects for the authenticated user
func (h *Handler) GetProjects() http.HandlerFunc {
	return func(w http.ResponseWriter, r *http.Request) {
		userID, err := h.getUserID(r)
		if err != nil {
			httputil.RespondError(w, http.StatusUnauthorized, "User not authenticated")
			return
		}

		projects, err := h.projectService.GetProjects(r.Context(), userID)
		if err != nil {
			httputil.RespondError(w, http.StatusInternalServerError, "Failed to get projects")
			return
		}

		count, limit, _ := h.projectService.GetProjectStats(r.Context(), userID)

		response := ProjectsResponse{
			Projects: projects,
			Count:    count,
			Limit:    limit,
		}

		httputil.RespondDirect(w, http.StatusOK, response)
	}
}

// GetProject handles getting a specific project
func (h *Handler) GetProject() http.HandlerFunc {
	return func(w http.ResponseWriter, r *http.Request) {
		userID, err := h.getUserID(r)
		if err != nil {
			httputil.RespondError(w, http.StatusUnauthorized, "User not authenticated")
			return
		}

		vars := mux.Vars(r)
		projectID, err := strconv.ParseInt(vars["id"], 10, 64)
		if err != nil {
			httputil.RespondError(w, http.StatusBadRequest, "Invalid project ID")
			return
		}

		project, err := h.projectService.GetProject(r.Context(), userID, projectID)
		if err != nil {
			if errors.Is(err, project_service.ErrProjectNotFound) {
				httputil.RespondError(w, http.StatusNotFound, "Project not found")
				return
			}
			if errors.Is(err, project_service.ErrNotOwner) {
				httputil.RespondError(w, http.StatusForbidden, "Access denied")
				return
			}
			httputil.RespondError(w, http.StatusInternalServerError, "Failed to get project")
			return
		}

		httputil.RespondDirect(w, http.StatusOK, project)
	}
}

// CreateProject handles creating a new project
func (h *Handler) CreateProject() http.HandlerFunc {
	return func(w http.ResponseWriter, r *http.Request) {
		userID, err := h.getUserID(r)
		if err != nil {
			httputil.RespondError(w, http.StatusUnauthorized, "User not authenticated")
			return
		}

		var req projectModel.CreateProjectRequest
		if err := json.NewDecoder(r.Body).Decode(&req); err != nil {
			httputil.RespondError(w, http.StatusBadRequest, "Invalid request body")
			return
		}

		// Basic validation
		if req.Title == "" {
			httputil.RespondError(w, http.StatusBadRequest, "Title is required")
			return
		}

		project, err := h.projectService.CreateProject(r.Context(), userID, &req)
		if err != nil {
			if errors.Is(err, project_service.ErrProjectLimitReached) {
				httputil.RespondError(w, http.StatusForbidden, "Project limit reached. Upgrade your plan to add more projects.")
				return
			}
			httputil.RespondError(w, http.StatusInternalServerError, "Failed to create project")
			return
		}

		httputil.RespondDirect(w, http.StatusCreated, project)
	}
}

// UpdateProject handles updating a project
func (h *Handler) UpdateProject() http.HandlerFunc {
	return func(w http.ResponseWriter, r *http.Request) {
		userID, err := h.getUserID(r)
		if err != nil {
			httputil.RespondError(w, http.StatusUnauthorized, "User not authenticated")
			return
		}

		vars := mux.Vars(r)
		projectID, err := strconv.ParseInt(vars["id"], 10, 64)
		if err != nil {
			httputil.RespondError(w, http.StatusBadRequest, "Invalid project ID")
			return
		}

		var req projectModel.UpdateProjectRequest
		if err := json.NewDecoder(r.Body).Decode(&req); err != nil {
			httputil.RespondError(w, http.StatusBadRequest, "Invalid request body")
			return
		}

		project, err := h.projectService.UpdateProject(r.Context(), userID, projectID, &req)
		if err != nil {
			if errors.Is(err, project_service.ErrProjectNotFound) {
				httputil.RespondError(w, http.StatusNotFound, "Project not found")
				return
			}
			if errors.Is(err, project_service.ErrNotOwner) {
				httputil.RespondError(w, http.StatusForbidden, "Access denied")
				return
			}
			httputil.RespondError(w, http.StatusInternalServerError, "Failed to update project")
			return
		}

		httputil.RespondDirect(w, http.StatusOK, project)
	}
}

// DeleteProject handles deleting a project
func (h *Handler) DeleteProject() http.HandlerFunc {
	return func(w http.ResponseWriter, r *http.Request) {
		userID, err := h.getUserID(r)
		if err != nil {
			httputil.RespondError(w, http.StatusUnauthorized, "User not authenticated")
			return
		}

		vars := mux.Vars(r)
		projectID, err := strconv.ParseInt(vars["id"], 10, 64)
		if err != nil {
			httputil.RespondError(w, http.StatusBadRequest, "Invalid project ID")
			return
		}

		err = h.projectService.DeleteProject(r.Context(), userID, projectID)
		if err != nil {
			if errors.Is(err, project_service.ErrProjectNotFound) {
				httputil.RespondError(w, http.StatusNotFound, "Project not found")
				return
			}
			if errors.Is(err, project_service.ErrNotOwner) {
				httputil.RespondError(w, http.StatusForbidden, "Access denied")
				return
			}
			httputil.RespondError(w, http.StatusInternalServerError, "Failed to delete project")
			return
		}

		httputil.RespondDirect(w, http.StatusOK, map[string]string{"message": "Project deleted successfully"})
	}
}

// ReorderProjects handles reordering projects
func (h *Handler) ReorderProjects() http.HandlerFunc {
	return func(w http.ResponseWriter, r *http.Request) {
		userID, err := h.getUserID(r)
		if err != nil {
			httputil.RespondError(w, http.StatusUnauthorized, "User not authenticated")
			return
		}

		var req projectModel.ReorderRequest
		if err := json.NewDecoder(r.Body).Decode(&req); err != nil {
			httputil.RespondError(w, http.StatusBadRequest, "Invalid request body")
			return
		}

		if len(req.ProjectIDs) == 0 {
			httputil.RespondError(w, http.StatusBadRequest, "Project IDs are required")
			return
		}

		err = h.projectService.ReorderProjects(r.Context(), userID, req.ProjectIDs)
		if err != nil {
			httputil.RespondError(w, http.StatusInternalServerError, "Failed to reorder projects")
			return
		}

		// Return updated projects
		projects, _ := h.projectService.GetProjects(r.Context(), userID)
		httputil.RespondDirect(w, http.StatusOK, projects)
	}
}

// ToggleProject handles toggling project active status
func (h *Handler) ToggleProject() http.HandlerFunc {
	return func(w http.ResponseWriter, r *http.Request) {
		userID, err := h.getUserID(r)
		if err != nil {
			httputil.RespondError(w, http.StatusUnauthorized, "User not authenticated")
			return
		}

		vars := mux.Vars(r)
		projectID, err := strconv.ParseInt(vars["id"], 10, 64)
		if err != nil {
			httputil.RespondError(w, http.StatusBadRequest, "Invalid project ID")
			return
		}

		var req projectModel.ToggleRequest
		if err := json.NewDecoder(r.Body).Decode(&req); err != nil {
			httputil.RespondError(w, http.StatusBadRequest, "Invalid request body")
			return
		}

		project, err := h.projectService.ToggleProject(r.Context(), userID, projectID, req.IsActive)
		if err != nil {
			if errors.Is(err, project_service.ErrProjectNotFound) {
				httputil.RespondError(w, http.StatusNotFound, "Project not found")
				return
			}
			if errors.Is(err, project_service.ErrNotOwner) {
				httputil.RespondError(w, http.StatusForbidden, "Access denied")
				return
			}
			httputil.RespondError(w, http.StatusInternalServerError, "Failed to toggle project")
			return
		}

		httputil.RespondDirect(w, http.StatusOK, project)
	}
}
