"use client"

import { useEffect, useState } from "react"
import { useQuery } from "@tanstack/react-query"
import ProfileHeader from "./header"
import ProfileHero from "./hero"
import ProfileTechStack from "./tech-stack"
import ProfileProjects from "./projects"
import ProfileFooter from "./footer"
import { publicProfileService } from "@/services/publicProfileService"
import { getMe, meFromPublicProfile } from "@/services/userService"
import type { MeResponse } from "@/types/user"
import { Loader2 } from "lucide-react"

export type ViewMode = "owner" | "public" | "admin"

interface ProfilePageProps {
  username: string
  viewMode?: ViewMode
}

export default function ProfilePage({ username, viewMode: initialViewMode = "public" }: ProfilePageProps) {
  const [isLoaded, setIsLoaded] = useState(false)

  // Get current user to determine if this is owner viewing their own profile
  const { data: currentUser } = useQuery<MeResponse | null>({
    queryKey: ["me"],
    queryFn: meFromPublicProfile,
    retry: false, // Don't retry if not authenticated
    staleTime: 1000 * 60 * 5, // 5 minutes - same as profile data
  })

  const { data: profileData, isLoading, error } = useQuery({
    queryKey: ["publicProfile", username],
    queryFn: () => publicProfileService.getByUsername(username),
    staleTime: 1000 * 60 * 5, // 5 minutes
  })

  // Determine viewMode based on current user
  const viewMode: ViewMode = currentUser?.username === username ? "owner" : initialViewMode

  const profile = profileData?.data

  useEffect(() => {
    if (profile) {
      setIsLoaded(true)
    }
  }, [profile])

  // Loading state
  if (isLoading) {
    return (
      <div className="min-h-screen bg-[#0d0d16] text-[#a3c5e6] font-sans flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <Loader2 className="w-8 h-8 animate-spin text-[#4a8ec7]" />
          <p className="text-[#a3c5e6]/60">Loading profile...</p>
        </div>
      </div>
    )
  }

  // Error state
  if (error || !profile) {
    return (
      <div className="min-h-screen bg-[#0d0d16] text-[#a3c5e6] font-sans flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold mb-4">404</h1>
          <p className="text-[#a3c5e6]/60">User not found</p>
        </div>
      </div>
    )
  }

  // Build userData from API response
  const userData = {
    name: `${profile.first_name} ${profile.last_name}`.trim() || profile.username,
    title: profile.title || "Developer, Engineer, Creator",
    bio:
      profile.bio ||
      "I'm a software developer with a passion for creating beautiful and functional web applications.",
    avatar: profile.avatar_url || "/placeholder-user.jpg",
    email: "", // Not exposed in public profile
  }

  return (
    <div className="min-h-screen bg-[#0d0d16] text-[#a3c5e6] font-sans">
      <ProfileHeader username={username} viewMode={viewMode} userData={userData} isAuthenticated={currentUser !== null} />

      <main className="container mx-auto px-4 py-8 md:py-12 max-w-5xl">
        <ProfileHero 
          isLoaded={isLoaded} 
          viewMode={viewMode} 
          userData={userData}
          links={profile.links || []}
        />
        <ProfileTechStack 
          isLoaded={isLoaded} 
          viewMode={viewMode}
          categories={profile.tech_stack || []}
        />
        <ProfileProjects 
          isLoaded={isLoaded} 
          viewMode={viewMode}
          projects={profile.projects || []}
        />
      </main>

      <ProfileFooter viewMode={viewMode} username={username} />
    </div>
  )
}
