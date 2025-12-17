import { redirect } from "next/navigation"

export default function ProfileRedirect() {
  // В реальном приложении здесь был бы код для получения имени текущего пользователя
  const currentUsername = "vagif"

  // Перенаправляем на страницу профиля текущего пользователя
  redirect(`/profile/${currentUsername}`)
}
