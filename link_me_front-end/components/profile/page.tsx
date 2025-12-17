"use client"

import { useEffect, useState } from "react"
import ProfileHeader from "./header"
import ProfileHero from "./hero"
import ProfileTechStack from "./tech-stack"
import ProfileProjects from "./projects"
import ProfileFooter from "./footer"

export type ViewMode = "owner" | "public" | "admin"

interface ProfilePageProps {
  username: string
  viewMode: ViewMode
}

export default function ProfilePage({ username, viewMode = "owner" }: ProfilePageProps) {
  const [isLoaded, setIsLoaded] = useState(false)

  // В реальном приложении здесь был бы запрос к API для получения данных пользователя
  const userData = {
    name: username === "vagif" ? "Vagif" : username,
    title: "Developer, Engineer, Creator",
    bio: "I'm a software developer with a passion for creating beautiful and functional web applications. I specialize in frontend development with React and Next.js, and I'm always looking to learn new technologies.",
    avatar: "/vagif-avatar.png",
    email: `${username.toLowerCase()}@example.com`,
  }

  useEffect(() => {
    setIsLoaded(true)
  }, [])

  return (
    <div className="min-h-screen bg-[#0d0d16] text-[#a3c5e6] font-sans">
      <ProfileHeader username={username} viewMode={viewMode} userData={userData} />

      <main className="container mx-auto px-4 py-8 md:py-12 max-w-5xl">
        <ProfileHero isLoaded={isLoaded} viewMode={viewMode} userData={userData} />
        <ProfileTechStack isLoaded={isLoaded} viewMode={viewMode} />
         <ProfileProjects isLoaded={isLoaded} viewMode={viewMode} />
      </main>

     
      <ProfileFooter viewMode={viewMode} username={username} />
    </div>
  )
}
