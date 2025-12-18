"use client"

import { useState } from "react"
import { Eye, EyeOff, Shield } from "lucide-react"
import { useForm } from "react-hook-form"
import { useMutation } from "@tanstack/react-query"
import { toast } from "sonner"
import { changePassword } from "@/services/authService"

type SecurityFormData = {
  currentPassword: string
  newPassword: string
  confirmPassword: string
}

export default function SecuritySettings() {
  const [showCurrent, setShowCurrent] = useState(false)
  const [showNew, setShowNew] = useState(false)
  const [showConfirm, setShowConfirm] = useState(false)

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
    reset,
  } = useForm<SecurityFormData>()

  const mutation = useMutation({
    mutationFn: changePassword,
    onSuccess: () => {
      toast.success("Password changed")
      reset()
    },
    onError: (error: Error) => {
      toast.error("Failed to change password", {
        description: error.message || "Please try again",
      })
    },
  })

  const onSubmit = (data: SecurityFormData) => {
    mutation.mutate({
      current_password: data.currentPassword,
      new_password: data.newPassword,
    })
  }

  const newPassword = watch("newPassword")

  return (
    <div>
      <div className="flex items-center gap-2 mb-6">
        <div className="w-9 h-9 rounded-lg bg-[#1d1d26] border border-[#2a2a38] flex items-center justify-center text-[#4a8ec7]">
          <Shield className="w-4 h-4" />
        </div>
        <div>
          <h2 className="text-xl font-bold">Security</h2>
          <p className="text-sm text-[#a3c5e6]/70">Change your account password.</p>
        </div>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        <div>
          <label htmlFor="currentPassword" className="block text-sm font-medium mb-1.5">
            Current Password
          </label>
          <div className="relative">
            <input
              id="currentPassword"
              type={showCurrent ? "text" : "password"}
              {...register("currentPassword", { required: "Current password is required" })}
              className="w-full px-4 py-2.5 bg-[#1d1d26] border border-[#2a2a38] rounded-lg focus:outline-none focus:border-[#4a8ec7] transition-colors pr-12"
              placeholder="••••••••"
              autoComplete="current-password"
            />
            <button
              type="button"
              onClick={() => setShowCurrent((v) => !v)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-[#a3c5e6]/60 hover:text-[#a3c5e6] transition-colors"
            >
              {showCurrent ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            </button>
          </div>
          {errors.currentPassword && <p className="mt-1 text-sm text-red-500">{errors.currentPassword.message}</p>}
        </div>

        <div>
          <label htmlFor="newPassword" className="block text-sm font-medium mb-1.5">
            New Password
          </label>
          <div className="relative">
            <input
              id="newPassword"
              type={showNew ? "text" : "password"}
              {...register("newPassword", {
                required: "New password is required",
                minLength: { value: 6, message: "Password must be at least 6 characters" },
              })}
              className="w-full px-4 py-2.5 bg-[#1d1d26] border border-[#2a2a38] rounded-lg focus:outline-none focus:border-[#4a8ec7] transition-colors pr-12"
              placeholder="••••••••"
              autoComplete="new-password"
            />
            <button
              type="button"
              onClick={() => setShowNew((v) => !v)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-[#a3c5e6]/60 hover:text-[#a3c5e6] transition-colors"
            >
              {showNew ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            </button>
          </div>
          {errors.newPassword && <p className="mt-1 text-sm text-red-500">{errors.newPassword.message}</p>}
        </div>

        <div>
          <label htmlFor="confirmPassword" className="block text-sm font-medium mb-1.5">
            Confirm New Password
          </label>
          <div className="relative">
            <input
              id="confirmPassword"
              type={showConfirm ? "text" : "password"}
              {...register("confirmPassword", {
                required: "Please confirm the new password",
                validate: (value) => value === newPassword || "Passwords do not match",
              })}
              className="w-full px-4 py-2.5 bg-[#1d1d26] border border-[#2a2a38] rounded-lg focus:outline-none focus:border-[#4a8ec7] transition-colors pr-12"
              placeholder="••••••••"
              autoComplete="new-password"
            />
            <button
              type="button"
              onClick={() => setShowConfirm((v) => !v)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-[#a3c5e6]/60 hover:text-[#a3c5e6] transition-colors"
            >
              {showConfirm ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            </button>
          </div>
          {errors.confirmPassword && <p className="mt-1 text-sm text-red-500">{errors.confirmPassword.message}</p>}
        </div>

        <div className="flex justify-end">
          <button
            type="submit"
            disabled={mutation.isPending}
            className="px-6 py-2.5 rounded-lg bg-gradient-to-r from-[#4a8ec7] to-[#3a7eb7] text-white font-medium hover:shadow-lg hover:shadow-[#4a8ec7]/20 transition-all flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {mutation.isPending ? (
              <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
            ) : (
              "Change Password"
            )}
          </button>
        </div>
      </form>
    </div>
  )
}






