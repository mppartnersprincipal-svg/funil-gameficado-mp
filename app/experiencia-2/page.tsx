"use client"

import { useState, useEffect, useRef } from "react"
import { useRouter } from "next/navigation"
import { ChevronLeft, Phone, Video, Plus, Mic } from "lucide-react"
import Image from "next/image"

type Sender = "mp" | "user"
type ReadState = "delivered" | "read"

interface Message {
  id: number
  text: string
  sender: Sender
  timestamp: string
  readState?: ReadState
}

type Choice = "falta de lead" | "falta de processo" | "falta de clareza" | null

export default function ExperienciaDois() {
  const router = useRouter()
  const chatRef = useRef<HTMLDivElement>(null)
  const hasRunRef = useRef(false)
  const [currentTime, setCurrentTime] = useState("")

  const [messages, setMessages] = useState<Message[]>([])
  const [isTyping, setIsTyping] = useState(false)
  const [headerStatus, setHeaderStatus] = useState<"Online" | "Digitando…">("Online")
  const [showChoices, setShowChoices] = useState(false)
  const [choice, setChoice] = useState<Choice>(null)
  const [showFinalButton, setShowFinalButton] = useState(false)

  // Update time every second
  useEffect(() => {
    const updateTime = () => {
      const now = new Date()
      setCurrentTime(now.toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" }))
    }
    updateTime()
    const interval = setInterval(updateTime, 1000)
    return () => clearInterval(interval)
  }, [])

  // Auto-scroll when messages change
  useEffect(() => {
    chatRef.current?.scrollTo({
      top: chatRef.current.scrollHeight,
      behavior: "smooth",
    })
  }, [messages, isTyping])

  const nowTime = () => new Date().toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" })

  const sleep = (ms: number) => new Promise<void>((r) => setTimeout(r, ms))

  const addMessage = (text: string, sender: Sender, readState?: ReadState) => {
    const msg: Message = {
      id: Date.now() + Math.random(),
      text,
      sender,
      timestamp: nowTime(),
      readState,
    }
    setMessages((prev) => [...prev, msg])
  }

  // Main conversation sequence
  useEffect(() => {
    // Guard: React StrictMode monta o componente 2x em dev,
    // o que duplicava todas as mensagens do roteiro
    if (hasRunRef.current) return
    hasRunRef.current = true

    const run = async () => {
      await sleep(1000)
      addMessage("chegou até aqui.", "mp", "delivered")

      await sleep(1500)
      addMessage("isso já diz alguma coisa.", "mp", "delivered")

      await sleep(1000)
      addMessage("vou ser rápido.", "mp", "delivered")

      await sleep(2000)
      addMessage("quase ninguém passa da ligação.", "mp", "delivered")

      // MSG 5 with typing status
      setIsTyping(true)
      setHeaderStatus("Digitando…")
      await sleep(3000)
      setIsTyping(false)
      setHeaderStatus("Online")
      addMessage("então preciso saber uma coisa antes de liberar o acesso.", "mp", "delivered")

      await sleep(1000)
      addMessage("na sua opinião…", "mp", "delivered")

      await sleep(600)
      addMessage("o que mais trava seu crescimento hoje?", "mp", "read") // blue checks

      await sleep(300)
      setShowChoices(true)
    }

    run()
  }, [])

  // Handle choice selection
  const handleChoose = async (value: Exclude<Choice, null>) => {
    if (choice) return
    setChoice(value)
    setShowChoices(false)

    // User message (green bubble)
    addMessage(value, "user")

    // Branch 1: falta de lead
    if (value === "falta de lead") {
      await sleep(1000)
      addMessage("entendo.", "mp", "delivered")

      await sleep(1500)
      addMessage("mas isso mostra exatamente o problema.", "mp", "delivered")

      await sleep(1000)
      addMessage("quem acha que é lead…\n…ainda tá jogando o jogo errado.", "mp", "delivered")
    }

    // Branch 2: falta de processo
    if (value === "falta de processo") {
      await sleep(1000)
      addMessage("boa.", "mp", "delivered")

      await sleep(1500)
      addMessage("pouca gente chega nesse ponto.", "mp", "delivered")
    }

    // Branch 3: falta de clareza
    if (value === "falta de clareza") {
      await sleep(1000)
      addMessage("exato.", "mp", "delivered")

      await sleep(1500)
      addMessage("sem clareza, qualquer tráfego vira desperdício.", "mp", "delivered")
    }

    // LIBERAÇÃO SIMBÓLICA (for all branches)
    await sleep(1000)
    addMessage("acesso liberado.", "mp", "delivered")

    await sleep(1000)
    addMessage("isso aqui não vira anúncio.", "mp", "delivered")

    await sleep(1500)
    addMessage("são provas reais.", "mp", "delivered")

    await sleep(600)
    addMessage("assiste com atenção.", "mp", "delivered")

    await sleep(1000)
    setShowFinalButton(true)
  }

  const handleOpenTikTok = () => {
    router.push("/experiencia-3-tiktok")
  }

  return (
    <div
      className="min-h-screen w-full overflow-x-hidden bg-[#000000] flex items-center justify-center"
      style={{ fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Display", "Helvetica Neue", sans-serif' }}
    >
      {/* iPhone Frame */}
      <div className="relative w-full h-screen max-w-[430px] bg-white flex flex-col">
        {/* iOS Status Bar */}
        <div
          className="flex items-center justify-between px-6 text-white text-[15px] font-semibold"
          style={{
            height: "44px",
            paddingTop: "env(safe-area-inset-top, 0px)",
            backgroundColor: "#075E54",
          }}
        >
          <span>{currentTime}</span>
          <div className="flex items-center gap-1">
            <div className="flex gap-[2px]">
              <div className="w-[3px] h-[10px] bg-white rounded-sm"></div>
              <div className="w-[3px] h-[13px] bg-white rounded-sm"></div>
              <div className="w-[3px] h-[16px] bg-white rounded-sm"></div>
              <div className="w-[3px] h-[19px] bg-white rounded-sm"></div>
            </div>
            <svg width="24" height="12" viewBox="0 0 24 12" fill="none">
              <rect x="2" y="2" width="18" height="8" rx="2" stroke="white" strokeWidth="1.5" fill="none" />
              <rect x="4" y="4" width="12" height="4" rx="1" fill="white" />
              <rect x="21" y="4" width="1.5" height="4" rx="0.75" fill="white" />
            </svg>
          </div>
        </div>

        {/* WhatsApp Header */}
        <div
          className="flex items-center justify-between px-4 py-2 text-white"
          style={{
            backgroundColor: "#075E54",
            height: "60px",
          }}
        >
          <div className="flex items-center gap-3 flex-1">
            <button className="hover:opacity-80">
              <ChevronLeft size={24} strokeWidth={2.5} />
            </button>

            {/* Avatar with MP Logo */}
            <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center overflow-hidden">
              <Image src="/images/logo-mp.png" alt="MP" width={40} height={40} className="object-cover" />
            </div>

            {/* Name and Status */}
            <div className="flex-1">
              <div style={{ fontSize: "17px", fontWeight: 600, letterSpacing: "-0.2px" }}>{"MP Assessoria"}</div>
              <div
                style={{
                  fontSize: "13px",
                  fontWeight: 400,
                  color: "rgba(255, 255, 255, 0.85)",
                }}
              >
                {headerStatus}
              </div>
            </div>
          </div>

          {/* Right Icons */}
          <div className="flex items-center gap-5">
            <button className="hover:opacity-80">
              <Video size={22} strokeWidth={2} />
            </button>
            <button className="hover:opacity-80">
              <Phone size={20} strokeWidth={2} />
            </button>
          </div>
        </div>

        {/* Chat Area */}
        <div
          ref={chatRef}
          className="flex-1 overflow-y-auto px-4 py-3"
          style={{
            backgroundColor: "#E5DDD5",
            backgroundImage:
              "url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZGVmcz48cGF0dGVybiBpZD0icGF0dGVybiIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSIgd2lkdGg9IjEwMCIgaGVpZ2h0PSIxMDAiPjxwYXRoIGQ9Ik0wIDBoMTAwdjEwMEgweiIgZmlsbD0iI2U1ZGRkNSIvPjwvcGF0dGVybj48L2RlZnM+PHJlY3Qgd2lkdGg9IjEwMCUiIGhlaWdodD0iMTAwJSIgZmlsbD0idXJsKCNwYXR0ZXJuKSIvPjwvc3ZnPg==')",
          }}
        >
          <div className="flex flex-col gap-2">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex ${msg.sender === "user" ? "justify-end" : "justify-start"} animate-in fade-in slide-in-from-bottom-2 duration-200`}
              >
                <div
                  className="max-w-[75%] break-words rounded-lg px-3 py-2 relative shadow-sm"
                  style={{
                    backgroundColor: msg.sender === "user" ? "#DCF8C6" : "#FFFFFF",
                    fontSize: "15px",
                    fontWeight: 400,
                    lineHeight: 1.4,
                    borderRadius: "7.5px",
                  }}
                >
                  <div className="break-words whitespace-pre-wrap">{msg.text}</div>
                  <div className="flex items-center justify-end gap-1 mt-1">
                    <span style={{ fontSize: "11px", color: "#667781", fontWeight: 400 }}>{msg.timestamp}</span>
                    {msg.sender === "mp" && msg.readState && (
                      <span className="flex items-center ml-1">
                        {msg.readState === "delivered" && (
                          <span style={{ color: "#667781", fontSize: "16px", lineHeight: 1 }}>✓✓</span>
                        )}
                        {msg.readState === "read" && (
                          <span style={{ color: "#4FC3F7", fontSize: "16px", lineHeight: 1 }}>✓✓</span>
                        )}
                      </span>
                    )}
                  </div>
                </div>
              </div>
            ))}

            {/* Typing Indicator */}
            {isTyping && (
              <div className="flex justify-start animate-in fade-in duration-200">
                <div
                  className="rounded-lg px-4 py-3 shadow-sm"
                  style={{
                    backgroundColor: "#FFFFFF",
                    borderRadius: "7.5px",
                  }}
                >
                  <div className="flex gap-1">
                    <div
                      className="w-2 h-2 rounded-full bg-gray-400 animate-bounce"
                      style={{ animationDelay: "0ms", animationDuration: "1s" }}
                    ></div>
                    <div
                      className="w-2 h-2 rounded-full bg-gray-400 animate-bounce"
                      style={{ animationDelay: "150ms", animationDuration: "1s" }}
                    ></div>
                    <div
                      className="w-2 h-2 rounded-full bg-gray-400 animate-bounce"
                      style={{ animationDelay: "300ms", animationDuration: "1s" }}
                    ></div>
                  </div>
                </div>
              </div>
            )}

            {/* Choice Buttons */}
            {showChoices && (
              <div className="flex flex-col gap-2 mt-2 animate-in fade-in slide-in-from-bottom-4 duration-300">
                <button
                  onClick={() => handleChoose("falta de lead")}
                  className="bg-white text-[#075E54] border-2 border-[#075E54] rounded-full px-5 py-3 font-medium hover:bg-[#075E54] hover:text-white active:scale-95 transition-all shadow-sm"
                  style={{ fontSize: "15px" }}
                >
                  falta de lead
                </button>
                <button
                  onClick={() => handleChoose("falta de processo")}
                  className="bg-white text-[#075E54] border-2 border-[#075E54] rounded-full px-5 py-3 font-medium hover:bg-[#075E54] hover:text-white active:scale-95 transition-all shadow-sm"
                  style={{ fontSize: "15px" }}
                >
                  falta de processo
                </button>
                <button
                  onClick={() => handleChoose("falta de clareza")}
                  className="bg-white text-[#075E54] border-2 border-[#075E54] rounded-full px-5 py-3 font-medium hover:bg-[#075E54] hover:text-white active:scale-95 transition-all shadow-sm"
                  style={{ fontSize: "15px" }}
                >
                  falta de clareza
                </button>
              </div>
            )}

            {/* Final Button */}
            {showFinalButton && (
              <div className="flex justify-center mt-4 animate-in fade-in duration-500">
                <button
                  onClick={handleOpenTikTok}
                  className="bg-[#075E54] text-white rounded-full px-8 py-3 font-semibold hover:bg-[#064d44] active:scale-95 transition-all shadow-lg"
                  style={{
                    minHeight: "48px",
                    fontSize: "16px",
                  }}
                >
                  Abrir TikTok
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Input Composer */}
        <div
          className="flex items-center gap-2 px-3 py-2"
          style={{
            backgroundColor: "#F0F0F0",
            minHeight: "60px",
            paddingBottom: "calc(8px + env(safe-area-inset-bottom, 0px))",
          }}
        >
          <button className="text-[#51585C] hover:text-gray-800">
            <Plus size={24} />
          </button>

          <input
            type="text"
            placeholder="Mensagem"
            disabled
            className="flex-1 bg-white rounded-full px-4 py-2 outline-none border-none text-[15px] text-gray-400"
          />

          <button className="text-[#51585C]">
            <Mic size={24} />
          </button>
        </div>
      </div>
    </div>
  )
}
