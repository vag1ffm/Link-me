"use client"

import { motion } from "framer-motion"
import { Loader2 } from "lucide-react"
import { UseFormRegister, FieldErrors, UseFormHandleSubmit, SubmitHandler } from "react-hook-form"

const platformOptions = [
  { value: "Twitter", label: "Twitter" },
  { value: "Instagram", label: "Instagram" },
  { value: "Github", label: "GitHub" },
  { value: "Linkedin", label: "LinkedIn" },
  { value: "Globe", label: "Website" },
  { value: "Mail", label: "Email" },
  { value: "Youtube", label: "YouTube" },
  { value: "Twitch", label: "Twitch" },
  { value: "Facebook", label: "Facebook" },
  { value: "Dribbble", label: "Dribbble" },
  { value: "Figma", label: "Figma" },
]

interface LinkFormData {
  title: string
  url: string
  icon: string
}

interface AddLinkFormProps {
  register: UseFormRegister<LinkFormData>
  handleSubmit: UseFormHandleSubmit<LinkFormData>
  onSubmit: SubmitHandler<LinkFormData>
  onCancel: () => void
  isPending: boolean
  errors: FieldErrors<LinkFormData>
}

export default function AddLinkForm({
  register,
  handleSubmit,
  onSubmit,
  onCancel,
  isPending,
  errors,
}: AddLinkFormProps) {
  return (
    <motion.div
      initial={{ opacity: 0, height: 0 }}
      animate={{ opacity: 1, height: "auto" }}
      exit={{ opacity: 0, height: 0 }}
      className="bg-[#1d1d26] rounded-lg p-4 border border-[#2a2a38] mb-4"
    >
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <div>
          <label className="block text-sm font-medium mb-1.5">Title</label>
          <input
            type="text"
            {...register("title", {
              required: "Title is required",
              minLength: {
                value: 1,
                message: "Title cannot be empty",
              },
            })}
            className={`w-full px-4 py-2.5 bg-[#252532] border rounded-lg focus:outline-none focus:border-[#4a8ec7] transition-colors ${
              errors.title ? "border-red-500" : "border-[#2a2a38]"
            }`}
            placeholder="My Website"
          />
          {errors.title && (
            <p className="mt-1 text-sm text-red-400">{errors.title.message}</p>
          )}
        </div>

        <div>
          <label className="block text-sm font-medium mb-1.5">URL</label>
          <input
            type="url"
            {...register("url", {
              required: "URL is required",
              pattern: {
                value: /^https?:\/\/.+/,
                message: "Please enter a valid URL (must start with http:// or https://)",
              },
            })}
            className={`w-full px-4 py-2.5 bg-[#252532] border rounded-lg focus:outline-none focus:border-[#4a8ec7] transition-colors ${
              errors.url ? "border-red-500" : "border-[#2a2a38]"
            }`}
            placeholder="https://example.com"
          />
          {errors.url && (
            <p className="mt-1 text-sm text-red-400">{errors.url.message}</p>
          )}
        </div>

        <div>
          <label className="block text-sm font-medium mb-1.5">Icon (Optional)</label>
          <select
            {...register("icon")}
            className="w-full px-4 py-2.5 bg-[#252532] border border-[#2a2a38] rounded-lg focus:outline-none focus:border-[#4a8ec7] transition-colors appearance-none"
          >
            <option value="">Auto-detect</option>
            {platformOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>

        <div className="flex justify-end gap-2">
          <button
            type="button"
            onClick={onCancel}
            className="px-4 py-2 rounded-lg border border-[#2a2a38] hover:border-[#4a8ec7]/30 transition-colors"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={isPending}
            className="px-4 py-2 rounded-lg bg-gradient-to-r from-[#4a8ec7] to-[#3a7eb7] text-white hover:opacity-90 transition-opacity flex items-center gap-2"
          >
            {isPending && <Loader2 className="w-4 h-4 animate-spin" />}
            Add Link
          </button>
        </div>
      </form>
    </motion.div>
  )
}

