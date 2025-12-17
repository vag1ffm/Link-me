"use client"

import { useState, useRef } from "react"
import { QRCodeSVG } from "qrcode.react"
import { motion, AnimatePresence } from "framer-motion"
import { QrCode, Download, Share2, X } from "lucide-react"
import type { ViewMode } from "./page"

interface ProfileQRCodeProps {
  username: string
  viewMode: ViewMode
}

export default function ProfileQRCode({ username, viewMode }: ProfileQRCodeProps) {
  const [showQRCode, setShowQRCode] = useState(false)
  const qrCodeRef = useRef<HTMLDivElement>(null)

  // Формируем полный URL профиля
  const profileUrl =
    typeof window !== "undefined" ? `${window.location.origin}/profile/${username}` : `/profile/${username}`

  const downloadQRCode = () => {
    if (!qrCodeRef.current) return

    const svg = qrCodeRef.current.querySelector("svg")
    if (!svg) return

    // Создаем копию SVG для манипуляций
    const svgCopy = svg.cloneNode(true) as SVGElement

    // Добавляем белый фон
    const rect = document.createElementNS("http://www.w3.org/2000/svg", "rect")
    rect.setAttribute("width", "100%")
    rect.setAttribute("height", "100%")
    rect.setAttribute("fill", "white")
    svgCopy.insertBefore(rect, svgCopy.firstChild)

    // Конвертируем SVG в строку
    const svgData = new XMLSerializer().serializeToString(svgCopy)
    const svgBlob = new Blob([svgData], { type: "image/svg+xml;charset=utf-8" })

    // Создаем URL для скачивания
    const url = URL.createObjectURL(svgBlob)

    // Создаем ссылку для скачивания
    const link = document.createElement("a")
    link.href = url
    link.download = `${username}-profile-qr.svg`
    document.body.appendChild(link)
    link.click()

    // Очищаем
    document.body.removeChild(link)
    URL.revokeObjectURL(url)
  }

  const shareProfile = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: `${username}'s ProfileLink`,
          text: `Check out ${username}'s profile on ProfileLink`,
          url: profileUrl,
        })
      } catch (error) {
        console.error("Error sharing:", error)
      }
    } else {
      // Копируем ссылку в буфер обмена, если Web Share API не поддерживается
      navigator.clipboard.writeText(profileUrl)
      alert("Profile link copied to clipboard!")
    }
  }

  return (
    <div className={"z-10"}>
      <button
        onClick={() => setShowQRCode(true)}
        className="w-10 h-10 rounded-full bg-[#1d1d26] flex items-center justify-center hover:bg-[#252532] transition-colors"
        aria-label="Show QR Code"
      >
        <QrCode className="w-4 h-4" />
      </button>

      <AnimatePresence>
        {showQRCode && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-100 flex items-center justify-center p-4"
            onClick={(e) => {
              if (e.target === e.currentTarget) setShowQRCode(false)
            }}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-[#121219] border border-[#2a2a38] rounded-2xl p-6 max-w-xs w-full shadow-xl relative"
            >
              <button
                onClick={() => setShowQRCode(false)}
                className="absolute top-4 right-4 w-8 h-8 rounded-full bg-[#1d1d26] flex items-center justify-center hover:bg-[#252532] transition-colors"
                aria-label="Close"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="text-center mb-6">
                <h3 className="text-xl font-bold mb-1">Profile QR Code</h3>
                <p className="text-sm text-[#a3c5e6]/80">
                  Scan this code to quickly access {viewMode === "owner" ? "your" : `${username}'s`} profile
                </p>
              </div>

              <div
                ref={qrCodeRef}
                className="bg-white p-4 rounded-xl mx-auto mb-6 w-48 h-48 flex items-center justify-center"
              >
                <QRCodeSVG
                  value={profileUrl}
                  size={160}
                  bgColor="#FFFFFF"
                  fgColor="#000000"
                  level="H"
                  includeMargin={false}
                />
              </div>

              <div className="text-center text-xs text-[#a3c5e6]/60 mb-4 break-all">
                <span>{profileUrl}</span>
              </div>

              <div className="flex gap-2">
                <button
                  onClick={downloadQRCode}
                  className="flex-1 py-2 rounded-lg bg-[#1d1d26] hover:bg-[#252532] transition-colors flex items-center justify-center gap-2"
                >
                  <Download className="w-4 h-4" />
                  <span>Download</span>
                </button>
                <button
                  onClick={shareProfile}
                  className="flex-1 py-2 rounded-lg bg-gradient-to-r from-[#4a8ec7] to-[#3a7eb7] text-white hover:opacity-90 transition-opacity flex items-center justify-center gap-2"
                >
                  <Share2 className="w-4 h-4" />
                  <span>Share</span>
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
