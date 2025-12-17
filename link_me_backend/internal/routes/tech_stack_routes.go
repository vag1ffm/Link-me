package routes

import (
	"database/sql"

	"link-me-backend/internal/handlers/tech_stack_handler"
	"link-me-backend/internal/middleware"
	"link-me-backend/internal/repository/active_plan"
	"link-me-backend/internal/repository/tech_stack"
	"link-me-backend/internal/repository/user"
	"link-me-backend/internal/services/tech_stack_service"

	"github.com/gorilla/mux"
)

func InitTechStackRoutes(r *mux.Router, db *sql.DB) {
	// Create repositories
	techStackRepo := tech_stack.NewTechStackRepository(db)
	activePlanRepo := active_plan.NewActivePlanRepository(db)
	userRepo := user.NewUserRepository(db)

	// Create service with dependencies
	techStackService := tech_stack_service.NewTechStackService(techStackRepo, activePlanRepo)

	// Create handler with dependencies
	handler := tech_stack_handler.NewHandler(techStackService, userRepo)

	// Tech Stack routes (protected) - under /me/tech-stack
	techStack := r.PathPrefix("/me/tech-stack").Subrouter()
	techStack.Use(middleware.RequireAuth)

	// Get full tech stack
	techStack.HandleFunc("", handler.GetTechStack()).Methods("GET")

	// Category operations
	techStack.HandleFunc("/categories", handler.CreateCategory()).Methods("POST")
	techStack.HandleFunc("/categories/reorder", handler.ReorderCategories()).Methods("PUT")
	techStack.HandleFunc("/categories/{id}", handler.UpdateCategory()).Methods("PUT")
	techStack.HandleFunc("/categories/{id}", handler.DeleteCategory()).Methods("DELETE")

	// Technology operations
	techStack.HandleFunc("/technologies", handler.CreateTechnology()).Methods("POST")
	techStack.HandleFunc("/technologies/reorder", handler.ReorderTechnologies()).Methods("PUT")
	techStack.HandleFunc("/technologies/{id}", handler.DeleteTechnology()).Methods("DELETE")
}

