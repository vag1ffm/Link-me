"use client"

import { useState } from "react"
import { useSortable } from "@dnd-kit/sortable"
import { CSS } from "@dnd-kit/utilities"
import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  type DragEndEvent,
} from "@dnd-kit/core"
import {
  arrayMove,
  SortableContext,
  sortableKeyboardCoordinates,
  horizontalListSortingStrategy,
} from "@dnd-kit/sortable"
import { motion } from "framer-motion"
import { GripVertical, X, Plus, Trash2, Check } from "lucide-react"
import * as LucideIcons from "lucide-react"

import type { TechCategory, Technology } from "@/types/techStack"
import SortableTechBadge from "./SortableTechBadge"

interface SortableCategoryCardProps {
  category: TechCategory
  onUpdateCategory: (name?: string, icon?: string) => void
  onDeleteCategory: () => void
  onDeleteTech: (techId: number) => void
  onReorderTech: (techIds: number[]) => void
  onAddTech: () => void
  canAddMoreTech: boolean
}

// Helper to get Lucide icon by name
const getIcon = (iconName: string) => {
  const IconComponent = (LucideIcons as Record<string, React.ComponentType<{ className?: string }>>)[iconName]
  return IconComponent || LucideIcons.Code
}

export default function SortableCategoryCard({
  category,
  onUpdateCategory,
  onDeleteCategory,
  onDeleteTech,
  onReorderTech,
  onAddTech,
  canAddMoreTech,
}: SortableCategoryCardProps) {
  const [isEditing, setIsEditing] = useState(false)
  const [editedName, setEditedName] = useState(category.name)
  const [showIconPicker, setShowIconPicker] = useState(false)

  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: category.category_id })

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
  }

  // Sensors for technology drag and drop
  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  )

  // Safe technologies array
  const technologies = category.technologies || []

  // Handle technology drag end
  const handleTechDragEnd = (event: DragEndEvent) => {
    const { active, over } = event

    if (over && active.id !== over.id && technologies.length > 0) {
      const oldIndex = technologies.findIndex((tech) => tech.tech_id === active.id)
      const newIndex = technologies.findIndex((tech) => tech.tech_id === over.id)

      const newOrder = arrayMove(technologies, oldIndex, newIndex)
      const techIds = newOrder.map((tech) => tech.tech_id)
      onReorderTech(techIds)
    }
  }

  const handleSaveName = () => {
    if (editedName.trim() && editedName !== category.name) {
      onUpdateCategory(editedName.trim(), undefined)
    }
    setIsEditing(false)
  }

  const handleIconSelect = (iconName: string) => {
    onUpdateCategory(undefined, iconName)
    setShowIconPicker(false)
  }

  const IconComponent = getIcon(category.icon)

  // Popular icons for the picker
  const popularIcons = [
    "Code", "Server", "Palette", "Database", "Globe", "Smartphone",
    "Cloud", "Terminal", "Cpu", "Layers", "Box", "Zap",
    "Settings", "GitBranch", "Shield", "Wrench",
  ]

  return (
    <motion.div
      ref={setNodeRef}
      style={style}
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      className="bg-[#1d1d26] rounded-lg p-4 border border-[#2a2a38]"
    >
      {/* Header */}
      <div className="flex items-center gap-3 mb-4">
        {/* Drag Handle */}
        <button
          {...attributes}
          {...listeners}
          className="cursor-grab active:cursor-grabbing text-[#a3c5e6]/40 hover:text-[#a3c5e6] transition-colors"
        >
          <GripVertical className="w-5 h-5" />
        </button>

        {/* Icon Picker */}
        <div className="relative">
          <button
            onClick={() => setShowIconPicker(!showIconPicker)}
            className="w-10 h-10 rounded-lg bg-[#252532] flex items-center justify-center text-[#4a8ec7] hover:bg-[#2a2a38] transition-colors"
          >
            <IconComponent className="w-5 h-5" />
          </button>

          {showIconPicker && (
            <div className="absolute top-12 left-0 z-10 bg-[#252532] border border-[#2a2a38] rounded-lg p-3 shadow-lg grid grid-cols-4 gap-2 w-48">
              {popularIcons.map((iconName) => {
                const Icon = getIcon(iconName)
                return (
                  <button
                    key={iconName}
                    onClick={() => handleIconSelect(iconName)}
                    className={`w-10 h-10 rounded-lg flex items-center justify-center transition-colors ${
                      category.icon === iconName
                        ? "bg-[#4a8ec7] text-white"
                        : "bg-[#1d1d26] text-[#a3c5e6] hover:bg-[#2a2a38]"
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                  </button>
                )
              })}
            </div>
          )}
        </div>

        {/* Category Name */}
        {isEditing ? (
          <div className="flex items-center gap-2 flex-1">
            <input
              type="text"
              value={editedName}
              onChange={(e) => setEditedName(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") handleSaveName()
                if (e.key === "Escape") {
                  setEditedName(category.name)
                  setIsEditing(false)
                }
              }}
              className="flex-1 px-3 py-1.5 bg-[#252532] border border-[#2a2a38] rounded-lg focus:outline-none focus:border-[#4a8ec7] transition-colors text-sm"
              autoFocus
            />
            <button
              onClick={handleSaveName}
              className="w-8 h-8 rounded-lg bg-[#4a8ec7] text-white flex items-center justify-center hover:bg-[#3a7eb7] transition-colors"
            >
              <Check className="w-4 h-4" />
            </button>
          </div>
        ) : (
          <h4
            onClick={() => setIsEditing(true)}
            className="font-medium flex-1 cursor-pointer hover:text-[#4a8ec7] transition-colors"
          >
            {category.name}
          </h4>
        )}

        {/* Delete Category */}
        <button
          onClick={onDeleteCategory}
          className="w-8 h-8 rounded-lg border border-[#2a2a38] hover:border-red-500/30 hover:text-red-400 transition-colors flex items-center justify-center"
        >
          <Trash2 className="w-4 h-4" />
        </button>
      </div>

      {/* Technologies with Drag & Drop */}
      <DndContext
        sensors={sensors}
        collisionDetection={closestCenter}
        onDragEnd={handleTechDragEnd}
      >
        <SortableContext
          items={technologies.map((tech) => tech.tech_id)}
          strategy={horizontalListSortingStrategy}
        >
          <div className="flex flex-wrap gap-2">
            {technologies.map((tech) => (
              <SortableTechBadge
                key={tech.tech_id}
                tech={tech}
                onDelete={() => onDeleteTech(tech.tech_id)}
              />
            ))}

            {/* Add Technology Button */}
            <button
              onClick={onAddTech}
              disabled={!canAddMoreTech}
              className={`px-3 py-1.5 rounded-full border border-dashed text-sm flex items-center gap-1.5 transition-colors ${
                canAddMoreTech
                  ? "border-[#2a2a38] text-[#a3c5e6]/60 hover:border-[#4a8ec7]/30 hover:text-[#4a8ec7]"
                  : "border-[#2a2a38]/50 text-[#a3c5e6]/30 cursor-not-allowed"
              }`}
            >
              <Plus className="w-3 h-3" />
              <span>Add</span>
            </button>
          </div>
        </SortableContext>
      </DndContext>
    </motion.div>
  )
}

