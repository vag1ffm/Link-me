export type ProjectStatus = 'in_progress' | 'completed' | 'on_hold'

export interface Project {
  project_id: number
  user_id: number
  title: string
  description?: string | null
  url?: string | null
  thumbnail_url?: string | null
  tags?: string | null
  role?: string | null
  status: ProjectStatus
  start_date?: string | null
  end_date?: string | null
  position: number
  is_active: boolean
  created_at: string
  updated_at: string
}

export interface ProjectsResponse {
  projects: Project[]
  count: number
  limit: number // -1 means unlimited
}

export interface CreateProjectPayload {
  title: string
  description?: string
  url?: string
  thumbnail_url?: string
  tags?: string
  role?: string
  status?: ProjectStatus
  start_date?: string
  end_date?: string
}

export interface UpdateProjectPayload {
  title?: string
  description?: string
  url?: string
  thumbnail_url?: string
  tags?: string
  role?: string
  status?: ProjectStatus
  start_date?: string
  end_date?: string
  is_active?: boolean
}

export interface ReorderProjectsPayload {
  project_ids: number[]
}

export interface ToggleProjectPayload {
  is_active: boolean
}

// Status display config
export const statusConfig: Record<ProjectStatus, { label: string; color: string }> = {
  in_progress: { label: 'In Progress', color: '#4a8ec7' },
  completed: { label: 'Completed', color: '#4ade80' },
  on_hold: { label: 'On Hold', color: '#f59e0b' },
}

