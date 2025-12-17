import { Link } from "./link"
import { Project } from "./project"
import { TechCategory } from "./techStack"

export interface PublicProfile {
  username: string
  first_name: string
  last_name: string
  avatar_url?: string
  links: Link[]
  projects: Project[]
  tech_stack: TechCategory[]
}

export interface PublicProfileResponse {
  data: PublicProfile
  message: string
}

