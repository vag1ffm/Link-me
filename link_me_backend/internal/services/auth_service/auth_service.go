package auth_service

import (
	"context"
	"database/sql"
	"errors"
	"fmt"
	"regexp"
	"strings"
	"time"

	"link-me-backend/config"
	authModel "link-me-backend/internal/models/auth"
	userModel "link-me-backend/internal/models/user"
	authRepo "link-me-backend/internal/repository/auth"
	"link-me-backend/internal/repository/profile"
	"link-me-backend/internal/repository/token"
	"link-me-backend/internal/repository/user"
	"link-me-backend/pkg/auth"

	"github.com/lib/pq"
	"golang.org/x/crypto/bcrypt"
)

type AuthService struct {
	db          *sql.DB
	userRepo    *user.UserRepository
	loginRepo   *authRepo.UserLoginRepository
	tokenRepo   *token.AccessTokenRepository
	profileRepo *profile.ProfileRepository
}

var (
	ErrInvalidCredentials = errors.New("invalid credentials")
)

var (
	emailRegex    = regexp.MustCompile(`^[a-zA-Z0-9._%+\-]+@[a-zA-Z0-9.\-]+\.[a-zA-Z]{2,}$`)
	usernameRegex = regexp.MustCompile(`^[a-zA-Z0-9_]+$`)
	phoneRegex    = regexp.MustCompile(`^\+?[0-9]{10,15}$`)
)

func NewAuthService(db *sql.DB) *AuthService {
	cfg, _ := config.LoadConfig()
	auth.JWTSecret = []byte(cfg.JWT.Secret)

	return &AuthService{
		db:          db,
		userRepo:    user.NewUserRepository(db),
		loginRepo:   authRepo.NewUserLoginRepository(db),
		tokenRepo:   token.NewAccessTokenRepository(db),
		profileRepo: profile.NewProfileRepository(db),
	}
}

