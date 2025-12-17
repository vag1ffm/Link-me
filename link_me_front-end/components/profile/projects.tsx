"use client"

import { motion } from "framer-motion"
import { ArrowUpRight } from "lucide-react"
import Link from "next/link"
import type { ViewMode } from "./page"

interface ProfileProjectsProps {
  isLoaded: boolean
  viewMode: ViewMode
}

export default function ProfileProjects({ isLoaded, viewMode }: ProfileProjectsProps) {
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

  const projects = [
    {
      id: "1",
      name: "Vercel",
      description: "Click to view",
      url: "https://vercel.com",
      icon: "V",
    },
    {
      id: "2",
      name: "Next.js",
      description: "Made In Framer",
      url: "https://nextjs.org",
      icon: "N",
    },
    {
      id: "3",
      name: "React",
      description: "Frontend Library",
      url: "https://react.dev",
      icon: "R",
    },
    {
      id: "4",
      name: "Tailwind",
      description: "CSS Framework",
      url: "https://tailwindcss.com",
      icon: "T",
    },
  ]

  return (
    <section className="mb-12">
      <motion.div variants={container} initial="hidden" animate={isLoaded ? "show" : "hidden"}>
        <motion.div variants={item} className="flex items-center justify-between mb-6">
          <h2 className="text-lg md:text-xl font-medium text-[#a3c5e6]">Projects</h2>
          {viewMode === "owner" && (
            <Link href="/settings?tab=projects" className="text-sm text-[#4a8ec7] hover:underline">
              Edit Projects
            </Link>
          )}
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {projects.map((project) => (
            <motion.a
              key={project.id}
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              variants={item}
              whileHover={{ y: -5 }}
              transition={{ type: "spring", stiffness: 400, damping: 10 }}
              className="relative group"
            >
              <div className="bg-gradient-to-br from-[#121219] to-[#1d1d26] rounded-xl p-4 flex items-center shadow-md transition-all duration-300 hover:shadow-lg hover:translate-y-[-2px] border border-[#2a2a38] hover:border-[#4a8ec7]/30 h-full">
                <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-[#1d1d26] to-[#252532] flex items-center justify-center mr-3 shadow-inner">
                  <div className="w-8 h-8 rounded-md bg-gradient-to-br from-[#4a8ec7] to-[#3a7eb7] flex items-center justify-center text-sm text-white font-bold shadow-sm">
                    {project.icon}
                  </div>
                </div>
                <div className="flex-1">
                  <div className="font-medium">{project.name}</div>
                  <div className="text-xs text-[#4a8ec7] opacity-0 group-hover:opacity-100 transition-opacity">
                    {project.description}
                  </div>
                </div>
                <div className="absolute top-3 right-3 bg-[#1d1d26] rounded-full p-1 shadow-md group-hover:bg-[#4a8ec7]/20 transition-colors">
                  <ArrowUpRight className="w-3 h-3 text-[#4a8ec7]" />
                </div>
              </div>
            </motion.a>
          ))}
        </div>
      </motion.div>
    </section>
  )
}
