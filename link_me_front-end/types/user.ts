export interface MeResponse {
    first_name: string
    last_name: string
    username: string
    email: string
    phone: string
    title?: string
    bio?: string
    avatar_url?: string
    theme: string
}

export interface UpdateMePayload {
    first_name?: string
    last_name?: string
    username?: string
    phone?: string
    title?: string
    bio?: string
    avatar_url?: string
    theme?: string
}

export interface GeneralSettingsForm {
    first_name: string
    last_name: string
    username: string
    title: string
    email: string
    phone: string
    bio: string
}

