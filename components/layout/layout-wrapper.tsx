import type React from "react"
import { MainNav } from "./main-nav"
import { Header } from "./header"
import { NeuralWeb3D } from "@/components/backgrounds/neural-web-3d"
import { AIChatbot } from "@/components/chatbot/ai-chatbot"

interface LayoutWrapperProps {
  children: React.ReactNode
}

export function LayoutWrapper({ children }: LayoutWrapperProps) {
  return (
    <div className="flex h-screen overflow-hidden">
      <NeuralWeb3D />

      <MainNav />
      <div className="flex-1 flex flex-col">
        <Header />
        <main className="flex-1 overflow-auto pt-16 pl-56">{children}</main>
      </div>

      <AIChatbot />
    </div>
  )
}
