"use client"

import { useEffect } from "react"
import { useRouter } from "next/navigation"

export default function Home() {
  const router = useRouter()

  useEffect(() => {
    router.push("/incoming-call")
  }, [router])

  return (
    <div className="min-h-screen w-full bg-black flex items-center justify-center">
      <div className="text-white text-lg">Carregando...</div>
    </div>
  )
}
