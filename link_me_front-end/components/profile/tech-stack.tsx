"use client"

import Link from "next/link"
import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { ChevronDown } from "lucide-react"
import * as LucideIcons from "lucide-react"
import type { ViewMode } from "./page"
import { TechCategory } from "@/types/techStack"

interface ProfileTechStackProps {
  isLoaded: boolean
  viewMode: ViewMode
  categories?: TechCategory[]
}

// Get Lucide icon by name
const getIcon = (iconName: string | null | undefined) => {
  if (!iconName) return LucideIcons.Code
  const IconComponent = (LucideIcons as Record<string, React.ComponentType<{ className?: string }>>)[iconName]
  return IconComponent || LucideIcons.Code
}

export default function ProfileTechStack({ isLoaded, viewMode, categories = [] }: ProfileTechStackProps) {
  const [isSkillsOpen, setIsSkillsOpen] = useState(true)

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

  // Don't render if no categories
  if (categories.length === 0) {
    return null
  }

  return (
    <section className="mb-12">
      <motion.div variants={container} initial="hidden" animate={isLoaded ? "show" : "hidden"}>
        <motion.div
          variants={item}
          onClick={() => setIsSkillsOpen(!isSkillsOpen)}
          className="flex items-center justify-between p-4 bg-[#121219] rounded-xl cursor-pointer hover:bg-[#1d1d26] transition-colors border border-[#2a2a38]"
        >
          <h2 className="text-lg md:text-xl font-medium text-[#a3c5e6]">Tech Stack</h2>
          <div className="flex items-center gap-2">
            {viewMode === "owner" && (
              <Link href="/settings?tab=tech-stack" className="text-xs text-[#4a8ec7] hover:underline mr-2">
                Edit
              </Link>
            )}
            <motion.div
              animate={{ rotate: isSkillsOpen ? 180 : 0 }}
              transition={{ duration: 0.3 }}
              className="w-6 h-6 rounded-full bg-[#1d1d26] flex items-center justify-center"
            >
              <ChevronDown className="w-4 h-4 text-[#4a8ec7]" />
            </motion.div>
          </div>
        </motion.div>

        <AnimatePresence>
          {isSkillsOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="overflow-hidden bg-[#121219] rounded-b-xl border-x border-b border-[#2a2a38]"
            >
              <div className="p-6 space-y-8">
                {categories.map((category, index) => {
                  const Icon = getIcon(category.icon)
                  return (
                    <motion.div
                      key={category.category_id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.1 * index }}
                    >
                      <div className="flex items-center gap-2 mb-3">
                        <div className="w-8 h-8 rounded-lg bg-[#1d1d26] flex items-center justify-center text-[#4a8ec7]">
                          <Icon className="w-4 h-4" />
                        </div>
                        <h3 className="text-base md:text-lg font-medium">{category.name}</h3>
                      </div>
                      <div className="flex flex-wrap gap-2 ml-2">
                        {(category.technologies || []).map((tech, techIndex) => (
                          <motion.span
                            key={tech.tech_id}
                            initial={{ opacity: 0, scale: 0.8 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: 0.05 * techIndex }}
                            className="px-3 py-1.5 text-sm rounded-full bg-[#1d1d26] border border-[#2a2a38] text-[#a3c5e6] hover:border-[#4a8ec7]/30 transition-colors"
                          >
                            {tech.name}
                          </motion.span>
                        ))}
                      </div>
                    </motion.div>
                  )
                })}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </section>
  )
}
