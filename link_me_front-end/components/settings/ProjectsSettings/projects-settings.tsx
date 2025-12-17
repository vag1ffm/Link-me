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
import { Plus, FolderOpen, Loader2 } from "lucide-react"
import { toast } from "sonner"

import type { CreateProjectPayload, Project, UpdateProjectPayload } from "@/types/project"
import * as projectService from "@/services/projectService"
import SortableProjectItem from "./SortableProjectItem"
import AddProjectForm from "./AddProjectForm"
import EditProjectModal from "./EditProjectModal"

export default function ProjectsSettings() {
  const queryClient = useQueryClient()
  const [isAddingProject, setIsAddingProject] = useState(false)
  const [editingProject, setEditingProject] = useState<Project | null>(null)

  // Sensors for drag and drop
  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  )

  // Fetch projects
  const { data, isLoading, error } = useQuery({
    queryKey: ["projects"],
    queryFn: projectService.getProjects,
  })

  // Create project mutation
  const createMutation = useMutation({
    mutationFn: (payload: CreateProjectPayload) => projectService.createProject(payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["projects"] })
      setIsAddingProject(false)
      toast.success("Project created!")
    },
    onError: (error: Error & { response?: { data?: { message?: string } } }) => {
      toast.error(error.response?.data?.message || "Failed to create project")
    },
  })

  // Update project mutation
  const updateMutation = useMutation({
    mutationFn: ({ projectId, payload }: { projectId: number; payload: UpdateProjectPayload }) =>
      projectService.updateProject(projectId, payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["projects"] })
      setEditingProject(null)
      toast.success("Project updated!")
    },
    onError: () => {
      toast.error("Failed to update project")
    },
  })

  // Delete project mutation
  const deleteMutation = useMutation({
    mutationFn: (projectId: number) => projectService.deleteProject(projectId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["projects"] })
      toast.success("Project deleted!")
    },
    onError: () => {
      toast.error("Failed to delete project")
    },
  })

  // Toggle project mutation
  const toggleMutation = useMutation({
    mutationFn: ({ projectId, isActive }: { projectId: number; isActive: boolean }) =>
      projectService.toggleProject(projectId, { is_active: isActive }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["projects"] })
    },
  })

  // Reorder mutation
  const reorderMutation = useMutation({
    mutationFn: (projectIds: number[]) => projectService.reorderProjects({ project_ids: projectIds }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["projects"] })
    },
  })

  // Handle drag end
  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event

    if (over && active.id !== over.id && data?.projects) {
      const oldIndex = data.projects.findIndex((p) => p.project_id === active.id)
      const newIndex = data.projects.findIndex((p) => p.project_id === over.id)

      const newOrder = arrayMove(data.projects, oldIndex, newIndex)
      const projectIds = newOrder.map((p) => p.project_id)

      // Optimistic update
      queryClient.setQueryData(["projects"], { ...data, projects: newOrder })
      reorderMutation.mutate(projectIds)
    }
  }

  // Handle add project
  const handleAddProject = (payload: CreateProjectPayload) => {
    createMutation.mutate(payload)
  }

  // Handle edit project
  const handleEditProject = (project: Project) => {
    setEditingProject(project)
  }

  // Handle update project
  const handleUpdateProject = (payload: UpdateProjectPayload) => {
    if (editingProject) {
      updateMutation.mutate({ projectId: editingProject.project_id, payload })
    }
  }

  const projects = data?.projects || []
  const projectCount = data?.count || 0
  const projectLimit = data?.limit || 3
  const isUnlimited = projectLimit === -1
  const canAddMore = isUnlimited || projectCount < projectLimit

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
        Failed to load projects. Please try again.
      </div>
    )
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-bold">Portfolio Projects</h2>
        <span className="text-sm text-[#a3c5e6]/60">
          {projectCount} / {isUnlimited ? "∞" : projectLimit} projects
        </span>
      </div>

      {/* Projects List with Drag & Drop */}
      <DndContext
        sensors={sensors}
        collisionDetection={closestCenter}
        onDragEnd={handleDragEnd}
      >
        <SortableContext
          items={projects.map((p) => p.project_id)}
          strategy={verticalListSortingStrategy}
        >
          <div className="space-y-3 mb-6">
            {projects.map((project) => (
              <SortableProjectItem
                key={project.project_id}
                project={project}
                onDelete={(id) => deleteMutation.mutate(id)}
                onToggle={(id, isActive) => toggleMutation.mutate({ projectId: id, isActive })}
                onEdit={handleEditProject}
                isUpdating={toggleMutation.isPending}
              />
            ))}
          </div>
        </SortableContext>
      </DndContext>

      {/* Empty State */}
      {projects.length === 0 && !isAddingProject && (
        <div className="text-center py-8 text-[#a3c5e6]/60">
          <FolderOpen className="w-12 h-12 mx-auto mb-3 opacity-50" />
          <p>No projects yet. Add your first project!</p>
        </div>
      )}

      {/* Add Project Form */}
      {isAddingProject && (
        <AddProjectForm
          onSubmit={handleAddProject}
          onCancel={() => setIsAddingProject(false)}
          isPending={createMutation.isPending}
        />
      )}

      {/* Add Project Button */}
      {!isAddingProject && (
        <button
          type="button"
          onClick={() => setIsAddingProject(true)}
          disabled={!canAddMore}
          className={`w-full py-3 rounded-lg border border-dashed transition-colors flex items-center justify-center gap-2 ${
            canAddMore
              ? "border-[#2a2a38] hover:border-[#4a8ec7]/30 text-[#a3c5e6]/80 hover:text-[#4a8ec7]"
              : "border-[#2a2a38]/50 text-[#a3c5e6]/30 cursor-not-allowed"
          }`}
        >
          <Plus className="w-4 h-4" />
          <span>{canAddMore ? "Add Project" : "Upgrade plan to add more projects"}</span>
        </button>
      )}

      {/* Edit Project Modal */}
      {editingProject && (
        <EditProjectModal
          project={editingProject}
          onClose={() => setEditingProject(null)}
          onSave={handleUpdateProject}
          isPending={updateMutation.isPending}
        />
      )}
    </div>
  )
}

