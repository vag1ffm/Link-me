export interface User {
    id: number
    username: string
    email: string
    created_at: string
    updated_at: string
}

export interface AuthResponse {
    data: {
        user: User
        token: string
    }
    message: string
}

export interface LoginResponse extends AuthResponse {}

export interface RegisterResponse extends AuthResponse {}

