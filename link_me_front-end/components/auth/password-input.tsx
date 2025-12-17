"use client"

import { useState } from "react"
import { Eye, EyeOff, Check } from "lucide-react"
import { UseFormRegister, UseFormWatch } from "react-hook-form"
import { SignupFormData } from "@/types/signup"

interface PasswordInputProps {
  register: UseFormRegister<SignupFormData>
  watch: UseFormWatch<SignupFormData>
  error?: string
}

function getPasswordStrength(password: string) {
  if (!password) return { strength: 0, text: "" }

  let strength = 0
  if (password.length >= 8) strength += 1
  if (/[A-Z]/.test(password)) strength += 1
  if (/[0-9]/.test(password)) strength += 1
  if (/[^A-Za-z0-9]/.test(password)) strength += 1

  let text = ""
  if (strength === 1) text = "Weak"
  else if (strength === 2) text = "Fair"
  else if (strength === 3) text = "Good"
  else if (strength === 4) text = "Strong"

  return { strength, text }
}

export function PasswordInput({ register, watch, error }: PasswordInputProps) {
  const [showPassword, setShowPassword] = useState(false)
  const password = watch("password") || ""

  const passwordStrength = getPasswordStrength(password)
  const strengthColor =
    passwordStrength.strength === 0
      ? "bg-transparent"
      : passwordStrength.strength === 1
        ? "bg-red-500"
        : passwordStrength.strength === 2
          ? "bg-yellow-500"
          : passwordStrength.strength === 3
            ? "bg-green-400"
            : "bg-green-500"

  return (
    <div>
      <label htmlFor="password" className="block text-sm font-medium mb-1.5">
        Password
      </label>
      <div className="relative">
        <input
          type={showPassword ? "text" : "password"}
          id="password"
          {...register("password", {
            required: "Password is required",
            minLength: { value: 8, message: "Password must be at least 8 characters" },
          })}
          className="w-full px-4 py-2.5 bg-[#1d1d26] border border-[#2a2a38] rounded-lg focus:outline-none focus:border-[#4a8ec7] transition-colors"
          placeholder="••••••••"
        />
        <button
          type="button"
          onClick={() => setShowPassword(!showPassword)}
          className="absolute right-3 top-1/2 transform -translate-y-1/2 text-[#a3c5e6]/60 hover:text-[#a3c5e6]"
        >
          {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
        </button>
      </div>

      {error && <p className="mt-1 text-sm text-red-500">{error}</p>}

      {password && (
        <div className="mt-2">
          <div className="flex items-center justify-between mb-1">
            <div className="flex-1 h-1.5 bg-[#1d1d26] rounded-full overflow-hidden">
              <div
                className={`h-full ${strengthColor} transition-all duration-300`}
                style={{ width: `${passwordStrength.strength * 25}%` }}
              />
            </div>
            <span className="ml-2 text-xs">{passwordStrength.text}</span>
          </div>
          <div className="grid grid-cols-2 gap-2 text-xs text-[#a3c5e6]/70">
            <div className="flex items-center gap-1">
              <div
                className={`w-3 h-3 rounded-full flex items-center justify-center ${password.length >= 8 ? "bg-green-500" : "bg-[#2a2a38]"}`}
              >
                {password.length >= 8 && <Check className="w-2 h-2 text-white" />}
              </div>
              <span>At least 8 characters</span>
            </div>
            <div className="flex items-center gap-1">
              <div
                className={`w-3 h-3 rounded-full flex items-center justify-center ${/[A-Z]/.test(password) ? "bg-green-500" : "bg-[#2a2a38]"}`}
              >
                {/[A-Z]/.test(password) && <Check className="w-2 h-2 text-white" />}
              </div>
              <span>Uppercase letter</span>
            </div>
            <div className="flex items-center gap-1">
              <div
                className={`w-3 h-3 rounded-full flex items-center justify-center ${/[0-9]/.test(password) ? "bg-green-500" : "bg-[#2a2a38]"}`}
              >
                {/[0-9]/.test(password) && <Check className="w-2 h-2 text-white" />}
              </div>
              <span>Number</span>
            </div>
            <div className="flex items-center gap-1">
              <div
                className={`w-3 h-3 rounded-full flex items-center justify-center ${/[^A-Za-z0-9]/.test(password) ? "bg-green-500" : "bg-[#2a2a38]"}`}
              >
                {/[^A-Za-z0-9]/.test(password) && <Check className="w-2 h-2 text-white" />}
              </div>
              <span>Special character</span>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

