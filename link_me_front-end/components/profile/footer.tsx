"use client"

import Link from "next/link"
import type { ViewMode } from "./page"

interface ProfileFooterProps {
  viewMode: ViewMode
  username: string
}

export default function ProfileFooter({ viewMode, username }: ProfileFooterProps) {
  return (
    <footer className="py-8 border-t border-[#2a2a38]">
      <div className="container mx-auto px-4 flex flex-col md:flex-row justify-between items-center">
        <div className="flex items-center gap-2 mb-4 md:mb-0">
          <div className="w-6 h-6 rounded-lg bg-gradient-to-br from-[#4a8ec7] to-[#3a7eb7] flex items-center justify-center text-white font-bold shadow-lg">
            P
          </div>
          <span className="text-sm font-bold bg-clip-text text-transparent bg-gradient-to-r from-[#a3c5e6] to-[#4a8ec7]">
            ProfileLink
          </span>
        </div>

        <div className="flex gap-6">
          {viewMode === "owner" ? (
            <>
              <Link href="/settings" className="text-xs text-[#a3c5e6]/60 hover:text-[#4a8ec7] transition-colors">
                Edit Profile
              </Link>
              <Link
                href="/settings?tab=appearance"
                className="text-xs text-[#a3c5e6]/60 hover:text-[#4a8ec7] transition-colors"
              >
                Customize
              </Link>
              <Link href="/" className="text-xs text-[#a3c5e6]/60 hover:text-[#4a8ec7] transition-colors">
                Home
              </Link>
            </>
          ) : (
            <>
              <Link href="/profile" className="text-xs text-[#a3c5e6]/60 hover:text-[#4a8ec7] transition-colors">
                My Profile
              </Link>
              <Link href="/" className="text-xs text-[#a3c5e6]/60 hover:text-[#4a8ec7] transition-colors">
                Home
              </Link>
              <span className="text-xs text-[#a3c5e6]/60">Viewing {username}'s profile</span>
            </>
          )}
        </div>
      </div>
    </footer>
  )
}
