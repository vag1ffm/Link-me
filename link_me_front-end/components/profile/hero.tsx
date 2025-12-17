"use client"

import { motion } from "framer-motion"
import { MessageCircle, Send, Instagram, X, Settings } from "lucide-react"
import Link from "next/link"
import type { ViewMode } from "./page"
import ProfileQRCode from "./qr-code"

interface ProfileHeroProps {
  isLoaded: boolean
  viewMode: ViewMode
  userData: {
    name: string
    title: string
    bio: string
    avatar: string
  }
}

export default function ProfileHero({ isLoaded, viewMode, userData }: ProfileHeroProps) {
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.3,
      },
    },
  }

  const item = {
    hidden: { y: 20, opacity: 0 },
    show: { y: 0, opacity: 1, transition: { type: "spring", stiffness: 300, damping: 24 } },
  }

  return (
    <section className="mb-12">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
        {/* Profile Image and Settings Button */}
        <div className="md:col-span-4 lg:col-span-3 flex flex-col items-center md:items-start">
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.2, type: "spring", stiffness: 300 }}
            className="relative mb-6"
          >
            <div className="w-32 h-32 md:w-40 md:h-40 rounded-2xl bg-gradient-to-br from-[#a3c5e6] via-[#7fa8d3] to-[#6a8cad] flex items-center justify-center overflow-hidden">
              <img
                src={userData.avatar || "/placeholder.svg"}
                alt={`${userData.name} avatar`}
                className="w-full h-full object-cover"
              />
            </div>

            {viewMode === "owner" && (
              <Link
                href="/settings"
                className="absolute bottom-2 right-2 w-8 h-8 rounded-full bg-[#1d1d26]/80 backdrop-blur-sm flex items-center justify-center hover:bg-[#252532] transition-colors"
              >
                <Settings className="w-4 h-4" />
              </Link>
            )}
          </motion.div>

          {/* Social Links - Mobile Only */}
          <motion.div
            variants={container}
            initial="hidden"
            animate={isLoaded ? "show" : "hidden"}
            className="flex gap-3 mb-6 md:hidden"
          >
            <motion.a
              href="https://twitter.com/username"
              target="_blank"
              rel="noopener noreferrer"
              variants={item}
              whileHover={{ scale: 1.1, backgroundColor: "#252532" }}
              whileTap={{ scale: 0.95 }}
              className="w-10 h-10 rounded-full bg-[#1d1d26] flex items-center justify-center"
            >
              <X className="w-4 h-4" />
            </motion.a>
            <motion.a
              href="https://t.me/username"
              target="_blank"
              rel="noopener noreferrer"
              variants={item}
              whileHover={{ scale: 1.1, backgroundColor: "#252532" }}
              whileTap={{ scale: 0.95 }}
              className="w-10 h-10 rounded-full bg-[#1d1d26] flex items-center justify-center"
            >
              <MessageCircle className="w-4 h-4" />
            </motion.a>
            <motion.a
              href="mailto:email@example.com"
              variants={item}
              whileHover={{ scale: 1.1, backgroundColor: "#252532" }}
              whileTap={{ scale: 0.95 }}
              className="w-10 h-10 rounded-full bg-[#1d1d26] flex items-center justify-center"
            >
              <Send className="w-4 h-4" />
            </motion.a>
            <motion.a
              href="https://instagram.com/username"
              target="_blank"
              rel="noopener noreferrer"
              variants={item}
              whileHover={{ scale: 1.1, backgroundColor: "#252532" }}
              whileTap={{ scale: 0.95 }}
              className="w-10 h-10 rounded-full bg-[#1d1d26] flex items-center justify-center"
            >
              <Instagram className="w-4 h-4" />
            </motion.a>
            <motion.div variants={item}>
              <ProfileQRCode username={userData.name.toLowerCase()} viewMode={viewMode} />
            </motion.div>
          </motion.div>
        </div>

        {/* Profile Info */}
        <div className="md:col-span-8 lg:col-span-9">
          <motion.div variants={container} initial="hidden" animate={isLoaded ? "show" : "hidden"}>
            <motion.div variants={item} className="text-sm flex items-center gap-2 mb-1">
              <span className="text-[#4a8ec7]">
                <span className="inline-block mr-1">☀️</span>
                {viewMode === "owner" ? "MORNING VAGIF" : `HELLO, MEET ${userData.name.toUpperCase()}`}
              </span>
            </motion.div>

            <motion.h1 variants={item} className="text-3xl md:text-4xl font-bold mb-1 text-[#a3c5e6]">
              {viewMode === "owner" ? `It's ${userData.name}` : userData.name}{" "}
              <span className="inline-block ml-1">🌙</span>
            </motion.h1>
            <motion.h2 variants={item} className="text-xl md:text-2xl text-[#a3c5e6] mb-6">
              {userData.title}
            </motion.h2>

            <motion.p variants={item} className="text-[#a3c5e6]/80 mb-8 max-w-2xl">
              {userData.bio}
            </motion.p>

            {/* Social Links - Desktop Only */}
            <motion.div variants={item} className="hidden md:block">
              <div className="text-sm text-[#4a8ec7] mb-3">Say hi on:</div>
              <div className="flex gap-3">
                <motion.a
                  href="https://twitter.com/username"
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.1, backgroundColor: "#252532" }}
                  whileTap={{ scale: 0.95 }}
                  className="w-10 h-10 rounded-full bg-[#1d1d26] flex items-center justify-center"
                >
                  <X className="w-4 h-4" />
                </motion.a>
                <motion.a
                  href="https://t.me/username"
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.1, backgroundColor: "#252532" }}
                  whileTap={{ scale: 0.95 }}
                  className="w-10 h-10 rounded-full bg-[#1d1d26] flex items-center justify-center"
                >
                  <MessageCircle className="w-4 h-4" />
                </motion.a>
                <motion.a
                  href="mailto:email@example.com"
                  whileHover={{ scale: 1.1, backgroundColor: "#252532" }}
                  whileTap={{ scale: 0.95 }}
                  className="w-10 h-10 rounded-full bg-[#1d1d26] flex items-center justify-center"
                >
                  <Send className="w-4 h-4" />
                </motion.a>
                <motion.a
                  href="https://instagram.com/username"
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.1, backgroundColor: "#252532" }}
                  whileTap={{ scale: 0.95 }}
                  className="w-10 h-10 rounded-full bg-[#1d1d26] flex items-center justify-center"
                >
                  <Instagram className="w-4 h-4" />
                </motion.a>
                <ProfileQRCode username={userData.name.toLowerCase()} viewMode={viewMode} />
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
