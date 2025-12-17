export interface Link {
  link_id: number
  user_id: number
  title: string
  url: string
  icon?: string | null
  thumbnail_url?: string | null
  position: number
  is_active: boolean
  created_at: string
  updated_at: string
}

export interface LinksResponse {
  links: Link[]
  count: number
  limit: number // -1 means unlimited
}

export interface CreateLinkPayload {
  title: string
  url: string
  icon?: string
  thumbnail_url?: string
}

export interface UpdateLinkPayload {
  title?: string
  url?: string
  icon?: string
  thumbnail_url?: string
  is_active?: boolean
}

export interface ReorderPayload {
  link_ids: number[]
}

export interface TogglePayload {
  is_active: boolean
}

