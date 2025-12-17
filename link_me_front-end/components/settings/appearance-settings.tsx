"use client"

import type React from "react"

import { useState } from "react"
import { Check } from "lucide-react"

type ColorScheme = {
  id: string
  name: string
  primary: string
  secondary: string
  gradient: string
}

export default function AppearanceSettings() {
  const colorSchemes: ColorScheme[] = [
    {
      id: "blue",
      name: "Ocean Blue",
      primary: "from-[#4a8ec7] to-[#3a7eb7]",
      secondary: "from-[#a3c5e6] to-[#6a8cad]",
      gradient: "from-[#4a8ec7] to-[#3a7eb7]",
    },
    {
      id: "purple",
      name: "Royal Purple",
      primary: "from-[#7c4ad3] to-[#5c2eb7]",
      secondary: "from-[#b3a3e6] to-[#8a6aad]",
      gradient: "from-[#7c4ad3] to-[#5c2eb7]",
    },
    {
      id: "green",
      name: "Emerald",
      primary: "from-[#4ac7a0] to-[#3ab78e]",
      secondary: "from-[#a3e6d5] to-[#6aad9c]",
      gradient: "from-[#4ac7a0] to-[#3ab78e]",
    },
    {
      id: "red",
      name: "Ruby",
      primary: "from-[#e6574a] to-[#b73a3a]",
      secondary: "from-[#e6a3a3] to-[#ad6a6a]",
      gradient: "from-[#e6574a] to-[#b73a3a]",
    },
    {
      id: "amber",
      name: "Amber",
      primary: "from-[#e6a54a] to-[#b7833a]",
      secondary: "from-[#e6d5a3] to-[#ad9c6a]",
      gradient: "from-[#e6a54a] to-[#b7833a]",
    },
    {
      id: "pink",
      name: "Rose",
      primary: "from-[#e64a9e] to-[#b73a7e]",
      secondary: "from-[#e6a3c5] to-[#ad6a8c]",
      gradient: "from-[#e64a9e] to-[#b73a7e]",
    },
  ]

  const [selectedColorScheme, setSelectedColorScheme] = useState("blue")
  const [isLoading, setIsLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)

    // Имитация сохранения данных
    setTimeout(() => {
      setIsLoading(false)
      // Показать уведомление об успешном сохранении
    }, 1500)
  }

  return (
    <div>
      <h2 className="text-xl font-bold mb-6">Appearance</h2>

      <form onSubmit={handleSubmit} className="space-y-8">
        <div>
          <h3 className="text-lg font-medium mb-4">Color Scheme</h3>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {colorSchemes.map((scheme) => (
              <div
                key={scheme.id}
                onClick={() => setSelectedColorScheme(scheme.id)}
                className={`bg-[#1d1d26] border ${
                  selectedColorScheme === scheme.id ? `border-${scheme.gradient.split("-")[1]}` : "border-[#2a2a38]"
                } rounded-xl p-4 cursor-pointer relative`}
              >
                <div className="flex items-center gap-3 mb-3">
                  <div className={`w-8 h-8 rounded-full bg-gradient-to-br ${scheme.primary}`} />
                  <span className="font-medium">{scheme.name}</span>
                </div>

                <div className="flex gap-2">
                  <div className={`h-2 flex-1 rounded-full bg-gradient-to-r ${scheme.primary}`} />
                  <div className={`h-2 flex-1 rounded-full bg-gradient-to-r ${scheme.secondary}`} />
                </div>

                {selectedColorScheme === scheme.id && (
                  <div className="absolute top-3 right-3 w-5 h-5 rounded-full bg-gradient-to-br from-[#4a8ec7] to-[#3a7eb7] flex items-center justify-center">
                    <Check className="w-3 h-3 text-white" />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        <div>
          <h3 className="text-lg font-medium mb-4">Preview</h3>
          <div className="bg-[#121219] border border-[#2a2a38] rounded-xl p-6">
            <div className="w-full max-w-md mx-auto">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#a3c5e6] via-[#7fa8d3] to-[#6a8cad] flex items-center justify-center overflow-hidden mb-6">
                <img src="/vagif-avatar.png" alt="Avatar preview" className="w-full h-full object-cover" />
              </div>

              <div className="mb-6">
                <div className="text-sm flex items-center gap-2 mb-1">
                  <span
                    className={`text-${colorSchemes.find((s) => s.id === selectedColorScheme)?.gradient.split("-")[1] || "[#4a8ec7]"}`}
                  >
                    <span className="inline-block mr-1">☀️</span>
                    HELLO THERE
                  </span>
                </div>
                <h2 className="text-2xl font-bold mb-1">Vagif</h2>
                <p className="text-[#a3c5e6]/80">Developer, Engineer, Creator</p>
              </div>

              <div className="flex gap-3 mb-6">
                <div className="w-8 h-8 rounded-full bg-[#1d1d26] flex items-center justify-center" />
                <div className="w-8 h-8 rounded-full bg-[#1d1d26] flex items-center justify-center" />
                <div className="w-8 h-8 rounded-full bg-[#1d1d26] flex items-center justify-center" />
                <div className="w-8 h-8 rounded-full bg-[#1d1d26] flex items-center justify-center" />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="bg-[#1d1d26] rounded-xl p-3 flex items-center">
                  <div className="w-8 h-8 rounded-lg bg-[#252532] flex items-center justify-center mr-3">
                    <div
                      className={`w-5 h-5 rounded-md bg-gradient-to-br ${
                        colorSchemes.find((s) => s.id === selectedColorScheme)?.primary || "from-[#4a8ec7] to-[#3a7eb7]"
                      } flex items-center justify-center text-xs text-white font-bold`}
                    >
                      V
                    </div>
                  </div>
                  <div className="text-sm">
                    <div className="font-medium">Vercel</div>
                  </div>
                </div>
                <div className="bg-[#1d1d26] rounded-xl p-3 flex items-center">
                  <div className="w-8 h-8 rounded-lg bg-[#252532] flex items-center justify-center mr-3">
                    <div
                      className={`w-5 h-5 rounded-md bg-gradient-to-br ${
                        colorSchemes.find((s) => s.id === selectedColorScheme)?.primary || "from-[#4a8ec7] to-[#3a7eb7]"
                      } flex items-center justify-center text-xs text-white font-bold`}
                    >
                      N
                    </div>
                  </div>
                  <div className="text-sm">
                    <div className="font-medium">Next.js</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Save Button */}
        <div className="flex justify-end">
          <button
            type="submit"
            disabled={isLoading}
            className="px-6 py-2.5 rounded-lg bg-gradient-to-r from-[#4a8ec7] to-[#3a7eb7] text-white font-medium hover:shadow-lg hover:shadow-[#4a8ec7]/20 transition-all flex items-center justify-center"
          >
            {isLoading ? (
              <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
            ) : (
              "Save Changes"
            )}
          </button>
        </div>
      </form>
    </div>
  )
}