// Register registers a new user
func (s *AuthService) Register(ctx context.Context, req *userModel.CreateUserRequest) (*userModel.User, string, string, error) {
	// Normalize input
	req.Email = strings.TrimSpace(strings.ToLower(req.Email))
	req.Username = strings.TrimSpace(req.Username)
	req.FirstName = strings.TrimSpace(req.FirstName)
	req.LastName = strings.TrimSpace(req.LastName)
	req.Phone = strings.TrimSpace(req.Phone)

	// Validate input
	if err := s.validateRegisterRequest(req); err != nil {
		return nil, "", "", err
	}

	// Check if user already exists by email
	existingUser, err := s.userRepo.GetByEmail(req.Email)
	if err != nil {
		return nil, "", "", fmt.Errorf("failed to check email: %w", err)
	}
	if existingUser != nil {
		return nil, "", "", errors.New("user with this email already exists")
	}

	// Check login table too (auth table)
	existingLogin, err := s.loginRepo.GetByEmail(ctx, req.Email)
	if err != nil {
		return nil, "", "", fmt.Errorf("failed to check login email: %w", err)
	}
	if existingLogin != nil {
		return nil, "", "", errors.New("user with this email already exists")
	}

	// Check if user already exists by username
	existingUser, err = s.userRepo.GetByUsername(req.Username)
	if err != nil {
		return nil, "", "", fmt.Errorf("failed to check username: %w", err)
	}
	if existingUser != nil {
		return nil, "", "", errors.New("user with this username already exists")
	}

	// Hash password
	hashedPassword, err := bcrypt.GenerateFromPassword([]byte(req.Password), bcrypt.DefaultCost)
	if err != nil {
		return nil, "", "", errors.New("failed to hash password")
	}

	// Create user
	newUser := &userModel.User{
		FirstName: req.FirstName,
		LastName:  req.LastName,
		Username:  req.Username,
		Email:     req.Email,
		Phone:     req.Phone,
	}

	// Atomic: users + user_login + profile + access_token
	tx, err := s.db.BeginTx(ctx, nil)
	if err != nil {
		return nil, "", "", fmt.Errorf("begin tx: %w", err)
	}
	defer func() { _ = tx.Rollback() }()

	if err := s.userRepo.CreateTx(ctx, tx, newUser); err != nil {
		// Check for unique constraint violations
		if pqErr, ok := err.(*pq.Error); ok {
			if pqErr.Code.Name() == "unique_violation" {
				if strings.Contains(pqErr.Constraint, "email") {
					return nil, "", "", errors.New("user with this email already exists")
				}
				if strings.Contains(pqErr.Constraint, "username") {
					return nil, "", "", errors.New("user with this username already exists")
				}
				if strings.Contains(pqErr.Constraint, "phone") {
					return nil, "", "", errors.New("user with this phone already exists")
				}
			}
		}
		return nil, "", "", fmt.Errorf("failed to create user: %w", err)
	}

	if _, err := s.loginRepo.CreateTx(ctx, tx, newUser.Email, string(hashedPassword), newUser.UserID); err != nil {
		if pqErr, ok := err.(*pq.Error); ok {
			if pqErr.Code.Name() == "unique_violation" && strings.Contains(pqErr.Constraint, "email") {
				return nil, "", "", errors.New("user with this email already exists")
			}
		}
		return nil, "", "", fmt.Errorf("failed to create user login: %w", err)
	}

	// Create empty profile for new user
	if _, err := s.profileRepo.CreateTx(ctx, tx, newUser.UserID); err != nil {
		return nil, "", "", fmt.Errorf("failed to create profile: %w", err)
	}

	// Generate access + refresh tokens (RAW)
	accessToken, refreshToken, err := auth.GenerateTokens(newUser.Email)
	if err != nil {
		return nil, "", "", errors.New("failed to generate tokens")
	}

	now := time.Now()
	dbToken := &authModel.AccessToken{
		Email:                 newUser.Email,
		AccessTokenHash:       auth.HashToken(accessToken),
		RefreshTokenHash:      auth.HashToken(refreshToken),
		AccessTokenExpiresAt:  now.Add(auth.AccessTokenTTL),
		RefreshTokenExpiresAt: now.Add(auth.RefreshTokenTTL),
	}
	if err := s.tokenRepo.CreateTx(ctx, tx, dbToken); err != nil {
		return nil, "", "", fmt.Errorf("failed to persist tokens: %w", err)
	}

	if err := tx.Commit(); err != nil {
		return nil, "", "", fmt.Errorf("commit tx: %w", err)
	}

	return newUser, accessToken, refreshToken, nil
}

// Login authenticates a user and returns a JWT token
func (s *AuthService) Login(ctx context.Context, email, password string) (*userModel.User, string, string, error) {
	// Normalize email
	email = strings.TrimSpace(strings.ToLower(email))

	// Validate input
	if email == "" {
		return nil, "", "", errors.New("email is required")
	}
	if password == "" {
		return nil, "", "", errors.New("password is required")
	}
	if !emailRegex.MatchString(email) {
		return nil, "", "", errors.New("invalid email format")
	}

	loginRow, err := s.loginRepo.GetByEmail(ctx, email)
	if err != nil {
		return nil, "", "", fmt.Errorf("failed to get login: %w", err)
	}
	if loginRow == nil || !loginRow.IsActive {
		return nil, "", "", ErrInvalidCredentials
	}

	// Verify password against user_login.password_hash
	if err := bcrypt.CompareHashAndPassword([]byte(loginRow.PasswordHash), []byte(password)); err != nil {
		_ = s.loginRepo.SetFailedAttempts(ctx, loginRow.ID, loginRow.FailedAttempts+1)
		return nil, "", "", ErrInvalidCredentials
	}

	// success: reset attempts, update last_login
	_ = s.loginRepo.SetFailedAttempts(ctx, loginRow.ID, 0)
	_ = s.loginRepo.TouchLastLogin(ctx, loginRow.ID)

	// Load user row
	user, err := s.userRepo.GetByID(loginRow.UserID)
	if err != nil {
		return nil, "", "", fmt.Errorf("failed to get user: %w", err)
	}
	if user == nil {
		return nil, "", "", ErrInvalidCredentials
	}

	// Generate access + refresh tokens (RAW)
	accessToken, refreshToken, err := auth.GenerateTokens(user.Email)
	if err != nil {
		return nil, "", "", errors.New("failed to generate tokens")
	}

	// Persist HASHES in DB
	now := time.Now()
	dbToken := &authModel.AccessToken{
		Email:                 user.Email,
		AccessTokenHash:       auth.HashToken(accessToken),
		RefreshTokenHash:      auth.HashToken(refreshToken),
		AccessTokenExpiresAt:  now.Add(auth.AccessTokenTTL),
		RefreshTokenExpiresAt: now.Add(auth.RefreshTokenTTL),
	}
	if err := s.tokenRepo.Create(ctx, dbToken); err != nil {
		return nil, "", "", fmt.Errorf("failed to persist tokens: %w", err)
	}

	return user, accessToken, refreshToken, nil
}

