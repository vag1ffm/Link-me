import ProfilePage from "@/components/profile/page"
import type { Metadata } from "next"

interface ProfilePageProps {
  params: {
    username: string
  }
}

export async function generateMetadata({ params }: ProfilePageProps): Promise<Metadata> {
  // В реальном приложении здесь был бы запрос к API для получения данных пользователя
  const username = params.username

  return {
    title: `${username} | ProfileLink`,
    description: `${username}'s profile on ProfileLink`,
  }
}

export default function UserProfilePage({ params }: ProfilePageProps) {
  const { username } = params
  const isOwnProfile = username === "vagif" // В реальном приложении здесь была бы проверка текущего пользователя

  return <ProfilePage username={username} viewMode={isOwnProfile ? "owner" : "public"} />
}
