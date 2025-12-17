"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Loader2 } from "lucide-react"
import * as LucideIcons from "lucide-react"

import type { CreateCategoryPayload } from "@/types/techStack"

interface AddCategoryFormProps {
  onSubmit: (payload: CreateCategoryPayload) => void
  onCancel: () => void
  isPending: boolean
}

// Helper to get Lucide icon by name
const getIcon = (iconName: string) => {
  const IconComponent = (LucideIcons as Record<string, React.ComponentType<{ className?: string }>>)[iconName]
  return IconComponent || LucideIcons.Code
}

// Popular icons for the picker
const popularIcons = [
  "Code", "Server", "Palette", "Database", "Globe", "Smartphone",
  "Cloud", "Terminal", "Cpu", "Layers", "Box", "Zap",
  "Settings", "GitBranch", "Shield", "Wrench",
]

export default function AddCategoryForm({
  onSubmit,
  onCancel,
  isPending,
}: AddCategoryFormProps) {
  const [name, setName] = useState("")
  const [selectedIcon, setSelectedIcon] = useState("Code")

  const handleSubmit = () => {
    if (!name.trim()) return
    onSubmit({
      name: name.trim(),
      icon: selectedIcon,
    })
  }

  return (
    <motion.div
      initial={{ opacity: 0, height: 0 }}
      animate={{ opacity: 1, height: "auto" }}
      exit={{ opacity: 0, height: 0 }}
      className="mb-4 bg-[#1d1d26] rounded-lg p-4 border border-[#2a2a38]"
    >
      <h3 className="text-lg font-medium mb-4">Add Category</h3>

      {/* Category Name */}
      <div className="mb-4">
        <label htmlFor="category-name" className="block text-sm font-medium mb-1.5">
          Category Name
        </label>
        <input
          type="text"
          id="category-name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") handleSubmit()
            if (e.key === "Escape") onCancel()
          }}
          className="w-full px-4 py-2.5 bg-[#252532] border border-[#2a2a38] rounded-lg focus:outline-none focus:border-[#4a8ec7] transition-colors"
          placeholder="e.g. Frontend, Backend, DevOps..."
          autoFocus
        />
      </div>

      {/* Icon Picker */}
      <div className="mb-4">
        <label className="block text-sm font-medium mb-1.5">Icon</label>
        <div className="grid grid-cols-8 gap-2">
          {popularIcons.map((iconName) => {
            const Icon = getIcon(iconName)
            return (
              <button
                key={iconName}
                type="button"
                onClick={() => setSelectedIcon(iconName)}
                className={`w-10 h-10 rounded-lg flex items-center justify-center transition-colors ${
                  selectedIcon === iconName
                    ? "bg-[#4a8ec7] text-white"
                    : "bg-[#252532] hover:bg-[#2a2a38] text-[#a3c5e6]"
                }`}
              >
                <Icon className="w-5 h-5" />
              </button>
            )
          })}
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
              <span>Creating...</span>
            </>
          ) : (
            <span>Add Category</span>
          )}
        </button>
      </div>
    </motion.div>
  )
}

