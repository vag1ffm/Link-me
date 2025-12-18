import Link from "next/link"

export function FormFooter() {
  return (
    <div className="mt-8 text-center">
      <p className="text-sm text-[#a3c5e6]/80">
        Already have an account?{" "}
        <Link href="/login" className="text-[#4a8ec7] hover:underline">
          Log in
        </Link>
      </p>
    </div>
  )
}







