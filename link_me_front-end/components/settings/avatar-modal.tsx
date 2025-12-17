"use client"

import type React from "react"
import { useRef, useCallback, useState, useEffect } from "react"
import { X, ImageIcon, Check } from "lucide-react"
import { toast } from "sonner"

const MAX_IMAGE_SIZE = 400
const IMAGE_QUALITY = 0.8

interface AvatarModalProps {
  isOpen: boolean
  onClose: () => void
  currentAvatar: string
  defaultAvatar: string
  onSave: (base64: string | null) => Promise<void>
  isSaving?: boolean
}

export default function AvatarModal({
  isOpen,
  onClose,
  currentAvatar,
  defaultAvatar,
  onSave,
  isSaving = false,
}: AvatarModalProps) {
  const fileInputRef = useRef<HTMLInputElement>(null)
  const [previewUrl, setPreviewUrl] = useState<string | null>(null)
  const [isProcessing, setIsProcessing] = useState(false)

  // Сбрасываем превью при открытии/закрытии модалки
  useEffect(() => {
    if (isOpen) {
      setPreviewUrl(null)
    }
  }, [isOpen])

  // Сжатие изображения
  const compressImage = useCallback((file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader()
      reader.onload = (e) => {
        const img = new Image()
        img.onload = () => {
          const canvas = document.createElement("canvas")
          let { width, height } = img

          // Масштабируем если больше MAX_IMAGE_SIZE
          if (width > height) {
            if (width > MAX_IMAGE_SIZE) {
              height = (height * MAX_IMAGE_SIZE) / width
              width = MAX_IMAGE_SIZE
            }
          } else {
            if (height > MAX_IMAGE_SIZE) {
              width = (width * MAX_IMAGE_SIZE) / height
              height = MAX_IMAGE_SIZE
            }
          }

          canvas.width = width
          canvas.height = height

          const ctx = canvas.getContext("2d")
          if (!ctx) {
            reject(new Error("Failed to get canvas context"))
            return
          }

          ctx.drawImage(img, 0, 0, width, height)
          const base64 = canvas.toDataURL("image/jpeg", IMAGE_QUALITY)
          resolve(base64)
        }
        img.onerror = () => reject(new Error("Failed to load image"))
        img.src = e.target?.result as string
      }
      reader.onerror = () => reject(new Error("Failed to read file"))
      reader.readAsDataURL(file)
    })
  }, [])

  const handleAvatarSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    // Проверка типа файла
    if (!file.type.startsWith("image/")) {
      toast.error("Please select an image file")
      return
    }

    // Проверка размера (макс 5MB)
    if (file.size > 5 * 1024 * 1024) {
      toast.error("Image size must be less than 5MB")
      return
    }

    setIsProcessing(true)
    try {
      const compressed = await compressImage(file)
      setPreviewUrl(compressed)
    } catch {
      toast.error("Failed to process image")
    } finally {
      setIsProcessing(false)
      // Сбрасываем input чтобы можно было выбрать тот же файл снова
      if (fileInputRef.current) {
        fileInputRef.current.value = ""
      }
    }
  }

  const handleSave = async () => {
    if (previewUrl && !isSaving) {
      try {
        await onSave(previewUrl)
        setPreviewUrl(null)
        onClose()
      } catch {
        // Ошибка обработана в родителе, модалка остаётся открытой
      }
    }
  }

  const handleRemoveAvatar = async () => {
    if (!isSaving) {
      try {
        await onSave(null)
        setPreviewUrl(null)
        onClose()
      } catch {
        // Ошибка обработана в родителе, модалка остаётся открытой
      }
    }
  }

  const handleCancel = () => {
    setPreviewUrl(null)
    onClose()
  }

  const openFileDialog = () => {
    fileInputRef.current?.click()
  }

  if (!isOpen) return null

  // Показываем либо новое превью, либо текущий аватар
  const displayAvatar = previewUrl || currentAvatar || defaultAvatar

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/70 backdrop-blur-sm"
        onClick={isSaving ? undefined : handleCancel}
      />

      {/* Modal */}
      <div className="relative bg-[#121219] border border-[#2a2a38] rounded-2xl p-6 w-full max-w-md mx-4 shadow-2xl">
        {/* Close button */}
        <button
          onClick={handleCancel}
          disabled={isSaving}
          className="absolute top-4 right-4 text-[#a3c5e6]/60 hover:text-[#a3c5e6] transition-colors disabled:opacity-50"
        >
          <X className="w-5 h-5" />
        </button>

        <h3 className="text-lg font-bold mb-6">Change Profile Picture</h3>

        {/* Avatar Preview */}
        <div className="flex justify-center mb-6">
          <div className="relative w-32 h-32 rounded-2xl overflow-hidden bg-gradient-to-br from-[#a3c5e6] via-[#7fa8d3] to-[#6a8cad]">
            <img
              src={displayAvatar}
              alt="Avatar preview"
              className="w-full h-full object-cover"
            />
            {isProcessing && (
              <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                <div className="w-6 h-6 border-2 border-white border-t-transparent rounded-full animate-spin" />
              </div>
            )}
            {previewUrl && !isProcessing && (
              <div className="absolute top-1 right-1 w-6 h-6 bg-green-500 rounded-full flex items-center justify-center">
                <Check className="w-4 h-4 text-white" />
              </div>
            )}
          </div>
        </div>

        {/* Info text */}
        {previewUrl && (
          <p className="text-center text-sm text-green-400 mb-4">
            New photo selected! Click Save to apply.
          </p>
        )}

        {/* Actions */}
        <div className="space-y-3">
          {previewUrl ? (
            <>
              {/* Когда фото выбрано - показываем Save и Change */}
              <button
                type="button"
                onClick={handleSave}
                disabled={isSaving}
                className="w-full py-3 rounded-lg bg-gradient-to-r from-green-500 to-green-600 text-white font-medium hover:shadow-lg hover:shadow-green-500/20 transition-all flex items-center justify-center gap-2 disabled:opacity-50"
              >
                {isSaving ? (
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                ) : (
                  <>
                    <Check className="w-5 h-5" />
                    Save Photo
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={openFileDialog}
                disabled={isProcessing || isSaving}
                className="w-full py-3 rounded-lg border border-[#2a2a38] hover:border-[#4a8ec7]/30 hover:text-[#4a8ec7] transition-colors flex items-center justify-center gap-2 disabled:opacity-50"
              >
                <ImageIcon className="w-5 h-5" />
                Choose Different Photo
              </button>
            </>
          ) : (
            <>
              {/* Когда фото НЕ выбрано - показываем Upload */}
              <button
                type="button"
                onClick={openFileDialog}
                disabled={isProcessing || isSaving}
                className="w-full py-3 rounded-lg bg-gradient-to-r from-[#4a8ec7] to-[#3a7eb7] text-white font-medium hover:shadow-lg hover:shadow-[#4a8ec7]/20 transition-all flex items-center justify-center gap-2 disabled:opacity-50"
              >
                <ImageIcon className="w-5 h-5" />
                Upload New Photo
              </button>

              <button
                type="button"
                onClick={handleRemoveAvatar}
                disabled={isSaving}
                className="w-full py-3 rounded-lg border border-[#2a2a38] hover:border-red-500/30 hover:text-red-400 transition-colors flex items-center justify-center gap-2 disabled:opacity-50"
              >
                {isSaving ? (
                  <div className="w-5 h-5 border-2 border-red-400 border-t-transparent rounded-full animate-spin" />
                ) : (
                  <>
                    <X className="w-5 h-5" />
                    Remove Photo
                  </>
                )}
              </button>
            </>
          )}

          <button
            type="button"
            onClick={handleCancel}
            disabled={isSaving}
            className="w-full py-3 rounded-lg bg-[#1d1d26] hover:bg-[#252532] transition-colors disabled:opacity-50"
          >
            Cancel
          </button>
        </div>

        <p className="text-xs text-[#a3c5e6]/60 text-center mt-4">
          Max 5MB, will be resized to {MAX_IMAGE_SIZE}x{MAX_IMAGE_SIZE}px
        </p>

        {/* Hidden file input */}
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          className="hidden"
          onChange={handleAvatarSelect}
        />
      </div>
    </div>
  )
}

