"use client"

import { UseFormRegister, FieldErrors } from "react-hook-form"
import type { GeneralSettingsForm } from "@/types/user"

interface ProfileFormProps {
  register: UseFormRegister<GeneralSettingsForm>
  errors: FieldErrors<GeneralSettingsForm>
  bioLength: number
  isPending: boolean
  isDirty: boolean
}

export default function ProfileForm({
  register,
  errors,
  bioLength,
  isPending,
  isDirty,
}: ProfileFormProps) {
  return (
    <>
      {/* First Name & Last Name */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label htmlFor="first_name" className="block text-sm font-medium mb-1.5">
            First Name
          </label>
          <input
            type="text"
            id="first_name"
            {...register("first_name", { required: "First name is required" })}
            className="w-full px-4 py-2.5 bg-[#1d1d26] border border-[#2a2a38] rounded-lg focus:outline-none focus:border-[#4a8ec7] transition-colors"
            placeholder="John"
          />
          {errors.first_name && <p className="mt-1 text-sm text-red-500">{errors.first_name.message}</p>}
        </div>

        <div>
          <label htmlFor="last_name" className="block text-sm font-medium mb-1.5">
            Last Name
          </label>
          <input
            type="text"
            id="last_name"
            {...register("last_name", { required: "Last name is required" })}
            className="w-full px-4 py-2.5 bg-[#1d1d26] border border-[#2a2a38] rounded-lg focus:outline-none focus:border-[#4a8ec7] transition-colors"
            placeholder="Doe"
          />
          {errors.last_name && <p className="mt-1 text-sm text-red-500">{errors.last_name.message}</p>}
        </div>
      </div>

      {/* Username */}
      <div>
        <label htmlFor="username" className="block text-sm font-medium mb-1.5">
          Username
        </label>
        <div className="relative">
          <span className="absolute left-4 top-1/2 transform -translate-y-1/2 text-[#a3c5e6]/60">
            profilelink.com/
          </span>
          <input
            type="text"
            id="username"
            {...register("username", {
              required: "Username is required",
              minLength: { value: 3, message: "Username must be at least 3 characters" },
              maxLength: { value: 30, message: "Username must be no more than 30 characters" },
              pattern: {
                value: /^[a-zA-Z0-9_]+$/,
                message: "Username can only contain letters, numbers, and underscores",
              },
            })}
            className="w-full pl-[130px] pr-4 py-2.5 bg-[#1d1d26] border border-[#2a2a38] rounded-lg focus:outline-none focus:border-[#4a8ec7] transition-colors"
            placeholder="username"
          />
        </div>
        {errors.username && <p className="mt-1 text-sm text-red-500">{errors.username.message}</p>}
      </div>

      {/* Professional Title */}
      <div>
        <label htmlFor="title" className="block text-sm font-medium mb-1.5">
          Professional Title
        </label>
        <input
          type="text"
          id="title"
          {...register("title")}
          className="w-full px-4 py-2.5 bg-[#1d1d26] border border-[#2a2a38] rounded-lg focus:outline-none focus:border-[#4a8ec7] transition-colors"
          placeholder="e.g. Frontend Developer"
        />
      </div>

      {/* Email (read-only) */}
      <div>
        <label htmlFor="email" className="block text-sm font-medium mb-1.5">
          Email Address
        </label>
        <input
          type="email"
          id="email"
          {...register("email")}
          disabled
          className="w-full px-4 py-2.5 bg-[#1d1d26]/50 border border-[#2a2a38] rounded-lg text-[#a3c5e6]/60 cursor-not-allowed"
          placeholder="your@email.com"
        />
        <p className="text-xs text-[#a3c5e6]/40 mt-1">Email cannot be changed</p>
      </div>

      {/* Phone */}
      <div>
        <label htmlFor="phone" className="block text-sm font-medium mb-1.5">
          Phone
        </label>
        <input
          type="tel"
          id="phone"
          {...register("phone", {
            required: "Phone is required",
            pattern: {
              value: /^\+?[0-9]{10,15}$/,
              message: "Invalid phone number",
            },
          })}
          className="w-full px-4 py-2.5 bg-[#1d1d26] border border-[#2a2a38] rounded-lg focus:outline-none focus:border-[#4a8ec7] transition-colors"
          placeholder="+79991234567"
        />
        {errors.phone && <p className="mt-1 text-sm text-red-500">{errors.phone.message}</p>}
      </div>

      {/* Bio */}
      <div>
        <label htmlFor="bio" className="block text-sm font-medium mb-1.5">
          Bio
        </label>
        <textarea
          id="bio"
          {...register("bio", {
            maxLength: { value: 250, message: "Bio must be no more than 250 characters" },
          })}
          className="w-full px-4 py-2.5 bg-[#1d1d26] border border-[#2a2a38] rounded-lg focus:outline-none focus:border-[#4a8ec7] transition-colors min-h-[120px]"
          placeholder="Tell visitors a bit about yourself..."
        />
        <p className="text-xs text-[#a3c5e6]/60 mt-1">{bioLength}/250 characters</p>
        {errors.bio && <p className="mt-1 text-sm text-red-500">{errors.bio.message}</p>}
      </div>

      {/* Save Button */}
      <div className="flex justify-end">
        <button
          type="submit"
          disabled={isPending || !isDirty}
          className="px-6 py-2.5 rounded-lg bg-gradient-to-r from-[#4a8ec7] to-[#3a7eb7] text-white font-medium hover:shadow-lg hover:shadow-[#4a8ec7]/20 transition-all flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isPending ? (
            <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
          ) : (
            "Save Changes"
          )}
        </button>
      </div>
    </>
  )
}

