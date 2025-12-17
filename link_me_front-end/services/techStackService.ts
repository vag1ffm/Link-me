import httpClient from "./httpClient"
import type {
  TechStackResponse,
  TechCategory,
  Technology,
  CreateCategoryPayload,
  UpdateCategoryPayload,
  ReorderCategoriesPayload,
  CreateTechnologyPayload,
  ReorderTechnologiesPayload,
} from "@/types/techStack"

const BASE_URL = "/api/v1/me/tech-stack"

// Get full tech stack (categories with technologies)
export const getTechStack = async (): Promise<TechStackResponse> => {
  const response = await httpClient.generalGet<TechStackResponse>({
    url: BASE_URL,
  })
  return response.data
}

// ==================== CATEGORIES ====================

// Create a new category
export const createCategory = async (payload: CreateCategoryPayload): Promise<TechCategory> => {
  const response = await httpClient.generalPost<TechCategory>({
    url: `${BASE_URL}/categories`,
    payload,
  })
  return response.data
}

// Update a category
export const updateCategory = async (
  categoryId: number,
  payload: UpdateCategoryPayload
): Promise<TechCategory> => {
  const response = await httpClient.generalPut<TechCategory>({
    url: `${BASE_URL}/categories/${categoryId}`,
    payload,
  })
  return response.data
}

// Delete a category
export const deleteCategory = async (categoryId: number): Promise<void> => {
  await httpClient.generalDelete({
    url: `${BASE_URL}/categories/${categoryId}`,
  })
}

// Reorder categories
export const reorderCategories = async (
  payload: ReorderCategoriesPayload
): Promise<TechStackResponse> => {
  const response = await httpClient.generalPut<TechStackResponse>({
    url: `${BASE_URL}/categories/reorder`,
    payload,
  })
  return response.data
}

// ==================== TECHNOLOGIES ====================

// Create a new technology
export const createTechnology = async (payload: CreateTechnologyPayload): Promise<Technology> => {
  const response = await httpClient.generalPost<Technology>({
    url: `${BASE_URL}/technologies`,
    payload,
  })
  return response.data
}

// Delete a technology
export const deleteTechnology = async (techId: number): Promise<void> => {
  await httpClient.generalDelete({
    url: `${BASE_URL}/technologies/${techId}`,
  })
}

// Reorder technologies within a category
export const reorderTechnologies = async (
  payload: ReorderTechnologiesPayload
): Promise<TechStackResponse> => {
  const response = await httpClient.generalPut<TechStackResponse>({
    url: `${BASE_URL}/technologies/reorder`,
    payload,
  })
  return response.data
}

