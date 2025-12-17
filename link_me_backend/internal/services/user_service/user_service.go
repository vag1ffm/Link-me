package user_service

import (
	"link-me-backend/internal/repository/user"
)

type UserService struct {
	userRepo *user.UserRepository
}

func NewUserService(userRepo *user.UserRepository) *UserService {
	return &UserService{userRepo: userRepo}
}

// TODO: Implement user service methods
// - GetUsers
// - GetUserByUsername
// - GetUserByEmail
// - UpdateUser
// - DeleteUser

