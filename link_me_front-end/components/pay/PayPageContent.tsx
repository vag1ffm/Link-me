"use client"

import { useSearchParams } from "next/navigation"
import { useQuery } from "@tanstack/react-query"
import { getPlans } from "@/services/planService"
import { ArrowLeft, Loader2 } from "lucide-react"
import Link from "next/link"
import PlanCard from "./PlanCard"
import PaymentForm from "./PaymentForm"

export default function PayPageContent() {
  const searchParams = useSearchParams()
  const planName = searchParams.get("plan")

  const { data: plans = [], isLoading, error } = useQuery({
    queryKey: ["plans"],
    queryFn: getPlans,
  })

  const selectedPlan = plans.find((plan) => plan.name === planName)

  if (isLoading) {
    return (
      <div className="min-h-screen bg-[#0a0a12] flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="w-12 h-12 animate-spin text-[#4a8ec7] mx-auto mb-4" />
          <p className="text-[#a3c5e6]/80">Loading plan...</p>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="min-h-screen bg-[#0a0a12] flex items-center justify-center">
        <div className="text-center">
          <p className="text-red-400 mb-4">Error loading plans</p>
          <Link
            href="/#pricing"
            className="text-[#4a8ec7] hover:underline inline-flex items-center gap-2"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to plan selection
          </Link>
        </div>
      </div>
    )
  }

  if (!selectedPlan) {
    return (
      <div className="min-h-screen bg-[#0a0a12] flex items-center justify-center">
        <div className="text-center">
          <p className="text-[#a3c5e6]/80 mb-4">Plan not found</p>
          <Link 
            href="/#pricing"
            className="text-[#4a8ec7] hover:underline inline-flex items-center gap-2"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to plan selection
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-[#0a0a12] py-20">
      <div className="container mx-auto px-4 md:px-6 max-w-5xl">
        <Link
          href="/#pricing"
          className="text-[#4a8ec7] hover:underline inline-flex items-center gap-2 mb-8 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to plans
        </Link>

        <div className="grid md:grid-cols-2 gap-8">
          <PlanCard plan={selectedPlan} />
          <PaymentForm plan={selectedPlan} />
        </div>
      </div>
    </div>
  )
}




