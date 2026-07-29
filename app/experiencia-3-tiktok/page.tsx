"use client"

import { useState, useEffect, useRef } from "react"
import { useRouter } from "next/navigation"
import { motion, useAnimation, type PanInfo } from "framer-motion"
import { Heart, MessageCircle, Share, Plus, Music, Home, Compass, User, Search, X } from "lucide-react"

interface Video {
  id: number
  screenText: string
  caption: string
  music: string
  likes: number
  comments: number
  isLiked: boolean
  videoSrc?: string
}

export default function TikTokExperience() {
  const router = useRouter()
  const controls = useAnimation()

  const videoRef = useRef<HTMLVideoElement>(null)
  const [currentVideoIndex, setCurrentVideoIndex] = useState(0)
  const [isProfileOpen, setIsProfileOpen] = useState(false)
  const [isExiting, setIsExiting] = useState(false)
  const [progress, setProgress] = useState(0)

  const [videos, setVideos] = useState<Video[]>([
    {
      id: 1,
      screenText: "Você viu um anúncio?",
      caption:
        "Se você viu um anúncio pra chegar aqui, você ainda tá no jogo errado. Os que crescem de verdade não dependem de clique. Veja o próximo vídeo.",
      music: "Original Audio · MP Assessoria",
      likes: 847,
      comments: 103,
      isLiked: false,
      videoSrc: "/images/snapinsta.mp4",
    },
    {
      id: 2,
      screenText: "Não tem campanha aqui.",
      caption:
        "Esse perfil não roda ads. Não faz campanha. Não compra tráfego. E mesmo assim, você tá aqui. Como? Porque o sistema é outro. Continue assistindo.",
      music: "Original Audio · MP Assessoria",
      likes: 1204,
      comments: 256,
      isLiked: false,
    },
    {
      id: 3,
      screenText: "ISSO É PROCESSO.",
      caption:
        "Enquanto você queima dinheiro tentando aparecer, quem entende o jogo constrói sistema. Quer ver como isso funciona de verdade? Toque no perfil.",
      music: "Original Audio · MP Assessoria",
      likes: 2103,
      comments: 478,
      isLiked: false,
    },
  ])

  // Control video playback based on current index
  useEffect(() => {
    if (videoRef.current) {
      if (currentVideoIndex === 0) {
        videoRef.current.currentTime = 0
        videoRef.current.play().catch(() => {})
      } else {
        videoRef.current.pause()
      }
    }
  }, [currentVideoIndex])

  // Progress bar animation
  useEffect(() => {
    setProgress(0)

    // If first video (has real video), sync progress with video duration
    if (currentVideoIndex === 0 && videoRef.current) {
      const video = videoRef.current
      const handleTimeUpdate = () => {
        if (video.duration) {
          setProgress((video.currentTime / video.duration) * 100)
        }
      }
      video.addEventListener("timeupdate", handleTimeUpdate)
      return () => video.removeEventListener("timeupdate", handleTimeUpdate)
    }

    // For non-video slides, use timer-based progress (10 seconds)
    const duration = 10000
    const interval = 50
    const increment = (interval / duration) * 100

    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          if (currentVideoIndex < videos.length - 1) {
            setCurrentVideoIndex(currentVideoIndex + 1)
          }
          return 0
        }
        return prev + increment
      })
    }, interval)

    return () => clearInterval(timer)
  }, [currentVideoIndex])

  const handleLike = (videoIndex: number) => {
    // Haptic feedback
    if (typeof window !== "undefined" && "vibrate" in navigator) {
      navigator.vibrate(50)
    }

    setVideos((prev) =>
      prev.map((video, index) =>
        index === videoIndex
          ? {
              ...video,
              isLiked: !video.isLiked,
              likes: video.isLiked ? video.likes - 1 : video.likes + 1,
            }
          : video,
      ),
    )
  }

  const handleDragEnd = (event: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    const threshold = 50

    if (info.offset.y < -threshold && currentVideoIndex < videos.length - 1) {
      // Swipe up - next video
      setCurrentVideoIndex(currentVideoIndex + 1)
    } else if (info.offset.y > threshold && currentVideoIndex > 0) {
      // Swipe down - previous video
      setCurrentVideoIndex(currentVideoIndex - 1)
    }

    // Special: strong swipe up on video 3 goes to sales
    if (info.offset.y < -100 && currentVideoIndex === 2 && info.velocity.y < -500) {
      handleGoToSales()
    }
  }

  const handleGoToSales = () => {
    // Haptic feedback
    if (typeof window !== "undefined" && "vibrate" in navigator) {
      navigator.vibrate(50)
    }

    setIsExiting(true)
    setTimeout(() => {
      router.push("/sales")
    }, 500)
  }

  const currentVideo = videos[currentVideoIndex]

  return (
    <div className="relative flex min-h-screen w-full items-center justify-center bg-black">
      {/* Device frame container - centered on desktop */}
      <div
        className={`relative mx-auto h-screen w-full max-w-[430px] overflow-hidden bg-black transition-all duration-500 ${
          isExiting ? "scale-[0.98] opacity-0" : "scale-100 opacity-100"
        }`}
      >
        {/* Video element - rendered outside motion.div to avoid drag conflicts */}
        <video
          ref={videoRef}
          src="/images/snapinsta.mp4"
          className="absolute inset-0 z-0 h-full w-full object-cover"
          style={{ display: currentVideoIndex === 0 ? "block" : "none" }}
          playsInline
          muted
          autoPlay
          preload="auto"
          onEnded={() => {
            if (currentVideoIndex < videos.length - 1) {
              setCurrentVideoIndex(currentVideoIndex + 1)
            }
          }}
        />

        {/* Gradient fallback for non-video slides */}
        {currentVideoIndex !== 0 && (
          <div className="absolute inset-0 z-0 bg-gradient-to-br from-gray-900 via-gray-800 to-black" />
        )}

        {/* Top Bar */}
        <div className="absolute left-0 right-0 top-0 z-30 flex h-[60px] items-center justify-between px-4 pt-safe">
          <div className="flex items-center gap-6">
            <button className="text-base font-normal text-white/60">Seguindo</button>
            <button className="text-base font-semibold text-white">Pra você</button>
          </div>
          <button className="text-white">
            <Search size={24} />
          </button>
        </div>

        {/* Progress Bar */}
        <div className="absolute left-0 right-0 top-[60px] z-30 flex gap-1 px-2 pt-safe">
          {videos.map((_, index) => (
            <div key={index} className="h-[2px] flex-1 overflow-hidden rounded-full bg-white/30">
              <div
                className="h-full bg-white transition-all duration-100"
                style={{
                  width: index < currentVideoIndex ? "100%" : index === currentVideoIndex ? `${progress}%` : "0%",
                }}
              />
            </div>
          ))}
        </div>

        {/* Video Layer - Swipeable */}
        <motion.div
          drag="y"
          dragConstraints={{ top: 0, bottom: 0 }}
          dragElastic={0.2}
          onDragEnd={handleDragEnd}
          className="relative z-10 h-full w-full"
        >
          {/* Screen Text (large centered text) - hidden when video is playing */}
          {currentVideoIndex !== 0 && (
            <div className="absolute inset-0 flex items-center justify-center px-8">
              <motion.h1
                key={currentVideo.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="break-words text-center font-['SF_Pro_Display',-apple-system,sans-serif] text-4xl font-bold leading-tight text-white"
                style={{ hyphens: "auto" }}
              >
                {currentVideo.screenText}
              </motion.h1>
            </div>
          )}

          {/* Bottom gradient overlay */}
          <div className="absolute bottom-0 left-0 right-0 h-[300px] bg-gradient-to-t from-black/80 via-black/40 to-transparent" />

          {/* Info Overlay (Username, Caption, Music) */}
          <div className="absolute bottom-[80px] left-0 right-0 z-20 w-[70%] px-4 pb-safe">
            <motion.div
              key={currentVideo.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
            >
              <button
                onClick={() => setIsProfileOpen(true)}
                className="mb-2 font-['SF_Pro_Display',-apple-system,sans-serif] text-[15px] font-semibold text-white"
              >
                @mp.processo
              </button>
              <p className="mb-3 line-clamp-3 break-words font-['SF_Pro_Display',-apple-system,sans-serif] text-[14px] font-normal leading-[1.4] text-white">
                {currentVideo.caption}
              </p>
              <div className="flex items-center gap-2">
                <Music size={14} className="text-[#E0E0E0]" />
                <p className="font-['SF_Pro_Display',-apple-system,sans-serif] text-[13px] font-normal text-[#E0E0E0]">
                  {currentVideo.music}
                </p>
              </div>
            </motion.div>
          </div>
        </motion.div>

        {/* Sidebar (Right) */}
        <div className="absolute bottom-[140px] right-4 z-20 flex flex-col items-center gap-5 pb-safe">
          {/* Avatar + Follow Button */}
          <div className="relative">
            <button
              onClick={() => setIsProfileOpen(true)}
              className="h-12 w-12 overflow-hidden rounded-full border-2 border-white bg-white"
            >
              <img src="/images/logo-mp.png" alt="MP" className="h-full w-full object-cover" />
            </button>
            <button className="absolute -bottom-2 left-1/2 flex h-6 w-6 -translate-x-1/2 items-center justify-center rounded-full bg-[#FE2C55]">
              <Plus size={16} className="text-white" strokeWidth={3} />
            </button>
          </div>

          {/* Like */}
          <button onClick={() => handleLike(currentVideoIndex)} className="flex flex-col items-center gap-1">
            <Heart
              size={32}
              className={`transition-colors ${currentVideo.isLiked ? "fill-[#FF0050] text-[#FF0050]" : "text-white"}`}
              strokeWidth={1.5}
            />
            <span className="font-['SF_Pro_Display',-apple-system,sans-serif] text-[13px] font-semibold text-white">
              {currentVideo.likes}
            </span>
          </button>

          {/* Comment */}
          <button className="flex flex-col items-center gap-1">
            <MessageCircle size={32} className="text-white" strokeWidth={1.5} />
            <span className="font-['SF_Pro_Display',-apple-system,sans-serif] text-[13px] font-semibold text-white">
              {currentVideo.comments}
            </span>
          </button>

          {/* Share */}
          <button className="flex flex-col items-center gap-1">
            <Share size={32} className="text-white" strokeWidth={1.5} />
          </button>

          {/* Music Disc (rotating) */}
          <div className="mt-2 h-10 w-10 overflow-hidden rounded-full bg-gradient-to-br from-purple-500 to-pink-500 animate-spin">
            <div className="flex h-full w-full items-center justify-center" style={{ animationDuration: "3s" }}>
              <Music size={20} className="text-white" />
            </div>
          </div>
        </div>

        {/* Bottom Navigation */}
        <div className="absolute bottom-0 left-0 right-0 z-30 flex h-[60px] items-center justify-around border-t border-white/10 bg-black pb-safe">
          <button className="flex flex-col items-center">
            <Home size={24} className="text-white" fill="white" />
          </button>
          <button className="flex flex-col items-center">
            <Compass size={24} className="text-white/60" />
          </button>
          <button className="flex flex-col items-center">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-white">
              <Plus size={20} className="text-black" strokeWidth={3} />
            </div>
          </button>
          <button className="flex flex-col items-center">
            <MessageCircle size={24} className="text-white/60" />
          </button>
          <button className="flex flex-col items-center">
            <div className="h-6 w-6 overflow-hidden rounded-full bg-gray-600">
              <User size={16} className="text-white" />
            </div>
          </button>
        </div>

        {/* Profile Overlay Modal */}
        {isProfileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 z-40 bg-black/90"
            onClick={() => setIsProfileOpen(false)}
          >
            <motion.div
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{ type: "spring", damping: 30, stiffness: 300 }}
              className="absolute bottom-0 left-0 right-0 max-h-[80vh] overflow-y-auto rounded-t-3xl bg-[#121212] pb-safe"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close Button */}
              <button
                onClick={() => setIsProfileOpen(false)}
                className="absolute right-4 top-4 z-10 rounded-full bg-white/10 p-2"
              >
                <X size={24} className="text-white" />
              </button>

              <div className="px-6 pb-8 pt-12">
                {/* Profile Avatar */}
                <div className="mb-4 flex justify-center">
                  <div className="h-24 w-24 overflow-hidden rounded-full bg-white">
                    <img src="/images/logo-mp.png" alt="MP" className="h-full w-full object-cover" />
                  </div>
                </div>

                {/* Username */}
                <h2 className="mb-1 text-center font-['SF_Pro_Display',-apple-system,sans-serif] text-xl font-bold text-white">
                  MP Assessoria
                </h2>
                <p className="mb-4 text-center font-['SF_Pro_Display',-apple-system,sans-serif] text-sm text-[#E0E0E0]">
                  @mp.processo
                </p>

                {/* Private Badge */}
                <div className="mb-4 flex justify-center">
                  <span className="rounded-full bg-white/10 px-3 py-1 text-xs text-[#E0E0E0]">
                    Perfil Privado • Não Listado
                  </span>
                </div>

                {/* Bio */}
                <p className="mb-6 text-center font-['SF_Pro_Display',-apple-system,sans-serif] text-base leading-relaxed text-white">
                  Crescimento não vem de lead.
                  <br />
                  Vem de processo.
                </p>

                {/* Stats */}
                <div className="mb-6 flex justify-center gap-8">
                  <div className="text-center">
                    <p className="text-sm text-[#E0E0E0]">Seguidores</p>
                    <p className="font-semibold text-white">Oculto</p>
                  </div>
                  <div className="text-center">
                    <p className="text-sm text-[#E0E0E0]">Curtidas</p>
                    <p className="font-semibold text-white">Oculto</p>
                  </div>
                </div>

                {/* CTA Button */}
                <button
                  onClick={handleGoToSales}
                  className="w-full rounded-lg bg-[#FE2C55] py-4 font-['SF_Pro_Display',-apple-system,sans-serif] text-base font-semibold text-white transition-opacity active:opacity-80"
                >
                  Entenda o sistema completo
                </button>

                {/* Link na bio */}
                <button
                  onClick={handleGoToSales}
                  className="mt-3 w-full rounded-lg border border-white/20 py-3 font-['SF_Pro_Display',-apple-system,sans-serif] text-sm font-medium text-white transition-opacity active:opacity-80"
                >
                  Link na bio
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </div>
    </div>
  )
}
