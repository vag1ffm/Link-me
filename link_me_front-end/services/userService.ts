import httpClient from "./httpClient"
import { MeResponse, UpdateMePayload } from "@/types/user"

// Get current user info
export const getMe = async (): Promise<MeResponse> => {
    const response = await httpClient.generalGet<MeResponse>({
        url: `/api/v1/me`
    })
    return response.data
}

// Update current user info
export const updateMe = async (payload: UpdateMePayload): Promise<MeResponse> => {
    const response = await httpClient.generalPut<MeResponse>({
        url: `/api/v1/me`,
        payload
    })
    return response.data
}
