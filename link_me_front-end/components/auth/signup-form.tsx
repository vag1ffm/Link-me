"use client"

import { useForm } from "react-hook-form"
import { useMutation } from "@tanstack/react-query"
import { useRouter } from "next/navigation"
import { motion } from "framer-motion"
import { BackButton } from "./back-button"
import { FormHeader } from "./form-header"
import { FormFooter } from "./form-footer"
import { PasswordInput } from "./password-input"
import { TermsCheckbox } from "./terms-checkbox"
import { SocialAuthButtons } from "./social-auth-buttons"
import { register } from "@/services/authService"
import { SignupFormData } from "@/types/signup"
import { toast } from "sonner"

export default function SignupForm() {
  const router = useRouter()
  const {
    register: registerField,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<SignupFormData>({
    defaultValues: {
      agreedToTerms: false,
    },
  })

  const agreedToTerms = watch("agreedToTerms")

  const mutation = useMutation({
    mutationFn: register,
    onSuccess: () => {
      toast.success("Account created successfully! Please log in.")
      router.push("/login")
    },
    onError: () => {
      toast.error("Registration failed")
    },
  })  

  const onSubmit = (data: SignupFormData) => {
    mutation.mutate({
      first_name: data.first_name,
      last_name: data.last_name,
      username: data.username,
      email: data.email,
      phone: data.phone,
      password: data.password,
    })
  }

  return (
    <div className="min-h-screen bg-[#0d0d16] text-[#a3c5e6] font-sans flex flex-col">
      <div className="flex-1 flex items-center justify-center p-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="w-full max-w-md"
        >
          <BackButton />

          <div className="bg-[#121219] border border-[#2a2a38] rounded-2xl p-8 shadow-xl">
            <FormHeader />

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
              {/* First Name & Last Name */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label htmlFor="first_name" className="block text-sm font-medium mb-1.5">
                    First Name
                  </label>
                  <input
                    type="text"
                    id="first_name"
                    {...registerField("first_name", {
                      required: "First name is required",
                      maxLength: {
                        value: 100,
                        message: "First name is too long",
                      },
                    })}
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
                    {...registerField("last_name", {
                      required: "Last name is required",
                      maxLength: {
                        value: 100,
                        message: "Last name is too long",
                      },
                    })}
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
                <input
                  type="text"
                  id="username"
                  {...registerField("username", {
                    required: "Username is required",
                    minLength: {
                      value: 3,
                      message: "Username must be at least 3 characters",
                    },
                    maxLength: {
                      value: 30,
                      message: "Username must be no more than 30 characters",
                    },
                    pattern: {
                      value: /^[a-zA-Z0-9_]+$/,
                      message: "Username can only contain letters, numbers, and underscores",
                    },
                  })}
                  className="w-full px-4 py-2.5 bg-[#1d1d26] border border-[#2a2a38] rounded-lg focus:outline-none focus:border-[#4a8ec7] transition-colors"
                  placeholder="johndoe"
                />
                {errors.username && <p className="mt-1 text-sm text-red-500">{errors.username.message}</p>}
              </div>

              {/* Email */}
              <div>
                <label htmlFor="email" className="block text-sm font-medium mb-1.5">
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  {...registerField("email", {
                    required: "Email is required",
                    pattern: {
                      value: /^[a-zA-Z0-9._%+\-]+@[a-zA-Z0-9.\-]+\.[a-zA-Z]{2,}$/,
                      message: "Invalid email address",
                    },
                  })}
                  className="w-full px-4 py-2.5 bg-[#1d1d26] border border-[#2a2a38] rounded-lg focus:outline-none focus:border-[#4a8ec7] transition-colors"
                  placeholder="your@email.com"
                />
                {errors.email && <p className="mt-1 text-sm text-red-500">{errors.email.message}</p>}
              </div>

              {/* Phone */}
              <div>
                <label htmlFor="phone" className="block text-sm font-medium mb-1.5">
                  Phone
                </label>
                <input
                  type="tel"
                  id="phone"
                  {...registerField("phone", {
                    required: "Phone is required",
                    pattern: {
                      value: /^\+?[0-9]{10,15}$/,
                      message: "Invalid phone number (e.g. +79991234567)",
                    },
                  })}
                  className="w-full px-4 py-2.5 bg-[#1d1d26] border border-[#2a2a38] rounded-lg focus:outline-none focus:border-[#4a8ec7] transition-colors"
                  placeholder="+79991234567"
                />
                {errors.phone && <p className="mt-1 text-sm text-red-500">{errors.phone.message}</p>}
              </div>

              <PasswordInput register={registerField} watch={watch} error={errors.password?.message} />

              <TermsCheckbox register={registerField} error={errors.agreedToTerms?.message} />

              <button
                type="submit"
                disabled={mutation.isPending || !agreedToTerms}
                className={`w-full py-2.5 rounded-lg bg-gradient-to-r from-[#4a8ec7] to-[#3a7eb7] text-white font-medium transition-all flex items-center justify-center ${
                  !agreedToTerms ? "opacity-50 cursor-not-allowed" : "hover:shadow-lg hover:shadow-[#4a8ec7]/20"
                } disabled:opacity-50 disabled:cursor-not-allowed`}
              >
                {mutation.isPending ? (
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                ) : (
                  "Create Account"
                )}
              </button>

              <SocialAuthButtons />
            </form>

            <FormFooter />
          </div>
        </motion.div>
      </div>

      <footer className="py-6 border-t border-[#2a2a38]">
        <div className="container mx-auto px-4 flex flex-col sm:flex-row justify-between items-center">
          <p className="text-xs text-[#a3c5e6]/60 mb-4 sm:mb-0">
            &copy; {new Date().getFullYear()} ProfileLink. All rights reserved.
          </p>
          <div className="flex gap-6">
            <a href="#" className="text-xs text-[#a3c5e6]/60 hover:text-[#4a8ec7] transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="text-xs text-[#a3c5e6]/60 hover:text-[#4a8ec7] transition-colors">
              Terms of Service
            </a>
          </div>
        </div>
      </footer>
    </div>
  )
}
