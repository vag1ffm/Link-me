package user

import (
	"context"
	"database/sql"
	"errors"

	userModel "link-me-backend/internal/models/user"
)

type UserRepository struct {
	db *sql.DB
}

func NewUserRepository(db *sql.DB) *UserRepository {
	return &UserRepository{db: db}
}

type execer interface {
	ExecContext(ctx context.Context, query string, args ...any) (sql.Result, error)
	QueryRowContext(ctx context.Context, query string, args ...any) *sql.Row
}

// Create creates a new user
func (r *UserRepository) Create(user *userModel.User) error {
	return r.CreateCtx(context.Background(), user)
}

func (r *UserRepository) CreateCtx(ctx context.Context, user *userModel.User) error {
	return r.createWith(ctx, r.db, user)
}

func (r *UserRepository) CreateTx(ctx context.Context, tx *sql.Tx, user *userModel.User) error {
	return r.createWith(ctx, tx, user)
}

func (r *UserRepository) createWith(ctx context.Context, q execer, user *userModel.User) error {
	query := `
		INSERT INTO users (
			first_name, last_name, middle_name, dob, email, phone, username,
			mailing_subscription, sms_subscription, avatar_url, user_key
		)
		VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, gen_random_uuid())
		RETURNING user_id, user_key
	`

	err := q.QueryRowContext(ctx, query,
		user.FirstName,
		user.LastName,
		user.MiddleName,
		user.DOB,
		user.Email,
		user.Phone,
		user.Username,
		user.MailingSubscription,
		user.SMSSubscription,
		user.AvatarURL,
	).Scan(&user.UserID, &user.UserKey)
	if err != nil {
		return err
	}

	return nil
}

// GetByEmail retrieves a user by email
func (r *UserRepository) GetByEmail(email string) (*userModel.User, error) {
	query := `
		SELECT user_id, first_name, last_name, middle_name, dob, email, phone, username,
		       mailing_subscription, sms_subscription, avatar_url, user_key
		FROM users
		WHERE email = $1
	`

	var user userModel.User
	err := r.db.QueryRow(query, email).Scan(
		&user.UserID,
		&user.FirstName,
		&user.LastName,
		&user.MiddleName,
		&user.DOB,
		&user.Email,
		&user.Phone,
		&user.Username,
		&user.MailingSubscription,
		&user.SMSSubscription,
		&user.AvatarURL,
		&user.UserKey,
	)
	if err != nil {
		if err == sql.ErrNoRows {
			return nil, nil
		}
		return nil, err
	}

	return &user, nil
}

// GetByUsername retrieves a user by username
func (r *UserRepository) GetByUsername(username string) (*userModel.User, error) {
	query := `
		SELECT user_id, first_name, last_name, middle_name, dob, email, phone, username,
		       mailing_subscription, sms_subscription, avatar_url, user_key
		FROM users
		WHERE username = $1
	`

	var user userModel.User
	err := r.db.QueryRow(query, username).Scan(
		&user.UserID,
		&user.FirstName,
		&user.LastName,
		&user.MiddleName,
		&user.DOB,
		&user.Email,
		&user.Phone,
		&user.Username,
		&user.MailingSubscription,
		&user.SMSSubscription,
		&user.AvatarURL,
		&user.UserKey,
	)
	if err != nil {
		if err == sql.ErrNoRows {
			return nil, nil
		}
		return nil, err
	}

	return &user, nil
}

// GetByPhone retrieves a user by phone
func (r *UserRepository) GetByPhone(phone string) (*userModel.User, error) {
	query := `
		SELECT user_id, first_name, last_name, middle_name, dob, email, phone, username,
		       mailing_subscription, sms_subscription, avatar_url, user_key
		FROM users
		WHERE phone = $1
	`

	var user userModel.User
	err := r.db.QueryRow(query, phone).Scan(
		&user.UserID,
		&user.FirstName,
		&user.LastName,
		&user.MiddleName,
		&user.DOB,
		&user.Email,
		&user.Phone,
		&user.Username,
		&user.MailingSubscription,
		&user.SMSSubscription,
		&user.AvatarURL,
		&user.UserKey,
	)
	if err != nil {
		if err == sql.ErrNoRows {
			return nil, nil
		}
		return nil, err
	}

	return &user, nil
}

// GetByID retrieves a user by ID
func (r *UserRepository) GetByID(id int64) (*userModel.User, error) {
	query := `
		SELECT user_id, first_name, last_name, middle_name, dob, email, phone, username,
		       mailing_subscription, sms_subscription, avatar_url, user_key
		FROM users
		WHERE user_id = $1
	`

	var user userModel.User
	err := r.db.QueryRow(query, id).Scan(
		&user.UserID,
		&user.FirstName,
		&user.LastName,
		&user.MiddleName,
		&user.DOB,
		&user.Email,
		&user.Phone,
		&user.Username,
		&user.MailingSubscription,
		&user.SMSSubscription,
		&user.AvatarURL,
		&user.UserKey,
	)
	if err != nil {
		if err == sql.ErrNoRows {
			return nil, nil
		}
		return nil, err
	}

	return &user, nil
}

// Update updates user information
func (r *UserRepository) Update(user *userModel.User) error {
	query := `
		UPDATE users
		SET first_name = $1, last_name = $2, middle_name = $3, dob = $4,
		    email = $5, phone = $6, username = $7, mailing_subscription = $8,
		    sms_subscription = $9, avatar_url = $10
		WHERE user_id = $11
	`

	result, err := r.db.Exec(query,
		user.FirstName,
		user.LastName,
		user.MiddleName,
		user.DOB,
		user.Email,
		user.Phone,
		user.Username,
		user.MailingSubscription,
		user.SMSSubscription,
		user.AvatarURL,
		user.UserID,
	)
	if err != nil {
		return err
	}

	rowsAffected, err := result.RowsAffected()
	if err != nil {
		return err
	}

	if rowsAffected == 0 {
		return errors.New("user not found")
	}

	return nil
}

// Delete deletes a user by ID
func (r *UserRepository) Delete(id int64) error {
	query := `DELETE FROM users WHERE user_id = $1`
	result, err := r.db.Exec(query, id)
	if err != nil {
		return err
	}

	rowsAffected, err := result.RowsAffected()
	if err != nil {
		return err
	}

	if rowsAffected == 0 {
		return errors.New("user not found")
	}

	return nil
}
