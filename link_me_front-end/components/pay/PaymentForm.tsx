"use client"

import { motion } from "framer-motion"
import Link from "next/link"
import dynamic from "next/dynamic"
import type { Plan } from "@/services/planService"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { PayPalScriptProvider } from "@paypal/react-paypal-js"
import { useState } from "react"
import { useRouter } from "next/navigation"
import type { PayPalSubscriptionDetails } from "./PayPalCheckout"

const PayPalCheckout = dynamic(() => import("./PayPalCheckout"), { ssr: false })

interface PaymentFormProps {
  plan: Plan
}

export default function PaymentForm({ plan }: PaymentFormProps) {
  const router = useRouter()
  const [activeStep, setActiveStep] = useState("")

  const formatPrice = (price: number) => {
    if (price === 0) return "$0"
    return `$${price}`
  }

  const initialOptions = {
    clientId: process.env.NEXT_PUBLIC_PAYPAL_CLIENT_ID || "",
    components: "buttons",
    intent: "subscription" as const,
    vault: true,
    currency: "USD",
  }

  // Map plan IDs to PayPal Plan IDs
  const getPayPalPlanId = (planId: number): string | null => {
    const planMapping: Record<number, string> = {
      2: "P-0NK28606M5044811NNFFCWKI", // Pro plan
      // Add other plans here when you create them in PayPal
      // 3: "P-TEAM-PLAN-ID", // Team plan
    }
    return planMapping[planId] || null
  }

  const handlePaymentSuccess = (subscriptionDetails: PayPalSubscriptionDetails) => {
    console.log("Subscription successful:", subscriptionDetails)
    // Here you can send the subscription details to your backend
    // For now, redirect to a success page or show a success message
    router.push(`/payment-success?subscription=${subscriptionDetails.id}`)
  }

  const handlePaymentCancel = () => {
    setActiveStep("")
  }

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.5, delay: 0.2 }}
      className="bg-[#121219] border border-[#2a2a38] rounded-xl p-8"
    >
      <h2 className="text-2xl font-bold mb-6 text-white">Payment</h2>

      {plan.price === 0 ? (
        <div className="space-y-4">
          <p className="text-[#a3c5e6]/80">
            Free plan is activated automatically when you register.
          </p>
          <Link
            href="/signup"
            className="w-full py-3 rounded-lg text-center font-medium bg-gradient-to-r from-[#4a8ec7] to-[#3a7eb7] text-white block hover:opacity-90 transition-opacity"
          >
            Register
          </Link>
        </div>
      ) : (
        <div className="space-y-6">
          <div className="pt-4 border-t border-[#2a2a38] pb-4">
            <div className="flex justify-between mb-4">
              <span className="text-[#a3c5e6]/80">Price:</span>
              <span className="font-semibold text-white text-lg">
                {formatPrice(plan.price)}{plan.period && `/${plan.period}`}
              </span>
            </div>
          </div>

          <Accordion type="single" collapsible value={activeStep} onValueChange={setActiveStep}>
            <AccordionItem value="payment" className="border-[#2a2a38]">
              <AccordionTrigger className="text-lg font-semibold text-white hover:text-[#4a8ec7] transition-colors">
                Subscribe with PayPal
              </AccordionTrigger>
              {initialOptions.clientId ? (
                getPayPalPlanId(plan.id) ? (
                    <PayPalScriptProvider
                    key={`${initialOptions.clientId}-${initialOptions.currency}`}
                    options={initialOptions}
                  >
                    <PayPalCheckout
                      paypalPlanId={getPayPalPlanId(plan.id)!}
                      planName={plan.name}
                      onSuccess={handlePaymentSuccess}
                      onCancel={handlePaymentCancel}
                    />
                  </PayPalScriptProvider>
                ) : (
                  <AccordionContent>
                    <div className="text-red-400 text-sm">
                      PayPal plan is not configured for this plan. Please contact support.
                    </div>
                  </AccordionContent>
                )
              ) : (
                <AccordionContent>
                  <div className="text-red-400 text-sm">
                    PayPal is not configured. Please contact support.
                  </div>
                </AccordionContent>
              )}
            </AccordionItem>
          </Accordion>

          <p className="text-xs text-[#a3c5e6]/60 text-center">
            By clicking "Pay", you agree to our{" "}
            <Link href="/terms" className="text-[#4a8ec7] hover:underline">
              terms of use
            </Link>
          </p>
        </div>
      )}
    </motion.div>
  )
}
