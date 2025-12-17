package me_handler

import (
	"encoding/json"
	"net/http"
	"strings"

	"link-me-backend/internal/middleware"
	profileModel "link-me-backend/internal/models/profile"
	"link-me-backend/internal/repository/profile"
	"link-me-backend/internal/repository/user"
	"link-me-backend/pkg/httputil"

	"github.com/lib/pq"
)

type Handler struct {
	userRepo    *user.UserRepository
	profileRepo *profile.ProfileRepository
}

func NewHandler(userRepo *user.UserRepository, profileRepo *profile.ProfileRepository) *Handler {
	return &Handler{
		userRepo:    userRepo,
		profileRepo: profileRepo,
	}
}

// MeResponse - полная инфа о текущем юзере
type MeResponse struct {
	// User info
	FirstName string  `json:"first_name"`
	LastName  string  `json:"last_name"`
	Username  string  `json:"username"`
	Email     string  `json:"email"`
	Phone     string  `json:"phone"`

	// Profile info
	Title     *string `json:"title,omitempty"`
	Bio       *string `json:"bio,omitempty"`
	AvatarURL *string `json:"avatar_url,omitempty"`
	Theme     string  `json:"theme"`
}

// UpdateMeRequest - что можно обновить
type UpdateMeRequest struct {
	// User fields
	FirstName *string `json:"first_name,omitempty"`
	LastName  *string `json:"last_name,omitempty"`
	Username  *string `json:"username,omitempty"`
	Phone     *string `json:"phone,omitempty"`

	// Profile fields
	Title     *string `json:"title,omitempty"`
	Bio       *string `json:"bio,omitempty"`
	AvatarURL *string `json:"avatar_url,omitempty"`
	Theme     *string `json:"theme,omitempty"`
}

// GetMe returns current user's full info
func (h *Handler) GetMe() http.HandlerFunc {
	return func(w http.ResponseWriter, r *http.Request) {
		email := middleware.GetEmailFromContext(r.Context())
		if email == "" {
			httputil.RespondError(w, http.StatusUnauthorized, "Unauthorized")
			return
		}

		// Get user
		u, err := h.userRepo.GetByEmail(email)
		if err != nil {
			httputil.RespondError(w, http.StatusInternalServerError, "Failed to get user")
			return
		}
		if u == nil {
			httputil.RespondError(w, http.StatusNotFound, "User not found")
			return
		}

		// Get profile
		p, err := h.profileRepo.GetByUserID(r.Context(), u.UserID)
		if err != nil {
			httputil.RespondError(w, http.StatusInternalServerError, "Failed to get profile")
			return
		}

		response := MeResponse{
			FirstName: u.FirstName,
			LastName:  u.LastName,
			Username:  u.Username,
			Email:     u.Email,
			Phone:     u.Phone,
			Theme:     "default",
		}

		if p != nil {
			response.Title = p.Title
			response.Bio = p.Bio
			response.AvatarURL = p.AvatarURL
			response.Theme = p.Theme
		}

		httputil.RespondData(w, response)
	}
}

// UpdateMe updates current user's info
func (h *Handler) UpdateMe() http.HandlerFunc {
	return func(w http.ResponseWriter, r *http.Request) {
		email := middleware.GetEmailFromContext(r.Context())
		if email == "" {
			httputil.RespondError(w, http.StatusUnauthorized, "Unauthorized")
			return
		}

		var req UpdateMeRequest
		if err := json.NewDecoder(r.Body).Decode(&req); err != nil {
			httputil.RespondError(w, http.StatusBadRequest, "Invalid request body")
			return
		}

		// Get user
		u, err := h.userRepo.GetByEmail(email)
		if err != nil {
			httputil.RespondError(w, http.StatusInternalServerError, "Failed to get user")
			return
		}
		if u == nil {
			httputil.RespondError(w, http.StatusNotFound, "User not found")
			return
		}

		// Check for duplicate username (if changing)
		if req.Username != nil && *req.Username != u.Username {
			existing, err := h.userRepo.GetByUsername(*req.Username)
			if err != nil {
				httputil.RespondError(w, http.StatusInternalServerError, "Failed to check username")
				return
			}
			if existing != nil {
				httputil.RespondError(w, http.StatusBadRequest, "Username already taken")
				return
			}
		}

		// Check for duplicate phone (if changing)
		if req.Phone != nil && *req.Phone != u.Phone {
			existing, err := h.userRepo.GetByPhone(*req.Phone)
			if err != nil {
				httputil.RespondError(w, http.StatusInternalServerError, "Failed to check phone")
				return
			}
			if existing != nil {
				httputil.RespondError(w, http.StatusBadRequest, "Phone already taken")
				return
			}
		}

		// Update user fields if provided
		userUpdated := false
		if req.FirstName != nil {
			u.FirstName = *req.FirstName
			userUpdated = true
		}
		if req.LastName != nil {
			u.LastName = *req.LastName
			userUpdated = true
		}
		if req.Username != nil {
			u.Username = *req.Username
			userUpdated = true
		}
		if req.Phone != nil {
			u.Phone = *req.Phone
			userUpdated = true
		}

		if userUpdated {
			if err := h.userRepo.Update(u); err != nil {
				// Check for unique constraint violations (fallback)
				if pqErr, ok := err.(*pq.Error); ok {
					if pqErr.Code.Name() == "unique_violation" {
						if strings.Contains(pqErr.Constraint, "username") {
							httputil.RespondError(w, http.StatusBadRequest, "Username already taken")
							return
						}
						if strings.Contains(pqErr.Constraint, "phone") {
							httputil.RespondError(w, http.StatusBadRequest, "Phone already taken")
							return
						}
					}
				}
				httputil.RespondError(w, http.StatusInternalServerError, "Failed to update user")
				return
			}
		}

		// Update profile fields if provided
		profileReq := &profileModel.UpdateProfileRequest{
			Title:     req.Title,
			Bio:       req.Bio,
			AvatarURL: req.AvatarURL,
			Theme:     req.Theme,
		}

		if req.Title != nil || req.Bio != nil || req.AvatarURL != nil || req.Theme != nil {
			_, err := h.profileRepo.Update(r.Context(), u.UserID, profileReq)
			if err != nil {
				httputil.RespondError(w, http.StatusInternalServerError, "Failed to update profile")
				return
			}
		}

		// Return updated data
		p, _ := h.profileRepo.GetByUserID(r.Context(), u.UserID)

		response := MeResponse{
			FirstName: u.FirstName,
			LastName:  u.LastName,
			Username:  u.Username,
			Email:     u.Email,
			Phone:     u.Phone,
			Theme:     "default",
		}

		if p != nil {
			response.Title = p.Title
			response.Bio = p.Bio
			response.AvatarURL = p.AvatarURL
			response.Theme = p.Theme
		}

		httputil.RespondData(w, response)
	}
}
