"use client"

import { motion } from "framer-motion"
import { ArrowRight } from "lucide-react"
import Link from "next/link"

export default function CtaSection() {
  return (
    <section className="py-20">
      <div className="container mx-auto px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="bg-gradient-to-r from-[#121219] to-[#1a1a24] border border-[#2a2a38] rounded-2xl p-8 md:p-12 relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-r from-[#4a8ec7] to-[#3a7eb7] blur-[120px] opacity-20 rounded-full" />

          <div className="relative z-10 max-w-3xl">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Ready to create your{" "}
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-[#4a8ec7] to-[#6a8cad]">
                professional profile
              </span>
              ?
            </h2>
            <p className="text-lg text-[#a3c5e6]/80 mb-8">
              Join thousands of professionals who use ProfileLink to showcase their work and connect with opportunities.
              Get started for free today.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                href="/signup"
                className="px-6 py-3 rounded-xl bg-gradient-to-r from-[#4a8ec7] to-[#3a7eb7] text-white font-medium hover:shadow-lg hover:shadow-[#4a8ec7]/20 transition-all flex items-center justify-center gap-2 group"
              >
                Create Your Profile
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                href="#examples"
                className="px-6 py-3 rounded-xl border border-[#2a2a38] hover:border-[#4a8ec7] transition-colors"
              >
                Learn More
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
