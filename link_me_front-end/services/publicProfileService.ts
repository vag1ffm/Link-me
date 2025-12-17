import httpClient from "./httpClient"
import { PublicProfileResponse } from "@/types/publicProfile"

const BASE_URL = "/api/v1/profile"

export const publicProfileService = {
  /**
   * Get public profile by username
   */
  async getByUsername(username: string): Promise<PublicProfileResponse> {
    const response = await httpClient.generalGet<PublicProfileResponse>({
      url: `${BASE_URL}/${username}`,
    })
    return response.data
  },
}

