package auth_handler

import (
	"encoding/json"
	"net/http"

	"link-me-backend/internal/middleware"
	"link-me-backend/internal/services/auth_service"
	"link-me-backend/pkg/auth"
	"link-me-backend/pkg/cookie"
	"link-me-backend/pkg/httputil"

	userModel "link-me-backend/internal/models/user"
)

type RegisterRequest struct {
	FirstName string `json:"first_name"`
	LastName  string `json:"last_name"`
	Username  string `json:"username"`
	Email     string `json:"email"`
	Phone     string `json:"phone"`
	Password  string `json:"password"`
}

type LoginRequest struct {
	Email    string `json:"email"`
	Password string `json:"password"`
}

type ChangePasswordRequest struct {
	CurrentPassword string `json:"current_password"`
	NewPassword     string `json:"new_password"`
}

// RegisterHandler handles user registration
func RegisterHandler(service *auth_service.AuthService) http.HandlerFunc {
	return func(w http.ResponseWriter, r *http.Request) {
		var req RegisterRequest
		if err := json.NewDecoder(r.Body).Decode(&req); err != nil {
			httputil.RespondError(w, http.StatusBadRequest, "Invalid request body")
			return
		}

		// Convert to service request
		createReq := &userModel.CreateUserRequest{
			FirstName: req.FirstName,
			LastName:  req.LastName,
			Username:  req.Username,
			Email:     req.Email,
			Phone:     req.Phone,
			Password:  req.Password,
		}

		// Register user
		_, accessToken, refreshToken, err := service.Register(r.Context(), createReq)
		if err != nil {
			httputil.RespondError(w, http.StatusBadRequest, err.Error())
			return
		}

		// Set auth cookies
		cookie.SetAuthCookies(w, accessToken, refreshToken)

		w.WriteHeader(http.StatusOK)
	}
}

// LoginHandler handles user login
func LoginHandler(service *auth_service.AuthService) http.HandlerFunc {
	return func(w http.ResponseWriter, r *http.Request) {
		var req LoginRequest
		if err := json.NewDecoder(r.Body).Decode(&req); err != nil {
			httputil.RespondError(w, http.StatusBadRequest, "Invalid request body")
			return
		}

		// Login user
		_, accessToken, refreshToken, err := service.Login(r.Context(), req.Email, req.Password)
		if err != nil {
			httputil.RespondError(w, http.StatusUnauthorized, err.Error())
			return
		}

		// Set auth cookies
		cookie.SetAuthCookies(w, accessToken, refreshToken)

		w.WriteHeader(http.StatusOK)
	}
}

// LogoutHandler handles user logout
func LogoutHandler(service *auth_service.AuthService) http.HandlerFunc {
	return func(w http.ResponseWriter, r *http.Request) {
		// Best-effort: remove sessions from DB too
		email := middleware.GetEmailFromContext(r.Context())
		_ = service.Logout(r.Context(), email)

		// Clear auth cookies
		cookie.ClearAuthCookies(w)

		w.WriteHeader(http.StatusOK)
	}
}

// ChangePasswordHandler changes password for current authenticated user.
func ChangePasswordHandler(service *auth_service.AuthService) http.HandlerFunc {
	return func(w http.ResponseWriter, r *http.Request) {
		email := middleware.GetEmailFromContext(r.Context())
		if email == "" {
			httputil.RespondError(w, http.StatusUnauthorized, "Unauthorized")
			return
		}

		var req ChangePasswordRequest
		if err := json.NewDecoder(r.Body).Decode(&req); err != nil {
			httputil.RespondError(w, http.StatusBadRequest, "Invalid request body")
			return
		}

		accessToken, refreshToken, err := service.ChangePassword(r.Context(), email, req.CurrentPassword, req.NewPassword)
		if err != nil {
			if err == auth_service.ErrInvalidCredentials {
				httputil.RespondError(w, http.StatusUnauthorized, "Invalid credentials")
				return
			}
			httputil.RespondError(w, http.StatusBadRequest, err.Error())
			return
		}

		cookie.SetAuthCookies(w, accessToken, refreshToken)
		w.WriteHeader(http.StatusOK)
	}
}

// RefreshTokenHandler handles token refresh
func RefreshTokenHandler(service *auth_service.AuthService) http.HandlerFunc {
	return func(w http.ResponseWriter, r *http.Request) {
		refreshToken := auth.ExtractRefreshTokenFromCookie(r)
		accessToken, newRefreshToken, err := service.Refresh(r.Context(), refreshToken)
		if err != nil {
			httputil.RespondError(w, http.StatusUnauthorized, err.Error())
			return
		}

		cookie.SetAuthCookies(w, accessToken, newRefreshToken)
		w.WriteHeader(http.StatusOK)
	}
}
