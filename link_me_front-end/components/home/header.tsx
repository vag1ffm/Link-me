"use client"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import { Menu, X } from "lucide-react"
import Link from "next/link"

export default function Header() {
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
      className={`fixed top-0 left-0 right-0 z-50 px-4 md:px-6 py-4 transition-all duration-300 ${
        isScrolled ? "bg-[#0d0d16]/90 backdrop-blur-md shadow-lg" : "bg-transparent"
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
        <nav className="hidden md:flex items-center gap-8">
          <Link href="/#features" className="text-sm hover:text-[#4a8ec7] transition-colors">
            Features
          </Link>
          <Link href="/#examples" className="text-sm hover:text-[#4a8ec7] transition-colors">
            Examples
          </Link>
          <Link href="/#pricing" className="text-sm hover:text-[#4a8ec7] transition-colors">
            Pricing
          </Link>
          <div className="flex items-center gap-3">
            <Link
              href="/login"
              className="px-4 py-2 text-sm rounded-lg border border-[#2a2a38] hover:border-[#4a8ec7] transition-colors"
            >
              Log In
            </Link>
            <Link
              href="/signup"
              className="px-4 py-2 text-sm rounded-lg bg-gradient-to-r from-[#4a8ec7] to-[#3a7eb7] text-white hover:opacity-90 transition-opacity"
            >
              Sign Up
            </Link>
          </div>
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
            <Link
              href="/#features"
              className="py-2 px-4 rounded-lg hover:bg-[#1d1d26] transition-colors"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Features
            </Link>
            <Link
              href="/#examples"
              className="py-2 px-4 rounded-lg hover:bg-[#1d1d26] transition-colors"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Examples
            </Link>
            <Link
              href="/#pricing"
              className="py-2 px-4 rounded-lg hover:bg-[#1d1d26] transition-colors"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Pricing
            </Link>
            <div className="flex flex-col gap-2 pt-2 border-t border-[#2a2a38]">
              <Link
                href="/login"
                className="py-2 px-4 text-center rounded-lg border border-[#2a2a38] hover:border-[#4a8ec7] transition-colors"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Log In
              </Link>
              <Link
                href="/signup"
                className="py-2 px-4 text-center rounded-lg bg-gradient-to-r from-[#4a8ec7] to-[#3a7eb7] text-white hover:opacity-90 transition-opacity"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Sign Up
              </Link>
            </div>
          </div>
        </motion.div>
      )}
    </motion.header>
  )
}
