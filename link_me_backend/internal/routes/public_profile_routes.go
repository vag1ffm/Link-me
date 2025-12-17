package routes

import (
	"database/sql"

	"link-me-backend/internal/handlers/public_profile_handler"
	linkRepo "link-me-backend/internal/repository/link"
	profileRepo "link-me-backend/internal/repository/profile"
	projectRepo "link-me-backend/internal/repository/project"
	techStackRepo "link-me-backend/internal/repository/tech_stack"
	userRepo "link-me-backend/internal/repository/user"
	"link-me-backend/internal/services/public_profile_service"

	"github.com/gorilla/mux"
)

func InitPublicProfileRoutes(r *mux.Router, db *sql.DB) {
	// Create repositories
	userRepository := userRepo.NewUserRepository(db)
	profileRepository := profileRepo.NewProfileRepository(db)
	linkRepository := linkRepo.NewLinkRepository(db)
	projectRepository := projectRepo.NewProjectRepository(db)
	techStackRepository := techStackRepo.NewTechStackRepository(db)

	// Create service
	service := public_profile_service.NewPublicProfileService(
		userRepository,
		profileRepository,
		linkRepository,
		projectRepository,
		techStackRepository,
	)

	// Create handler
	handler := public_profile_handler.NewHandler(service)

	// Public profile route (no auth required)
	r.HandleFunc("/profile/{username}", handler.GetPublicProfile).Methods("GET", "OPTIONS")
}

