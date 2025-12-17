package routes

import (
	"database/sql"

	"link-me-backend/internal/handlers/active_plan_handler"
	"link-me-backend/internal/handlers/plan_handler"
	"link-me-backend/internal/middleware"
	"link-me-backend/internal/repository/active_plan"
	"link-me-backend/internal/repository/plan"
	"link-me-backend/internal/repository/user"

	"github.com/gorilla/mux"
)

func InitPlanRoutes(r *mux.Router, db *sql.DB) {
	// Create repositories
	planRepo := plan.NewPlanRepository(db)
	activePlanRepo := active_plan.NewActivePlanRepository(db)
	userRepo := user.NewUserRepository(db)

	// Create handler
	activePlanHandler := active_plan_handler.NewHandler(activePlanRepo, userRepo)

	// Plan routes (public)
	r.HandleFunc("/plans", plan_handler.GetPlansHandler(planRepo)).Methods("GET")
	r.HandleFunc("/plans/{id}", plan_handler.GetPlanHandler(planRepo)).Methods("GET")

	// Active plan routes (protected)
	r.Handle("/me/plan", middleware.RequireAuth(activePlanHandler.GetMyActivePlan())).Methods("GET")
	r.Handle("/me/plan/auto-renew", middleware.RequireAuth(activePlanHandler.ToggleAutoRenew())).Methods("PUT")
}
