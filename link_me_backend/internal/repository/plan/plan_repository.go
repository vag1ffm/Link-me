package plan

import (
	"database/sql"
	planModel "link-me-backend/internal/models/plan"
)

type PlanRepository struct {
	db *sql.DB
}

func NewPlanRepository(db *sql.DB) *PlanRepository {
	return &PlanRepository{db: db}
}

func (r *PlanRepository) GetAll() ([]planModel.Plan, error) {
	query := `
		SELECT p.id, p.name, p.price, p.period, p.description, p.popular, p.created_at, p.updated_at
		FROM plans p
		ORDER BY p.price ASC
	`

	rows, err := r.db.Query(query)
	if err != nil {
		return nil, err
	}
	defer rows.Close()

	var plans []planModel.Plan
	for rows.Next() {
		var plan planModel.Plan
		var period sql.NullString

		err := rows.Scan(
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
			return nil, err
		}

		if period.Valid {
			plan.Period = &period.String
		}

		// Get features for this plan
		features, err := r.getFeaturesByPlanID(plan.ID)
		if err != nil {
			return nil, err
		}
		plan.Features = features

		plans = append(plans, plan)
	}

	if err = rows.Err(); err != nil {
		return nil, err
	}

	return plans, nil
}

func (r *PlanRepository) GetByID(id int) (*planModel.Plan, error) {
	query := `
		SELECT p.id, p.name, p.price, p.period, p.description, p.popular, p.created_at, p.updated_at
		FROM plans p
		WHERE p.id = $1
	`

	var plan planModel.Plan
	var period sql.NullString

	err := r.db.QueryRow(query, id).Scan(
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
		if err == sql.ErrNoRows {
			return nil, nil
		}
		return nil, err
	}

	if period.Valid {
		plan.Period = &period.String
	}

	// Get features for this plan
	features, err := r.getFeaturesByPlanID(plan.ID)
	if err != nil {
		return nil, err
	}
	plan.Features = features

	return &plan, nil
}

func (r *PlanRepository) getFeaturesByPlanID(planID int) ([]string, error) {
	query := `
		SELECT feature
		FROM plan_features
		WHERE plan_id = $1
		ORDER BY "order" ASC
	`

	rows, err := r.db.Query(query, planID)
	if err != nil {
		return nil, err
	}
	defer rows.Close()

	var features []string
	for rows.Next() {
		var feature string
		if err := rows.Scan(&feature); err != nil {
			return nil, err
		}
		features = append(features, feature)
	}

	if err = rows.Err(); err != nil {
		return nil, err
	}

	return features, nil
}

