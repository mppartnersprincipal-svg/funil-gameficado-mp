"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { Check, Loader2 } from "lucide-react"

export default function IniciandoHack() {
  const router = useRouter()
  const [currentStep, setCurrentStep] = useState(0)
  const [progress, setProgress] = useState(0)

  const steps = [
    "Conectando ao servidor privado...",
    "Descriptografando conteúdo...",
    "Verificando credenciais...",
    "Desbloqueando vídeos secretos...",
    "Carregando protocolo...",
    "Acesso liberado!",
  ]

  useEffect(() => {
    // Progress each step every 800ms
    const stepInterval = setInterval(() => {
      setCurrentStep((prev) => {
        if (prev < steps.length - 1) {
          return prev + 1
        }
        return prev
      })
    }, 800)

    // Update progress bar smoothly
    const progressInterval = setInterval(() => {
      setProgress((prev) => {
        if (prev < 100) {
          return prev + 2
        }
        return prev
      })
    }, 80)

    // Redirect to TikTok after all steps complete
    const redirectTimeout = setTimeout(() => {
      router.push("/experiencia-3-tiktok")
    }, 5000)

    return () => {
      clearInterval(stepInterval)
      clearInterval(progressInterval)
      clearTimeout(redirectTimeout)
    }
  }, [router])

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-[#00ff88] flex items-center justify-center p-4 font-mono">
      <div className="w-full max-w-md space-y-8">
        {/* Terminal Icon */}
        <div className="flex justify-center">
          <div className="text-6xl text-[#00ff88]">
            <svg className="w-16 h-16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M8 9l3 3-3 3m5 0h3M5 20h14a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
              />
            </svg>
          </div>
        </div>

        {/* Title */}
        <div className="text-center">
          <h1 className="text-2xl font-bold tracking-wider">INICIANDO HACK</h1>
        </div>

        {/* Steps */}
        <div className="space-y-4">
          {steps.map((step, index) => (
            <div
              key={index}
              className={`border-2 rounded-lg p-4 flex items-center gap-3 transition-all duration-300 ${
                index < currentStep
                  ? "border-[#00ff88] bg-[#00ff8811]"
                  : index === currentStep
                    ? "border-[#00ff88] bg-[#00ff8822]"
                    : "border-[#00ff8833] bg-transparent"
              }`}
            >
              {index < currentStep ? (
                <Check className="w-5 h-5 text-[#00ff88] flex-shrink-0" />
              ) : index === currentStep ? (
                <Loader2 className="w-5 h-5 text-[#00ff88] flex-shrink-0 animate-spin" />
              ) : (
                <div className="w-5 h-5 rounded-full border-2 border-[#00ff8833] flex-shrink-0" />
              )}
              <span className={`text-sm tracking-wide ${index <= currentStep ? "text-[#00ff88]" : "text-[#00ff8866]"}`}>
                {step}
              </span>
            </div>
          ))}
        </div>

        {/* Progress Bar */}
        <div className="space-y-2">
          <div className="w-full h-2 bg-[#00ff8822] rounded-full overflow-hidden">
            <div
              className="h-full bg-[#00ff88] transition-all duration-300 ease-linear"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        {/* Footer */}
        <div className="text-center text-xs tracking-wider text-[#00ff8866]">
          <span className="inline-block bg-[#00ff8822] px-2 py-1 rounded">[███]</span> SISTEMA OPERACIONAL V2.0{" "}
          <span className="inline-block bg-[#00ff8822] px-2 py-1 rounded">[████]</span>
        </div>
      </div>
    </div>
  )
}
