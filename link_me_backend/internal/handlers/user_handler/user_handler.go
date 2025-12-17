package user_handler

import (
	"net/http"

	"link-me-backend/internal/services/user_service"
	"link-me-backend/pkg/httputil"

	"github.com/gorilla/mux"
)

// GetUsersHandler handles getting all users
func GetUsersHandler(service *user_service.UserService) http.HandlerFunc {
	return func(w http.ResponseWriter, r *http.Request) {
		// TODO: Implement get users logic
		httputil.RespondSuccess(w, nil, "Get users endpoint - to be implemented")
	}
}

// GetUserByUsernameHandler handles getting a specific user by username
func GetUserByUsernameHandler(service *user_service.UserService) http.HandlerFunc {
	return func(w http.ResponseWriter, r *http.Request) {
		vars := mux.Vars(r)
		username := vars["username"]

		// TODO: Implement get user by username logic
		httputil.RespondSuccess(w, map[string]string{"username": username}, "Get user by username endpoint - to be implemented")
	}
}

// UpdateUserHandler handles updating a user
func UpdateUserHandler(service *user_service.UserService) http.HandlerFunc {
	return func(w http.ResponseWriter, r *http.Request) {
		vars := mux.Vars(r)
		username := vars["username"]

		// TODO: Implement update user logic
		httputil.RespondSuccess(w, map[string]string{"username": username}, "Update user endpoint - to be implemented")
	}
}

// DeleteUserHandler handles deleting a user
func DeleteUserHandler(service *user_service.UserService) http.HandlerFunc {
	return func(w http.ResponseWriter, r *http.Request) {
		vars := mux.Vars(r)
		username := vars["username"]

		// TODO: Implement delete user logic
		httputil.RespondSuccess(w, map[string]string{"username": username}, "Delete user endpoint - to be implemented")
	}
}

