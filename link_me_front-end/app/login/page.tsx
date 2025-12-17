import LoginForm from "@/components/auth/login-form"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Login | ProfileLink",
  description: "Log in to your ProfileLink account",
}

export default function LoginPage() {
  return <LoginForm />
}
