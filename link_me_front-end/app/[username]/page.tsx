import ProfilePage from "@/components/profile/page"
import type { Metadata } from "next"
import { notFound } from "next/navigation"

interface UsernamePageProps {
  params: {
    username: string
  }
}

// Список зарезервированных путей, которые не должны обрабатываться как username
const RESERVED_PATHS = ["login", "signup", "settings", "profile", "api", "_next", "favicon.ico"]

export async function generateMetadata({ params }: UsernamePageProps): Promise<Metadata> {
  const username = params.username

  // Если это зарезервированный путь, не генерируем метаданные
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

export default function UsernamePage({ params }: UsernamePageProps) {
  const { username } = params

  // Проверяем, не является ли путь зарезервированным
  if (RESERVED_PATHS.includes(username.toLowerCase())) {
    notFound()
  }

  // В реальном приложении здесь был бы запрос к API для проверки существования пользователя
  // const userExists = await checkUserExists(username)
  // if (!userExists) {
  //   notFound()
  // }

  const isOwnProfile = username === "vagif" // В реальном приложении здесь была бы проверка текущего пользователя

  return <ProfilePage username={username} viewMode={isOwnProfile ? "owner" : "public"} />
}

