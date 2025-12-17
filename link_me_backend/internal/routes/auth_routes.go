package routes

import (
	"database/sql"

	"link-me-backend/internal/handlers/auth_handler"
	"link-me-backend/internal/middleware"
	"link-me-backend/internal/services/auth_service"

	"github.com/gorilla/mux"
)

func InitAuthRoutes(r *mux.Router, db *sql.DB) {
	// Create auth service
	authService := auth_service.NewAuthService(db)

	// Auth routes
	r.HandleFunc("/auth/register", auth_handler.RegisterHandler(authService)).Methods("POST")
	r.HandleFunc("/auth/login", auth_handler.LoginHandler(authService)).Methods("POST")
	r.HandleFunc("/auth/refresh", auth_handler.RefreshTokenHandler(authService)).Methods("POST")

	// Protected auth routes
	r.Handle("/auth/logout", middleware.RequireAuth(auth_handler.LogoutHandler(authService))).Methods("POST")

	// Core routes
	r.Handle("/core/password/change", middleware.RequireAuth(auth_handler.ChangePasswordHandler(authService))).Methods("PUT")
}
