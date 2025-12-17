"use client"

import { GripVertical, X, Globe, type LucideIcon } from "lucide-react"
import { useSortable } from "@dnd-kit/sortable"
import { CSS } from "@dnd-kit/utilities"
import {
  Twitter,
  Instagram,
  Github,
  Linkedin,
  Mail,
  Youtube,
  Twitch,
  Facebook,
  Dribbble,
  Figma,
  ExternalLink,
} from "lucide-react"

import type { Link } from "@/types/link"

// Icon mapping from string to Lucide component
const iconMap: Record<string, LucideIcon> = {
  Twitter,
  Instagram,
  Github,
  Linkedin,
  Globe,
  Mail,
  Youtube,
  Twitch,
  Facebook,
  Dribbble,
  Figma,
  ExternalLink,
}

// Helper to render icon
function LinkIcon({ iconName, className }: { iconName?: string | null; className?: string }) {
  const Icon = iconName && iconMap[iconName] ? iconMap[iconName] : Globe
  return <Icon className={className || "w-4 h-4"} />
}

interface SortableLinkItemProps {
  link: Link
  onUpdate: (linkId: number, url: string) => void
  onDelete: (linkId: number) => void
  onToggle: (linkId: number, isActive: boolean) => void
  isUpdating: boolean
}

export default function SortableLinkItem({
  link,
  onUpdate,
  onDelete,
  onToggle,
  isUpdating,
}: SortableLinkItemProps) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: link.link_id })

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
  }

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={`flex items-center gap-3 p-3 bg-[#1d1d26] rounded-lg border border-[#2a2a38] ${
        !link.is_active ? "opacity-50" : ""
      }`}
    >
      {/* Drag Handle */}
      <button
        {...attributes}
        {...listeners}
        className="cursor-grab active:cursor-grabbing p-1 hover:bg-[#2a2a38] rounded transition-colors"
      >
        <GripVertical className="w-4 h-4 text-[#a3c5e6]/50" />
      </button>

      {/* Icon */}
      <div className="w-10 h-10 rounded-full bg-[#252532] flex items-center justify-center shrink-0">
        <LinkIcon iconName={link.icon} className="w-4 h-4 text-[#4a8ec7]" />
      </div>

      {/* Title & URL */}
      <div className="flex-1 min-w-0">
        <p className="text-sm font-medium truncate">{link.title}</p>
        <input
          type="text"
          value={link.url}
          onChange={(e) => onUpdate(link.link_id, e.target.value)}
          className="w-full text-xs text-[#a3c5e6]/60 bg-transparent border-none outline-none focus:text-[#a3c5e6]"
          placeholder="https://..."
        />
      </div>

      {/* Toggle Active */}
      <button
        onClick={() => onToggle(link.link_id, !link.is_active)}
        disabled={isUpdating}
        className={`w-10 h-6 rounded-full transition-colors relative ${
          link.is_active ? "bg-[#4a8ec7]" : "bg-[#2a2a38]"
        }`}
      >
        <span
          className={`absolute top-1 w-4 h-4 rounded-full bg-white transition-transform ${
            link.is_active ? "left-5" : "left-1"
          }`}
        />
      </button>

      {/* Delete Button */}
      <button
        onClick={() => onDelete(link.link_id)}
        className="p-2 rounded-lg hover:bg-red-500/10 hover:text-red-400 transition-colors"
      >
        <X className="w-4 h-4" />
      </button>
    </div>
  )
}

