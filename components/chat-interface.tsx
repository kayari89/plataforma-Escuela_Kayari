"use client"

import { useState, useRef, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Send, ArrowLeft } from "lucide-react"
import Link from "next/link"
import { 
  chatConfig, 
  emotionKeywords, 
  emotionResponses, 
  emotionLabels,
  topicKeywords,
  topicResponses
} from "@/lib/data"

interface Message {
  id: string
  role: "user" | "assistant"
  content: string
  emotion?: string
  topic?: string
  confidence?: number
}

// Detecta el tema principal del mensaje
function detectTopic(text: string): { topic: string; confidence: number } {
  const lowerText = text.toLowerCase()
  
  let maxMatches = 0
  let detectedTopic = ""
  
  for (const [topic, keywords] of Object.entries(topicKeywords)) {
    const matches = keywords.filter(keyword => lowerText.includes(keyword)).length
    if (matches > maxMatches) {
      maxMatches = matches
      detectedTopic = topic
    }
  }
  
  const confidence = maxMatches > 0 ? Math.min(50 + maxMatches * 25, 95) : 0
  
  return { topic: detectedTopic, confidence }
}

// Detecta la emoción del mensaje
function detectEmotion(text: string): { emotion: string; confidence: number } {
  const lowerText = text.toLowerCase()
  
  let maxMatches = 0
  let detectedEmotion = ""
  
  for (const [emotion, keywords] of Object.entries(emotionKeywords)) {
    const matches = keywords.filter(keyword => lowerText.includes(keyword)).length
    if (matches > maxMatches) {
      maxMatches = matches
      detectedEmotion = emotion
    }
  }
  
  const confidence = maxMatches > 0 ? Math.min(50 + maxMatches * 25, 95) : 0
  
  return { emotion: detectedEmotion, confidence }
}

// Genera respuesta basada en tema y/o emoción
function generateResponse(text: string): { 
  response: string
  emotion?: string
  topic?: string
  confidence: number 
} {
  const topicResult = detectTopic(text)
  const emotionResult = detectEmotion(text)
  
  // Si hay una emoción fuerte detectada, priorizar respuesta emocional
  if (emotionResult.confidence >= 50 && emotionResult.emotion) {
    return {
      response: emotionResponses[emotionResult.emotion],
      emotion: emotionResult.emotion,
      confidence: emotionResult.confidence
    }
  }
  
  // Si hay un tema detectado, usar respuesta del tema
  if (topicResult.confidence >= 50 && topicResult.topic) {
    const responses = topicResponses[topicResult.topic]
    const randomResponse = responses[Math.floor(Math.random() * responses.length)]
    return {
      response: randomResponse,
      topic: topicResult.topic,
      confidence: topicResult.confidence
    }
  }
  
  // Respuesta por defecto si no se detecta nada específico
  const defaultResponses = [
    "Gracias por compartir eso conmigo. En esta cocina, cada palabra tiene su tiempo.\n\nCuéntame más — ¿hay algo sobre cocina ancestral, fermentos, Ayurveda, nuestras salsas o la Escuela Virtual que te gustaría explorar?",
    "Te escucho. Aquí no hay prisa.\n\nPuedo acompañarte en temas de cocina ancestral colombiana, fermentos sagrados, los doshas ayurvédicos, nuestras experiencias gastronómicas o simplemente estar contigo. ¿Qué resuena contigo hoy?",
    "Cada conversación en esta cocina tiene su propósito. Estoy aquí para ti.\n\n¿Te gustaría que hablemos sobre los saberes ancestrales, las técnicas de fermentación, el equilibrio de los doshas, o algún otro tema que tengas en el corazón?"
  ]
  
  return {
    response: defaultResponses[Math.floor(Math.random() * defaultResponses.length)],
    confidence: 0
  }
}

const topicLabels: Record<string, string> = {
  fermentos: "Fermentos",
  doshas: "Ayurveda",
  salsas: "Salsas",
  escuela: "Escuela",
  experiencias: "Experiencias",
  ancestral: "Ancestral",
  recetas: "Recetas",
  cuantico: "Alquimia",
  bienestar: "Bienestar",
  fundadora: "Kayari",
  saludo: "Saludo",
  despedida: "Despedida",
  ayuda: "Ayuda",
}

