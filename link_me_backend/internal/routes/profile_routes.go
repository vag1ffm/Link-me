package routes

import (
	"database/sql"

	"link-me-backend/internal/handlers/profile_handler"
	"link-me-backend/internal/middleware"
	"link-me-backend/internal/repository/profile"
	"link-me-backend/internal/services/profile_service"

	"github.com/gorilla/mux"
)

func InitProfileRoutes(r *mux.Router, db *sql.DB) {
	// Create repository and service
	profileRepo := profile.NewProfileRepository(db)
	profileService := profile_service.NewProfileService(profileRepo)

	// Profile routes
	profiles := r.PathPrefix("/profiles").Subrouter()

	// Public profile route
	profiles.HandleFunc("/{username}", profile_handler.GetProfileHandler(profileService)).Methods("GET")

	// Protected profile routes
	profiles.Handle("/{username}", middleware.RequireAuth(profile_handler.UpdateProfileHandler(profileService))).Methods("PUT")
}

