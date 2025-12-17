package routes

import (
	"database/sql"

	"link-me-backend/internal/handlers/project_handler"
	"link-me-backend/internal/middleware"
	"link-me-backend/internal/repository/active_plan"
	"link-me-backend/internal/repository/project"
	"link-me-backend/internal/repository/user"
	"link-me-backend/internal/services/project_service"

	"github.com/gorilla/mux"
)

func InitProjectRoutes(r *mux.Router, db *sql.DB) {
	// Create repositories
	projectRepo := project.NewProjectRepository(db)
	activePlanRepo := active_plan.NewActivePlanRepository(db)
	userRepo := user.NewUserRepository(db)

	// Create service with dependencies
	projectService := project_service.NewProjectService(projectRepo, activePlanRepo)

	// Create handler with dependencies
	handler := project_handler.NewHandler(projectService, userRepo)

	// Project routes (protected)
	projects := r.PathPrefix("/projects").Subrouter()
	projects.Use(middleware.RequireAuth)

	// CRUD operations
	projects.HandleFunc("", handler.GetProjects()).Methods("GET")
	projects.HandleFunc("", handler.CreateProject()).Methods("POST")
	projects.HandleFunc("/reorder", handler.ReorderProjects()).Methods("PUT")
	projects.HandleFunc("/{id}", handler.GetProject()).Methods("GET")
	projects.HandleFunc("/{id}", handler.UpdateProject()).Methods("PUT")
	projects.HandleFunc("/{id}", handler.DeleteProject()).Methods("DELETE")
	projects.HandleFunc("/{id}/toggle", handler.ToggleProject()).Methods("PATCH")
}
