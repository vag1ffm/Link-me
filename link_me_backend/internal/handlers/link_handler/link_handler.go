package link_handler

import (
	"encoding/json"
	"errors"
	"net/http"
	"strconv"

	"link-me-backend/internal/middleware"
	linkModel "link-me-backend/internal/models/link"
	"link-me-backend/internal/repository/user"
	"link-me-backend/internal/services/link_service"
	"link-me-backend/pkg/httputil"

	"github.com/gorilla/mux"
)

type Handler struct {
	linkService *link_service.LinkService
	userRepo    *user.UserRepository
}

func NewHandler(linkService *link_service.LinkService, userRepo *user.UserRepository) *Handler {
	return &Handler{
		linkService: linkService,
		userRepo:    userRepo,
	}
}

// LinksResponse is the response for getting links with stats
type LinksResponse struct {
	Links []linkModel.Link `json:"links"`
	Count int              `json:"count"`
	Limit int              `json:"limit"` // -1 means unlimited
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

// GetLinks handles getting all links for the authenticated user
func (h *Handler) GetLinks() http.HandlerFunc {
	return func(w http.ResponseWriter, r *http.Request) {
		userID, err := h.getUserID(r)
		if err != nil {
			httputil.RespondError(w, http.StatusUnauthorized, "User not authenticated")
			return
		}

		links, err := h.linkService.GetLinks(r.Context(), userID)
		if err != nil {
			httputil.RespondError(w, http.StatusInternalServerError, "Failed to get links")
			return
		}

		count, limit, _ := h.linkService.GetLinkStats(r.Context(), userID)

		response := LinksResponse{
			Links: links,
			Count: count,
			Limit: limit,
		}

		httputil.RespondDirect(w, http.StatusOK, response)
	}
}

// GetLink handles getting a specific link
func (h *Handler) GetLink() http.HandlerFunc {
	return func(w http.ResponseWriter, r *http.Request) {
		userID, err := h.getUserID(r)
		if err != nil {
			httputil.RespondError(w, http.StatusUnauthorized, "User not authenticated")
			return
		}

		vars := mux.Vars(r)
		linkID, err := strconv.ParseInt(vars["id"], 10, 64)
		if err != nil {
			httputil.RespondError(w, http.StatusBadRequest, "Invalid link ID")
			return
		}

		link, err := h.linkService.GetLink(r.Context(), userID, linkID)
		if err != nil {
			if errors.Is(err, link_service.ErrLinkNotFound) {
				httputil.RespondError(w, http.StatusNotFound, "Link not found")
				return
			}
			if errors.Is(err, link_service.ErrNotOwner) {
				httputil.RespondError(w, http.StatusForbidden, "Access denied")
				return
			}
			httputil.RespondError(w, http.StatusInternalServerError, "Failed to get link")
			return
		}

		httputil.RespondDirect(w, http.StatusOK, link)
	}
}

// CreateLink handles creating a new link
func (h *Handler) CreateLink() http.HandlerFunc {
	return func(w http.ResponseWriter, r *http.Request) {
		userID, err := h.getUserID(r)
		if err != nil {
			httputil.RespondError(w, http.StatusUnauthorized, "User not authenticated")
			return
		}

		var req linkModel.CreateLinkRequest
		if err := json.NewDecoder(r.Body).Decode(&req); err != nil {
			httputil.RespondError(w, http.StatusBadRequest, "Invalid request body")
			return
		}

		// Basic validation
		if req.Title == "" {
			httputil.RespondError(w, http.StatusBadRequest, "Title is required")
			return
		}
		if req.URL == "" {
			httputil.RespondError(w, http.StatusBadRequest, "URL is required")
			return
		}

		link, err := h.linkService.CreateLink(r.Context(), userID, &req)
		if err != nil {
			if errors.Is(err, link_service.ErrLinkLimitReached) {
				httputil.RespondError(w, http.StatusForbidden, "Link limit reached. Upgrade your plan to add more links.")
				return
			}
			httputil.RespondError(w, http.StatusInternalServerError, "Failed to create link")
			return
		}

		httputil.RespondDirect(w, http.StatusCreated, link)
	}
}

// UpdateLink handles updating a link
func (h *Handler) UpdateLink() http.HandlerFunc {
	return func(w http.ResponseWriter, r *http.Request) {
		userID, err := h.getUserID(r)
		if err != nil {
			httputil.RespondError(w, http.StatusUnauthorized, "User not authenticated")
			return
		}

		vars := mux.Vars(r)
		linkID, err := strconv.ParseInt(vars["id"], 10, 64)
		if err != nil {
			httputil.RespondError(w, http.StatusBadRequest, "Invalid link ID")
			return
		}

		var req linkModel.UpdateLinkRequest
		if err := json.NewDecoder(r.Body).Decode(&req); err != nil {
			httputil.RespondError(w, http.StatusBadRequest, "Invalid request body")
			return
		}

		link, err := h.linkService.UpdateLink(r.Context(), userID, linkID, &req)
		if err != nil {
			if errors.Is(err, link_service.ErrLinkNotFound) {
				httputil.RespondError(w, http.StatusNotFound, "Link not found")
				return
			}
			if errors.Is(err, link_service.ErrNotOwner) {
				httputil.RespondError(w, http.StatusForbidden, "Access denied")
				return
			}
			httputil.RespondError(w, http.StatusInternalServerError, "Failed to update link")
			return
		}

		httputil.RespondDirect(w, http.StatusOK, link)
	}
}

// DeleteLink handles deleting a link
func (h *Handler) DeleteLink() http.HandlerFunc {
	return func(w http.ResponseWriter, r *http.Request) {
		userID, err := h.getUserID(r)
		if err != nil {
			httputil.RespondError(w, http.StatusUnauthorized, "User not authenticated")
			return
		}

		vars := mux.Vars(r)
		linkID, err := strconv.ParseInt(vars["id"], 10, 64)
		if err != nil {
			httputil.RespondError(w, http.StatusBadRequest, "Invalid link ID")
			return
		}

		err = h.linkService.DeleteLink(r.Context(), userID, linkID)
		if err != nil {
			if errors.Is(err, link_service.ErrLinkNotFound) {
				httputil.RespondError(w, http.StatusNotFound, "Link not found")
				return
			}
			if errors.Is(err, link_service.ErrNotOwner) {
				httputil.RespondError(w, http.StatusForbidden, "Access denied")
				return
			}
			httputil.RespondError(w, http.StatusInternalServerError, "Failed to delete link")
			return
		}

		httputil.RespondDirect(w, http.StatusOK, map[string]string{"message": "Link deleted successfully"})
	}
}

// ReorderLinks handles reordering links
func (h *Handler) ReorderLinks() http.HandlerFunc {
	return func(w http.ResponseWriter, r *http.Request) {
		userID, err := h.getUserID(r)
		if err != nil {
			httputil.RespondError(w, http.StatusUnauthorized, "User not authenticated")
			return
		}

		var req linkModel.ReorderRequest
		if err := json.NewDecoder(r.Body).Decode(&req); err != nil {
			httputil.RespondError(w, http.StatusBadRequest, "Invalid request body")
			return
		}

		if len(req.LinkIDs) == 0 {
			httputil.RespondError(w, http.StatusBadRequest, "Link IDs are required")
			return
		}

		err = h.linkService.ReorderLinks(r.Context(), userID, req.LinkIDs)
		if err != nil {
			httputil.RespondError(w, http.StatusInternalServerError, "Failed to reorder links")
			return
		}

		// Return updated links
		links, _ := h.linkService.GetLinks(r.Context(), userID)
		httputil.RespondDirect(w, http.StatusOK, links)
	}
}

// ToggleLink handles toggling link active status
func (h *Handler) ToggleLink() http.HandlerFunc {
	return func(w http.ResponseWriter, r *http.Request) {
		userID, err := h.getUserID(r)
		if err != nil {
			httputil.RespondError(w, http.StatusUnauthorized, "User not authenticated")
			return
		}

		vars := mux.Vars(r)
		linkID, err := strconv.ParseInt(vars["id"], 10, 64)
		if err != nil {
			httputil.RespondError(w, http.StatusBadRequest, "Invalid link ID")
			return
		}

		var req linkModel.ToggleRequest
		if err := json.NewDecoder(r.Body).Decode(&req); err != nil {
			httputil.RespondError(w, http.StatusBadRequest, "Invalid request body")
			return
		}

		link, err := h.linkService.ToggleLink(r.Context(), userID, linkID, req.IsActive)
		if err != nil {
			if errors.Is(err, link_service.ErrLinkNotFound) {
				httputil.RespondError(w, http.StatusNotFound, "Link not found")
				return
			}
			if errors.Is(err, link_service.ErrNotOwner) {
				httputil.RespondError(w, http.StatusForbidden, "Access denied")
				return
			}
			httputil.RespondError(w, http.StatusInternalServerError, "Failed to toggle link")
			return
		}

		httputil.RespondDirect(w, http.StatusOK, link)
	}
}
