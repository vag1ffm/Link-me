package health_handler

import (
	"net/http"

	"link-me-backend/pkg/httputil"
)

// HealthCheckHandler handles health check requests
func HealthCheckHandler() http.HandlerFunc {
	return func(w http.ResponseWriter, r *http.Request) {
		response := map[string]string{
			"status":  "ok",
			"service": "link-me-backend",
		}

		httputil.RespondJSON(w, http.StatusOK, response)
	}
}

