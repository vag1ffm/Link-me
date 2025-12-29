import httpClient from "./httpClient"
import { Plan, PlansResponse, PlanResponse } from "@/types/plan"

export type { Plan }

export const getPlans = async (): Promise<Plan[]> => {
    const parameters = {
        url: `/api/v1/plans`,
    }
    const response = await httpClient.generalGet<PlansResponse>(parameters)
    return response.data.data
}

export const getPlan = async (id: number): Promise<Plan> => {
    const parameters = {
        url: `/api/v1/plans/${id}`,
    }
    const response = await httpClient.generalGet<PlanResponse>(parameters)
    return response.data.data
}

