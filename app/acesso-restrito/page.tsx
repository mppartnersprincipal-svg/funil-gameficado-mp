"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Copy, Check } from "lucide-react"

export default function AcessoRestrito() {
  const router = useRouter()
  const [copied, setCopied] = useState(false)
  const password = "METAMORFOSE2025"
  const [inputPassword, setInputPassword] = useState("")

  const handleCopy = () => {
    navigator.clipboard.writeText(password)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const handleAccess = () => {
    router.push("/iniciando-hack")
  }

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-[#00ff88] flex items-center justify-center p-4 font-mono">
      <div className="w-full max-w-md space-y-8">
        {/* Lock Icon */}
        <div className="flex justify-center">
          <div className="w-20 h-20 rounded-2xl border-4 border-[#00ff88] flex items-center justify-center">
            <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2.5}
                d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
              />
            </svg>
          </div>
        </div>

        {/* Title */}
        <div className="text-center space-y-2">
          <h1 className="text-2xl font-bold tracking-wider">ACESSO RESTRITO</h1>
          <p className="text-[#00ff8866] text-sm tracking-wide">Sistema de Verificação V2.0</p>
        </div>

        {/* Password Input (Display) */}
        <div className="space-y-2">
          <label className="text-xs tracking-wider text-[#00ff88cc]">SENHA DE ACESSO:</label>
          <div className="relative">
            <input
              type="text"
              value={password}
              readOnly
              className="w-full bg-[#0f1f1a] border-2 border-[#00ff88] rounded-lg px-4 py-4 text-center text-2xl tracking-[0.3em] font-bold text-[#00ff88] focus:outline-none focus:ring-2 focus:ring-[#00ff88] focus:ring-opacity-50"
            />
            <button
              onClick={handleCopy}
              className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 border-2 border-[#00ff88] rounded-lg flex items-center justify-center hover:bg-[#00ff8822] transition-colors"
            >
              {copied ? <Check className="w-5 h-5" /> : <Copy className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Password Input (Enter) */}
        <div className="space-y-2">
          <label className="text-xs tracking-wider text-[#00ff88cc]">DIGITE A SENHA:</label>
          <input
            type="text"
            value={inputPassword}
            onChange={(e) => setInputPassword(e.target.value)}
            placeholder=""
            className="w-full bg-[#0f1f1a] border-2 border-[#00ff88] rounded-lg px-4 py-4 text-center text-2xl tracking-[0.3em] font-bold text-[#00ff88] focus:outline-none focus:ring-2 focus:ring-[#00ff88] focus:ring-opacity-50"
          />
        </div>

        {/* Access Button */}
        <button
          onClick={handleAccess}
          className="w-full bg-[#00ff88] text-black font-bold py-4 px-6 rounded-lg text-base tracking-wider hover:bg-[#00dd77] transition-colors uppercase"
        >
          ACESSAR SISTEMA
        </button>

        {/* Footer */}
        <div className="text-center text-xs tracking-wider text-[#00ff8866]">
          <span className="inline-block bg-[#00ff8822] px-2 py-1 rounded">[███]</span> PROTOCOLO ATIVA EM{" "}
          <span className="inline-block bg-[#00ff8822] px-2 py-1 rounded">[████]</span>
        </div>
      </div>
    </div>
  )
}
