"use client"

import Header from "@/components/home/header"
import Footer from "@/components/home/footer"

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-[#0d0d16] text-[#a3c5e6] font-sans">
      <Header />
      <main className="container mx-auto px-4 md:px-6 py-24 md:py-32 max-w-4xl">
        <div className="mb-8">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Privacy Policy
          </h1>
          <p className="text-[#a3c5e6]/60">
            Last updated: December 19, 2025
          </p>
          <div className="mt-4 space-y-2 text-sm text-[#a3c5e6]/80">
            <p><strong className="text-[#a3c5e6]">Service name:</strong> Link-Me</p>
            <p><strong className="text-[#a3c5e6]">Controller/Operator:</strong> [Твоё юр.лицо или имя] ("we", "us")</p>
            <p><strong className="text-[#a3c5e6]">Contact:</strong> [email для приватности], [почтовый адрес/страна]</p>
            <p><strong className="text-[#a3c5e6]">If EU/UK users:</strong> [DPO/Representative, если назначен/нужен]</p>
          </div>
        </div>

        <div className="prose prose-invert max-w-none">
          <div className="bg-[#121219] border border-[#2a2a38] rounded-xl p-6 md:p-8 space-y-8">
            <section>
              <h2 className="text-2xl font-bold mb-4 text-[#a3c5e6]">1. Scope</h2>
              <p className="text-[#a3c5e6]/80 leading-relaxed mb-4">
                This Privacy Policy explains how Link-Me collects, uses, shares, and protects personal data when you:
              </p>
              <ul className="list-disc list-inside space-y-2 text-[#a3c5e6]/80 ml-4">
                <li>create an account,</li>
                <li>build and manage your profile,</li>
                <li>publish a public page at /{"{username}"},</li>
                <li>use paid subscription features,</li>
                <li>browse Link-Me public pages.</li>
              </ul>
              <p className="text-[#a3c5e6]/80 leading-relaxed mt-4">
                This Policy does not cover third-party websites/services you link to from your Link-Me page (GitHub, LinkedIn, etc.). Those are governed by their own policies.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold mb-4 text-[#a3c5e6]">2. Key idea: public profile content is public</h2>
              <p className="text-[#a3c5e6]/80 leading-relaxed">
                Your Link-Me page may be publicly accessible by anyone who has the link or can find it. Anything you put on your public profile (links, bio, projects, tech stack, images) may be viewed, copied, or shared by others.
              </p>
              <p className="text-[#a3c5e6]/80 leading-relaxed mt-4">
                You can control visibility via the settings we provide (if available).
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold mb-4 text-[#a3c5e6]">3. Information we collect</h2>
              <p className="text-[#a3c5e6]/80 leading-relaxed mb-4">
                We collect information in three main ways: (A) you provide it, (B) we collect it automatically, (C) we get it from payment/subscription partners (if you pay).
              </p>
              
              <div className="space-y-4">
                <div>
                  <h3 className="text-xl font-semibold mb-3 text-[#a3c5e6]">A) Information you provide</h3>
                  <ul className="space-y-2 text-[#a3c5e6]/80">
                    <li><strong className="text-[#a3c5e6]">Account data:</strong> email, password (stored as a secure hash), username, authentication tokens.</li>
                    <li><strong className="text-[#a3c5e6]">Profile data:</strong> display name, bio, avatar image, title/headline, theme preferences.</li>
                    <li><strong className="text-[#a3c5e6]">Content you publish:</strong> social links, projects, tech stack entries, any text/images you choose to include.</li>
                    <li><strong className="text-[#a3c5e6]">Support communications:</strong> messages you send to support.</li>
                  </ul>
                </div>

                <div>
                  <h3 className="text-xl font-semibold mb-3 text-[#a3c5e6]">B) Information collected automatically</h3>
                  <ul className="space-y-2 text-[#a3c5e6]/80">
                    <li><strong className="text-[#a3c5e6]">Usage data:</strong> pages viewed, actions taken (e.g., editing profile), approximate timestamps.</li>
                    <li><strong className="text-[#a3c5e6]">Device & log data:</strong> IP address, device/browser type, operating system, referring URLs, error logs.</li>
                    <li><strong className="text-[#a3c5e6]">Cookies/local storage:</strong> essential cookies (login/session), preference cookies, and optional analytics cookies (if enabled).</li>
                  </ul>
                </div>

                <div>
                  <h3 className="text-xl font-semibold mb-3 text-[#a3c5e6]">C) Subscription and payment data (if you purchase a plan)</h3>
                  <ul className="space-y-2 text-[#a3c5e6]/80">
                    <li>We use a third-party payment processor: [Payment Processor, e.g., Stripe].</li>
                    <li>We do not store full payment card details on our servers. The processor handles card data.</li>
                    <li>We may receive limited billing info such as: plan type, payment status, last 4 digits, billing country, transaction IDs, and invoice/receipt metadata.</li>
                  </ul>
                </div>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-bold mb-4 text-[#a3c5e6]">4. How we use information</h2>
              <p className="text-[#a3c5e6]/80 leading-relaxed mb-4">
                We use personal data to:
              </p>
              <ul className="list-disc list-inside space-y-2 text-[#a3c5e6]/80 ml-4">
                <li>Provide and operate Link-Me (accounts, profiles, public pages).</li>
                <li>Authenticate users and prevent fraud/abuse.</li>
                <li>Process subscriptions, payments, invoices, and plan entitlements.</li>
                <li>Personalize your profile experience (theme/settings).</li>
                <li>Improve performance, reliability, and debug errors.</li>
                <li>Communicate with you (service updates, security notices, support replies).</li>
                <li>Comply with legal obligations and enforce our Terms.</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold mb-4 text-[#a3c5e6]">5. Legal bases (GDPR/UK GDPR, where applicable)</h2>
              <p className="text-[#a3c5e6]/80 leading-relaxed mb-4">
                If you are in the EEA/UK, we process personal data based on:
              </p>
              <ul className="list-disc list-inside space-y-2 text-[#a3c5e6]/80 ml-4">
                <li>Contract (to provide the service you requested),</li>
                <li>Legitimate interests (security, analytics, service improvement),</li>
                <li>Consent (non-essential cookies/marketing where required),</li>
                <li>Legal obligation (tax, compliance, law enforcement requests).</li>
              </ul>
              <p className="text-[#a3c5e6]/60 text-sm mt-4 italic">
                (Transparency requirements come from GDPR notice duties.)
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold mb-4 text-[#a3c5e6]">6. How we share information</h2>
              <p className="text-[#a3c5e6]/80 leading-relaxed mb-4">
                We do not sell your personal information in the traditional sense. We share data only as needed:
              </p>
              
              <div className="space-y-4">
                <div>
                  <h3 className="text-xl font-semibold mb-3 text-[#a3c5e6]">A) Public sharing</h3>
                  <p className="text-[#a3c5e6]/80 leading-relaxed">
                    Public profile content is shared publicly by design.
                  </p>
                </div>

                <div>
                  <h3 className="text-xl font-semibold mb-3 text-[#a3c5e6]">B) Service providers ("processors")</h3>
                  <p className="text-[#a3c5e6]/80 leading-relaxed mb-2">
                    We may share data with vendors who help us run Link-Me, such as:
                  </p>
                  <ul className="list-disc list-inside space-y-2 text-[#a3c5e6]/80 ml-4">
                    <li>Hosting and infrastructure: [e.g., Vercel/AWS/GCP/DigitalOcean]</li>
                    <li>Database/storage: [provider]</li>
                    <li>CDN/WAF/security: [e.g., Cloudflare]</li>
                    <li>Email delivery: [e.g., Postmark/SendGrid]</li>
                    <li>Analytics (optional): [e.g., PostHog/GA]</li>
                    <li>Error monitoring: [e.g., Sentry]</li>
                    <li>Payment processing: [e.g., Stripe]</li>
                  </ul>
                  <p className="text-[#a3c5e6]/80 leading-relaxed mt-4">
                    They are permitted to process data only to provide services to us and must protect it.
                  </p>
                </div>

                <div>
                  <h3 className="text-xl font-semibold mb-3 text-[#a3c5e6]">C) Legal & safety</h3>
                  <p className="text-[#a3c5e6]/80 leading-relaxed mb-2">
                    We may disclose information if we believe it is reasonably necessary to:
                  </p>
                  <ul className="list-disc list-inside space-y-2 text-[#a3c5e6]/80 ml-4">
                    <li>comply with law or valid legal requests,</li>
                    <li>protect rights, safety, and security of users and Link-Me,</li>
                    <li>investigate fraud or abuse.</li>
                  </ul>
                </div>

                <div>
                  <h3 className="text-xl font-semibold mb-3 text-[#a3c5e6]">D) Business transfers</h3>
                  <p className="text-[#a3c5e6]/80 leading-relaxed">
                    If Link-Me is involved in a merger, acquisition, or asset sale, user data may be transferred as part of that transaction. We will provide notice where required.
                  </p>
                </div>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-bold mb-4 text-[#a3c5e6]">7. Data retention</h2>
              <p className="text-[#a3c5e6]/80 leading-relaxed mb-4">
                We keep personal data only as long as necessary for the purposes described:
              </p>
              <ul className="space-y-3 text-[#a3c5e6]/80">
                <li><strong className="text-[#a3c5e6]">Account data:</strong> kept while your account is active; deleted or anonymized after account deletion except where we must retain certain records for legal/tax/security reasons.</li>
                <li><strong className="text-[#a3c5e6]">Public profile content:</strong> removed when you delete it or delete your account (note: copies may remain in caches/search engines for some time).</li>
                <li><strong className="text-[#a3c5e6]">Logs and security records:</strong> retained for a limited period (e.g., [30/90/180 days]) unless needed longer for investigations.</li>
                <li><strong className="text-[#a3c5e6]">Billing records:</strong> retained as required by tax/accounting laws.</li>
              </ul>
              <p className="text-[#a3c5e6]/60 text-sm mt-4 italic">
                (Modern privacy regimes like CPRA emphasize disclosing retention periods or criteria.)
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold mb-4 text-[#a3c5e6]">8. Security</h2>
              <p className="text-[#a3c5e6]/80 leading-relaxed">
                We use reasonable administrative, technical, and organizational measures to protect data (e.g., encryption in transit, access controls).
              </p>
              <p className="text-[#a3c5e6]/80 leading-relaxed mt-4">
                However, no system is 100% secure, and we cannot guarantee absolute security.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold mb-4 text-[#a3c5e6]">9. Your choices & rights</h2>
              
              <div className="space-y-4">
                <div>
                  <h3 className="text-xl font-semibold mb-3 text-[#a3c5e6]">A) Account controls</h3>
                  <p className="text-[#a3c5e6]/80 leading-relaxed mb-2">
                    You can:
                  </p>
                  <ul className="list-disc list-inside space-y-2 text-[#a3c5e6]/80 ml-4">
                    <li>edit profile content,</li>
                    <li>set visibility options (if available),</li>
                    <li>delete content,</li>
                    <li>delete your account via [settings URL] or by contacting [privacy email].</li>
                  </ul>
                </div>

                <div>
                  <h3 className="text-xl font-semibold mb-3 text-[#a3c5e6]">B) GDPR/UK GDPR rights (EEA/UK users)</h3>
                  <p className="text-[#a3c5e6]/80 leading-relaxed mb-2">
                    Depending on your location, you may have the right to:
                  </p>
                  <ul className="list-disc list-inside space-y-2 text-[#a3c5e6]/80 ml-4">
                    <li>access your data,</li>
                    <li>correct inaccurate data,</li>
                    <li>delete data,</li>
                    <li>restrict or object to certain processing,</li>
                    <li>data portability,</li>
                    <li>withdraw consent (where processing is based on consent),</li>
                    <li>lodge a complaint with a supervisory authority.</li>
                  </ul>
                </div>

                <div>
                  <h3 className="text-xl font-semibold mb-3 text-[#a3c5e6]">C) US state privacy rights (e.g., California)</h3>
                  <p className="text-[#a3c5e6]/80 leading-relaxed mb-2">
                    If applicable and you qualify as a covered business under the law, you may have rights to:
                  </p>
                  <ul className="list-disc list-inside space-y-2 text-[#a3c5e6]/80 ml-4">
                    <li>know what personal information is collected/used/shared and why,</li>
                    <li>request deletion,</li>
                    <li>request correction,</li>
                    <li>opt out of "sale" or "sharing" as defined by law,</li>
                    <li>not be discriminated against for exercising privacy rights.</li>
                  </ul>
                </div>

                <p className="text-[#a3c5e6]/80 leading-relaxed mt-4">
                  <strong className="text-[#a3c5e6]">How to exercise rights:</strong> email [privacy email] with subject "Privacy Request".
                </p>
                <p className="text-[#a3c5e6]/80 leading-relaxed">
                  We may need to verify your identity before fulfilling requests.
                </p>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-bold mb-4 text-[#a3c5e6]">10. Cookies & analytics</h2>
              <p className="text-[#a3c5e6]/80 leading-relaxed mb-4">
                We use cookies and similar technologies for:
              </p>
              <ul className="list-disc list-inside space-y-2 text-[#a3c5e6]/80 ml-4">
                <li>essential functions (login, security),</li>
                <li>preferences (theme),</li>
                <li>analytics (optional).</li>
              </ul>
              <p className="text-[#a3c5e6]/80 leading-relaxed mt-4">
                Where required by law, we will ask for consent for non-essential cookies.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold mb-4 text-[#a3c5e6]">11. International data transfers</h2>
              <p className="text-[#a3c5e6]/80 leading-relaxed">
                We may process data in countries other than where you live. When required, we use appropriate safeguards for international transfers (e.g., contractual protections).
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold mb-4 text-[#a3c5e6]">12. Children's privacy</h2>
              <p className="text-[#a3c5e6]/80 leading-relaxed">
                Link-Me is not directed to children under 13. If we learn we collected personal information from a child under 13 without appropriate permission, we will delete it.
              </p>
              <p className="text-[#a3c5e6]/60 text-sm mt-4 italic">
                (COPPA sets special rules for services directed to children under 13 or knowingly collecting from them.)
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold mb-4 text-[#a3c5e6]">13. Changes to this Policy</h2>
              <p className="text-[#a3c5e6]/80 leading-relaxed">
                We may update this Policy from time to time. We will post the updated version and change the "Last Updated" date. For material changes, we may provide additional notice.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold mb-4 text-[#a3c5e6]">14. Contact</h2>
              <ul className="space-y-2 text-[#a3c5e6]/80">
                <li><strong className="text-[#a3c5e6]">Questions or requests:</strong> [privacy email]</li>
                <li><strong className="text-[#a3c5e6]">Mailing address:</strong> [address]</li>
              </ul>
            </section>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}

