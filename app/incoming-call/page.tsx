"use client"

import { useState, useEffect, useRef } from "react"
import { useRouter } from "next/navigation"
import { Phone, XCircle } from "lucide-react"
import Image from "next/image"

export default function IncomingCall() {
  const router = useRouter()
  const [isAnswering, setIsAnswering] = useState(false)
  const [isDeclining, setIsDeclining] = useState(false)
  const [currentTime, setCurrentTime] = useState("")
  const audioRef = useRef<HTMLAudioElement | null>(null)
  const vibrationIntervalRef = useRef<ReturnType<typeof setInterval> | null>(null)

  useEffect(() => {
    const updateTime = () => {
      const now = new Date()
      const hours = now.getHours().toString().padStart(2, "0")
      const minutes = now.getMinutes().toString().padStart(2, "0")
      setCurrentTime(`${hours}:${minutes}`)
    }

    updateTime()
    const interval = setInterval(updateTime, 1000)

    return () => clearInterval(interval)
  }, [])

  useEffect(() => {
    // Initialize audio
    audioRef.current = new Audio("https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Som%20de%20Celular%20Vibrando%20-%20Efeitos%20Sonoros%20HD%20-%20Sons%20e%20Efeitos%20-%20Efeitos%20Sonoros%20FX%20%28youtube%29-D0FHViAR9KZHpg0oiQszoqLsnX5bYh.mp3")
    audioRef.current.loop = true

    const startVibrationAndAudio = async () => {
      // Start audio
      try {
        await audioRef.current?.play()
      } catch (error) {
        console.log("[v0] Audio autoplay blocked, will try on user interaction:", error)
      }

      // Start continuous vibration pattern
      const vibratePattern = () => {
        if ("vibrate" in navigator) {
          // Vibrate for 1000ms, pause for 500ms
          navigator.vibrate([1000, 500, 1000, 500])
        }
      }

      // Start immediately
      vibratePattern()

      // Repeat the pattern every 3 seconds (1000 + 500 + 1000 + 500)
      vibrationIntervalRef.current = setInterval(vibratePattern, 3000)
    }

    // Try to start immediately
    startVibrationAndAudio()

    // Also add event listener for first user interaction (fallback)
    const handleFirstInteraction = () => {
      audioRef.current?.play().catch(() => {})
      if ("vibrate" in navigator) {
        navigator.vibrate([1000, 500, 1000, 500])
      }
    }

    document.addEventListener("touchstart", handleFirstInteraction, { once: true })
    document.addEventListener("click", handleFirstInteraction, { once: true })

    // Cleanup function
    return () => {
      if (audioRef.current) {
        audioRef.current.pause()
        audioRef.current = null
      }
      if (vibrationIntervalRef.current) {
        clearInterval(vibrationIntervalRef.current)
      }
      if ("vibrate" in navigator) {
        navigator.vibrate(0) // Stop vibration
      }
      document.removeEventListener("touchstart", handleFirstInteraction)
      document.removeEventListener("click", handleFirstInteraction)
    }
  }, [])

  const handleAnswer = () => {
    if (audioRef.current) {
      audioRef.current.pause()
      audioRef.current = null
    }
    if (vibrationIntervalRef.current) {
      clearInterval(vibrationIntervalRef.current)
    }
    if ("vibrate" in navigator) {
      navigator.vibrate(0)
      navigator.vibrate(100) // Single haptic feedback
    }

    setIsAnswering(true)

    setTimeout(() => {
      router.push("/experiencia-1")
    }, 500)
  }

  const handleDecline = () => {
    if (audioRef.current) {
      audioRef.current.pause()
      audioRef.current = null
    }
    if (vibrationIntervalRef.current) {
      clearInterval(vibrationIntervalRef.current)
    }
    if ("vibrate" in navigator) {
      navigator.vibrate(0)
      navigator.vibrate(100) // Single haptic feedback
    }

    setIsDeclining(true)

    setTimeout(() => {
      router.push("/")
    }, 500)
  }

  return (
    <div className="min-h-screen w-full overflow-x-hidden bg-black flex items-center justify-center p-0 md:p-4">
      {/* iPhone Container */}
      <div
        className={`relative w-full h-screen md:max-w-[400px] md:max-h-[844px] md:rounded-[40px] overflow-hidden transition-opacity duration-500 ${
          isAnswering || isDeclining ? "opacity-0" : "opacity-100"
        }`}
        style={{
          background: "linear-gradient(180deg, #1C1C1E 0%, #000000 100%)",
          fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Display", sans-serif',
        }}
      >
        {/* Status Bar */}
        <div
          className="absolute top-0 left-0 right-0 flex items-center justify-between px-6 text-white"
          style={{
            height: "44px",
            paddingTop: "env(safe-area-inset-top, 0px)",
            fontSize: "14px",
            fontWeight: 600,
          }}
        >
          <span>{currentTime}</span>
          <div className="flex items-center gap-1.5">
            <div className="flex gap-0.5">
              <div className="w-1 h-1 rounded-full bg-white"></div>
              <div className="w-1 h-1 rounded-full bg-white"></div>
              <div className="w-1 h-1 rounded-full bg-white"></div>
              <div className="w-1 h-1 rounded-full bg-white"></div>
            </div>
            <svg width="15" height="11" viewBox="0 0 15 11" fill="white">
              <path d="M0.5 4.5C0.5 2.84315 1.84315 1.5 3.5 1.5H11.5C13.1569 1.5 14.5 2.84315 14.5 4.5V6.5C14.5 8.15685 13.1569 9.5 11.5 9.5H3.5C1.84315 9.5 0.5 8.15685 0.5 6.5V4.5Z" />
            </svg>
            <svg width="25" height="12" viewBox="0 0 25 12" fill="white">
              <rect x="1" y="1" width="18" height="10" rx="2" />
              <path d="M21 4V8C21 8 23 7.5 23 6C23 4.5 21 4 21 4Z" />
            </svg>
          </div>
        </div>

        {/* Main Content */}
        <div
          className="flex flex-col items-center justify-between h-full pt-20 pb-8"
          style={{ paddingBottom: "calc(34px + env(safe-area-inset-bottom, 0px))" }}
        >
          {/* Top Section - Avatar and Info */}
          <div className="flex flex-col items-center gap-3 mt-16">
            {/* Avatar with pulsing animation */}
            <div
              className="rounded-full bg-[#48484A] flex items-center justify-center relative overflow-hidden"
              style={{ width: "120px", height: "120px" }}
            >
              {/* Pulsing rings */}
              <div
                className="absolute inset-0 rounded-full bg-[#48484A] animate-ping"
                style={{ animationDuration: "2s", opacity: 0.4 }}
              />
              <div
                className="absolute inset-0 rounded-full bg-[#48484A] animate-ping"
                style={{ animationDuration: "2s", animationDelay: "1s", opacity: 0.3 }}
              />
              <Image
                src="/images/attachments-gen-images-v0-image-2.png"
                alt="MP Logo"
                width={120}
                height={120}
                className="relative z-10"
              />
            </div>

            {/* Caller Name */}
            <h1
              className="text-white text-center break-words px-4"
              style={{
                fontSize: "32px",
                fontWeight: 600,
                lineHeight: 1.2,
              }}
            >
              MP Assessoria
            </h1>

            {/* Call Status */}
            <p
              style={{
                fontSize: "20px",
                fontWeight: 300,
                color: "#A0A0A0",
              }}
            >
              iPhone
            </p>

            {/* Incoming Call Text */}
            <div
              className="text-white mt-6"
              style={{
                fontSize: "18px",
                fontWeight: 400,
                color: "#FFFFFF",
              }}
            >
              chamada recebida...
            </div>
          </div>

          {/* Bottom Section - Action Buttons */}
          <div className="flex flex-col items-center gap-8 w-full px-6">
            {/* Action Buttons Row */}
            <div className="flex items-center justify-center gap-20 w-full max-w-[320px]">
              {/* Decline Button */}
              <button
                onClick={handleDecline}
                className="flex flex-col items-center gap-2 active:scale-95 hover:scale-105 transition-transform duration-200"
                style={{ minWidth: "44px", minHeight: "44px" }}
                aria-label="Recusar chamada"
              >
                <div
                  className="rounded-full flex items-center justify-center"
                  style={{
                    width: "72px",
                    height: "72px",
                    backgroundColor: "#FF3B30",
                  }}
                >
                  <Phone size={32} color="#FFFFFF" style={{ transform: "rotate(135deg)" }} />
                </div>
                <span className="text-white text-sm">Recusar</span>
              </button>

              {/* Answer Button */}
              <button
                onClick={handleAnswer}
                className="flex flex-col items-center gap-2 active:scale-95 hover:scale-105 transition-transform duration-200"
                style={{ minWidth: "44px", minHeight: "44px" }}
                aria-label="Atender chamada"
              >
                <div
                  className="rounded-full flex items-center justify-center"
                  style={{
                    width: "72px",
                    height: "72px",
                    backgroundColor: "#34C759",
                  }}
                >
                  <Phone size={32} color="#FFFFFF" />
                </div>
                <span className="text-white text-sm">Atender</span>
              </button>
            </div>

            {/* Alternative Actions */}
            <div className="flex items-center justify-center gap-8 mt-4">
              <button
                className="flex flex-col items-center gap-1 active:scale-95 hover:scale-105 transition-transform duration-200"
                style={{ minWidth: "44px", minHeight: "44px" }}
              >
                <div className="w-12 h-12 rounded-full bg-[#48484A] flex items-center justify-center">
                  <XCircle size={24} color="#FFFFFF" />
                </div>
                <span className="text-white text-xs">Lembrar</span>
              </button>

              <button
                className="flex flex-col items-center gap-1 active:scale-95 hover:scale-105 transition-transform duration-200"
                style={{ minWidth: "44px", minHeight: "44px" }}
              >
                <div className="w-12 h-12 rounded-full bg-[#48484A] flex items-center justify-center">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
                    <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
                  </svg>
                </div>
                <span className="text-white text-xs">Mensagem</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
