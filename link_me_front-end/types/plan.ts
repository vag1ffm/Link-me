export interface Plan {
    id: number
    name: string
    price: number
    period?: string
    description: string
    popular: boolean
    features: string[]
    created_at: string
    updated_at: string
}

export interface PlansResponse {
    data: Plan[]
}

export interface PlanResponse {
    data: Plan
}