// ChangePassword verifies current password, updates it, and issues fresh tokens.
func (s *AuthService) ChangePassword(ctx context.Context, email, currentPassword, newPassword string) (string, string, error) {
	email = strings.TrimSpace(strings.ToLower(email))
	currentPassword = strings.TrimSpace(currentPassword)
	newPassword = strings.TrimSpace(newPassword)

	if email == "" {
		return "", "", errors.New("email is required")
	}
	if currentPassword == "" {
		return "", "", errors.New("current_password is required")
	}
	if newPassword == "" {
		return "", "", errors.New("new_password is required")
	}
	if len(newPassword) < 6 {
		return "", "", errors.New("new password must be at least 6 characters")
	}
	if len(newPassword) > 128 {
		return "", "", errors.New("new password is too long")
	}

	loginRow, err := s.loginRepo.GetByEmail(ctx, email)
	if err != nil {
		return "", "", fmt.Errorf("failed to get login: %w", err)
	}
	if loginRow == nil || !loginRow.IsActive {
		return "", "", ErrInvalidCredentials
	}

	if err := bcrypt.CompareHashAndPassword([]byte(loginRow.PasswordHash), []byte(currentPassword)); err != nil {
		return "", "", ErrInvalidCredentials
	}

	hashed, err := bcrypt.GenerateFromPassword([]byte(newPassword), bcrypt.DefaultCost)
	if err != nil {
		return "", "", errors.New("failed to hash password")
	}

	// Atomic: update user_login + rotate tokens
	tx, err := s.db.BeginTx(ctx, nil)
	if err != nil {
		return "", "", fmt.Errorf("begin tx: %w", err)
	}
	defer func() { _ = tx.Rollback() }()

	// update user_login password hash
	if _, err := tx.ExecContext(ctx, `
		UPDATE user_login SET password_hash = $1 WHERE user_login_id = $2
	`, string(hashed), loginRow.ID); err != nil {
		return "", "", fmt.Errorf("update user_login password: %w", err)
	}

	// rotate sessions
	_ = s.tokenRepo.DeleteByEmailTx(ctx, tx, email)

	accessToken, refreshToken, err := auth.GenerateTokens(email)
	if err != nil {
		return "", "", errors.New("failed to generate tokens")
	}

	now := time.Now()
	dbToken := &authModel.AccessToken{
		Email:                 email,
		AccessTokenHash:       auth.HashToken(accessToken),
		RefreshTokenHash:      auth.HashToken(refreshToken),
		AccessTokenExpiresAt:  now.Add(auth.AccessTokenTTL),
		RefreshTokenExpiresAt: now.Add(auth.RefreshTokenTTL),
	}
	if err := s.tokenRepo.CreateTx(ctx, tx, dbToken); err != nil {
		return "", "", fmt.Errorf("failed to persist tokens: %w", err)
	}

	if err := tx.Commit(); err != nil {
		return "", "", fmt.Errorf("commit tx: %w", err)
	}

	return accessToken, refreshToken, nil
}

