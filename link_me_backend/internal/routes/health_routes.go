package routes

import (
	"link-me-backend/internal/handlers/health_handler"

	"github.com/gorilla/mux"
)

func InitHealthRoutes(r *mux.Router) {
	// Health check route (public)
	r.HandleFunc("/health", health_handler.HealthCheckHandler()).Methods("GET")
}

