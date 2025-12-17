package plan

import (
	"database/sql"
	"time"
)

type Plan struct {
	ID          int       `json:"id" db:"id"`
	Name        string    `json:"name" db:"name"`
	Price       float64   `json:"price" db:"price"`
	Period      *string   `json:"period,omitempty" db:"period"`
	Description string    `json:"description" db:"description"`
	Popular     bool      `json:"popular" db:"popular"`
	Features    []string  `json:"features"`
	CreatedAt   time.Time `json:"created_at" db:"created_at"`
	UpdatedAt   time.Time `json:"updated_at" db:"updated_at"`
}

type PlanFeature struct {
	ID        int       `json:"id" db:"id"`
	PlanID    int       `json:"plan_id" db:"plan_id"`
	Feature   string    `json:"feature" db:"feature"`
	Order     int       `json:"order" db:"order"`
	CreatedAt time.Time `json:"created_at" db:"created_at"`
}

func (p *Plan) ScanPlan(rows *sql.Rows) error {
	return rows.Scan(
		&p.ID,
		&p.Name,
		&p.Price,
		&p.Period,
		&p.Description,
		&p.Popular,
		&p.CreatedAt,
		&p.UpdatedAt,
	)
}

// ActivePlan represents user's active subscription plan
type ActivePlan struct {
	ID              int64      `json:"active_plan_id" db:"active_plan_id"`
	UserID          int64      `json:"user_id" db:"user_id"`
	PlanID          int        `json:"plan_id" db:"plan_id"`
	DateStart       time.Time  `json:"date_start" db:"date_start"`
	DateExp         time.Time  `json:"date_exp" db:"date_exp"`
	IsActive        bool       `json:"is_active" db:"is_active"`
	AutoRenew       bool       `json:"auto_renew" db:"auto_renew"`
	NextPaymentDate *time.Time `json:"next_payment_date,omitempty" db:"next_payment_date"`
	PaymentInterval *string    `json:"payment_interval,omitempty" db:"payment_interval"`
}

func (ActivePlan) TableName() string {
	return "active_plan"
}

// ActivePlanWithDetails includes plan details
type ActivePlanWithDetails struct {
	ActivePlan
	Plan *Plan `json:"plan,omitempty"`
}

