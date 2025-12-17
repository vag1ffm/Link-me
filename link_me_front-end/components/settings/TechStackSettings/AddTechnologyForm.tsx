"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Loader2 } from "lucide-react"

import type { CreateTechnologyPayload } from "@/types/techStack"

interface AddTechnologyFormProps {
  categoryId: number
  categoryName: string
  onSubmit: (payload: CreateTechnologyPayload) => void
  onCancel: () => void
  isPending: boolean
}

// Common technologies for quick add
const suggestedTechnologies = [
  "React", "Next.js", "TypeScript", "JavaScript", "Vue.js", "Angular",
  "Node.js", "Python", "Go", "Rust", "Java", "C#",
  "PostgreSQL", "MongoDB", "Redis", "MySQL",
  "Docker", "Kubernetes", "AWS", "GCP", "Azure",
  "Tailwind CSS", "SASS", "Figma", "GraphQL", "REST API",
]

export default function AddTechnologyForm({
  categoryId,
  categoryName,
  onSubmit,
  onCancel,
  isPending,
}: AddTechnologyFormProps) {
  const [name, setName] = useState("")

  const handleSubmit = () => {
    if (!name.trim()) return
    onSubmit({
      category_id: categoryId,
      name: name.trim(),
    })
  }

  const handleQuickAdd = (techName: string) => {
    onSubmit({
      category_id: categoryId,
      name: techName,
    })
  }

  return (
    <motion.div
      initial={{ opacity: 0, height: 0 }}
      animate={{ opacity: 1, height: "auto" }}
      exit={{ opacity: 0, height: 0 }}
      className="mb-4 bg-[#1d1d26] rounded-lg p-4 border border-[#2a2a38]"
    >
      <h3 className="text-lg font-medium mb-1">Add Technology</h3>
      <p className="text-sm text-[#a3c5e6]/60 mb-4">
        Adding to <span className="text-[#4a8ec7]">{categoryName}</span>
      </p>

      {/* Technology Name */}
      <div className="mb-4">
        <label htmlFor="tech-name" className="block text-sm font-medium mb-1.5">
          Technology Name
        </label>
        <input
          type="text"
          id="tech-name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") handleSubmit()
            if (e.key === "Escape") onCancel()
          }}
          className="w-full px-4 py-2.5 bg-[#252532] border border-[#2a2a38] rounded-lg focus:outline-none focus:border-[#4a8ec7] transition-colors"
          placeholder="e.g. React, Python, PostgreSQL..."
          autoFocus
        />
      </div>

      {/* Suggested Technologies */}
      <div className="mb-4">
        <label className="block text-sm font-medium mb-2">Quick Add</label>
        <div className="flex flex-wrap gap-2 max-h-32 overflow-y-auto">
          {suggestedTechnologies.map((tech) => (
            <button
              key={tech}
              type="button"
              onClick={() => handleQuickAdd(tech)}
              disabled={isPending}
              className="px-3 py-1 rounded-full text-xs bg-[#252532] border border-[#2a2a38] hover:border-[#4a8ec7]/30 hover:text-[#4a8ec7] transition-colors disabled:opacity-50"
            >
              {tech}
            </button>
          ))}
        </div>
      </div>

      {/* Actions */}
      <div className="flex justify-end gap-2">
        <button
          type="button"
          onClick={onCancel}
          className="px-4 py-2 rounded-lg border border-[#2a2a38] hover:border-[#4a8ec7]/30 transition-colors"
        >
          Cancel
        </button>
        <button
          type="button"
          onClick={handleSubmit}
          disabled={!name.trim() || isPending}
          className="px-4 py-2 rounded-lg bg-gradient-to-r from-[#4a8ec7] to-[#3a7eb7] text-white hover:opacity-90 transition-opacity disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
        >
          {isPending ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              <span>Adding...</span>
            </>
          ) : (
            <span>Add Technology</span>
          )}
        </button>
      </div>
    </motion.div>
  )
}

