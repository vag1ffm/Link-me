"use client"

import { GripVertical, X, Calendar, ExternalLink, Tag } from "lucide-react"
import { useSortable } from "@dnd-kit/sortable"
import { CSS } from "@dnd-kit/utilities"
import Image from "next/image"

import type { Project } from "@/types/project"
import { statusConfig } from "@/types/project"

interface SortableProjectItemProps {
  project: Project
  onDelete: (projectId: number) => void
  onToggle: (projectId: number, isActive: boolean) => void
  onEdit: (project: Project) => void
  isUpdating: boolean
}

export default function SortableProjectItem({
  project,
  onDelete,
  onToggle,
  onEdit,
  isUpdating,
}: SortableProjectItemProps) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: project.project_id })

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
  }

  const statusInfo = statusConfig[project.status]

  // Format dates
  const formatDate = (dateStr?: string | null) => {
    if (!dateStr) return null
    return new Date(dateStr).toLocaleDateString('en-US', { month: 'short', year: 'numeric' })
  }

  const dateRange = [formatDate(project.start_date), formatDate(project.end_date)]
    .filter(Boolean)
    .join(' - ')

  // Parse tags
  const tags = project.tags?.split(',').map(t => t.trim()).filter(Boolean) || []

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={`bg-[#1d1d26] rounded-lg border border-[#2a2a38] overflow-hidden ${!project.is_active ? "opacity-50" : ""
        }`}
    >
      <div className="flex flex-col sm:flex-row items-start gap-4 p-0 sm:p-4">
        {/* Mobile: Thumbnail full width */}
        <div className="w-full sm:hidden relative h-48 bg-[#252532]">
          {project.thumbnail_url ? (
            <Image
              src={project.thumbnail_url}
              alt={project.title}
              fill
              className="object-cover"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center">
              <span className="text-5xl text-[#a3c5e6]/30">📁</span>
            </div>
          )}
          {/* Drag Handle - top right */}
          <button
            {...attributes}
            {...listeners}
            className="absolute top-2 right-2 cursor-grab active:cursor-grabbing p-2 bg-black/50 hover:bg-black/70 rounded transition-colors"
          >
            <GripVertical className="w-5 h-5 text-white" />
          </button>
        </div>

        {/* Desktop: Drag Handle + Thumbnail */}
        <div className="hidden sm:flex items-start gap-3 shrink-0">
          {/* Drag Handle */}
          <button
            {...attributes}
            {...listeners}
            className="cursor-grab active:cursor-grabbing p-1 hover:bg-[#2a2a38] rounded transition-colors mt-1 shrink-0"
          >
            <GripVertical className="w-4 h-4 text-[#a3c5e6]/50" />
          </button>

          {/* Thumbnail */}
          <div className="w-16 h-16 rounded-lg bg-[#252532] flex items-center justify-center shrink-0 overflow-hidden">
            {project.thumbnail_url ? (
              <Image
                src={project.thumbnail_url}
                alt={project.title}
                width={64}
                height={64}
                className="w-full h-full object-cover"
              />
            ) : (
              <span className="text-2xl text-[#a3c5e6]/30">📁</span>
            )}
          </div>
        </div>

        {/* Content - Desktop layout */}
        <div className="flex-1 min-w-0 hidden sm:block">
          <div className="flex items-center gap-2 mb-1">
            <h3 className="font-medium truncate">{project.title}</h3>
            <span
              className="text-xs px-2 py-0.5 rounded-full shrink-0"
              style={{
                backgroundColor: `${statusInfo.color}20`,
                color: statusInfo.color
              }}
            >
              {statusInfo.label}
            </span>
          </div>

          {project.description && (
            <p className="text-sm text-[#a3c5e6]/60 line-clamp-2 mb-2">
              {project.description}
            </p>
          )}

          <div className="flex flex-wrap items-center gap-2 sm:gap-3 text-xs text-[#a3c5e6]/50">
            {project.role && (
              <span className="flex items-center gap-1">
                👤 <span className="truncate max-w-[120px] sm:max-w-none">{project.role}</span>
              </span>
            )}

            {dateRange && (
              <span className="flex items-center gap-1 shrink-0">
                <Calendar className="w-3 h-3" />
                <span className="hidden sm:inline">{dateRange}</span>
                <span className="sm:hidden">{dateRange.split(' - ')[0]}</span>
              </span>
            )}

            {project.url && (
              <a
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1 hover:text-[#4a8ec7] transition-colors shrink-0"
                onClick={(e) => e.stopPropagation()}
              >
                <ExternalLink className="w-3 h-3" />
                <span className="hidden sm:inline">View</span>
              </a>
            )}
          </div>

          {tags.length > 0 && (
            <div className="flex flex-wrap gap-1.5 mt-2">
              {tags.slice(0, 3).map((tag) => (
                <span
                  key={tag}
                  className="text-xs px-2 py-0.5 bg-[#252532] rounded text-[#a3c5e6]/60"
                >
                  {tag}
                </span>
              ))}
              {tags.length > 3 && (
                <span className="text-xs text-[#a3c5e6]/40">+{tags.length - 3}</span>
              )}
            </div>
          )}
        </div>

        {/* Actions - Desktop */}
        <div className="hidden sm:flex items-center gap-2 shrink-0">
          {/* Edit Button */}
          <button
            onClick={() => onEdit(project)}
            className="p-2 rounded-lg hover:bg-[#2a2a38] transition-colors text-[#a3c5e6]/60 hover:text-[#4a8ec7]"
          >
            ✏️
          </button>

          {/* Toggle Active */}
          <button
            onClick={() => onToggle(project.project_id, !project.is_active)}
            disabled={isUpdating}
            className={`w-10 h-6 rounded-full transition-colors relative ${project.is_active ? "bg-[#4a8ec7]" : "bg-[#2a2a38]"
              }`}
          >
            <span
              className={`absolute top-1 w-4 h-4 rounded-full bg-white transition-transform ${project.is_active ? "left-5" : "left-1"
                }`}
            />
          </button>

          {/* Delete Button */}
          <button
            onClick={() => onDelete(project.project_id)}
            className="p-2 rounded-lg hover:bg-red-500/10 hover:text-red-400 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Mobile: Content and info */}
        <div className="w-full sm:hidden px-4 pb-4 space-y-3">
          {/* Title and Status */}
          <div className="flex items-start justify-between gap-3">
            <h3 className="font-medium text-lg flex-1">{project.title}</h3>
            <span
              className="text-xs px-2.5 py-1 rounded-full shrink-0"
              style={{
                backgroundColor: `${statusInfo.color}20`,
                color: statusInfo.color
              }}
            >
              {statusInfo.label}
            </span>
          </div>

          {/* Description */}
          {project.description && (
            <p className="text-sm text-[#a3c5e6]/60">
              {project.description}
            </p>
          )}

          {/* Meta info */}
          <div className="flex flex-wrap items-center gap-3 text-sm text-[#a3c5e6]/50">
            {project.role && (
              <span className="flex items-center gap-1.5">
                👤 <span>{project.role}</span>
              </span>
            )}

            {dateRange && (
              <span className="flex items-center gap-1.5 shrink-0">
                <Calendar className="w-4 h-4" />
                {dateRange}
              </span>
            )}

            {project.url && (
              <a
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 hover:text-[#4a8ec7] transition-colors shrink-0"
                onClick={(e) => e.stopPropagation()}
              >
                <ExternalLink className="w-4 h-4" />
                View
              </a>
            )}
          </div>

          {/* Tags */}
          {tags.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {tags.slice(0, 3).map((tag) => (
                <span
                  key={tag}
                  className="text-xs px-2.5 py-1 bg-[#252532] rounded text-[#a3c5e6]/60"
                >
                  {tag}
                </span>
              ))}
              {tags.length > 3 && (
                <span className="text-xs text-[#a3c5e6]/40">+{tags.length - 3}</span>
              )}
            </div>
          )}

          {/* Actions - Mobile */}
          <div className="flex items-center justify-end gap-3 pt-2 border-t border-[#2a2a38]">
            {/* Edit Button */}
            <button
              onClick={() => onEdit(project)}
              className="px-4 py-2 rounded-lg bg-[#2a2a38] hover:bg-[#3a3a48] transition-colors text-[#a3c5e6]/80 hover:text-[#4a8ec7] touch-manipulation"
            >
              ✏️ Edit
            </button>

            {/* Toggle Active */}
            <div className="flex items-center gap-2">
              <span className="text-xs text-[#a3c5e6]/60">Active</span>
              <button
                onClick={() => onToggle(project.project_id, !project.is_active)}
                disabled={isUpdating}
                className={`w-11 h-6 rounded-full transition-colors relative touch-manipulation ${project.is_active ? "bg-[#4a8ec7]" : "bg-[#2a2a38]"
                  }`}
              >
                <span
                  className={`absolute top-0.5 w-5 h-5 rounded-full bg-white transition-transform ${project.is_active ? "left-[22px]" : "left-0.5"
                    }`}
                />
              </button>
            </div>

            {/* Delete Button */}
            <button
              onClick={() => onDelete(project.project_id)}
              className="px-4 py-2 rounded-lg bg-red-500/10 hover:bg-red-500/20 text-red-400 transition-colors touch-manipulation"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}


