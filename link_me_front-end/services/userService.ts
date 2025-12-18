import { PublicProfileResponse } from "@/types/publicProfile"
import httpClient from "./httpClient"
import type { MeResponse, UpdateMePayload } from "@/types/user"

// Get current user info
export const getMe = async (): Promise<MeResponse> => {
    const response = await httpClient.generalGet<MeResponse>({
        url: `/api/v1/me`
    })
    return response.data
}

export const meFromPublicProfile = async (): Promise<MeResponse | null> => {
    try {
        const response = await httpClient.publicGet<MeResponse>({
            url: `/api/v1/me`
        })
        return response.data
    } catch (error: any) {
        // If 401, user is not authenticated - return null instead of redirecting
        if (error?.response?.status === 401) {
            return null
        }
        throw error
    }
}

// Update current user info
export const updateMe = async (payload: UpdateMePayload): Promise<MeResponse> => {
    const response = await httpClient.generalPut<MeResponse>({
        url: `/api/v1/me`,
        payload
    })
    return response.data
}
