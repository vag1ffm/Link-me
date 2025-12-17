"use client"

import { useEffect, useState } from "react"
import { useForm } from "react-hook-form"
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query"
import { toast } from "sonner"
import { getMe, updateMe } from "@/services/userService"
import type { UpdateMePayload, GeneralSettingsForm } from "@/types/user"
import AvatarModal from "../avatar-modal"
import AvatarSection from "./AvatarSection"
import ProfileForm from "./ProfileForm"

const DEFAULT_AVATAR = "/vagif-avatar.png"

export default function GeneralSettings() {
  const queryClient = useQueryClient()
  const [avatarPreview, setAvatarPreview] = useState<string>(DEFAULT_AVATAR)
  const [isAvatarModalOpen, setIsAvatarModalOpen] = useState(false)
  const [isSavingAvatar, setIsSavingAvatar] = useState(false)

  const {
    register,
    handleSubmit,
    reset,
    watch,
    formState: { errors, isDirty },
  } = useForm<GeneralSettingsForm>()

  const bio = watch("bio", "")

  // Fetch user data
  const { data: userData, isLoading: isLoadingUser } = useQuery({
    queryKey: ["me"],
    queryFn: getMe,
  })

  // Update form when data is fetched
  useEffect(() => {
    if (userData) {
      reset(userData)
      if (userData.avatar_url) {
        setAvatarPreview(userData.avatar_url)
      }
    }
  }, [userData, reset])

  // Update mutation for profile fields
  const updateMutation = useMutation({
    mutationFn: updateMe,
    onSuccess: () => {
      toast.success("Profile updated successfully!")
      queryClient.invalidateQueries({ queryKey: ["me"] })
    },
    onError: (error: Error & { response?: { data?: { message?: string } } }) => {
      const message = error.response?.data?.message || "Failed to update profile"
      toast.error(message)
    },
  })

  const onSubmit = (data: GeneralSettingsForm) => {
    const payload: UpdateMePayload = {
      first_name: data.first_name,
      last_name: data.last_name,
      username: data.username,
      phone: data.phone,
      title: data.title || undefined,
      bio: data.bio || undefined,
    }

    updateMutation.mutate(payload)
  }

  // Автосейв аватарки - сразу отправляем на бэк
  const handleAvatarSave = async (base64: string | null) => {
    // Обновляем превью сразу (оптимистичное обновление)
    const previousAvatar = avatarPreview
    if (base64) {
      setAvatarPreview(base64)
    } else {
      setAvatarPreview(DEFAULT_AVATAR)
    }

    // Сразу сохраняем на бэк
    setIsSavingAvatar(true)
    try {
      await updateMe({ avatar_url: base64 || undefined })
      queryClient.invalidateQueries({ queryKey: ["me"] })
      toast.success(base64 ? "Avatar updated!" : "Avatar removed!")
    } catch (error) {
      // Откатываем превью при ошибке
      setAvatarPreview(previousAvatar)
      const err = error as Error & { response?: { data?: { message?: string } } }
      toast.error(err.response?.data?.message || "Failed to update avatar")
      // Прокидываем ошибку чтобы модалка не закрылась
      throw error
    } finally {
      setIsSavingAvatar(false)
    }
  }

  if (isLoadingUser) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="w-8 h-8 border-2 border-[#4a8ec7] border-t-transparent rounded-full animate-spin" />
      </div>
    )
  }

  return (
    <div>
      <h2 className="text-xl font-bold mb-6">General Information</h2>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        <AvatarSection
          avatarPreview={avatarPreview}
          defaultAvatar={DEFAULT_AVATAR}
          isSavingAvatar={isSavingAvatar}
          onAvatarClick={() => setIsAvatarModalOpen(true)}
          firstName={userData?.first_name}
          lastName={userData?.last_name}
          username={userData?.username}
        />

        <ProfileForm
          register={register}
          errors={errors}
          bioLength={bio?.length || 0}
          isPending={updateMutation.isPending}
          isDirty={isDirty}
        />
      </form>

      <AvatarModal
        isOpen={isAvatarModalOpen}
        onClose={() => setIsAvatarModalOpen(false)}
        currentAvatar={avatarPreview}
        defaultAvatar={DEFAULT_AVATAR}
        onSave={handleAvatarSave}
        isSaving={isSavingAvatar}
      />
    </div>
  )
}
