"use client"

import { Suspense } from "react"
import { Loader2 } from "lucide-react"
import PayPageContent from "@/components/pay/PayPageContent"

export default function PayPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#0a0a12] flex items-center justify-center">
          <Loader2 className="w-12 h-12 animate-spin text-[#4a8ec7]" />
        </div>
      }
    >
      <PayPageContent />
    </Suspense>
  )
}
