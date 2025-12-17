import httpClient from "./httpClient"
import type { 
  Project, 
  ProjectsResponse, 
  CreateProjectPayload, 
  UpdateProjectPayload, 
  ReorderProjectsPayload,
  ToggleProjectPayload 
} from "@/types/project"

// Get all projects for current user
export const getProjects = async (): Promise<ProjectsResponse> => {
  const response = await httpClient.generalGet<ProjectsResponse>({
    url: `/api/v1/projects`
  })
  return response.data
}

// Get a specific project
export const getProject = async (projectId: number): Promise<Project> => {
  const response = await httpClient.generalGet<Project>({
    url: `/api/v1/projects/${projectId}`
  })
  return response.data
}

// Create a new project
export const createProject = async (payload: CreateProjectPayload): Promise<Project> => {
  const response = await httpClient.generalPost<Project>({
    url: `/api/v1/projects`,
    payload
  })
  return response.data
}

// Update a project
export const updateProject = async (projectId: number, payload: UpdateProjectPayload): Promise<Project> => {
  const response = await httpClient.generalPut<Project>({
    url: `/api/v1/projects/${projectId}`,
    payload
  })
  return response.data
}

// Delete a project
export const deleteProject = async (projectId: number): Promise<void> => {
  await httpClient.generalDelete({
    url: `/api/v1/projects/${projectId}`
  })
}

// Reorder projects
export const reorderProjects = async (payload: ReorderProjectsPayload): Promise<Project[]> => {
  const response = await httpClient.generalPut<Project[]>({
    url: `/api/v1/projects/reorder`,
    payload
  })
  return response.data
}

// Toggle project active status
export const toggleProject = async (projectId: number, payload: ToggleProjectPayload): Promise<Project> => {
  const response = await httpClient.generalPatch<Project>({
    url: `/api/v1/projects/${projectId}/toggle`,
    payload
  })
  return response.data
}

