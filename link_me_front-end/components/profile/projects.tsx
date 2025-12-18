"use client"

import { useMemo, useState } from "react"
import { motion } from "framer-motion"
import { ArrowUpRight, Calendar, ExternalLink, Tag } from "lucide-react"
import Link from "next/link"
import type { ViewMode } from "./page"
import { Project, statusConfig } from "@/types/project"
import { Drawer, DrawerClose, DrawerContent, DrawerFooter, DrawerHeader, DrawerTitle } from "@/components/ui/drawer"

interface ProfileProjectsProps {
  isLoaded: boolean
  viewMode: ViewMode
  projects?: Project[]
}

export default function ProfileProjects({ isLoaded, viewMode, projects = [] }: ProfileProjectsProps) {
  const [isDrawerOpen, setIsDrawerOpen] = useState(false)
  const [selectedProject, setSelectedProject] = useState<Project | null>(null)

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

  // Don't render if no projects
  if (projects.length === 0) {
    return null
  }

  // Get first letter of project title for icon
  const getProjectIcon = (title: string) => {
    return title.charAt(0).toUpperCase()
  }

  const tags = useMemo(() => {
    if (!selectedProject?.tags) return []
    return selectedProject.tags
      .split(",")
      .map((t) => t.trim())
      .filter(Boolean)
  }, [selectedProject?.tags])

  const formatDate = (dateString?: string | null) => {
    if (!dateString) return null
    const d = new Date(dateString)
    if (Number.isNaN(d.getTime())) return null
    return d.toLocaleDateString(undefined, { year: "numeric", month: "short" })
  }

  return (
    <section className="mb-12">
      <Drawer
        open={isDrawerOpen}
        onOpenChange={(open) => {
          setIsDrawerOpen(open)
          if (!open) setSelectedProject(null)
        }}
      >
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
              <motion.button
                key={project.project_id}
                type="button"
                variants={item}
                whileHover={{ y: -5 }}
                transition={{ type: "spring", stiffness: 400, damping: 10 }}
                className="relative group text-left"
                onClick={() => {
                  setSelectedProject(project)
                  setIsDrawerOpen(true)
                }}
              >
                <div className="bg-gradient-to-br from-[#121219] to-[#1d1d26] rounded-xl p-4 flex items-center shadow-md transition-all duration-300 hover:shadow-lg hover:translate-y-[-2px] border border-[#2a2a38] hover:border-[#4a8ec7]/30 h-full">
                  <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-[#1d1d26] to-[#252532] flex items-center justify-center mr-3 shadow-inner overflow-hidden">
                    {project.thumbnail_url ? (
                      <img src={project.thumbnail_url} alt={project.title} className="w-full h-full object-cover" />
                    ) : (
                      <div className="w-8 h-8 rounded-md bg-gradient-to-br from-[#4a8ec7] to-[#3a7eb7] flex items-center justify-center text-sm text-white font-bold shadow-sm">
                        {getProjectIcon(project.title)}
                      </div>
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="font-medium truncate text-[#a3c5e6]">{project.title}</div>
                    {project.description && (
                      <div className="text-xs text-[#4a8ec7] opacity-0 group-hover:opacity-100 transition-opacity truncate">
                        {project.description}
                      </div>
                    )}
                  </div>
                  <div className="absolute top-3 right-3 bg-[#1d1d26] rounded-full p-1 shadow-md group-hover:bg-[#4a8ec7]/20 transition-colors">
                    <ArrowUpRight className="w-3 h-3 text-[#4a8ec7]" />
                  </div>
                </div>
              </motion.button>
            ))}
          </div>
        </motion.div>

        <DrawerContent className="bg-[#121219] border-[#2a2a38] text-[#a3c5e6] max-h-[85vh]">
          <div className="px-4 pb-4 overflow-y-auto">
            {selectedProject && (
              <>
                <div className="mt-4 rounded-xl overflow-hidden border border-[#2a2a38] bg-[#0d0d16]">
                  {selectedProject.thumbnail_url ? (
                    <img
                      src={selectedProject.thumbnail_url}
                      alt={selectedProject.title}
                      className="w-full aspect-[5/3] object-cover"
                    />
                  ) : (
                    <div className="w-full aspect-[4/3] flex items-center justify-center text-[#a3c5e6]/40">
                      <span className="text-5xl font-bold">{getProjectIcon(selectedProject.title)}</span>
                    </div>
                  )}
                </div>

                <DrawerHeader className="px-0 text-left">
                  <div className="flex items-start justify-between gap-4">
                    <div className="min-w-0">
                      <DrawerTitle className="text-[#a3c5e6] truncate">{selectedProject.title}</DrawerTitle>
                      {selectedProject.description ? (
                        <p className="mt-2 text-sm text-[#a3c5e6]/70">{selectedProject.description}</p>
                      ) : (
                        <p className="mt-2 text-sm text-[#a3c5e6]/40">No description provided.</p>
                      )}
                    </div>
                    <div
                      className="shrink-0 px-2.5 py-1 rounded-full text-xs border"
                      style={{
                        borderColor: `${statusConfig[selectedProject.status].color}33`,
                        color: statusConfig[selectedProject.status].color,
                        backgroundColor: `${statusConfig[selectedProject.status].color}14`,
                      }}
                    >
                      {statusConfig[selectedProject.status].label}
                    </div>
                  </div>
                </DrawerHeader>

                <div className="mt-4 space-y-3 text-sm">
                  {(selectedProject.role || selectedProject.start_date || selectedProject.end_date) && (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {selectedProject.role && (
                        <div className="p-3 rounded-xl border border-[#2a2a38] bg-[#0d0d16]">
                          <div className="text-xs text-[#a3c5e6]/50 mb-1">Role</div>
                          <div className="text-[#a3c5e6]">{selectedProject.role}</div>
                        </div>
                      )}
                      {(selectedProject.start_date || selectedProject.end_date) && (
                        <div className="p-3 rounded-xl border border-[#2a2a38] bg-[#0d0d16]">
                          <div className="text-xs text-[#a3c5e6]/50 mb-1 flex items-center gap-2">
                            <Calendar className="w-3.5 h-3.5" />
                            Dates
                          </div>
                          <div className="text-[#a3c5e6]">
                            {formatDate(selectedProject.start_date) || "—"} →{" "}
                            {formatDate(selectedProject.end_date) || "—"}
                          </div>
                        </div>
                      )}
                    </div>
                  )}

                  {tags.length > 0 && (
                    <div className="p-3 rounded-xl border border-[#2a2a38] bg-[#0d0d16]">
                      <div className="text-xs text-[#a3c5e6]/50 mb-2 flex items-center gap-2">
                        <Tag className="w-3.5 h-3.5" />
                        Tags
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {tags.map((t) => (
                          <span
                            key={t}
                            className="px-2.5 py-1 rounded-full text-xs border border-[#2a2a38] bg-[#121219] text-[#a3c5e6]/80"
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </>
            )}
          </div>

          <DrawerFooter className="border-t border-[#2a2a38] bg-[#0d0d16]">
            {selectedProject?.url ? (
              <a
                href={selectedProject.url}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2 rounded-lg bg-[#4a8ec7] text-white hover:bg-[#3a7eb7] transition-colors"
              >
                <ExternalLink className="w-4 h-4" />
                Open project
              </a>
            ) : (
              <button
                type="button"
                disabled
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2 rounded-lg bg-[#4a8ec7]/30 text-white/60 cursor-not-allowed"
              >
                <ExternalLink className="w-4 h-4" />
                No URL
              </button>
            )}

            <DrawerClose asChild>
              <button
                type="button"
                className="w-full inline-flex items-center justify-center px-4 py-2 rounded-lg border border-[#2a2a38] bg-[#121219] hover:bg-[#1d1d26] transition-colors"
              >
                Close
              </button>
            </DrawerClose>
          </DrawerFooter>
        </DrawerContent>
      </Drawer>
    </section>
  )
}
