package tech_stack_handler

import (
	"encoding/json"
	"errors"
	"net/http"
	"strconv"

	"link-me-backend/internal/middleware"
	techStackModel "link-me-backend/internal/models/tech_stack"
	"link-me-backend/internal/repository/user"
	"link-me-backend/internal/services/tech_stack_service"
	"link-me-backend/pkg/httputil"

	"github.com/gorilla/mux"
)

type Handler struct {
	techStackService *tech_stack_service.TechStackService
	userRepo         *user.UserRepository
}

func NewHandler(techStackService *tech_stack_service.TechStackService, userRepo *user.UserRepository) *Handler {
	return &Handler{
		techStackService: techStackService,
		userRepo:         userRepo,
	}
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

// ==================== TECH STACK ====================

// GetTechStack handles getting the full tech stack
func (h *Handler) GetTechStack() http.HandlerFunc {
	return func(w http.ResponseWriter, r *http.Request) {
		userID, err := h.getUserID(r)
		if err != nil {
			httputil.RespondError(w, http.StatusUnauthorized, "User not authenticated")
			return
		}

		response, err := h.techStackService.GetTechStack(r.Context(), userID)
		if err != nil {
			httputil.RespondError(w, http.StatusInternalServerError, "Failed to get tech stack")
			return
		}

		httputil.RespondDirect(w, http.StatusOK, response)
	}
}

// ==================== CATEGORIES ====================

// CreateCategory handles creating a new category
func (h *Handler) CreateCategory() http.HandlerFunc {
	return func(w http.ResponseWriter, r *http.Request) {
		userID, err := h.getUserID(r)
		if err != nil {
			httputil.RespondError(w, http.StatusUnauthorized, "User not authenticated")
			return
		}

		var req techStackModel.CreateCategoryRequest
		if err := json.NewDecoder(r.Body).Decode(&req); err != nil {
			httputil.RespondError(w, http.StatusBadRequest, "Invalid request body")
			return
		}

		if req.Name == "" {
			httputil.RespondError(w, http.StatusBadRequest, "Name is required")
			return
		}

		category, err := h.techStackService.CreateCategory(r.Context(), userID, &req)
		if err != nil {
			httputil.RespondError(w, http.StatusInternalServerError, "Failed to create category")
			return
		}

		httputil.RespondDirect(w, http.StatusCreated, category)
	}
}

// UpdateCategory handles updating a category
func (h *Handler) UpdateCategory() http.HandlerFunc {
	return func(w http.ResponseWriter, r *http.Request) {
		userID, err := h.getUserID(r)
		if err != nil {
			httputil.RespondError(w, http.StatusUnauthorized, "User not authenticated")
			return
		}

		vars := mux.Vars(r)
		categoryID, err := strconv.ParseInt(vars["id"], 10, 64)
		if err != nil {
			httputil.RespondError(w, http.StatusBadRequest, "Invalid category ID")
			return
		}

		var req techStackModel.UpdateCategoryRequest
		if err := json.NewDecoder(r.Body).Decode(&req); err != nil {
			httputil.RespondError(w, http.StatusBadRequest, "Invalid request body")
			return
		}

		category, err := h.techStackService.UpdateCategory(r.Context(), userID, categoryID, &req)
		if err != nil {
			if errors.Is(err, tech_stack_service.ErrCategoryNotFound) {
				httputil.RespondError(w, http.StatusNotFound, "Category not found")
				return
			}
			if errors.Is(err, tech_stack_service.ErrNotOwner) {
				httputil.RespondError(w, http.StatusForbidden, "Access denied")
				return
			}
			httputil.RespondError(w, http.StatusInternalServerError, "Failed to update category")
			return
		}

		httputil.RespondDirect(w, http.StatusOK, category)
	}
}

// DeleteCategory handles deleting a category
func (h *Handler) DeleteCategory() http.HandlerFunc {
	return func(w http.ResponseWriter, r *http.Request) {
		userID, err := h.getUserID(r)
		if err != nil {
			httputil.RespondError(w, http.StatusUnauthorized, "User not authenticated")
			return
		}

		vars := mux.Vars(r)
		categoryID, err := strconv.ParseInt(vars["id"], 10, 64)
		if err != nil {
			httputil.RespondError(w, http.StatusBadRequest, "Invalid category ID")
			return
		}

		err = h.techStackService.DeleteCategory(r.Context(), userID, categoryID)
		if err != nil {
			if errors.Is(err, tech_stack_service.ErrCategoryNotFound) {
				httputil.RespondError(w, http.StatusNotFound, "Category not found")
				return
			}
			if errors.Is(err, tech_stack_service.ErrNotOwner) {
				httputil.RespondError(w, http.StatusForbidden, "Access denied")
				return
			}
			httputil.RespondError(w, http.StatusInternalServerError, "Failed to delete category")
			return
		}

		httputil.RespondDirect(w, http.StatusOK, map[string]string{"message": "Category deleted successfully"})
	}
}

// ReorderCategories handles reordering categories
func (h *Handler) ReorderCategories() http.HandlerFunc {
	return func(w http.ResponseWriter, r *http.Request) {
		userID, err := h.getUserID(r)
		if err != nil {
			httputil.RespondError(w, http.StatusUnauthorized, "User not authenticated")
			return
		}

		var req techStackModel.ReorderCategoriesRequest
		if err := json.NewDecoder(r.Body).Decode(&req); err != nil {
			httputil.RespondError(w, http.StatusBadRequest, "Invalid request body")
			return
		}

		if len(req.CategoryIDs) == 0 {
			httputil.RespondError(w, http.StatusBadRequest, "Category IDs are required")
			return
		}

		err = h.techStackService.ReorderCategories(r.Context(), userID, req.CategoryIDs)
		if err != nil {
			httputil.RespondError(w, http.StatusInternalServerError, "Failed to reorder categories")
			return
		}

		// Return updated tech stack
		response, _ := h.techStackService.GetTechStack(r.Context(), userID)
		httputil.RespondDirect(w, http.StatusOK, response)
	}
}

// ==================== TECHNOLOGIES ====================

// CreateTechnology handles creating a new technology
func (h *Handler) CreateTechnology() http.HandlerFunc {
	return func(w http.ResponseWriter, r *http.Request) {
		userID, err := h.getUserID(r)
		if err != nil {
			httputil.RespondError(w, http.StatusUnauthorized, "User not authenticated")
			return
		}

		var req techStackModel.CreateTechnologyRequest
		if err := json.NewDecoder(r.Body).Decode(&req); err != nil {
			httputil.RespondError(w, http.StatusBadRequest, "Invalid request body")
			return
		}

		if req.Name == "" {
			httputil.RespondError(w, http.StatusBadRequest, "Name is required")
			return
		}
		if req.CategoryID == 0 {
			httputil.RespondError(w, http.StatusBadRequest, "Category ID is required")
			return
		}

		technology, err := h.techStackService.CreateTechnology(r.Context(), userID, &req)
		if err != nil {
			if errors.Is(err, tech_stack_service.ErrCategoryNotFound) {
				httputil.RespondError(w, http.StatusNotFound, "Category not found")
				return
			}
			if errors.Is(err, tech_stack_service.ErrNotOwner) {
				httputil.RespondError(w, http.StatusForbidden, "Access denied")
				return
			}
			if errors.Is(err, tech_stack_service.ErrTechLimitReached) {
				httputil.RespondError(w, http.StatusForbidden, "Technology limit reached. Upgrade your plan to add more technologies.")
				return
			}
			httputil.RespondError(w, http.StatusInternalServerError, "Failed to create technology")
			return
		}

		httputil.RespondDirect(w, http.StatusCreated, technology)
	}
}

// DeleteTechnology handles deleting a technology
func (h *Handler) DeleteTechnology() http.HandlerFunc {
	return func(w http.ResponseWriter, r *http.Request) {
		userID, err := h.getUserID(r)
		if err != nil {
			httputil.RespondError(w, http.StatusUnauthorized, "User not authenticated")
			return
		}

		vars := mux.Vars(r)
		techID, err := strconv.ParseInt(vars["id"], 10, 64)
		if err != nil {
			httputil.RespondError(w, http.StatusBadRequest, "Invalid technology ID")
			return
		}

		err = h.techStackService.DeleteTechnology(r.Context(), userID, techID)
		if err != nil {
			if errors.Is(err, tech_stack_service.ErrTechnologyNotFound) {
				httputil.RespondError(w, http.StatusNotFound, "Technology not found")
				return
			}
			if errors.Is(err, tech_stack_service.ErrNotOwner) {
				httputil.RespondError(w, http.StatusForbidden, "Access denied")
				return
			}
			httputil.RespondError(w, http.StatusInternalServerError, "Failed to delete technology")
			return
		}

		httputil.RespondDirect(w, http.StatusOK, map[string]string{"message": "Technology deleted successfully"})
	}
}

// ReorderTechnologies handles reordering technologies within a category
func (h *Handler) ReorderTechnologies() http.HandlerFunc {
	return func(w http.ResponseWriter, r *http.Request) {
		userID, err := h.getUserID(r)
		if err != nil {
			httputil.RespondError(w, http.StatusUnauthorized, "User not authenticated")
			return
		}

		var req techStackModel.ReorderTechnologiesRequest
		if err := json.NewDecoder(r.Body).Decode(&req); err != nil {
			httputil.RespondError(w, http.StatusBadRequest, "Invalid request body")
			return
		}

		if req.CategoryID == 0 {
			httputil.RespondError(w, http.StatusBadRequest, "Category ID is required")
			return
		}
		if len(req.TechIDs) == 0 {
			httputil.RespondError(w, http.StatusBadRequest, "Technology IDs are required")
			return
		}

		err = h.techStackService.ReorderTechnologies(r.Context(), userID, req.CategoryID, req.TechIDs)
		if err != nil {
			if errors.Is(err, tech_stack_service.ErrCategoryNotFound) {
				httputil.RespondError(w, http.StatusNotFound, "Category not found")
				return
			}
			if errors.Is(err, tech_stack_service.ErrNotOwner) {
				httputil.RespondError(w, http.StatusForbidden, "Access denied")
				return
			}
			httputil.RespondError(w, http.StatusInternalServerError, "Failed to reorder technologies")
			return
		}

		// Return updated tech stack
		response, _ := h.techStackService.GetTechStack(r.Context(), userID)
		httputil.RespondDirect(w, http.StatusOK, response)
	}
}

