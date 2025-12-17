import httpClient from "./httpClient"
import type { 
  Link, 
  LinksResponse, 
  CreateLinkPayload, 
  UpdateLinkPayload, 
  ReorderPayload,
  TogglePayload 
} from "@/types/link"

// Get all links for current user
export const getLinks = async (): Promise<LinksResponse> => {
  const response = await httpClient.generalGet<LinksResponse>({
    url: `/api/v1/links`
  })
  return response.data
}

// Get a specific link
export const getLink = async (linkId: number): Promise<Link> => {
  const response = await httpClient.generalGet<Link>({
    url: `/api/v1/links/${linkId}`
  })
  return response.data
}

// Create a new link
export const createLink = async (payload: CreateLinkPayload): Promise<Link> => {
  const response = await httpClient.generalPost<Link>({
    url: `/api/v1/links`,
    payload
  })
  return response.data
}

// Update a link
export const updateLink = async (linkId: number, payload: UpdateLinkPayload): Promise<Link> => {
  const response = await httpClient.generalPut<Link>({
    url: `/api/v1/links/${linkId}`,
    payload
  })
  return response.data
}

// Delete a link
export const deleteLink = async (linkId: number): Promise<void> => {
  await httpClient.generalDelete({
    url: `/api/v1/links/${linkId}`
  })
}

// Reorder links
export const reorderLinks = async (payload: ReorderPayload): Promise<Link[]> => {
  const response = await httpClient.generalPut<Link[]>({
    url: `/api/v1/links/reorder`,
    payload
  })
  return response.data
}

// Toggle link active status
export const toggleLink = async (linkId: number, payload: TogglePayload): Promise<Link> => {
  const response = await httpClient.generalPatch<Link>({
    url: `/api/v1/links/${linkId}/toggle`,
    payload
  })
  return response.data
}

