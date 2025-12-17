package httputil

import (
	"net/http"
	"os"
	"strings"
)

// SetCORSHeaders sets CORS headers on the response
func SetCORSHeaders(w http.ResponseWriter, r *http.Request) {
	origin := r.Header.Get("Origin")
	allowed := strings.TrimSpace(os.Getenv("CORS_ORIGIN"))
	// If explicitly configured (comma-separated), only allow those.
	if allowed != "" && origin != "" {
		for _, o := range strings.Split(allowed, ",") {
			if strings.TrimSpace(o) == origin {
				w.Header().Set("Access-Control-Allow-Origin", origin)
				break
			}
		}
	} else if origin != "" {
		// Dev-friendly default: reflect origin (works with credentials).
		w.Header().Set("Access-Control-Allow-Origin", origin)
	}
	w.Header().Set("Vary", "Origin")

	// Methods
	w.Header().Set("Access-Control-Allow-Methods", "GET, POST, PUT, DELETE, OPTIONS")

	// Headers: echo preflight requested headers when present.
	if reqHeaders := strings.TrimSpace(r.Header.Get("Access-Control-Request-Headers")); reqHeaders != "" {
		w.Header().Set("Access-Control-Allow-Headers", reqHeaders)
		w.Header().Add("Vary", "Access-Control-Request-Headers")
	} else {
		w.Header().Set("Access-Control-Allow-Headers", "Content-Type, Authorization")
	}

	w.Header().Set("Access-Control-Allow-Credentials", "true")
	w.Header().Set("Access-Control-Max-Age", "86400")
}
