"use client"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import Link from "next/link"
import { Menu, X, Settings, User } from "lucide-react"
import type { ViewMode } from "./page"

interface ProfileHeaderProps {
  username: string
  viewMode: ViewMode
  userData: {
    name: string
    avatar: string
    email: string
  }
  isAuthenticated?: boolean
}

export default function ProfileHeader({ username, viewMode, userData, isAuthenticated = false }: ProfileHeaderProps) {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ type: "spring", stiffness: 300, damping: 30 }}
      className={`sticky top-0 z-50 px-4 md:px-6 py-4 transition-all duration-300 ${isScrolled ? "bg-[#0d0d16]/90 backdrop-blur-md shadow-lg" : "bg-transparent"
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

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-6">
          {viewMode === "owner" && (
            <Link href="/settings" className="flex items-center gap-1.5 text-sm hover:text-[#4a8ec7] transition-colors">
              <Settings className="w-4 h-4" />
              <span>Settings</span>
            </Link>
          )}

          {viewMode === "public" && (
            <>
              {isAuthenticated ? (
                <>
                  <Link href="/profile" className="flex items-center gap-1.5 text-sm hover:text-[#4a8ec7] transition-colors">
                    <User className="w-4 h-4" />
                    <span>My Profile</span>
                  </Link>
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#a3c5e6] via-[#7fa8d3] to-[#6a8cad] flex items-center justify-center overflow-hidden">
                      <img
                        src="/vagif-avatar.png"
                        alt="Your profile"
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <span className="text-sm">You</span>
                  </div>
                </>
              ) : (
                <div className="flex items-center gap-2">
                  <Link href="/login" className="px-4 py-2 rounded-lg bg-gradient-to-r from-[#4a8ec7] to-[#3a7eb7] text-white hover:opacity-90 transition-opacity text-sm">
                    Log In
                  </Link>
                  <Link href="/signup" className="px-4 py-2 rounded-lg bg-gradient-to-r from-[#4a8ec7] to-[#3a7eb7] text-white hover:opacity-90 transition-opacity text-sm">
                    Sign Up
                  </Link>
                </div>

              )}
            </>
          )}
        </nav>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden w-10 h-10 rounded-lg bg-[#1d1d26] flex items-center justify-center"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          className="md:hidden absolute top-full left-0 right-0 bg-[#121219] border-t border-[#2a2a38] shadow-xl"
        >
          <div className="container mx-auto py-4 px-4 flex flex-col gap-4">
            {viewMode === "owner" && (
              <Link
                href="/settings"
                className="py-2 px-4 rounded-lg hover:bg-[#1d1d26] transition-colors flex items-center gap-2"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                <Settings className="w-4 h-4" />
                <span>Settings</span>
              </Link>
            )}

            {viewMode === "public" && (
              <>
                {isAuthenticated ? (
                  <>
                    <div className="flex items-center gap-3 p-3 bg-[#1d1d26] rounded-lg">
                      <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#a3c5e6] via-[#7fa8d3] to-[#6a8cad] flex items-center justify-center overflow-hidden">
                        <img
                          src="/vagif-avatar.png"
                          alt="Your profile"
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div>
                        <div className="font-medium">You</div>
                        <div className="text-xs text-[#a3c5e6]/80">your@email.com</div>
                      </div>
                    </div>
                    <Link
                      href="/profile"
                      className="py-2 px-4 rounded-lg hover:bg-[#1d1d26] transition-colors flex items-center gap-2"
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      <User className="w-4 h-4" />
                      <span>My Profile</span>
                    </Link>
                  </>
                ) : (
                  <div className="grid grid-cols-2 gap-2">
                    <Link
                      href="/login"
                      className="px-4 py-2 rounded-lg bg-gradient-to-r text-center from-[#4a8ec7] to-[#3a7eb7] text-white hover:opacity-90 transition-opacity text-sm"
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      Log In
                    </Link>
                    <Link
                      href="/signup"
                      className="px-4 py-2 rounded-lg bg-gradient-to-r text-center from-[#4a8ec7] to-[#3a7eb7] text-white hover:opacity-90 transition-opacity text-sm"
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      Sign Up
                    </Link>
                  </div>
                )}
              </>
            )}
          </div>
        </motion.div>
      )}
    </motion.header>
  )
}
