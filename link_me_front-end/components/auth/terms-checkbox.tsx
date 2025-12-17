import Link from "next/link"
import { UseFormRegister } from "react-hook-form"
import { SignupFormData } from "@/types/signup"

interface TermsCheckboxProps {
  register: UseFormRegister<SignupFormData>
  error?: string
}

export function TermsCheckbox({ register, error }: TermsCheckboxProps) {
  return (
    <div>
      <div className="flex items-start gap-2">
        <input
          type="checkbox"
          id="terms"
          {...register("agreedToTerms", { required: "You must agree to the terms" })}
          className="mt-1 h-4 w-4 rounded border-[#2a2a38] bg-[#1d1d26] text-[#4a8ec7] focus:ring-[#4a8ec7]"
        />
        <label htmlFor="terms" className="text-sm text-[#a3c5e6]/80">
          I agree to the{" "}
          <Link href="/terms" className="text-[#4a8ec7] hover:underline">
            Terms of Service
          </Link>{" "}
          and{" "}
          <Link href="/privacy" className="text-[#4a8ec7] hover:underline">
            Privacy Policy
          </Link>
        </label>
      </div>
      {error && <p className="mt-1 text-sm text-red-500">{error}</p>}
    </div>
  )
}



