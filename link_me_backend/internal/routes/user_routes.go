package routes

import (
	"database/sql"

	"link-me-backend/internal/handlers/user_handler"
	"link-me-backend/internal/middleware"
	"link-me-backend/internal/repository/user"
	"link-me-backend/internal/services/user_service"

	"github.com/gorilla/mux"
)

func InitUserRoutes(r *mux.Router, db *sql.DB) {
	// Create repository and service
	userRepo := user.NewUserRepository(db)
	userService := user_service.NewUserService(userRepo)

	// User routes (protected)
	users := r.PathPrefix("/users").Subrouter()
	users.Use(middleware.RequireAuth)

	users.HandleFunc("", user_handler.GetUsersHandler(userService)).Methods("GET")
	users.HandleFunc("/{username}", user_handler.GetUserByUsernameHandler(userService)).Methods("GET")
	users.HandleFunc("/{username}", user_handler.UpdateUserHandler(userService)).Methods("PUT")
	users.HandleFunc("/{username}", user_handler.DeleteUserHandler(userService)).Methods("DELETE")
}

