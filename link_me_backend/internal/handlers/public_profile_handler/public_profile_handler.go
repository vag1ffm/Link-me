package public_profile_handler

import (
	"errors"
	"net/http"

	"link-me-backend/internal/services/public_profile_service"
	"link-me-backend/pkg/httputil"

	"github.com/gorilla/mux"
)

type Handler struct {
	service *public_profile_service.PublicProfileService
}

func NewHandler(service *public_profile_service.PublicProfileService) *Handler {
	return &Handler{service: service}
}

// GetPublicProfile handles GET /users/:username
func (h *Handler) GetPublicProfile(w http.ResponseWriter, r *http.Request) {
	vars := mux.Vars(r)
	username := vars["username"]

	if username == "" {
		httputil.RespondError(w, http.StatusBadRequest, "Username is required")
		return
	}

	profile, err := h.service.GetPublicProfile(r.Context(), username)
	if err != nil {
		if errors.Is(err, public_profile_service.ErrUserNotFound) {
			httputil.RespondError(w, http.StatusNotFound, "User not found")
			return
		}
		httputil.RespondError(w, http.StatusInternalServerError, "Failed to get profile")
		return
	}

	httputil.RespondSuccess(w, profile, "Profile retrieved successfully")
}

