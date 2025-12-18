"use client"

import { useState, useRef } from "react"
import { Loader2, Upload, X } from "lucide-react"
import Image from "next/image"
import { motion } from "framer-motion"

import type { CreateProjectPayload, ProjectStatus } from "@/types/project"

const statusOptions: { value: ProjectStatus; label: string }[] = [
    { value: "in_progress", label: "In Progress" },
    { value: "completed", label: "Completed" },
    { value: "on_hold", label: "On Hold" },
]

interface AddProjectFormProps {
    onSubmit: (data: CreateProjectPayload) => void
    onCancel: () => void
    isPending: boolean
}

export default function AddProjectForm({
    onSubmit,
    onCancel,
    isPending,
}: AddProjectFormProps) {
    const [title, setTitle] = useState("")
    const [description, setDescription] = useState("")
    const [url, setUrl] = useState("")
    const [tags, setTags] = useState("")
    const [role, setRole] = useState("")
    const [status, setStatus] = useState<ProjectStatus>("in_progress")
    const [startDate, setStartDate] = useState("")
    const [endDate, setEndDate] = useState("")
    const [thumbnailUrl, setThumbnailUrl] = useState<string>("")
    const [isProcessingImage, setIsProcessingImage] = useState(false)

    const fileInputRef = useRef<HTMLInputElement>(null)

    // Handle image upload
    const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0]
        if (!file) return

        setIsProcessingImage(true)

        try {
            // Create canvas for resizing
            const img = document.createElement("img")
            const reader = new FileReader()

            reader.onload = (event) => {
                img.onload = () => {
                    const canvas = document.createElement("canvas")
                    const ctx = canvas.getContext("2d", { willReadFrequently: false })
                    if (!ctx) return

                    // Resize to max 1200x1200 (higher quality)
                    const maxSize = 1200
                    let { width, height } = img

                    if (width > height) {
                        if (width > maxSize) {
                            height = (height * maxSize) / width
                            width = maxSize
                        }
                    } else {
                        if (height > maxSize) {
                            width = (width * maxSize) / height
                            height = maxSize
                        }
                    }

                    canvas.width = width
                    canvas.height = height

                    // Enable high-quality image rendering
                    ctx.imageSmoothingEnabled = true
                    ctx.imageSmoothingQuality = "high"

                    ctx.drawImage(img, 0, 0, width, height)

                    // Determine format based on original file type
                    const isPng = file.type === "image/png"
                    const format = isPng ? "image/png" : "image/jpeg"
                    // Use high quality: 0.95 for JPEG, PNG is lossless
                    const quality = isPng ? undefined : 0.95

                    // Convert to base64 with high quality
                    const base64 = canvas.toDataURL(format, quality)
                    setThumbnailUrl(base64)
                    setIsProcessingImage(false)
                }
                img.src = event.target?.result as string
            }
            reader.readAsDataURL(file)
        } catch (error) {
            console.error("Error processing image:", error)
            setIsProcessingImage(false)
        }
    }

    const handleSubmit = () => {
        if (!title.trim()) return

        const payload: CreateProjectPayload = {
            title: title.trim(),
            description: description.trim() || undefined,
            url: url.trim() || undefined,
            tags: tags.trim() || undefined,
            role: role.trim() || undefined,
            status,
            start_date: startDate || undefined,
            end_date: endDate || undefined,
            thumbnail_url: thumbnailUrl || undefined,
        }

        onSubmit(payload)
    }

    return (
        <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="bg-[#1d1d26] rounded-lg p-4 border border-[#2a2a38] mb-4"
        >
            <div className="space-y-4">
                {/* Row 1: Title & Status */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                        <label className="block text-sm font-medium mb-1.5">Title *</label>
                        <input
                            type="text"
                            value={title}
                            onChange={(e) => setTitle(e.target.value)}
                            className="w-full px-4 py-2.5 bg-[#252532] border border-[#2a2a38] rounded-lg focus:outline-none focus:border-[#4a8ec7] transition-colors"
                            placeholder="My Awesome Project"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium mb-1.5">Status</label>
                        <select
                            value={status}
                            onChange={(e) => setStatus(e.target.value as ProjectStatus)}
                            className="w-full px-4 py-2.5 bg-[#252532] border border-[#2a2a38] rounded-lg focus:outline-none focus:border-[#4a8ec7] transition-colors appearance-none"
                        >
                            {statusOptions.map((option) => (
                                <option key={option.value} value={option.value}>
                                    {option.label}
                                </option>
                            ))}
                        </select>
                    </div>
                </div>

                {/* Description */}
                <div>
                    <label className="block text-sm font-medium mb-1.5">Description</label>
                    <textarea
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                        rows={3}
                        className="w-full px-4 py-2.5 bg-[#252532] border border-[#2a2a38] rounded-lg focus:outline-none focus:border-[#4a8ec7] transition-colors resize-none"
                        placeholder="Brief description of your project..."
                    />
                </div>

                {/* Row 2: URL & Role */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                        <label className="block text-sm font-medium mb-1.5">Project URL</label>
                        <input
                            type="url"
                            value={url}
                            onChange={(e) => setUrl(e.target.value)}
                            className="w-full px-4 py-2.5 bg-[#252532] border border-[#2a2a38] rounded-lg focus:outline-none focus:border-[#4a8ec7] transition-colors"
                            placeholder="https://myproject.com"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium mb-1.5">Your Role</label>
                        <input
                            type="text"
                            value={role}
                            onChange={(e) => setRole(e.target.value)}
                            className="w-full px-4 py-2.5 bg-[#252532] border border-[#2a2a38] rounded-lg focus:outline-none focus:border-[#4a8ec7] transition-colors"
                            placeholder="Lead Developer"
                        />
                    </div>
                </div>

                {/* Row 3: Dates */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                        <label className="block text-sm font-medium mb-1.5">Start Date</label>
                        <input
                            type="date"
                            value={startDate}
                            onChange={(e) => setStartDate(e.target.value)}
                            className="w-full px-4 py-2.5 bg-[#252532] border border-[#2a2a38] rounded-lg focus:outline-none focus:border-[#4a8ec7] transition-colors"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium mb-1.5">End Date</label>
                        <input
                            type="date"
                            value={endDate}
                            onChange={(e) => setEndDate(e.target.value)}
                            className="w-full px-4 py-2.5 bg-[#252532] border border-[#2a2a38] rounded-lg focus:outline-none focus:border-[#4a8ec7] transition-colors"
                        />
                    </div>
                </div>

                {/* Tags */}
                <div>
                    <label className="block text-sm font-medium mb-1.5">Tags (comma-separated)</label>
                    <input
                        type="text"
                        value={tags}
                        onChange={(e) => setTags(e.target.value)}
                        className="w-full px-4 py-2.5 bg-[#252532] border border-[#2a2a38] rounded-lg focus:outline-none focus:border-[#4a8ec7] transition-colors"
                        placeholder="React, TypeScript, Tailwind"
                    />
                </div>

                {/* Thumbnail */}
                <div>
                    <label className="block text-sm font-medium mb-1.5">Thumbnail</label>
                    <div className="flex items-center gap-4">
                        {thumbnailUrl ? (
                            <div className="relative w-20 h-20 rounded-lg overflow-hidden bg-[#252532]">
                                <Image
                                    src={thumbnailUrl}
                                    alt="Thumbnail"
                                    fill
                                    className="object-cover"
                                />
                                <button
                                    type="button"
                                    onClick={() => setThumbnailUrl("")}
                                    className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 rounded-full flex items-center justify-center"
                                >
                                    <X className="w-3 h-3 text-white" />
                                </button>
                            </div>
                        ) : (
                            <button
                                type="button"
                                onClick={() => fileInputRef.current?.click()}
                                disabled={isProcessingImage}
                                className="w-20 h-20 rounded-lg border-2 border-dashed border-[#2a2a38] hover:border-[#4a8ec7]/50 flex items-center justify-center transition-colors"
                            >
                                {isProcessingImage ? (
                                    <Loader2 className="w-5 h-5 animate-spin text-[#4a8ec7]" />
                                ) : (
                                    <Upload className="w-5 h-5 text-[#a3c5e6]/50" />
                                )}
                            </button>
                        )}
                        <input
                            ref={fileInputRef}
                            type="file"
                            accept="image/*"
                            onChange={handleImageUpload}
                            className="hidden"
                        />
                        <span className="text-xs text-[#a3c5e6]/50">
                            Click to upload project thumbnail (max 1200x1200)
                        </span>
                    </div>
                </div>

                {/* Actions */}
                <div className="flex justify-end gap-2 pt-2">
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
                        disabled={isPending || !title.trim()}
                        className="px-4 py-2 rounded-lg bg-gradient-to-r from-[#4a8ec7] to-[#3a7eb7] text-white hover:opacity-90 transition-opacity flex items-center gap-2 disabled:opacity-50"
                    >
                        {isPending && <Loader2 className="w-4 h-4 animate-spin" />}
                        Add Project
                    </button>
                </div>
            </div>
        </motion.div>
    )
}
