package profile_handler

import (
	"net/http"

	"link-me-backend/internal/services/profile_service"
	"link-me-backend/pkg/httputil"

	"github.com/gorilla/mux"
)

// GetProfileHandler handles getting a user profile
func GetProfileHandler(service *profile_service.ProfileService) http.HandlerFunc {
	return func(w http.ResponseWriter, r *http.Request) {
		vars := mux.Vars(r)
		username := vars["username"]

		// TODO: Implement get profile logic
		httputil.RespondSuccess(w, map[string]string{"username": username}, "Get profile endpoint - to be implemented")
	}
}

// UpdateProfileHandler handles updating a user profile
func UpdateProfileHandler(service *profile_service.ProfileService) http.HandlerFunc {
	return func(w http.ResponseWriter, r *http.Request) {
		vars := mux.Vars(r)
		username := vars["username"]

		// TODO: Implement update profile logic
		httputil.RespondSuccess(w, map[string]string{"username": username}, "Update profile endpoint - to be implemented")
	}
}
