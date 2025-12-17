import SignupForm from "@/components/auth/signup-form"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Sign Up | ProfileLink",
  description: "Create your ProfileLink account",
}

export default function SignupPage() {
  return <SignupForm />
}
