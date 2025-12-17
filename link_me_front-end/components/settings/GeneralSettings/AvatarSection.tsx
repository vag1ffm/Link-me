"use client"

import { Upload } from "lucide-react"

interface AvatarSectionProps {
  avatarPreview: string
  defaultAvatar: string
  isSavingAvatar: boolean
  onAvatarClick: () => void
  firstName?: string
  lastName?: string
  username?: string
}

export default function AvatarSection({
  avatarPreview,
  defaultAvatar,
  isSavingAvatar,
  onAvatarClick,
  firstName,
  lastName,
  username,
}: AvatarSectionProps) {
  return (
    <div>
      <div className="flex flex-col md:flex-row gap-6 items-start md:items-center">
        <div className="relative group">
          <button
            type="button"
            onClick={onAvatarClick}
            disabled={isSavingAvatar}
            className="w-24 h-24 rounded-2xl bg-gradient-to-br from-[#a3c5e6] via-[#7fa8d3] to-[#6a8cad] flex items-center justify-center overflow-hidden cursor-pointer hover:ring-2 hover:ring-[#4a8ec7] transition-all disabled:opacity-50"
          >
            <img
              src={avatarPreview || defaultAvatar}
              alt="Avatar preview"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center rounded-2xl">
              <Upload className="w-6 h-6 text-white" />
            </div>
            {isSavingAvatar && (
              <div className="absolute inset-0 bg-black/50 flex items-center justify-center rounded-2xl">
                <div className="w-6 h-6 border-2 border-white border-t-transparent rounded-full animate-spin" />
              </div>
            )}
          </button>
        </div>

        <div className="flex flex-col gap-1">
          <h3 className="text-xl font-bold text-white">
            {firstName} {lastName}
          </h3>
          <p className="text-sm text-[#a3c5e6]/80">
            @{username}
          </p>
          <p className="text-xs text-[#a3c5e6]/60 mt-1">
            Click on avatar to change photo
          </p>
        </div>
      </div>
    </div>
  )
}

