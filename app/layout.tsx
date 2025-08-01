import type React from "react"
import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"
import { PartidasProvider } from "@/lib/partidas-context"

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "Copa Brasil de Tênis de Mesa - 2025",
  description: "Sistema de chamada de atletas",
    generator: 'v0.dev'
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="pt-BR">
      <body className={inter.className}>
        <PartidasProvider>{children}</PartidasProvider>
      </body>
    </html>
  )
}
