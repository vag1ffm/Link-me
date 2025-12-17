"use client"

import { useState } from "react"
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query"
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
  verticalListSortingStrategy,
} from "@dnd-kit/sortable"
import { AnimatePresence } from "framer-motion"
import { Plus, Layers, Loader2 } from "lucide-react"
import { toast } from "sonner"

import type { CreateCategoryPayload, CreateTechnologyPayload } from "@/types/techStack"
import * as techStackService from "@/services/techStackService"
import SortableCategoryCard from "./SortableCategoryCard"
import AddCategoryForm from "./AddCategoryForm"
import AddTechnologyForm from "./AddTechnologyForm"

export default function TechStackSettings() {
  const queryClient = useQueryClient()
  const [isAddingCategory, setIsAddingCategory] = useState(false)
  const [isAddingTech, setIsAddingTech] = useState(false)
  const [selectedCategoryForTech, setSelectedCategoryForTech] = useState<number | null>(null)

  // Sensors for drag and drop
  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  )

  // Fetch tech stack
  const { data, isLoading, error } = useQuery({
    queryKey: ["techStack"],
    queryFn: techStackService.getTechStack,
  })

  // Create category mutation
  const createCategoryMutation = useMutation({
    mutationFn: (payload: CreateCategoryPayload) => techStackService.createCategory(payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["techStack"] })
      setIsAddingCategory(false)
      toast.success("Category created!")
    },
    onError: (error: Error & { response?: { data?: { message?: string } } }) => {
      toast.error(error.response?.data?.message || "Failed to create category")
    },
  })

  // Update category mutation
  const updateCategoryMutation = useMutation({
    mutationFn: ({ categoryId, name, icon }: { categoryId: number; name?: string; icon?: string }) =>
      techStackService.updateCategory(categoryId, { name, icon }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["techStack"] })
    },
    onError: () => {
      toast.error("Failed to update category")
    },
  })

  // Delete category mutation
  const deleteCategoryMutation = useMutation({
    mutationFn: (categoryId: number) => techStackService.deleteCategory(categoryId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["techStack"] })
      toast.success("Category deleted!")
    },
    onError: () => {
      toast.error("Failed to delete category")
    },
  })

  // Reorder categories mutation
  const reorderCategoriesMutation = useMutation({
    mutationFn: (categoryIds: number[]) =>
      techStackService.reorderCategories({ category_ids: categoryIds }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["techStack"] })
    },
  })

  // Create technology mutation
  const createTechnologyMutation = useMutation({
    mutationFn: (payload: CreateTechnologyPayload) => techStackService.createTechnology(payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["techStack"] })
      setIsAddingTech(false)
      setSelectedCategoryForTech(null)
      toast.success("Technology added!")
    },
    onError: (error: Error & { response?: { data?: { message?: string } } }) => {
      toast.error(error.response?.data?.message || "Failed to add technology")
    },
  })

  // Delete technology mutation
  const deleteTechnologyMutation = useMutation({
    mutationFn: (techId: number) => techStackService.deleteTechnology(techId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["techStack"] })
      toast.success("Technology removed!")
    },
    onError: () => {
      toast.error("Failed to remove technology")
    },
  })

  // Reorder technologies mutation
  const reorderTechnologiesMutation = useMutation({
    mutationFn: ({ categoryId, techIds }: { categoryId: number; techIds: number[] }) =>
      techStackService.reorderTechnologies({ category_id: categoryId, tech_ids: techIds }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["techStack"] })
    },
  })

  // Handle category drag end
  const handleCategoryDragEnd = (event: DragEndEvent) => {
    const { active, over } = event

    if (over && active.id !== over.id && data?.categories) {
      const oldIndex = data.categories.findIndex((cat) => cat.category_id === active.id)
      const newIndex = data.categories.findIndex((cat) => cat.category_id === over.id)

      const newOrder = arrayMove(data.categories, oldIndex, newIndex)
      const categoryIds = newOrder.map((cat) => cat.category_id)

      // Optimistic update
      queryClient.setQueryData(["techStack"], { ...data, categories: newOrder })
      reorderCategoriesMutation.mutate(categoryIds)
    }
  }

  // Handle technology reorder within category
  const handleTechReorder = (categoryId: number, techIds: number[]) => {
    reorderTechnologiesMutation.mutate({ categoryId, techIds })
  }

  // Handle start adding technology to a specific category
  const handleStartAddTech = (categoryId: number) => {
    setSelectedCategoryForTech(categoryId)
    setIsAddingTech(true)
  }

  const categories = data?.categories || []
  const techCount = data?.tech_count || 0
  const techLimit = data?.tech_limit || 3
  const isUnlimited = techLimit === -1
  const canAddMoreTech = isUnlimited || techCount < techLimit

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-12">
        <Loader2 className="w-6 h-6 animate-spin text-[#4a8ec7]" />
      </div>
    )
  }

  if (error) {
    return (
      <div className="text-center py-12 text-red-400">
        Failed to load tech stack. Please try again.
      </div>
    )
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-bold">Tech Stack</h2>
        <span className="text-sm text-[#a3c5e6]/60">
          {techCount} / {isUnlimited ? "∞" : techLimit} technologies
        </span>
      </div>

      {/* Categories List with Drag & Drop */}
      <DndContext
        sensors={sensors}
        collisionDetection={closestCenter}
        onDragEnd={handleCategoryDragEnd}
      >
        <SortableContext
          items={categories.map((cat) => cat.category_id)}
          strategy={verticalListSortingStrategy}
        >
          <div className="space-y-4 mb-6">
            {categories.map((category) => (
              <SortableCategoryCard
                key={category.category_id}
                category={category}
                onUpdateCategory={(name, icon) =>
                  updateCategoryMutation.mutate({ categoryId: category.category_id, name, icon })
                }
                onDeleteCategory={() => deleteCategoryMutation.mutate(category.category_id)}
                onDeleteTech={(techId) => deleteTechnologyMutation.mutate(techId)}
                onReorderTech={(techIds) => handleTechReorder(category.category_id, techIds)}
                onAddTech={() => handleStartAddTech(category.category_id)}
                canAddMoreTech={canAddMoreTech}
              />
            ))}
          </div>
        </SortableContext>
      </DndContext>

      {/* Empty State */}
      {categories.length === 0 && !isAddingCategory && (
        <div className="text-center py-8 text-[#a3c5e6]/60">
          <Layers className="w-12 h-12 mx-auto mb-3 opacity-50" />
          <p>No tech stack categories yet. Add your first category!</p>
        </div>
      )}

      {/* Add Category Form */}
      <AnimatePresence>
        {isAddingCategory && (
          <AddCategoryForm
            onSubmit={(payload) => createCategoryMutation.mutate(payload)}
            onCancel={() => setIsAddingCategory(false)}
            isPending={createCategoryMutation.isPending}
          />
        )}
      </AnimatePresence>

      {/* Add Technology Form */}
      <AnimatePresence>
        {isAddingTech && selectedCategoryForTech && (
          <AddTechnologyForm
            categoryId={selectedCategoryForTech}
            categoryName={
              categories.find((c) => c.category_id === selectedCategoryForTech)?.name || ""
            }
            onSubmit={(payload) => createTechnologyMutation.mutate(payload)}
            onCancel={() => {
              setIsAddingTech(false)
              setSelectedCategoryForTech(null)
            }}
            isPending={createTechnologyMutation.isPending}
          />
        )}
      </AnimatePresence>

      {/* Add Category Button */}
      {!isAddingCategory && !isAddingTech && (
        <button
          type="button"
          onClick={() => setIsAddingCategory(true)}
          className="w-full py-3 rounded-lg border border-dashed border-[#2a2a38] hover:border-[#4a8ec7]/30 text-[#a3c5e6]/80 hover:text-[#4a8ec7] transition-colors flex items-center justify-center gap-2"
        >
          <Plus className="w-4 h-4" />
          <span>Add Category</span>
        </button>
      )}
    </div>
  )
}

