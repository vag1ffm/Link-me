"use client"

import { useSortable } from "@dnd-kit/sortable"
import { CSS } from "@dnd-kit/utilities"
import { X, GripVertical } from "lucide-react"

import type { Technology } from "@/types/techStack"

interface SortableTechBadgeProps {
  tech: Technology
  onDelete: () => void
}

export default function SortableTechBadge({ tech, onDelete }: SortableTechBadgeProps) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: tech.tech_id })

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
  }

  return (
    <div
      ref={setNodeRef}
      style={style}
      className="group px-3 py-1.5 rounded-full bg-[#252532] border border-[#2a2a38] text-sm flex items-center gap-1.5 hover:border-[#4a8ec7]/30 transition-colors"
    >
      {/* Drag Handle */}
      <button
        {...attributes}
        {...listeners}
        className="cursor-grab active:cursor-grabbing text-[#a3c5e6]/30 group-hover:text-[#a3c5e6]/60 transition-colors"
      >
        <GripVertical className="w-3 h-3" />
      </button>

      <span>{tech.name}</span>

      {/* Delete Button */}
      <button
        onClick={onDelete}
        className="w-4 h-4 rounded-full hover:bg-[#2a2a38] hover:text-red-400 transition-colors flex items-center justify-center text-[#a3c5e6]/40"
      >
        <X className="w-3 h-3" />
      </button>
    </div>
  )
}

