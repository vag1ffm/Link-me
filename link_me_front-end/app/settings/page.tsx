"use client"

import { useState, useEffect, Suspense } from "react"
import { useSearchParams, useRouter } from "next/navigation"
import SettingsHeader from "@/components/settings/settings-header"
import GeneralSettings from "@/components/settings/GeneralSettings/GeneralSettings"
import LinksSettings from "@/components/settings/LinksSettings/links-settings"
import TechStackSettings from "@/components/settings/TechStackSettings"
import ProjectsSettings from "@/components/settings/ProjectsSettings/projects-settings"
import SecuritySettings from "@/components/settings/security-settings"

function SettingsContent() {
  const searchParams = useSearchParams()
  const router = useRouter()
  const tabParam = searchParams.get("tab")
  
  const validTabs = ["general", "links", "tech-stack", "projects", "appearance", "security"]
  const defaultTab = "general"
  
  const [activeTab, setActiveTab] = useState(
    tabParam && validTabs.includes(tabParam) ? tabParam : defaultTab
  )

  useEffect(() => {
    if (tabParam && validTabs.includes(tabParam)) {
      setActiveTab(tabParam)
    }
  }, [tabParam])

  const handleTabChange = (tab: string) => {
    setActiveTab(tab)
    router.push(`/settings?tab=${tab}`)
  }

  return (
    <>
      <div className="container mx-auto px-4 py-8 md:py-12">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-2xl md:text-3xl font-bold mb-2">Profile Settings</h1>
          <p className="text-[#a3c5e6]/80 mb-8">Customize how your profile looks and what information you share.</p>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-3">
              <nav className="space-y-1">
                <button
                  onClick={() => handleTabChange("general")}
                  className={`w-full text-left px-3 py-2 rounded-lg transition-colors ${activeTab === "general" ? "bg-[#1d1d26] text-[#a3c5e6]" : "text-[#a3c5e6]/80 hover:bg-[#1d1d26]/50"
                    }`}
                >
                  General
                </button>
                <button
                  onClick={() => handleTabChange("links")}
                  className={`w-full text-left px-3 py-2 rounded-lg transition-colors ${activeTab === "links" ? "bg-[#1d1d26] text-[#a3c5e6]" : "text-[#a3c5e6]/80 hover:bg-[#1d1d26]/50"
                    }`}
                >
                  Social Links
                </button>
                <button
                  onClick={() => handleTabChange("tech-stack")}
                  className={`w-full text-left px-3 py-2 rounded-lg transition-colors ${activeTab === "tech-stack"
                      ? "bg-[#1d1d26] text-[#a3c5e6]"
                      : "text-[#a3c5e6]/80 hover:bg-[#1d1d26]/50"
                    }`}
                >
                  Tech Stack
                </button>
                <button
                  onClick={() => handleTabChange("projects")}
                  className={`w-full text-left px-3 py-2 rounded-lg transition-colors ${activeTab === "projects" ? "bg-[#1d1d26] text-[#a3c5e6]" : "text-[#a3c5e6]/80 hover:bg-[#1d1d26]/50"
                    }`}
                >
                  Projects
                </button>
                {/* <button
                  onClick={() => handleTabChange("appearance")}
                  className={`w-full text-left px-3 py-2 rounded-lg transition-colors ${activeTab === "appearance"
                      ? "bg-[#1d1d26] text-[#a3c5e6]"
                      : "text-[#a3c5e6]/80 hover:bg-[#1d1d26]/50"
                    }`}
                >
                  Appearance
                </button> */}
                <button
                  onClick={() => handleTabChange("security")}
                  className={`w-full text-left px-3 py-2 rounded-lg transition-colors ${activeTab === "security" ? "bg-[#1d1d26] text-[#a3c5e6]" : "text-[#a3c5e6]/80 hover:bg-[#1d1d26]/50"
                    }`}
                >
                  Security
                </button>
              </nav>
            </div>

            <div className="lg:col-span-9">
              <div className="bg-[#121219] border border-[#2a2a38] rounded-xl p-6">
                {activeTab === "general" && <GeneralSettings />}
                {activeTab === "links" && <LinksSettings />}
                {activeTab === "tech-stack" && <TechStackSettings />}
                {activeTab === "projects" && <ProjectsSettings />}
                {/* {activeTab === "appearance" && <AppearanceSettings />} */}
                {activeTab === "security" && <SecuritySettings />}
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export default function SettingsPage() {
  return (
    <div className="min-h-screen bg-[#0d0d16] text-[#a3c5e6] font-sans">
      <SettingsHeader />
      <Suspense fallback={
        <div className="container mx-auto px-4 py-8 md:py-12">
          <div className="max-w-6xl mx-auto">
            <div className="animate-pulse">
              <div className="h-8 bg-[#1d1d26] rounded w-64 mb-2"></div>
              <div className="h-4 bg-[#1d1d26] rounded w-96 mb-8"></div>
            </div>
          </div>
        </div>
      }>
        <SettingsContent />
      </Suspense>
    </div>
  )
}
