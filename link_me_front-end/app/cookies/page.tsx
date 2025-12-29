"use client"

import Header from "@/components/home/header"
import Footer from "@/components/home/footer"

export default function CookiesPage() {
  return (
    <div className="min-h-screen bg-[#0d0d16] text-[#a3c5e6] font-sans">
      <Header />
      <main className="container mx-auto px-4 md:px-6 py-24 md:py-32 max-w-4xl">
        <div className="mb-8">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Cookie Policy
          </h1>
          <p className="text-[#a3c5e6]/60">
            Last updated: {new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
          </p>
        </div>

        <div className="prose prose-invert max-w-none">
          <div className="bg-[#121219] border border-[#2a2a38] rounded-xl p-6 md:p-8 space-y-6">
            {/* Placeholder content - replace with actual cookie policy */}
            <section>
              <h2 className="text-2xl font-bold mb-4 text-[#a3c5e6]">1. What Are Cookies</h2>
              <p className="text-[#a3c5e6]/80 leading-relaxed">
                Add your cookie policy content here...
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold mb-4 text-[#a3c5e6]">2. How We Use Cookies</h2>
              <p className="text-[#a3c5e6]/80 leading-relaxed">
                Add your cookie policy content here...
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold mb-4 text-[#a3c5e6]">3. Types of Cookies We Use</h2>
              <p className="text-[#a3c5e6]/80 leading-relaxed">
                Add your cookie policy content here...
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold mb-4 text-[#a3c5e6]">4. Third-Party Cookies</h2>
              <p className="text-[#a3c5e6]/80 leading-relaxed">
                Add your cookie policy content here...
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold mb-4 text-[#a3c5e6]">5. Managing Cookies</h2>
              <p className="text-[#a3c5e6]/80 leading-relaxed">
                Add your cookie policy content here...
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold mb-4 text-[#a3c5e6]">6. Changes to This Cookie Policy</h2>
              <p className="text-[#a3c5e6]/80 leading-relaxed">
                Add your cookie policy content here...
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold mb-4 text-[#a3c5e6]">7. Contact Us</h2>
              <p className="text-[#a3c5e6]/80 leading-relaxed">
                Add your cookie policy content here...
              </p>
            </section>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}





