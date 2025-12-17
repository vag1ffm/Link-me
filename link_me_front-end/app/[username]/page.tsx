import ProfilePage from "@/components/profile/page"
import type { Metadata } from "next"
import { notFound } from "next/navigation"

interface UsernamePageProps {
  params: Promise<{
    username: string
  }>
}

// Reserved paths that should not be treated as usernames
const RESERVED_PATHS = ["login", "signup", "settings", "profile", "api", "_next", "favicon.ico"]

export async function generateMetadata({ params }: UsernamePageProps): Promise<Metadata> {
  const { username } = await params

  // If reserved path, don't generate metadata
  if (RESERVED_PATHS.includes(username.toLowerCase())) {
    return {
      title: "Not Found",
    }
  }

  return {
    title: `${username} | ProfileLink`,
    description: `${username}'s profile on ProfileLink`,
  }
}

export default async function UsernamePage({ params }: UsernamePageProps) {
  const { username } = await params

  // Check if path is reserved
  if (RESERVED_PATHS.includes(username.toLowerCase())) {
    notFound()
  }

  // ViewMode will be determined client-side by checking if current user matches username
  return <ProfilePage username={username} viewMode="public" />
}
