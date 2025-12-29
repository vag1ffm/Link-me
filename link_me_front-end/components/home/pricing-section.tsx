"use client"

import { motion } from "framer-motion"
import { Check } from "lucide-react"
import Link from "next/link"
import { useQuery } from "@tanstack/react-query"
import { getPlans } from "@/services/planService"

export default function PricingSection() {
  const { data: plans = [], isLoading } = useQuery({
    queryKey: ["plans"],
    queryFn: getPlans,
  })

  const getPlanCTA = (planName: string) => {
    switch (planName) {
      case "Free":
        return "Get Started"
      case "Pro":
        return "Go Pro"
      case "Team":
        return "Contact Sales"
      default:
        return "Get Started"
    }
  }

  const formatPrice = (price: number) => {
    if (price === 0) return "$0"
    return `$${price}`
  }

  return (
    <section id="pricing" className="py-20 bg-[#0a0a12]">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-bold mb-4"
          >
            Simple, Transparent{" "}
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-[#4a8ec7] to-[#6a8cad]">Pricing</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            viewport={{ once: true }}
            className="text-lg text-[#a3c5e6]/80 max-w-2xl mx-auto"
          >
            Choose the plan that works best for you. All plans include a 14-day free trial.
          </motion.p>
        </div>

        {isLoading ? (
          <div className="text-center text-[#a3c5e6]/80">Loading plans...</div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {plans.map((plan, index) => (
              <motion.div
                key={plan.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className={`bg-[#121219] border ${
                  plan.popular ? "border-[#4a8ec7]" : "border-[#2a2a38]"
                } rounded-xl p-6 flex flex-col relative ${plan.popular ? "md:-mt-4 md:mb-4" : ""}`}
              >
                {plan.popular && (
                  <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-gradient-to-r from-[#4a8ec7] to-[#3a7eb7] text-white text-xs font-bold py-1 px-3 rounded-full">
                    Most Popular
                  </div>
                )}
                <div className="mb-6">
                  <h3 className="text-xl font-bold mb-2">{plan.name}</h3>
                  <div className="flex items-end gap-1 mb-2">
                    <span className="text-3xl font-bold">{formatPrice(plan.price)}</span>
                    {plan.period && <span className="text-[#a3c5e6]/80">{plan.period}</span>}
                  </div>
                  <p className="text-sm text-[#a3c5e6]/80">{plan.description}</p>
                </div>

                <div className="flex-grow">
                  <ul className="space-y-3 mb-6">
                    {plan.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-start gap-2">
                        <Check className="w-5 h-5 text-[#4a8ec7] shrink-0 mt-0.5" />
                        <span className="text-sm">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <Link
                  href={`/pay?plan=${encodeURIComponent(plan.name)}`}
                  className={`w-full py-2 rounded-lg text-center font-medium ${
                    plan.popular
                      ? "bg-gradient-to-r from-[#4a8ec7] to-[#3a7eb7] text-white"
                      : "bg-[#1d1d26] hover:bg-[#252532] transition-colors"
                  }`}
                >
                  {getPlanCTA(plan.name)}
                </Link>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