// Refresh rotates tokens using refresh_token cookie.
func (s *AuthService) Refresh(ctx context.Context, refreshToken string) (string, string, error) {
	if strings.TrimSpace(refreshToken) == "" {
		return "", "", errors.New("refresh token is required")
	}

	claims, err := auth.ParseToken(refreshToken, auth.JWTSecret)
	if err != nil {
		return "", "", errors.New("invalid refresh token")
	}
	if claims.Type != auth.TokenTypeRefresh {
		return "", "", errors.New("invalid refresh token type")
	}

	// Ensure refresh token exists in DB (HASH match + not expired)
	email, err := s.tokenRepo.GetEmailByRefreshHash(ctx, auth.HashToken(refreshToken))
	if err != nil {
		return "", "", fmt.Errorf("failed to validate refresh token: %w", err)
	}
	if email == "" {
		return "", "", errors.New("refresh token not found")
	}

	accessToken, newRefreshToken, err := auth.GenerateTokens(email)
	if err != nil {
		return "", "", errors.New("failed to generate tokens")
	}

	now := time.Now()
	dbToken := &authModel.AccessToken{
		Email:                 email,
		AccessTokenHash:       auth.HashToken(accessToken),
		RefreshTokenHash:      auth.HashToken(newRefreshToken),
		AccessTokenExpiresAt:  now.Add(auth.AccessTokenTTL),
		RefreshTokenExpiresAt: now.Add(auth.RefreshTokenTTL),
	}
	if err := s.tokenRepo.Create(ctx, dbToken); err != nil {
		return "", "", fmt.Errorf("failed to persist tokens: %w", err)
	}

	return accessToken, newRefreshToken, nil
}

// Logout deletes persisted tokens for this email.
func (s *AuthService) Logout(ctx context.Context, email string) error {
	email = strings.TrimSpace(strings.ToLower(email))
	if email == "" {
		return nil
	}
	return s.tokenRepo.DeleteByEmail(ctx, email)
}

// validateRegisterRequest validates registration request
func (s *AuthService) validateRegisterRequest(req *userModel.CreateUserRequest) error {
	// FirstName validation
	if req.FirstName == "" {
		return errors.New("first_name is required")
	}
	if len(req.FirstName) > 100 {
		return errors.New("first_name is too long")
	}

	// LastName validation
	if req.LastName == "" {
		return errors.New("last_name is required")
	}
	if len(req.LastName) > 100 {
		return errors.New("last_name is too long")
	}

	// Username validation
	if req.Username == "" {
		return errors.New("username is required")
	}
	if len(req.Username) < 3 {
		return errors.New("username must be at least 3 characters")
	}
	if len(req.Username) > 30 {
		return errors.New("username must be no more than 30 characters")
	}
	if !usernameRegex.MatchString(req.Username) {
		return errors.New("username can only contain letters, numbers, and underscores")
	}

	// Email validation
	if req.Email == "" {
		return errors.New("email is required")
	}
	if len(req.Email) > 255 {
		return errors.New("email is too long")
	}
	if !emailRegex.MatchString(req.Email) {
		return errors.New("invalid email format")
	}

	// Phone validation
	if req.Phone == "" {
		return errors.New("phone is required")
	}
	if !phoneRegex.MatchString(req.Phone) {
		return errors.New("invalid phone format")
	}

	// Password validation
	if req.Password == "" {
		return errors.New("password is required")
	}
	if len(req.Password) < 6 {
		return errors.New("password must be at least 6 characters")
	}
	if len(req.Password) > 128 {
		return errors.New("password is too long")
	}

	return nil
}
