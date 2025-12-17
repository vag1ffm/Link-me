package middleware

import (
	"context"
	"log"
	"net/http"
	"time"

	"link-me-backend/pkg/auth"
	"link-me-backend/pkg/httputil"
)

type contextKey string

const (
	ContextKeyEmail contextKey = "email"
	ContextKeyUser  contextKey = "user"
)

// Logging middleware logs HTTP requests
func Logging(next http.Handler) http.Handler {
	return http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		start := time.Now()
		
		next.ServeHTTP(w, r)
		
		log.Printf(
			"%s %s %s %v",
			r.Method,
			r.RequestURI,
			r.RemoteAddr,
			time.Since(start),
		)
	})
}

// CORS middleware handles CORS headers
func CORS(next http.Handler) http.Handler {
	return http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		httputil.SetCORSHeaders(w, r)

		if r.Method == "OPTIONS" {
			w.WriteHeader(http.StatusOK)
			return
		}

		next.ServeHTTP(w, r)
	})
}

// RequireAuth middleware validates JWT token and extracts user email
func RequireAuth(next http.Handler) http.Handler {
	return http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		// Try to get token from cookie first
		tokenString := auth.ExtractTokenFromCookie(r)
		if tokenString == "" {
			// Try Authorization header
			tokenString = auth.ExtractTokenFromHeader(r)
		}

		if tokenString == "" {
			httputil.RespondError(w, http.StatusUnauthorized, "Unauthorized: token required")
			return
		}

		claims, err := auth.ParseToken(tokenString, auth.JWTSecret)
		if err != nil {
			httputil.RespondError(w, http.StatusUnauthorized, "Unauthorized: invalid token")
			return
		}

		email := claims.Subject
		if email == "" {
			log.Printf("Authentication error: Token subject (email) is empty")
			httputil.RespondError(w, http.StatusUnauthorized, "Unauthorized: Invalid token claims")
			return
		}

		ctx := context.WithValue(r.Context(), ContextKeyEmail, email)
		next.ServeHTTP(w, r.WithContext(ctx))
	})
}

// GetEmailFromContext extracts email from request context
func GetEmailFromContext(ctx context.Context) string {
	if email, ok := ctx.Value(ContextKeyEmail).(string); ok {
		return email
	}
	return ""
}
