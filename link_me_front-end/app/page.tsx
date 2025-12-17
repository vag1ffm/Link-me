"use client"
import Header from "@/components/home/header"
import HeroSection from "@/components/home/hero-section"
import FeaturesSection from "@/components/home/features-section"
import ExamplesSection from "@/components/home/examples-section"
import PricingSection from "@/components/home/pricing-section"
import CtaSection from "@/components/home/cta-section"
import Footer from "@/components/home/footer"

export default function Home() {
  return (
    <div className="min-h-screen bg-[#0d0d16] text-[#a3c5e6] font-sans">
      <Header />
      <main>
        <HeroSection />
        <FeaturesSection />
        <ExamplesSection />
        <PricingSection />
        <CtaSection />
      </main>
      <Footer />
    </div>
  )
}
