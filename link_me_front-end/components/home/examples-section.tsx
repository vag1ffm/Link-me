"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { ArrowUpRight } from "lucide-react"
import Image from "next/image"

export default function ExamplesSection() {
  const [activeProfile, setActiveProfile] = useState(0)

  const profiles = [
    {
      name: "Alex Chen",
      role: "Frontend Developer",
      avatar: "/smiling-cartoon-avatar.png",
      color: "from-[#4a8ec7] to-[#3a7eb7]",
    },
    {
      name: "Maya Patel",
      role: "UX Designer",
      avatar: "/vagif-avatar.png",
      color: "from-[#7c4ad3] to-[#5c2eb7]",
    },
    {
      name: "James Wilson",
      role: "Full Stack Developer",
      avatar: "/smiling-cartoon-avatar.png",
      color: "from-[#e6574a] to-[#b73a3a]",
    },
  ]

  return (
    <section id="examples" className="py-20">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-bold mb-4"
          >
            Profiles That{" "}
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-[#4a8ec7] to-[#6a8cad]">
              Make an Impression
            </span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            viewport={{ once: true }}
            className="text-lg text-[#a3c5e6]/80 max-w-2xl mx-auto"
          >
            See how others are using ProfileLink to showcase their work and connect with their audience.
          </motion.p>
        </div>

        <div className="flex flex-col lg:flex-row items-center gap-12">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="flex-1 order-2 lg:order-1"
          >
            <div className="relative w-full max-w-md mx-auto">
              <div
                className={`absolute inset-0 bg-gradient-to-r ${profiles[activeProfile].color} blur-[100px] opacity-20 rounded-full`}
              />
              <div className="relative bg-[#121219] border border-[#2a2a38] rounded-2xl p-6 shadow-xl">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#a3c5e6] via-[#7fa8d3] to-[#6a8cad] flex items-center justify-center overflow-hidden mb-6">
                  <Image
                    src={profiles[activeProfile].avatar || "/placeholder.svg"}
                    alt="Profile avatar"
                    width={64}
                    height={64}
                    className="object-cover"
                  />
                </div>

                <div className="mb-8">
                  <div className="text-sm flex items-center gap-2 mb-1">
                    <span className="text-[#4a8ec7]">
                      <span className="inline-block mr-1">👋</span>
                      HELLO THERE
                    </span>
                  </div>
                  <h2 className="text-2xl font-bold mb-1">{profiles[activeProfile].name}</h2>
                  <p className="text-[#a3c5e6]/80">{profiles[activeProfile].role}</p>
                </div>

                <div className="mb-8">
                  <div className="text-sm text-[#4a8ec7] mb-3">Connect with me:</div>
                  <div className="flex gap-3">
                    <div className="w-9 h-9 rounded-full bg-[#1d1d26] flex items-center justify-center" />
                    <div className="w-9 h-9 rounded-full bg-[#1d1d26] flex items-center justify-center" />
                    <div className="w-9 h-9 rounded-full bg-[#1d1d26] flex items-center justify-center" />
                    <div className="w-9 h-9 rounded-full bg-[#1d1d26] flex items-center justify-center" />
                  </div>
                </div>

                <div>
                  <div className="text-sm text-[#4a8ec7] mb-3">My Projects:</div>
                  <div className="grid grid-cols-2 gap-3">
                    <div className="relative group">
                      <div className="bg-[#1d1d26] rounded-xl p-3 flex items-center">
                        <div className="w-10 h-10 rounded-lg bg-[#252532] flex items-center justify-center mr-3">
                          <div
                            className={`w-6 h-6 rounded-md bg-gradient-to-br ${profiles[activeProfile].color} flex items-center justify-center text-xs text-white font-bold`}
                          >
                            P
                          </div>
                        </div>
                        <div className="text-sm">
                          <div className="font-medium">Portfolio</div>
                        </div>
                        <div className="absolute top-2 right-2 bg-[#1d1d26] rounded-full p-1">
                          <ArrowUpRight className="w-3 h-3 text-[#4a8ec7]" />
                        </div>
                      </div>
                    </div>
                    <div className="relative group">
                      <div className="bg-[#1d1d26] rounded-xl p-3 flex items-center">
                        <div className="w-10 h-10 rounded-lg bg-[#252532] flex items-center justify-center mr-3">
                          <div
                            className={`w-6 h-6 rounded-md bg-gradient-to-br ${profiles[activeProfile].color} flex items-center justify-center text-xs text-white font-bold`}
                          >
                            R
                          </div>
                        </div>
                        <div className="text-sm">
                          <div className="font-medium">Resume</div>
                        </div>
                        <div className="absolute top-2 right-2 bg-[#1d1d26] rounded-full p-1">
                          <ArrowUpRight className="w-3 h-3 text-[#4a8ec7]" />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="flex-1 order-1 lg:order-2"
          >
            <h3 className="text-2xl md:text-3xl font-bold mb-6">
              Choose from Multiple{" "}
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-[#4a8ec7] to-[#6a8cad]">
                Themes and Styles
              </span>
            </h3>
            <p className="text-lg text-[#a3c5e6]/80 mb-8">
              Customize your profile with different color schemes, layouts, and animations to match your personal brand.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
              {profiles.map((profile, index) => (
                <div
                  key={index}
                  className={`p-4 rounded-xl cursor-pointer transition-all ${
                    activeProfile === index
                      ? `bg-gradient-to-r ${profile.color} text-white`
                      : "bg-[#1d1d26] hover:bg-[#252532]"
                  }`}
                  onClick={() => setActiveProfile(index)}
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-[#121219]/30 flex items-center justify-center overflow-hidden">
                      <Image
                        src={profile.avatar || "/placeholder.svg"}
                        alt={profile.name}
                        width={40}
                        height={40}
                        className="object-cover"
                      />
                    </div>
                    <div>
                      <div className="font-medium">{profile.name}</div>
                      <div className={`text-xs ${activeProfile === index ? "text-white/80" : "text-[#a3c5e6]/80"}`}>
                        {profile.role}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-6 h-6 rounded-full bg-[#1d1d26] flex items-center justify-center text-[#4a8ec7]">
                  ✓
                </div>
                <p>Fully responsive design that looks great on all devices</p>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-6 h-6 rounded-full bg-[#1d1d26] flex items-center justify-center text-[#4a8ec7]">
                  ✓
                </div>
                <p>Customizable sections to highlight what matters most</p>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-6 h-6 rounded-full bg-[#1d1d26] flex items-center justify-center text-[#4a8ec7]">
                  ✓
                </div>
                <p>SEO optimized to help people find you online</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
