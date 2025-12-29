"use client"

import { motion } from "framer-motion"
import { Check } from "lucide-react"
import type { Plan } from "@/services/planService"

interface PlanCardProps {
  plan: Plan
}

export default function PlanCard({ plan }: PlanCardProps) {
  const formatPrice = (price: number) => {
    if (price === 0) return "$0"
    return `$${price}`
  }

  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.5 }}
      className="bg-[#121219] border border-[#2a2a38] rounded-xl p-8"
    >
      {plan.popular && (
        <div className="inline-block bg-gradient-to-r from-[#4a8ec7] to-[#3a7eb7] text-white text-xs font-bold py-1 px-3 rounded-full mb-4">
          Most popular
        </div>
      )}
      
      <h1 className="text-3xl font-bold mb-2 text-white">{plan.name}</h1>
      <p className="text-[#a3c5e6]/80 mb-6">{plan.description}</p>

      <div className="flex items-end gap-1 mb-8">
        <span className="text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-[#4a8ec7] to-[#6a8cad]">
          {formatPrice(plan.price)}
        </span>
        {plan.period && (
          <span className="text-[#a3c5e6]/80 text-xl mb-2">/{plan.period}</span>
        )}
      </div>

      <div className="space-y-4">
        <h3 className="text-lg font-semibold text-white">Included in plan:</h3>
        <ul className="space-y-3">
          {plan.features.map((feature, index) => (
            <li key={index} className="flex items-start gap-3">
              <Check className="w-5 h-5 text-[#4a8ec7] shrink-0 mt-0.5" />
              <span className="text-[#e0e0e0]">{feature}</span>
            </li>
          ))}
        </ul>
      </div>
    </motion.div>
  )
}




