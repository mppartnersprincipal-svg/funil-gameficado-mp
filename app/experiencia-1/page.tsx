"use client"

import { useState, useEffect, useRef } from "react"
import { useRouter } from "next/navigation"
import { MicOff, Grid3x3, Volume2, Plus, Video, Users, Phone } from "lucide-react"
import Image from "next/image"

export default function ExperienciaUm() {
  const router = useRouter()
  const [callDuration, setCallDuration] = useState(0)
  const [isActive, setIsActive] = useState(true)
  const [callEnded, setCallEnded] = useState(false)
  const [currentTime, setCurrentTime] = useState("")
  const audioRef = useRef<HTMLAudioElement | null>(null)
  const endSoundRef = useRef<HTMLAudioElement | null>(null)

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
    const timer = setInterval(() => {
      setCallDuration((prev) => prev + 1)
    }, 1000)

    return () => clearInterval(timer)
  }, [])

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.onended = () => {
        handleCallEnd()
      }

      audioRef.current.play().catch((error) => {
        console.error("Failed to play audio:", error)
      })
    }
  }, [])

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`
  }

  const handleCallEnd = () => {
    if (navigator.vibrate) navigator.vibrate(100)

    if (audioRef.current) {
      audioRef.current.pause()
      audioRef.current.currentTime = 0
    }

    if (endSoundRef.current) {
      endSoundRef.current.play().catch((error) => {
        console.error("Failed to play end sound:", error)
      })
    }

    setCallEnded(true)
    setIsActive(false)

    setTimeout(() => {
      router.push("/experiencia-2")
    }, 2500)
  }

  const handleHangup = () => {
    handleCallEnd()
  }

  return (
    <div className="min-h-screen w-full overflow-x-hidden bg-black flex items-center justify-center p-0 md:p-4">
      <audio
        ref={audioRef}
        src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/ElevenLabs_2025-12-29T19_00_35_Brian%20-%20Deep%2C%20Resonant%20and%20Comforting_pre_sp100_s50_sb75_se0_b_m2-sId0wpZoSIl9NqEl9UijrYuxgBseL2.mp3"
        preload="auto"
      />
      <audio ref={endSoundRef} src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/202512291633-73Q5aerMPsL2J8lA9RWEivcjyTimDQ.mp3" preload="auto" />
      <div
        className={`relative w-full h-screen md:max-w-[400px] md:max-h-[844px] md:rounded-[40px] overflow-hidden transition-opacity duration-500 ${
          isActive ? "opacity-100" : "opacity-0"
        }`}
        style={{
          background: "linear-gradient(180deg, #1C1C1E 0%, #000000 100%)",
          fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Display", sans-serif',
        }}
      >
        {callEnded && (
          <div className="absolute inset-0 flex items-center justify-center bg-black/80 z-50">
            <div className="text-center">
              <p
                className="text-white"
                style={{
                  fontSize: "20px",
                  fontWeight: 400,
                }}
              >
                Ligação Encerrada
              </p>
              <p
                className="text-[#A0A0A0] mt-2"
                style={{
                  fontSize: "16px",
                  fontWeight: 300,
                }}
              >
                {formatTime(callDuration)}
              </p>
            </div>
          </div>
        )}
        <div
          className="flex flex-col items-center justify-center h-full pt-16"
          style={{ paddingBottom: "calc(34px + env(safe-area-inset-bottom, 0px))" }}
        >
          <div className="flex flex-col items-center gap-3">
            <div
              className="rounded-full bg-[#48484A] flex items-center justify-center overflow-hidden"
              style={{ width: "120px", height: "120px" }}
            >
              <Image src="/images/logo-mp.png" alt="MP Logo" width={120} height={120} className="object-cover" />
            </div>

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

            <p
              style={{
                fontSize: "16px",
                fontWeight: 400,
                color: "#A0A0A0",
              }}
            >
              mobile
            </p>

            <div
              className="text-white mt-4"
              style={{
                fontSize: "20px",
                fontWeight: 300,
                fontVariantNumeric: "tabular-nums",
              }}
            >
              {formatTime(callDuration)}
            </div>
          </div>

          <div className="flex flex-col items-center gap-4 w-full px-6 mt-12">
            <div className="grid grid-cols-3 gap-6 w-full max-w-[320px]">
              <button
                className="flex flex-col items-center gap-2 active:scale-95 hover:scale-105 transition-transform duration-200"
                style={{ minWidth: "44px", minHeight: "44px" }}
              >
                <div
                  className="rounded-full flex items-center justify-center"
                  style={{
                    width: "60px",
                    height: "60px",
                    backgroundColor: "#48484A",
                  }}
                >
                  <MicOff size={26} color="#FFFFFF" />
                </div>
                <span className="text-white text-xs">mute</span>
              </button>

              <button
                className="flex flex-col items-center gap-2 active:scale-95 hover:scale-105 transition-transform duration-200"
                style={{ minWidth: "44px", minHeight: "44px" }}
              >
                <div
                  className="rounded-full flex items-center justify-center"
                  style={{
                    width: "60px",
                    height: "60px",
                    backgroundColor: "#48484A",
                  }}
                >
                  <Grid3x3 size={26} color="#FFFFFF" />
                </div>
                <span className="text-white text-xs">keypad</span>
              </button>

              <button
                className="flex flex-col items-center gap-2 active:scale-95 hover:scale-105 transition-transform duration-200"
                style={{ minWidth: "44px", minHeight: "44px" }}
              >
                <div
                  className="rounded-full flex items-center justify-center"
                  style={{
                    width: "60px",
                    height: "60px",
                    backgroundColor: "#48484A",
                  }}
                >
                  <Volume2 size={26} color="#FFFFFF" />
                </div>
                <span className="text-white text-xs">speaker</span>
              </button>
            </div>

            <div className="grid grid-cols-3 gap-6 w-full max-w-[320px]">
              <button
                className="flex flex-col items-center gap-2 active:scale-95 hover:scale-105 transition-transform duration-200"
                style={{ minWidth: "44px", minHeight: "44px" }}
              >
                <div
                  className="rounded-full flex items-center justify-center"
                  style={{
                    width: "60px",
                    height: "60px",
                    backgroundColor: "#48484A",
                  }}
                >
                  <Plus size={26} color="#FFFFFF" />
                </div>
                <span className="text-white text-xs">add call</span>
              </button>

              <button
                className="flex flex-col items-center gap-2 active:scale-95 hover:scale-105 transition-transform duration-200"
                style={{ minWidth: "44px", minHeight: "44px" }}
              >
                <div
                  className="rounded-full flex items-center justify-center"
                  style={{
                    width: "60px",
                    height: "60px",
                    backgroundColor: "#48484A",
                  }}
                >
                  <Video size={26} color="#FFFFFF" />
                </div>
                <span className="text-white text-xs">FaceTime</span>
              </button>

              <button
                className="flex flex-col items-center gap-2 active:scale-95 hover:scale-105 transition-transform duration-200"
                style={{ minWidth: "44px", minHeight: "44px" }}
              >
                <div
                  className="rounded-full flex items-center justify-center"
                  style={{
                    width: "60px",
                    height: "60px",
                    backgroundColor: "#48484A",
                  }}
                >
                  <Users size={26} color="#FFFFFF" />
                </div>
                <span className="text-white text-xs">contacts</span>
              </button>
            </div>

            <button
              onClick={handleHangup}
              className="flex flex-col items-center gap-2 active:scale-95 hover:scale-105 transition-transform duration-200 mt-2"
              style={{ minWidth: "44px", minHeight: "44px" }}
              aria-label="Hang up"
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
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
