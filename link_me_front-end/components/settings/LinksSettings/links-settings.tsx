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
import { Plus, Globe, Loader2 } from "lucide-react"
import { toast } from "sonner"

import type { CreateLinkPayload } from "@/types/link"
import * as linkService from "@/services/linkService"
import SortableLinkItem from "./SortableLinkItem"
import AddLinkForm from "./AddLinkForm"

export default function LinksSettings() {
  const queryClient = useQueryClient()
  const [isAddingLink, setIsAddingLink] = useState(false)
  const [newTitle, setNewTitle] = useState("")
  const [newUrl, setNewUrl] = useState("")
  const [newIcon, setNewIcon] = useState("")

  // Sensors for drag and drop
  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  )

  // Fetch links
  const { data, isLoading, error } = useQuery({
    queryKey: ["links"],
    queryFn: linkService.getLinks,
  })

  // Create link mutation
  const createMutation = useMutation({
    mutationFn: (payload: CreateLinkPayload) => linkService.createLink(payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["links"] })
      setIsAddingLink(false)
      setNewTitle("")
      setNewUrl("")
      setNewIcon("")
      toast.success("Link created!")
    },
    onError: (error: Error & { response?: { data?: { message?: string } } }) => {
      toast.error(error.response?.data?.message || "Failed to create link")
    },
  })

  // Update link mutation (debounced URL update)
  const updateMutation = useMutation({
    mutationFn: ({ linkId, url }: { linkId: number; url: string }) =>
      linkService.updateLink(linkId, { url }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["links"] })
    },
  })

  // Delete link mutation
  const deleteMutation = useMutation({
    mutationFn: (linkId: number) => linkService.deleteLink(linkId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["links"] })
      toast.success("Link deleted!")
    },
    onError: () => {
      toast.error("Failed to delete link")
    },
  })

  // Toggle link mutation
  const toggleMutation = useMutation({
    mutationFn: ({ linkId, isActive }: { linkId: number; isActive: boolean }) =>
      linkService.toggleLink(linkId, { is_active: isActive }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["links"] })
    },
  })

  // Reorder mutation
  const reorderMutation = useMutation({
    mutationFn: (linkIds: number[]) => linkService.reorderLinks({ link_ids: linkIds }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["links"] })
    },
  })

  // Handle drag end
  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event

    if (over && active.id !== over.id && data?.links) {
      const oldIndex = data.links.findIndex((link) => link.link_id === active.id)
      const newIndex = data.links.findIndex((link) => link.link_id === over.id)

      const newOrder = arrayMove(data.links, oldIndex, newIndex)
      const linkIds = newOrder.map((link) => link.link_id)

      // Optimistic update
      queryClient.setQueryData(["links"], { ...data, links: newOrder })
      reorderMutation.mutate(linkIds)
    }
  }

  // Handle add link
  const handleAddLink = () => {
    if (!newTitle.trim() || !newUrl.trim()) {
      toast.error("Title and URL are required")
      return
    }

    createMutation.mutate({
      title: newTitle.trim(),
      url: newUrl.trim(),
      icon: newIcon || undefined,
    })
  }

  // Handle cancel
  const handleCancel = () => {
    setIsAddingLink(false)
    setNewTitle("")
    setNewUrl("")
    setNewIcon("")
  }

  // Handle URL update (with optimistic update)
  const handleUpdateUrl = (linkId: number, url: string) => {
    if (data?.links) {
      const updatedLinks = data.links.map((link) =>
        link.link_id === linkId ? { ...link, url } : link
      )
      queryClient.setQueryData(["links"], { ...data, links: updatedLinks })
    }
    updateMutation.mutate({ linkId, url })
  }

  const links = data?.links || []
  const linkCount = data?.count || 0
  const linkLimit = data?.limit || 5
  const isUnlimited = linkLimit === -1
  const canAddMore = isUnlimited || linkCount < linkLimit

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
        Failed to load links. Please try again.
      </div>
    )
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-bold">Social Links</h2>
        <span className="text-sm text-[#a3c5e6]/60">
          {linkCount} / {isUnlimited ? "∞" : linkLimit} links
        </span>
      </div>

      {/* Links List with Drag & Drop */}
      <DndContext
        sensors={sensors}
        collisionDetection={closestCenter}
        onDragEnd={handleDragEnd}
      >
        <SortableContext
          items={links.map((link) => link.link_id)}
          strategy={verticalListSortingStrategy}
        >
          <div className="space-y-3 mb-6">
            {links.map((link) => (
              <SortableLinkItem
                key={link.link_id}
                link={link}
                onUpdate={handleUpdateUrl}
                onDelete={(id) => deleteMutation.mutate(id)}
                onToggle={(id, isActive) => toggleMutation.mutate({ linkId: id, isActive })}
                isUpdating={toggleMutation.isPending}
              />
            ))}
          </div>
        </SortableContext>
      </DndContext>

      {/* Empty State */}
      {links.length === 0 && !isAddingLink && (
        <div className="text-center py-8 text-[#a3c5e6]/60">
          <Globe className="w-12 h-12 mx-auto mb-3 opacity-50" />
          <p>No links yet. Add your first link!</p>
        </div>
      )}

      {/* Add Link Form */}
      <AnimatePresence>
        {isAddingLink && (
          <AddLinkForm
            newTitle={newTitle}
            setNewTitle={setNewTitle}
            newUrl={newUrl}
            setNewUrl={setNewUrl}
            newIcon={newIcon}
            setNewIcon={setNewIcon}
            onSubmit={handleAddLink}
            onCancel={handleCancel}
            isPending={createMutation.isPending}
          />
        )}
      </AnimatePresence>

      {/* Add Link Button */}
      {!isAddingLink && (
        <button
          type="button"
          onClick={() => setIsAddingLink(true)}
          disabled={!canAddMore}
          className={`w-full py-3 rounded-lg border border-dashed transition-colors flex items-center justify-center gap-2 ${
            canAddMore
              ? "border-[#2a2a38] hover:border-[#4a8ec7]/30 text-[#a3c5e6]/80 hover:text-[#4a8ec7]"
              : "border-[#2a2a38]/50 text-[#a3c5e6]/30 cursor-not-allowed"
          }`}
        >
          <Plus className="w-4 h-4" />
          <span>{canAddMore ? "Add Link" : "Upgrade plan to add more links"}</span>
        </button>
      )}
    </div>
  )
}
