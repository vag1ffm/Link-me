"use client"

import { useEffect } from "react"
import { motion, useAnimation } from "framer-motion"
import { useInView } from "react-intersection-observer"
import { Palette, Code, Link, Sparkles, BarChart, Shield } from "lucide-react"

export default function FeaturesSection() {
  const features = [
    {
      icon: <Palette className="w-5 h-5" />,
      title: "Beautiful Templates",
      description: "Choose from a variety of stunning templates designed to make your profile stand out.",
    },
    {
      icon: <Code className="w-5 h-5" />,
      title: "Tech Stack Display",
      description: "Showcase your skills and technologies with our visually appealing tech stack section.",
    },
    {
      icon: <Link className="w-5 h-5" />,
      title: "Custom Links",
      description: "Add links to your social profiles, portfolio, resume, and any other important resources.",
    },
    {
      icon: <Sparkles className="w-5 h-5" />,
      title: "Animations",
      description: "Engage visitors with subtle, professional animations that bring your profile to life.",
    },
    {
      icon: <BarChart className="w-5 h-5" />,
      title: "Analytics",
      description: "Track visits and engagement with detailed analytics on your profile performance.",
    },
    {
      icon: <Shield className="w-5 h-5" />,
      title: "Custom Domain",
      description: "Connect your own domain for a more professional and branded experience.",
    },
  ]

  const controls = useAnimation()
  const [ref, inView] = useInView({
    threshold: 0.1,
    triggerOnce: true,
  })

  useEffect(() => {
    if (inView) {
      controls.start("visible")
    }
  }, [controls, inView])

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.1,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: "spring",
        stiffness: 300,
        damping: 24,
      },
    },
  }

  return (
    <section id="features" className="py-20 bg-[#0a0a12]">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-bold mb-4"
          >
            Everything You Need to{" "}
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-[#4a8ec7] to-[#6a8cad]">
              Showcase Your Work
            </span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            viewport={{ once: true }}
            className="text-lg text-[#a3c5e6]/80 max-w-2xl mx-auto"
          >
            Our platform provides all the tools you need to create a professional online presence.
          </motion.p>
        </div>

        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={controls}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {features.map((feature, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className="bg-[#121219] border border-[#2a2a38] rounded-xl p-6 hover:border-[#4a8ec7]/30 transition-colors"
            >
              <div className="w-12 h-12 rounded-xl bg-[#1d1d26] flex items-center justify-center mb-4 text-[#4a8ec7]">
                {feature.icon}
              </div>
              <h3 className="text-xl font-bold mb-2">{feature.title}</h3>
              <p className="text-[#a3c5e6]/80">{feature.description}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
