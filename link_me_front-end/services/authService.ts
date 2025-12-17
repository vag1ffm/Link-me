import httpClient from "./httpClient"
import { LoginResponse, RegisterResponse } from "@/types/auth"

interface RegisterPayload {
    first_name: string
    last_name: string
    username: string
    email: string
    phone: string
    password: string
}

// Auth methods
export const register = async (payload: RegisterPayload) => {
    const parameters = {
        url: `/api/v1/auth/register`,
        payload
    }
    const response = await httpClient.generalPost<RegisterResponse>(parameters)
    return response.data
}

export const login = async (payload: { email: string; password: string }) => {
    const parameters = {
        url: `/api/v1/auth/login`,
        payload
    }
    const response = await httpClient.generalPost<LoginResponse>(parameters)
    return response.data
}

export const logout = async () => {
    const parameters = {
        url: `/api/v1/auth/logout`,
        payload: {}
    }
    const response = await httpClient.generalPost(parameters)
    return response.data
}

export const changePassword = async (payload: { current_password: string; new_password: string }) => {
    const parameters = {
        url: `/api/v1/core/password/change`,
        payload
    }
    await httpClient.generalPut(parameters)
    return true
}
