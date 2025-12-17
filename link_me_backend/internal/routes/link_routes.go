package routes

import (
	"database/sql"

	"link-me-backend/internal/handlers/link_handler"
	"link-me-backend/internal/middleware"
	"link-me-backend/internal/repository/active_plan"
	"link-me-backend/internal/repository/link"
	"link-me-backend/internal/repository/user"
	"link-me-backend/internal/services/link_service"

	"github.com/gorilla/mux"
)

func InitLinkRoutes(r *mux.Router, db *sql.DB) {
	// Create repositories
	linkRepo := link.NewLinkRepository(db)
	activePlanRepo := active_plan.NewActivePlanRepository(db)
	userRepo := user.NewUserRepository(db)

	// Create service with dependencies
	linkService := link_service.NewLinkService(linkRepo, activePlanRepo)

	// Create handler with dependencies
	handler := link_handler.NewHandler(linkService, userRepo)

	// Link routes (protected)
	links := r.PathPrefix("/links").Subrouter()
	links.Use(middleware.RequireAuth)

	// CRUD operations
	links.HandleFunc("", handler.GetLinks()).Methods("GET")
	links.HandleFunc("", handler.CreateLink()).Methods("POST")
	links.HandleFunc("/reorder", handler.ReorderLinks()).Methods("PUT")
	links.HandleFunc("/{id}", handler.GetLink()).Methods("GET")
	links.HandleFunc("/{id}", handler.UpdateLink()).Methods("PUT")
	links.HandleFunc("/{id}", handler.DeleteLink()).Methods("DELETE")
	links.HandleFunc("/{id}/toggle", handler.ToggleLink()).Methods("PATCH")
}
