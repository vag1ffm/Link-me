package active_plan_handler

import (
	"net/http"
	"time"

	"link-me-backend/internal/middleware"
	"link-me-backend/internal/repository/active_plan"
	"link-me-backend/internal/repository/user"
	"link-me-backend/pkg/httputil"
)

type Handler struct {
	activePlanRepo *active_plan.ActivePlanRepository
	userRepo       *user.UserRepository
}

func NewHandler(activePlanRepo *active_plan.ActivePlanRepository, userRepo *user.UserRepository) *Handler {
	return &Handler{
		activePlanRepo: activePlanRepo,
		userRepo:       userRepo,
	}
}

// Response DTOs - то что реально нужно клиенту
type UserInfo struct {
	FirstName string  `json:"first_name"`
	LastName  string  `json:"last_name"`
	Username  string  `json:"username"`
	Email     string  `json:"email"`
	AvatarURL *string `json:"avatar_url,omitempty"`
}

type PlanInfo struct {
	Name        string   `json:"name"`
	Price       float64  `json:"price"`
	Period      *string  `json:"period,omitempty"`
	Description string   `json:"description"`
	Features    []string `json:"features,omitempty"`
}

type ActivePlanResponse struct {
	User            UserInfo   `json:"user"`
	Plan            PlanInfo   `json:"plan"`
	DateStart       time.Time  `json:"date_start"`
	DateExp         time.Time  `json:"date_exp"`
	IsActive        bool       `json:"is_active"`
	AutoRenew       bool       `json:"auto_renew"`
	NextPaymentDate *time.Time `json:"next_payment_date,omitempty"`
	DaysRemaining   int        `json:"days_remaining"`
}

// GetMyActivePlan returns current user's active plan
func (h *Handler) GetMyActivePlan() http.HandlerFunc {
	return func(w http.ResponseWriter, r *http.Request) {
		email := middleware.GetEmailFromContext(r.Context())
		if email == "" {
			httputil.RespondError(w, http.StatusUnauthorized, "Unauthorized")
			return
		}

		// Get user by email
		u, err := h.userRepo.GetByEmail(email)
		if err != nil {
			httputil.RespondError(w, http.StatusInternalServerError, "Failed to get user")
			return
		}
		if u == nil {
			httputil.RespondError(w, http.StatusNotFound, "User not found")
			return
		}

		// Get active plan with details
		activePlan, err := h.activePlanRepo.GetByUserIDWithPlan(r.Context(), u.UserID)
		if err != nil {
			httputil.RespondError(w, http.StatusInternalServerError, "Failed to get active plan")
			return
		}

		if activePlan == nil {
			httputil.RespondSuccess(w, nil, "No active plan")
			return
		}

		// Calculate days remaining
		daysRemaining := int(time.Until(activePlan.DateExp).Hours() / 24)
		if daysRemaining < 0 {
			daysRemaining = 0
		}

		// Build clean response
		response := ActivePlanResponse{
			User: UserInfo{
				FirstName: u.FirstName,
				LastName:  u.LastName,
				Username:  u.Username,
				Email:     u.Email,
				AvatarURL: u.AvatarURL,
			},
			Plan: PlanInfo{
				Name:        activePlan.Plan.Name,
				Price:       activePlan.Plan.Price,
				Period:      activePlan.Plan.Period,
				Description: activePlan.Plan.Description,
				Features:    activePlan.Plan.Features,
			},
			DateStart:       activePlan.DateStart,
			DateExp:         activePlan.DateExp,
			IsActive:        activePlan.IsActive,
			AutoRenew:       activePlan.AutoRenew,
			NextPaymentDate: activePlan.NextPaymentDate,
			DaysRemaining:   daysRemaining,
		}

		httputil.RespondSuccess(w, response, "")
	}
}

// ToggleAutoRenew toggles auto-renew for user's active plan
func (h *Handler) ToggleAutoRenew() http.HandlerFunc {
	return func(w http.ResponseWriter, r *http.Request) {
		email := middleware.GetEmailFromContext(r.Context())
		if email == "" {
			httputil.RespondError(w, http.StatusUnauthorized, "Unauthorized")
			return
		}

		u, err := h.userRepo.GetByEmail(email)
		if err != nil {
			httputil.RespondError(w, http.StatusInternalServerError, "Failed to get user")
			return
		}
		if u == nil {
			httputil.RespondError(w, http.StatusNotFound, "User not found")
			return
		}

		activePlan, err := h.activePlanRepo.GetByUserID(r.Context(), u.UserID)
		if err != nil {
			httputil.RespondError(w, http.StatusInternalServerError, "Failed to get active plan")
			return
		}
		if activePlan == nil {
			httputil.RespondError(w, http.StatusNotFound, "No active plan found")
			return
		}

		// Toggle auto_renew
		newAutoRenew := !activePlan.AutoRenew
		if err := h.activePlanRepo.UpdateAutoRenew(r.Context(), activePlan.ID, newAutoRenew); err != nil {
			httputil.RespondError(w, http.StatusInternalServerError, "Failed to update auto-renew")
			return
		}

		httputil.RespondSuccess(w, map[string]bool{"auto_renew": newAutoRenew}, "")
	}
}
