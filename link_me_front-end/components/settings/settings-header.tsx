"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { useQuery } from "@tanstack/react-query"
import { getMe } from "@/services/userService"
import { Eye, ExternalLink } from "lucide-react"

export default function SettingsHeader() {
  const [isScrolled, setIsScrolled] = useState(false)

  const { data: userData } = useQuery({
    queryKey: ["me"],
    queryFn: getMe,
    staleTime: 1000 * 60 * 5, // 5 minutes
  })

  const user = userData?.data

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <header
      className={`sticky top-0 z-50 px-4 md:px-6 py-4 transition-all duration-300 ${
        isScrolled ? "bg-[#0d0d16]/90 backdrop-blur-md shadow-lg" : "bg-[#0d0d16]"
      }`}
    >
      <div className="container mx-auto flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#4a8ec7] to-[#3a7eb7] flex items-center justify-center text-white font-bold shadow-lg">
            P
          </div>
          <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-[#a3c5e6] to-[#4a8ec7]">
            ProfileLink
          </span>
        </Link>

        <div className="flex items-center gap-4">
          {/* Preview Button */}
          {user?.username && (
            <Link 
              href={`/${user.username}`}
              target="_blank"
              className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[#1d1d26] hover:bg-[#252532] transition-colors text-sm"
            >
              <Eye className="w-4 h-4" />
              <span className="hidden sm:inline">Preview</span>
              <ExternalLink className="w-3 h-3 opacity-50" />
            </Link>
          )}
          
          <Link href="/settings" className="text-sm text-[#4a8ec7] transition-colors">
            Settings
          </Link>

          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#a3c5e6] via-[#7fa8d3] to-[#6a8cad] flex items-center justify-center overflow-hidden">
              {user?.avatar_url ? (
                <img src={user.avatar_url} alt="Profile" className="w-full h-full object-cover" />
              ) : (
                <span className="text-xs font-medium text-white">
                  {user?.first_name?.charAt(0) || "U"}
                </span>
              )}
            </div>
            <span className="text-sm hidden md:inline">
              {user?.first_name || "User"}
            </span>
          </div>
        </div>
      </div>
    </header>
  )
}
