"use client"

import { motion } from "framer-motion"
import { Loader2 } from "lucide-react"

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

interface AddLinkFormProps {
  newTitle: string
  setNewTitle: (value: string) => void
  newUrl: string
  setNewUrl: (value: string) => void
  newIcon: string
  setNewIcon: (value: string) => void
  onSubmit: () => void
  onCancel: () => void
  isPending: boolean
}

export default function AddLinkForm({
  newTitle,
  setNewTitle,
  newUrl,
  setNewUrl,
  newIcon,
  setNewIcon,
  onSubmit,
  onCancel,
  isPending,
}: AddLinkFormProps) {
  return (
    <motion.div
      initial={{ opacity: 0, height: 0 }}
      animate={{ opacity: 1, height: "auto" }}
      exit={{ opacity: 0, height: 0 }}
      className="bg-[#1d1d26] rounded-lg p-4 border border-[#2a2a38] mb-4"
    >
      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium mb-1.5">Title</label>
          <input
            type="text"
            value={newTitle}
            onChange={(e) => setNewTitle(e.target.value)}
            className="w-full px-4 py-2.5 bg-[#252532] border border-[#2a2a38] rounded-lg focus:outline-none focus:border-[#4a8ec7] transition-colors"
            placeholder="My Website"
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-1.5">URL</label>
          <input
            type="url"
            value={newUrl}
            onChange={(e) => setNewUrl(e.target.value)}
            className="w-full px-4 py-2.5 bg-[#252532] border border-[#2a2a38] rounded-lg focus:outline-none focus:border-[#4a8ec7] transition-colors"
            placeholder="https://example.com"
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-1.5">Icon (Optional)</label>
          <select
            value={newIcon}
            onChange={(e) => setNewIcon(e.target.value)}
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
            type="button"
            onClick={onSubmit}
            disabled={isPending}
            className="px-4 py-2 rounded-lg bg-gradient-to-r from-[#4a8ec7] to-[#3a7eb7] text-white hover:opacity-90 transition-opacity flex items-center gap-2"
          >
            {isPending && <Loader2 className="w-4 h-4 animate-spin" />}
            Add Link
          </button>
        </div>
      </div>
    </motion.div>
  )
}

