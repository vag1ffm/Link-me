"use client"

import { useSearchParams } from "next/navigation"
import { motion } from "framer-motion"
import { CheckCircle, Home } from "lucide-react"
import Link from "next/link"
import { Suspense } from "react"

function PaymentSuccessContent() {
  const searchParams = useSearchParams()
  const subscriptionId = searchParams.get("subscription") || searchParams.get("order")

  return (
    <div className="min-h-screen bg-[#0a0a12] flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="bg-[#121219] border border-[#2a2a38] rounded-xl p-8 max-w-md w-full text-center"
      >
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
          className="mb-6"
        >
          <CheckCircle className="w-20 h-20 text-green-500 mx-auto" />
        </motion.div>

        <h1 className="text-3xl font-bold text-white mb-4">Subscription Activated!</h1>

        <p className="text-[#a3c5e6]/80 mb-6">
          Thank you for subscribing. Your subscription has been activated successfully.
        </p>

        {subscriptionId && (
          <div className="bg-[#1d1d26] border border-[#2a2a38] rounded-lg p-4 mb-6">
            <p className="text-sm text-[#a3c5e6]/60 mb-1">Subscription ID</p>
            <p className="text-white font-mono text-sm break-all">{subscriptionId}</p>
          </div>
        )}

        <div className="space-y-3">
          <p className="text-[#a3c5e6]/80 text-sm">
            A confirmation email has been sent to your email address.
          </p>
          <p className="text-[#a3c5e6]/80 text-sm">
            Your subscription is now active and you can start using all premium features.
          </p>
        </div>

        <div className="mt-8 space-y-3">
          <Link
            href="/settings"
            className="w-full py-3 rounded-lg text-center font-medium bg-gradient-to-r from-[#4a8ec7] to-[#3a7eb7] text-white block hover:opacity-90 transition-opacity"
          >
            Go to Settings
          </Link>
          <Link
            href="/"
            className="w-full py-3 rounded-lg text-center font-medium bg-[#1d1d26] text-white block hover:bg-[#252532] transition-colors inline-flex items-center justify-center gap-2"
          >
            <Home className="w-4 h-4" />
            Back to Home
          </Link>
        </div>
      </motion.div>
    </div>
  )
}

export default function PaymentSuccessPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#0a0a12] flex items-center justify-center">
          <div className="text-[#a3c5e6]/80">Loading...</div>
        </div>
      }
    >
      <PaymentSuccessContent />
    </Suspense>
  )
}

