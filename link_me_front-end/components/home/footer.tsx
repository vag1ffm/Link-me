"use client"

import Link from "next/link"

export default function Footer() {
  return (
    <footer className="py-12 border-t border-[#2a2a38]">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="md:col-span-1">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#4a8ec7] to-[#3a7eb7] flex items-center justify-center text-white font-bold shadow-lg">
                P
              </div>
              <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-[#a3c5e6] to-[#4a8ec7]">
                ProfileLink
              </span>
            </Link>
            <p className="text-sm text-[#a3c5e6]/80 mb-4">
              Create a stunning profile page that showcases your projects, skills, and social links.
            </p>
            <div className="flex gap-4">
              <Link href="#" className="text-[#a3c5e6]/80 hover:text-[#4a8ec7] transition-colors">
                <span className="sr-only">Twitter</span>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"></path>
                </svg>
              </Link>
              <Link href="#" className="text-[#a3c5e6]/80 hover:text-[#4a8ec7] transition-colors">
                <span className="sr-only">GitHub</span>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"></path>
                  <path d="M9 18c-4.51 2-5-2-7-2"></path>
                </svg>
              </Link>
              <Link href="#" className="text-[#a3c5e6]/80 hover:text-[#4a8ec7] transition-colors">
                <span className="sr-only">Instagram</span>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5"></rect>
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5"></line>
                </svg>
              </Link>
            </div>
          </div>
          <div>
            <h3 className="text-sm font-bold uppercase mb-4">Product</h3>
            <ul className="space-y-2">
              <li>
                <Link href="#features" className="text-sm text-[#a3c5e6]/80 hover:text-[#4a8ec7] transition-colors">
                  Features
                </Link>
              </li>
              <li>
                <Link href="#examples" className="text-sm text-[#a3c5e6]/80 hover:text-[#4a8ec7] transition-colors">
                  Examples
                </Link>
              </li>
              <li>
                <Link href="#pricing" className="text-sm text-[#a3c5e6]/80 hover:text-[#4a8ec7] transition-colors">
                  Pricing
                </Link>
              </li>
              {/* <li>
                <Link href="#" className="text-sm text-[#a3c5e6]/80 hover:text-[#4a8ec7] transition-colors">
                  FAQ
                </Link>
              </li> */}
            </ul>
          </div>
          {/* <div>
            <h3 className="text-sm font-bold uppercase mb-4">Company</h3>
            <ul className="space-y-2">
              <li>
                <Link href="#" className="text-sm text-[#a3c5e6]/80 hover:text-[#4a8ec7] transition-colors">
                  About
                </Link>
              </li>
              <li>
                <Link href="#" className="text-sm text-[#a3c5e6]/80 hover:text-[#4a8ec7] transition-colors">
                  Blog
                </Link>
              </li>
              <li>
                <Link href="#" className="text-sm text-[#a3c5e6]/80 hover:text-[#4a8ec7] transition-colors">
                  Careers
                </Link>
              </li>
              <li>
                <Link href="#" className="text-sm text-[#a3c5e6]/80 hover:text-[#4a8ec7] transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div> */}
          {/* <div>
            <h3 className="text-sm font-bold uppercase mb-4">Legal</h3>
            <ul className="space-y-2">
              <li>
                <Link href="#" className="text-sm text-[#a3c5e6]/80 hover:text-[#4a8ec7] transition-colors">
                  Terms
                </Link>
              </li>
              <li>
                <Link href="#" className="text-sm text-[#a3c5e6]/80 hover:text-[#4a8ec7] transition-colors">
                  Privacy
                </Link>
              </li>
              <li>
                <Link href="#" className="text-sm text-[#a3c5e6]/80 hover:text-[#4a8ec7] transition-colors">
                  Cookies
                </Link>
              </li>
              <li>
                <Link href="#" className="text-sm text-[#a3c5e6]/80 hover:text-[#4a8ec7] transition-colors">
                  Licenses
                </Link>
              </li>
            </ul>
          </div> */}
        </div>
        <div className="border-t border-[#2a2a38] mt-12 pt-6 flex flex-col md:flex-row justify-between items-center">
          <p className="text-sm text-[#a3c5e6]/60 mb-4 md:mb-0">
            &copy; {new Date().getFullYear()} ProfileLink. All rights reserved.
          </p>
          <div className="flex gap-6">
            <Link href="/privacy" className="text-sm text-[#a3c5e6]/60 hover:text-[#4a8ec7] transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms" className="text-sm text-[#a3c5e6]/60 hover:text-[#4a8ec7] transition-colors">
              Terms of Service
            </Link>
            <Link href="/cookies" className="text-sm text-[#a3c5e6]/60 hover:text-[#4a8ec7] transition-colors">
              Cookies
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
