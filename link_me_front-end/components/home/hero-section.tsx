"use client"

import { motion } from "framer-motion"
import { ArrowRight } from "lucide-react"
import Link from "next/link"
import Image from "next/image"

export default function HeroSection() {
  return (
    <section className="pt-32 pb-16 md:pt-40 md:pb-24">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col lg:flex-row items-center gap-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="flex-1 text-center lg:text-left"
          >
            <div className="inline-block px-3 py-1 mb-6 text-sm rounded-full bg-[#1d1d26] border border-[#2a2a38] text-[#4a8ec7]">
              Launching Soon 🚀
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
              Your Digital Identity,{" "}
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-[#4a8ec7] to-[#6a8cad]">
                Reimagined
              </span>
            </h1>
            <p className="text-lg md:text-xl text-[#a3c5e6]/80 mb-8 max-w-2xl mx-auto lg:mx-0">
              Create a stunning profile page that showcases your projects, skills, and social links. Stand out with a
              unique design that reflects your personal brand.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Link
                href="/signup"
                className="px-6 py-3 rounded-xl bg-gradient-to-r from-[#4a8ec7] to-[#3a7eb7] text-white font-medium hover:shadow-lg hover:shadow-[#4a8ec7]/20 transition-all flex items-center justify-center gap-2 group"
              >
                Get Started
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                href="#examples"
                className="px-6 py-3 rounded-xl border border-[#2a2a38] hover:border-[#4a8ec7] transition-colors"
              >
                See Examples
              </Link>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="flex-1 relative"
          >
            <div className="relative w-full max-w-md mx-auto lg:max-w-none">
              <div className="absolute inset-0 bg-gradient-to-r from-[#4a8ec7] to-[#3a7eb7] blur-[100px] opacity-20 rounded-full" />
              <div className="relative bg-[#121219] border border-[#2a2a38] rounded-2xl p-6 shadow-xl">
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#a3c5e6] via-[#7fa8d3] to-[#6a8cad] flex items-center justify-center overflow-hidden mb-6">
                  <Image src="/vagif-avatar.png" alt="Profile avatar" width={48} height={48} className="object-cover" />
                </div>

                <div className="mb-6">
                  <div className="text-sm flex items-center gap-2 mb-1">
                    <span className="text-[#4a8ec7]">
                      <span className="inline-block mr-1">☀️</span>
                      HELLO THERE
                    </span>
                  </div>
                  <h2 className="text-2xl font-bold mb-1">Sarah Johnson</h2>
                  <p className="text-[#a3c5e6]/80">UX Designer & Developer</p>
                </div>

                <div className="flex gap-3 mb-6">
                  <div className="w-8 h-8 rounded-full bg-[#1d1d26] flex items-center justify-center" />
                  <div className="w-8 h-8 rounded-full bg-[#1d1d26] flex items-center justify-center" />
                  <div className="w-8 h-8 rounded-full bg-[#1d1d26] flex items-center justify-center" />
                  <div className="w-8 h-8 rounded-full bg-[#1d1d26] flex items-center justify-center" />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="bg-[#1d1d26] rounded-xl p-3 flex items-center">
                    <div className="w-8 h-8 rounded-lg bg-[#252532] flex items-center justify-center mr-3" />
                    <div className="text-sm">
                      <div className="font-medium">Portfolio</div>
                    </div>
                  </div>
                  <div className="bg-[#1d1d26] rounded-xl p-3 flex items-center">
                    <div className="w-8 h-8 rounded-lg bg-[#252532] flex items-center justify-center mr-3" />
                    <div className="text-sm">
                      <div className="font-medium">Resume</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Floating elements */}
            <div className="absolute -top-6 -right-6 w-20 h-20 bg-[#1d1d26] rounded-xl rotate-12 border border-[#2a2a38] hidden lg:block" />
            <div className="absolute -bottom-8 -left-8 w-16 h-16 bg-[#1d1d26] rounded-xl -rotate-12 border border-[#2a2a38] hidden lg:block" />
          </motion.div>
        </div>
      </div>
    </section>
  )
}
