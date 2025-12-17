"use client"

import { X, MessageCircle, Send, Instagram, ArrowUpRight, Code, Server, Palette, ChevronDown } from "lucide-react"
import { motion, AnimatePresence } from "framer-motion"
import { useEffect, useState } from "react"

export default function ProfilePage() {
  const [isLoaded, setIsLoaded] = useState(false)
  const [isSkillsOpen, setIsSkillsOpen] = useState(false)

  useEffect(() => {
    setIsLoaded(true)
  }, [])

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

  const skillCategories = [
    {
      name: "Frontend",
      icon: <Code className="w-4 h-4" />,
      technologies: ["React", "Next.js", "TypeScript", "Tailwind CSS"],
    },
    {
      name: "Backend",
      icon: <Server className="w-4 h-4" />,
      technologies: ["Node.js", "Python", "PostgreSQL", "GraphQL"],
    },
    {
      name: "Design",
      icon: <Palette className="w-4 h-4" />,
      technologies: ["Figma", "Framer", "UI/UX", "Design Systems"],
    },
  ]

  return (
    <div className="min-h-screen bg-[#0d0d16] text-[#a3c5e6] font-sans">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="max-w-md mx-auto bg-[#121219] rounded-b-3xl p-6 pt-8 shadow-lg"
      >
        {/* App Icon */}
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.2, type: "spring", stiffness: 300 }}
          className="mb-6"
        >
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#a3c5e6] via-[#7fa8d3] to-[#6a8cad] flex items-center justify-center overflow-hidden">
            <img src="/vagif-avatar.png" alt="Vagif avatar" className="w-full h-full object-cover" />
          </div>
        </motion.div>

        {/* Header */}
        <motion.div variants={container} initial="hidden" animate={isLoaded ? "show" : "hidden"} className="mb-8">
          <motion.div variants={item} className="text-sm flex items-center gap-2 mb-1">
            <span className="text-[#4a8ec7]">
              <span className="inline-block mr-1">☀️</span>
              MORNING VAGIF
            </span>
          </motion.div>

          <motion.h1 variants={item} className="text-3xl font-bold mb-1 text-[#a3c5e6]">
            It's Vagif <span className="inline-block ml-1">🌙</span>
          </motion.h1>
          <motion.h2 variants={item} className="text-2xl text-[#a3c5e6]">
            Developer, Engineer, Creator
          </motion.h2>
        </motion.div>

        {/* Contact Buttons */}
        <motion.div variants={container} initial="hidden" animate={isLoaded ? "show" : "hidden"} className="mb-8">
          <motion.div variants={item} className="flex items-center gap-2 mb-3">
            <span className="text-sm text-[#4a8ec7]">Say hi on:</span>
          </motion.div>
          <motion.div variants={item} className="flex gap-3">
            <motion.button
              whileHover={{ scale: 1.1, backgroundColor: "#252532" }}
              whileTap={{ scale: 0.95 }}
              className="w-9 h-9 rounded-full bg-[#1d1d26] flex items-center justify-center"
            >
              <X className="w-4 h-4" />
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.1, backgroundColor: "#252532" }}
              whileTap={{ scale: 0.95 }}
              className="w-9 h-9 rounded-full bg-[#1d1d26] flex items-center justify-center"
            >
              <MessageCircle className="w-4 h-4" />
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.1, backgroundColor: "#252532" }}
              whileTap={{ scale: 0.95 }}
              className="w-9 h-9 rounded-full bg-[#1d1d26] flex items-center justify-center"
            >
              <Send className="w-4 h-4" />
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.1, backgroundColor: "#252532" }}
              whileTap={{ scale: 0.95 }}
              className="w-9 h-9 rounded-full bg-[#1d1d26] flex items-center justify-center"
            >
              <Instagram className="w-4 h-4" />
            </motion.button>
          </motion.div>
        </motion.div>

        {/* Skills Section - Accordion */}
        <motion.div variants={container} initial="hidden" animate={isLoaded ? "show" : "hidden"} className="mb-8">
          <motion.div
            variants={item}
            onClick={() => setIsSkillsOpen(!isSkillsOpen)}
            className="flex items-center justify-between p-3 bg-[#1d1d26] rounded-xl cursor-pointer hover:bg-[#252532] transition-colors"
          >
            <span className="text-sm font-medium text-[#a3c5e6]">Tech Stack</span>
            <motion.div
              animate={{ rotate: isSkillsOpen ? 180 : 0 }}
              transition={{ duration: 0.3 }}
              className="w-6 h-6 rounded-full bg-[#252532] flex items-center justify-center"
            >
              <ChevronDown className="w-4 h-4 text-[#4a8ec7]" />
            </motion.div>
          </motion.div>

          <AnimatePresence>
            {isSkillsOpen && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="overflow-hidden"
              >
                <div className="pt-4 px-2">
                  {skillCategories.map((category, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.1 * index }}
                      className="mb-5 last:mb-0"
                    >
                      <div className="flex items-center gap-2 mb-2">
                        <div className="w-6 h-6 rounded-md bg-[#1d1d26] flex items-center justify-center">
                          {category.icon}
                        </div>
                        <span className="text-sm font-medium">{category.name}</span>
                      </div>
                      <div className="flex flex-wrap gap-2 pl-8">
                        {category.technologies.map((tech, techIndex) => (
                          <motion.span
                            key={techIndex}
                            initial={{ opacity: 0, scale: 0.8 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: 0.05 * techIndex }}
                            className="px-3 py-1 text-xs rounded-full bg-[#1d1d26] border border-[#2a2a38] text-[#a3c5e6]"
                          >
                            {tech}
                          </motion.span>
                        ))}
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>

        {/* Projects */}
        <motion.div variants={container} initial="hidden" animate={isLoaded ? "show" : "hidden"}>
          <motion.div variants={item} className="flex items-center gap-2 mb-4">
            <span className="text-sm text-[#4a8ec7]">Stuff I Cofounded:</span>
          </motion.div>

          <motion.div variants={item} className="grid grid-cols-2 gap-4">
            <motion.div
              whileHover={{ y: -5 }}
              transition={{ type: "spring", stiffness: 400, damping: 10 }}
              className="relative group"
            >
              <div className="bg-gradient-to-br from-[#1d1d26] to-[#252532] rounded-xl p-4 flex items-center shadow-md transition-all duration-300 hover:shadow-lg hover:translate-y-[-2px] border border-[#2a2a38] hover:border-[#4a8ec7]/30">
                <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-[#3a3a48] to-[#2a2a34] flex items-center justify-center mr-3 shadow-inner">
                  <div className="w-6 h-6 rounded-md bg-gradient-to-br from-[#4a8ec7] to-[#3a7eb7] flex items-center justify-center text-xs text-white font-bold shadow-sm">
                    V
                  </div>
                </div>
                <div className="text-sm">
                  <div className="font-medium">Vercel</div>
                  <div className="text-xs text-[#4a8ec7] opacity-0 group-hover:opacity-100 transition-opacity">
                    Click to view
                  </div>
                </div>
                <div className="absolute top-3 right-3 bg-[#1d1d26] rounded-full p-1 shadow-md group-hover:bg-[#4a8ec7]/20 transition-colors">
                  <ArrowUpRight className="w-3 h-3 text-[#4a8ec7]" />
                </div>
              </div>
            </motion.div>

            <motion.div
              whileHover={{ y: -5 }}
              transition={{ type: "spring", stiffness: 400, damping: 10 }}
              className="relative group"
            >
              <div className="bg-gradient-to-br from-[#1d1d26] to-[#252532] rounded-xl p-4 flex items-center shadow-md transition-all duration-300 hover:shadow-lg hover:translate-y-[-2px] border border-[#2a2a38] hover:border-[#4a8ec7]/30">
                <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-[#3a3a48] to-[#2a2a34] flex items-center justify-center mr-3 shadow-inner">
                  <div className="w-6 h-6 rounded-md bg-gradient-to-br from-[#4a8ec7] to-[#3a7eb7] flex items-center justify-center text-xs text-white font-bold shadow-sm">
                    N
                  </div>
                </div>
                <div className="text-sm">
                  <div className="font-medium">Next.js</div>
                  <div className="text-xs text-[#4a8ec7]">Made In Framer</div>
                </div>
                <div className="absolute top-3 right-3 bg-[#1d1d26] rounded-full p-1 shadow-md group-hover:bg-[#4a8ec7]/20 transition-colors">
                  <ArrowUpRight className="w-3 h-3 text-[#4a8ec7]" />
                </div>
              </div>
            </motion.div>
          </motion.div>
        </motion.div>
      </motion.div>
    </div>
  )
}
