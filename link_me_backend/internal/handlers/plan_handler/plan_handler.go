package plan_handler

import (
	"net/http"
	"strconv"

	"link-me-backend/internal/repository/plan"
	"link-me-backend/pkg/httputil"

	"github.com/gorilla/mux"
)

// GetPlansHandler handles getting all plans
func GetPlansHandler(repo *plan.PlanRepository) http.HandlerFunc {
	return func(w http.ResponseWriter, r *http.Request) {
		plans, err := repo.GetAll()
		if err != nil {
			httputil.RespondError(w, http.StatusInternalServerError, "Failed to fetch plans")
			return
		}

		httputil.RespondSuccess(w, plans, "")
	}
}

// GetPlanHandler handles getting a specific plan
func GetPlanHandler(repo *plan.PlanRepository) http.HandlerFunc {
	return func(w http.ResponseWriter, r *http.Request) {
		vars := mux.Vars(r)
		id, err := strconv.Atoi(vars["id"])
		if err != nil {
			httputil.RespondError(w, http.StatusBadRequest, "Invalid plan ID")
			return
		}

		planData, err := repo.GetByID(id)
		if err != nil {
			httputil.RespondError(w, http.StatusInternalServerError, "Failed to fetch plan")
			return
		}

		if planData == nil {
			httputil.RespondError(w, http.StatusNotFound, "Plan not found")
			return
		}

		httputil.RespondSuccess(w, planData, "")
	}
}

