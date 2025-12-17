package routes

import (
	"database/sql"

	"link-me-backend/internal/handlers/me_handler"
	"link-me-backend/internal/middleware"
	"link-me-backend/internal/repository/profile"
	"link-me-backend/internal/repository/user"

	"github.com/gorilla/mux"
)

func InitMeRoutes(r *mux.Router, db *sql.DB) {
	// Create repositories
	userRepo := user.NewUserRepository(db)
	profileRepo := profile.NewProfileRepository(db)

	// Create handler
	handler := me_handler.NewHandler(userRepo, profileRepo)

	// Me routes (protected)
	r.Handle("/me", middleware.RequireAuth(handler.GetMe())).Methods("GET")
	r.Handle("/me", middleware.RequireAuth(handler.UpdateMe())).Methods("PUT")
}

