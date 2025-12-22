"use client"

import Header from "@/components/home/header"
import Footer from "@/components/home/footer"

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-[#0d0d16] text-[#a3c5e6] font-sans">
      <Header />
      <main className="container mx-auto px-4 md:px-6 py-24 md:py-32 max-w-4xl">
        <div className="mb-8">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Terms of Service
          </h1>
          <p className="text-[#a3c5e6]/60">
            Last updated: December 19, 2025
          </p>
          <div className="mt-4 space-y-2 text-sm text-[#a3c5e6]/80">
            <p><strong className="text-[#a3c5e6]">Service:</strong> Link-Me ("Service")</p>
            <p><strong className="text-[#a3c5e6]">Operator:</strong> [Legal entity / your name], [country/state] ("Company", "we", "us")</p>
            <p><strong className="text-[#a3c5e6]">Contact:</strong> [support email], [privacy email], [mailing address if you have]</p>
          </div>
        </div>

        <div className="prose prose-invert max-w-none">
          <div className="bg-[#121219] border border-[#2a2a38] rounded-xl p-6 md:p-8 space-y-8">
            <section>
              <h2 className="text-2xl font-bold mb-4 text-[#a3c5e6]">1. Agreement to Terms</h2>
              <p className="text-[#a3c5e6]/80 leading-relaxed mb-4">
                By accessing or using the Service, you agree to these Terms. If you do not agree, do not use the Service.
              </p>
              <p className="text-[#a3c5e6]/80 leading-relaxed">
                If you are using the Service on behalf of an organization, you represent that you have authority to bind that organization, and "you" includes the organization.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold mb-4 text-[#a3c5e6]">2. Eligibility (Age)</h2>
              <p className="text-[#a3c5e6]/80 leading-relaxed mb-4">
                The Service is not intended for children under 13. If you are under 13, you may not use the Service.
              </p>
              <p className="text-[#a3c5e6]/80 leading-relaxed">
                If you are between 13 and the age of majority where you live, you may use the Service only with permission of a parent or legal guardian, and they are responsible for your use.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold mb-4 text-[#a3c5e6]">3. Accounts and Security</h2>
              <ul className="space-y-2 text-[#a3c5e6]/80">
                <li>You must provide accurate account information and keep it updated.</li>
                <li>You are responsible for all activity under your account.</li>
                <li>Do not share credentials. Notify us promptly of any unauthorized use.</li>
                <li>We may suspend accounts for security reasons.</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold mb-4 text-[#a3c5e6]">4. The Service: Public Pages and User Content</h2>
              <p className="text-[#a3c5e6]/80 leading-relaxed mb-4">
                Link-Me allows you to create a public profile page at /{"{username}"}. Your public profile may include links, text, images, project descriptions, and other information ("User Content").
              </p>
              <p className="text-[#a3c5e6]/80 leading-relaxed">
                <strong className="text-[#a3c5e6]">Public visibility:</strong> Anything you publish publicly can be viewed, copied, indexed by search engines, or shared by others. You understand and accept this.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold mb-4 text-[#a3c5e6]">5. User Content Ownership and License</h2>
              <p className="text-[#a3c5e6]/80 leading-relaxed mb-4">
                You retain ownership of your User Content.
              </p>
              <p className="text-[#a3c5e6]/80 leading-relaxed">
                You grant Link-Me a worldwide, non-exclusive, royalty-free license to host, store, reproduce, display, and distribute your User Content only as necessary to operate, promote, and provide the Service (e.g., rendering your public page, showing previews, caching, backups). This license ends when you delete the content or delete your account, except to the extent content remains in backups/caches for a limited time or where retention is required by law.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold mb-4 text-[#a3c5e6]">6. Your Responsibilities</h2>
              <p className="text-[#a3c5e6]/80 leading-relaxed mb-4">
                You agree:
              </p>
              <ul className="list-disc list-inside space-y-2 text-[#a3c5e6]/80 ml-4">
                <li>You will only upload/post content you have the right to use and share.</li>
                <li>Your User Content will not violate laws, third-party rights, or these Terms.</li>
                <li>Links you post must not be used for phishing, malware, fraud, harassment, or illegal activities.</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold mb-4 text-[#a3c5e6]">7. Prohibited Conduct</h2>
              <p className="text-[#a3c5e6]/80 leading-relaxed mb-4">
                You may not:
              </p>
              <ul className="list-disc list-inside space-y-2 text-[#a3c5e6]/80 ml-4">
                <li>Use the Service for unlawful, harmful, or abusive purposes.</li>
                <li>Post or link to content that is defamatory, threatening, harassing, hateful, or that promotes violence.</li>
                <li>Impersonate others or misrepresent affiliations.</li>
                <li>Upload viruses or attempt to disrupt the Service.</li>
                <li>Scrape the Service excessively, bypass rate limits, or reverse engineer protected components (except where permitted by law).</li>
                <li>Attempt to access accounts or data that do not belong to you.</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold mb-4 text-[#a3c5e6]">8. Moderation and Enforcement</h2>
              <p className="text-[#a3c5e6]/80 leading-relaxed mb-4">
                We may (but are not obligated to) monitor content and activity.
              </p>
              <p className="text-[#a3c5e6]/80 leading-relaxed">
                We reserve the right to remove content, disable public pages, or suspend/terminate accounts if we believe there is a violation of these Terms, risk to users, legal risk, or harm to the Service.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold mb-4 text-[#a3c5e6]">9. Subscriptions, Billing, and Paid Plans</h2>
              <p className="text-[#a3c5e6]/80 leading-relaxed mb-4">
                If you purchase a subscription:
              </p>
              <ul className="space-y-3 text-[#a3c5e6]/80">
                <li>Paid features, pricing, and plan limits are described at [pricing page URL] and may change (see Section 16).</li>
                <li>Payments are processed by [Payment Processor, e.g., Stripe]. You agree to their terms as well.</li>
                <li>Subscriptions renew automatically unless canceled before the renewal date.</li>
                <li>Taxes may apply depending on your location.</li>
                <li><strong className="text-[#a3c5e6]">Cancellation:</strong> You can cancel in account settings. After cancellation, you will retain access to paid features until the end of the current billing period unless stated otherwise.</li>
                <li>
                  <strong className="text-[#a3c5e6]">Refunds:</strong> [Choose one and be consistent with your real policy + processor rules]
                  <ul className="list-disc list-inside ml-6 mt-2 space-y-1">
                    <li>Option A (strict): "Payments are non-refundable except where required by law."</li>
                    <li>Option B (friendlier): "We offer refunds within X days for first-time purchases, unless abuse/fraud is detected."</li>
                  </ul>
                  <span className="text-sm text-[#a3c5e6]/60 italic">Put one rule here and follow it.</span>
                </li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold mb-4 text-[#a3c5e6]">10. Username Policy</h2>
              <p className="text-[#a3c5e6]/80 leading-relaxed mb-4">
                Usernames must not:
              </p>
              <ul className="list-disc list-inside space-y-2 text-[#a3c5e6]/80 ml-4">
                <li>infringe trademarks or rights of others,</li>
                <li>impersonate individuals/brands,</li>
                <li>be used for deception.</li>
              </ul>
              <p className="text-[#a3c5e6]/80 leading-relaxed mt-4">
                We may reclaim usernames in cases of trademark complaints, impersonation, or inactivity policies (if you want inactivity, define it clearly: e.g., "no login for 12 months").
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold mb-4 text-[#a3c5e6]">11. Third-Party Links and Services</h2>
              <p className="text-[#a3c5e6]/80 leading-relaxed">
                The Service contains links to third-party websites and services. We are not responsible for third-party content, products, or privacy practices. Your use of third-party services is at your own risk.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold mb-4 text-[#a3c5e6]">12. Intellectual Property</h2>
              <p className="text-[#a3c5e6]/80 leading-relaxed">
                The Service (software, UI, branding, logos, and design) is owned by us or our licensors and is protected by IP laws. You may not copy or create derivative works except as allowed by these Terms.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold mb-4 text-[#a3c5e6]">13. Feedback</h2>
              <p className="text-[#a3c5e6]/80 leading-relaxed">
                If you provide suggestions or feedback, you grant us the right to use it without restriction or compensation.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold mb-4 text-[#a3c5e6]">14. Disclaimer of Warranties</h2>
              <p className="text-[#a3c5e6]/80 leading-relaxed">
                The Service is provided "as is" and "as available." We do not guarantee the Service will be uninterrupted, secure, or error-free, or that any public page will always be available.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold mb-4 text-[#a3c5e6]">15. Limitation of Liability</h2>
              <p className="text-[#a3c5e6]/80 leading-relaxed mb-4">
                To the maximum extent permitted by law, Link-Me will not be liable for indirect, incidental, special, consequential, or punitive damages, or loss of profits, data, goodwill, or business opportunities.
              </p>
              <p className="text-[#a3c5e6]/80 leading-relaxed mb-4">
                Our total liability for any claim relating to the Service is limited to the greater of:
              </p>
              <ul className="list-disc list-inside space-y-2 text-[#a3c5e6]/80 ml-4">
                <li>the amount you paid to us in the 12 months before the claim, or</li>
                <li>$100</li>
              </ul>
              <p className="text-[#a3c5e6]/60 text-sm mt-4 italic">
                (Adjust the number if you want; common is $100–$500.)
              </p>
              <p className="text-[#a3c5e6]/80 leading-relaxed mt-4">
                Some jurisdictions do not allow certain limitations, so these limits apply only to the extent permitted by law.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold mb-4 text-[#a3c5e6]">16. Changes to the Service or Terms</h2>
              <p className="text-[#a3c5e6]/80 leading-relaxed">
                We may modify the Service or these Terms. If changes are material, we will provide notice (e.g., via email or in-app notice) and update the "Last Updated" date. Continued use after changes means you accept the updated Terms.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold mb-4 text-[#a3c5e6]">17. Termination</h2>
              <p className="text-[#a3c5e6]/80 leading-relaxed mb-4">
                You may stop using the Service at any time and delete your account.
              </p>
              <p className="text-[#a3c5e6]/80 leading-relaxed">
                We may suspend or terminate access at any time for violations, security concerns, or legal compliance. Upon termination, your right to use the Service ends. Some sections (e.g., IP, disclaimers, limitation of liability) survive termination.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold mb-4 text-[#a3c5e6]">18. Privacy</h2>
              <p className="text-[#a3c5e6]/80 leading-relaxed">
                Our Privacy Policy explains how we collect and use data: [Privacy Policy URL]. By using the Service, you agree to the Privacy Policy.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold mb-4 text-[#a3c5e6]">19. DMCA / Copyright Complaints</h2>
              <p className="text-[#a3c5e6]/80 leading-relaxed mb-4">
                If you believe content on Link-Me infringes copyright, send a notice to: [dmca email] with:
              </p>
              <ul className="list-disc list-inside space-y-2 text-[#a3c5e6]/80 ml-4">
                <li>identification of the copyrighted work,</li>
                <li>the URL(s) on Link-Me,</li>
                <li>your contact info,</li>
                <li>a statement of good faith belief,</li>
                <li>a statement under penalty of perjury,</li>
                <li>your signature.</li>
              </ul>
              <p className="text-[#a3c5e6]/60 text-sm mt-4 italic">
                (If ты не хочешь DMCA секцию — убери, но тогда у тебя хуже "процедурная" защита.)
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold mb-4 text-[#a3c5e6]">20. Governing Law and Disputes</h2>
              <p className="text-[#a3c5e6]/80 leading-relaxed mb-4">
                <strong className="text-[#a3c5e6]">Governing law:</strong> These Terms are governed by the laws of [State/Country], excluding conflict of laws rules.
              </p>
              <p className="text-[#a3c5e6]/80 leading-relaxed mb-4">
                <strong className="text-[#a3c5e6]">Dispute resolution:</strong> [Pick one]
              </p>
              <ul className="list-disc list-inside space-y-2 text-[#a3c5e6]/80 ml-4">
                <li>Option A (simple): courts in [county/state] with exclusive jurisdiction.</li>
                <li>Option B (arbitration): binding arbitration + class action waiver (в США часто используют, но это чувствительная зона и не всем подходит).</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold mb-4 text-[#a3c5e6]">21. Contact</h2>
              <ul className="space-y-2 text-[#a3c5e6]/80">
                <li><strong className="text-[#a3c5e6]">Support:</strong> [support email]</li>
                <li><strong className="text-[#a3c5e6]">Legal/Privacy:</strong> [privacy email]</li>
              </ul>
            </section>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}

