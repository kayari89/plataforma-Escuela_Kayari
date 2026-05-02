import { Metadata } from "next"
import { ChatInterface } from "@/components/chat-interface"

export const metadata: Metadata = {
  title: "Chat con Kayari | Kayari",
  description: "Habla con Chef Kayari, un agente con inteligencia artificial que detecta cómo te sientes y te acompaña con sabiduría ancestral colombiana.",
}

export default function ChatPage() {
  return <ChatInterface />
}
