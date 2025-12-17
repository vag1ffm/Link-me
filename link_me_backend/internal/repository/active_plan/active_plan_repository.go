package active_plan

import (
	"context"
	"database/sql"
	"errors"

	planModel "link-me-backend/internal/models/plan"
)

type ActivePlanRepository struct {
	db *sql.DB
}

func NewActivePlanRepository(db *sql.DB) *ActivePlanRepository {
	return &ActivePlanRepository{db: db}
}

// GetByUserID returns active plan for user
func (r *ActivePlanRepository) GetByUserID(ctx context.Context, userID int64) (*planModel.ActivePlan, error) {
	query := `
		SELECT active_plan_id, user_id, plan_id, date_start, date_exp, 
		       is_active, auto_renew, next_payment_date, payment_interval
		FROM active_plan
		WHERE user_id = $1 AND is_active = true
		ORDER BY date_exp DESC
		LIMIT 1
	`

	var ap planModel.ActivePlan
	var nextPayment sql.NullTime
	var interval sql.NullString

	err := r.db.QueryRowContext(ctx, query, userID).Scan(
		&ap.ID,
		&ap.UserID,
		&ap.PlanID,
		&ap.DateStart,
		&ap.DateExp,
		&ap.IsActive,
		&ap.AutoRenew,
		&nextPayment,
		&interval,
	)
	if err != nil {
		if errors.Is(err, sql.ErrNoRows) {
			return nil, nil
		}
		return nil, err
	}

	if nextPayment.Valid {
		ap.NextPaymentDate = &nextPayment.Time
	}
	if interval.Valid {
		ap.PaymentInterval = &interval.String
	}

	return &ap, nil
}

// GetByUserIDWithPlan returns active plan with plan details
func (r *ActivePlanRepository) GetByUserIDWithPlan(ctx context.Context, userID int64) (*planModel.ActivePlanWithDetails, error) {
	query := `
		SELECT 
			ap.active_plan_id, ap.user_id, ap.plan_id, ap.date_start, ap.date_exp,
			ap.is_active, ap.auto_renew, ap.next_payment_date, ap.payment_interval,
			p.id, p.name, p.price, p.period, p.description, p.popular, p.created_at, p.updated_at
		FROM active_plan ap
		JOIN plans p ON ap.plan_id = p.id
		WHERE ap.user_id = $1 AND ap.is_active = true
		ORDER BY ap.date_exp DESC
		LIMIT 1
	`

	var ap planModel.ActivePlanWithDetails
	var nextPayment sql.NullTime
	var interval sql.NullString
	var plan planModel.Plan
	var period sql.NullString

	err := r.db.QueryRowContext(ctx, query, userID).Scan(
		&ap.ID,
		&ap.UserID,
		&ap.PlanID,
		&ap.DateStart,
		&ap.DateExp,
		&ap.IsActive,
		&ap.AutoRenew,
		&nextPayment,
		&interval,
		&plan.ID,
		&plan.Name,
		&plan.Price,
		&period,
		&plan.Description,
		&plan.Popular,
		&plan.CreatedAt,
		&plan.UpdatedAt,
	)
	if err != nil {
		if errors.Is(err, sql.ErrNoRows) {
			return nil, nil
		}
		return nil, err
	}

	if nextPayment.Valid {
		ap.NextPaymentDate = &nextPayment.Time
	}
	if interval.Valid {
		ap.PaymentInterval = &interval.String
	}
	if period.Valid {
		plan.Period = &period.String
	}

	ap.Plan = &plan
	return &ap, nil
}

// Create creates a new active plan for user
func (r *ActivePlanRepository) Create(ctx context.Context, ap *planModel.ActivePlan) error {
	query := `
		INSERT INTO active_plan (user_id, plan_id, date_start, date_exp, is_active, auto_renew, next_payment_date, payment_interval)
		VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
		RETURNING active_plan_id
	`

	return r.db.QueryRowContext(ctx, query,
		ap.UserID,
		ap.PlanID,
		ap.DateStart,
		ap.DateExp,
		ap.IsActive,
		ap.AutoRenew,
		ap.NextPaymentDate,
		ap.PaymentInterval,
	).Scan(&ap.ID)
}

// Deactivate deactivates all active plans for user
func (r *ActivePlanRepository) DeactivateByUserID(ctx context.Context, userID int64) error {
	query := `UPDATE active_plan SET is_active = false WHERE user_id = $1`
	_, err := r.db.ExecContext(ctx, query, userID)
	return err
}

// UpdateAutoRenew updates auto_renew flag
func (r *ActivePlanRepository) UpdateAutoRenew(ctx context.Context, activePlanID int64, autoRenew bool) error {
	query := `UPDATE active_plan SET auto_renew = $1 WHERE active_plan_id = $2`
	_, err := r.db.ExecContext(ctx, query, autoRenew, activePlanID)
	return err
}

