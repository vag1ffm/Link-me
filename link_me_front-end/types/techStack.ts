export interface Technology {
  tech_id: number
  user_id: number
  category_id: number
  name: string
  position: number
  created_at: string
  updated_at: string
}

export interface TechCategory {
  category_id: number
  user_id: number
  name: string
  icon: string // Lucide icon name (e.g., "Code", "Server", "Palette")
  position: number
  technologies: Technology[]
  created_at: string
  updated_at: string
}

export interface TechStackResponse {
  categories: TechCategory[]
  tech_count: number
  tech_limit: number // -1 means unlimited
}

// Request payloads
export interface CreateCategoryPayload {
  name: string
  icon?: string
}

export interface UpdateCategoryPayload {
  name?: string
  icon?: string
}

export interface ReorderCategoriesPayload {
  category_ids: number[]
}

export interface CreateTechnologyPayload {
  category_id: number
  name: string
}

export interface ReorderTechnologiesPayload {
  category_id: number
  tech_ids: number[]
}