export function ChatInterface() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "welcome",
      role: "assistant",
      content: chatConfig.welcomeMessage,
    },
  ])
  const [input, setInput] = useState("")
  const [isTyping, setIsTyping] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!input.trim()) return

    const userMessage: Message = {
      id: Date.now().toString(),
      role: "user",
      content: input.trim(),
    }

    setMessages((prev) => [...prev, userMessage])
    setInput("")
    setIsTyping(true)

    // Simular delay de escritura natural
    await new Promise((resolve) => setTimeout(resolve, 800 + Math.random() * 1200))

    const { response, emotion, topic, confidence } = generateResponse(userMessage.content)

    const assistantMessage: Message = {
      id: (Date.now() + 1).toString(),
      role: "assistant",
      content: response,
      emotion: emotion,
      topic: topic,
      confidence: confidence > 0 ? confidence : undefined,
    }

    setIsTyping(false)
    setMessages((prev) => [...prev, assistantMessage])
  }

  return (
    <div className="flex flex-col h-screen bg-background">
      {/* Header */}
      <header className="bg-primary text-primary-foreground px-4 py-3 flex items-center gap-4 shadow-md">
        <Button
          asChild
          variant="ghost"
          size="icon"
          className="text-primary-foreground hover:bg-white/10"
        >
          <Link href="/">
            <ArrowLeft className="w-5 h-5" />
          </Link>
        </Button>
        
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center text-xl">
            {chatConfig.agentAvatar}
          </div>
          <div>
            <h1 className="font-semibold">{chatConfig.agentName}</h1>
            <p className="text-xs text-primary-foreground/70">Guía culinaria ancestral</p>
          </div>
        </div>
      </header>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        <AnimatePresence initial={false}>
          {messages.map((message) => (
            <motion.div
              key={message.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className={`flex ${message.role === "user" ? "justify-end" : "justify-start"}`}
            >
              {message.role === "assistant" && (
                <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-sm mr-3 shrink-0 mt-1">
                  {chatConfig.agentAvatar}
                </div>
              )}
              
              <div
                className={`max-w-[85%] lg:max-w-[70%] ${
                  message.role === "user"
                    ? "bg-primary text-primary-foreground rounded-2xl rounded-tr-sm"
                    : "bg-muted text-foreground rounded-2xl rounded-tl-sm"
                } p-4`}
              >
                {/* Badge de emoción o tema detectado */}
                {message.role === "assistant" && (message.emotion || message.topic) && message.confidence && (
                  <div className="flex items-center gap-2 mb-2 flex-wrap">
                    {message.emotion && (
                      <span className="text-xs bg-primary/10 text-primary px-2 py-1 rounded-full">
                        Detectado: {emotionLabels[message.emotion]} ({message.confidence}%)
                      </span>
                    )}
                    {message.topic && (
                      <span className="text-xs bg-secondary/20 text-secondary px-2 py-1 rounded-full">
                        Tema: {topicLabels[message.topic] || message.topic}
                      </span>
                    )}
                  </div>
                )}
                <p className="text-sm whitespace-pre-wrap leading-relaxed">{message.content}</p>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>

        {/* Typing Indicator */}
        {isTyping && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-start gap-3"
          >
            <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-sm">
              {chatConfig.agentAvatar}
            </div>
            <div className="bg-muted rounded-2xl rounded-tl-sm p-4">
              <div className="flex gap-1">
                <span className="w-2 h-2 bg-muted-foreground/40 rounded-full animate-bounce" style={{ animationDelay: "0ms" }} />
                <span className="w-2 h-2 bg-muted-foreground/40 rounded-full animate-bounce" style={{ animationDelay: "150ms" }} />
                <span className="w-2 h-2 bg-muted-foreground/40 rounded-full animate-bounce" style={{ animationDelay: "300ms" }} />
              </div>
            </div>
          </motion.div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Suggestions */}
      <div className="px-4 pb-2">
        <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
          {["Fermentos", "Doshas", "Salsas", "Escuela", "Recetas"].map((suggestion) => (
            <Button
              key={suggestion}
              variant="outline"
              size="sm"
              className="shrink-0 rounded-full text-xs"
              onClick={() => setInput(`Cuéntame sobre ${suggestion.toLowerCase()}`)}
              disabled={isTyping}
            >
              {suggestion}
            </Button>
          ))}
        </div>
      </div>

      {/* Input */}
      <div className="p-4 border-t border-border bg-card">
        <form onSubmit={handleSubmit} className="flex items-center gap-3 max-w-4xl mx-auto">
          <Input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder={chatConfig.inputPlaceholder}
            className="flex-1 rounded-full bg-muted border-0 px-5 py-6 text-sm focus-visible:ring-primary"
            disabled={isTyping}
          />
          <Button
            type="submit"
            size="icon"
            className="w-12 h-12 rounded-full bg-primary hover:bg-primary/90 text-primary-foreground shrink-0"
            disabled={!input.trim() || isTyping}
          >
            <Send className="w-5 h-5" />
          </Button>
        </form>
        
        <p className="text-xs text-muted-foreground text-center mt-3">
          Chef Kayari responde sobre cocina ancestral, fermentos, Ayurveda y bienestar
        </p>
      </div>
    </div>
  )
}
