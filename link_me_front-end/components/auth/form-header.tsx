import Link from "next/link"

export function FormHeader() {
  return (
    <div className="text-center mb-8">
      <Link href="/" className="inline-flex items-center justify-center gap-2 mb-6">
        <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-[#4a8ec7] to-[#3a7eb7] flex items-center justify-center text-white font-bold shadow-lg">
          P
        </div>
        <span className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-[#a3c5e6] to-[#4a8ec7]">
          ProfileLink
        </span>
      </Link>
      <h1 className="text-2xl font-bold mb-2">Create your account</h1>
      <p className="text-[#a3c5e6]/80">Join ProfileLink and showcase your work</p>
    </div>
  )
}







