"use client"

import { useEffect } from "react"
import { useRouter } from "next/navigation"
import { useQuery } from "@tanstack/react-query"
import { getMe } from "@/services/userService"
import { Loader2 } from "lucide-react"

export default function ProfileRedirect() {
  const router = useRouter()
  
  const { data: userData, isLoading, error } = useQuery({
    queryKey: ["me"],
    queryFn: getMe,
    retry: false,
  })

  useEffect(() => {
    if (userData?.data?.username) {
      router.replace(`/${userData.data.username}`)
    } else if (error) {
      router.replace("/login")
    }
  }, [userData, error, router])

  return (
    <div className="min-h-screen bg-[#0d0d16] text-[#a3c5e6] font-sans flex items-center justify-center">
      <div className="flex flex-col items-center gap-4">
        <Loader2 className="w-8 h-8 animate-spin text-[#4a8ec7]" />
        <p className="text-[#a3c5e6]/60">Redirecting to your profile...</p>
      </div>
    </div>
  )
}
