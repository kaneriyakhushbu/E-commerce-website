import type React from "react"
import type { Metadata } from "next"
import { Inter, JetBrains_Mono } from "next/font/google"
import { CartProvider } from "@/lib/cart-context"
import { AuthProvider } from "@/lib/auth-context"
import { Toaster } from "@/components/ui/toaster"
import { WhatsAppContact } from "@/components/whatsapp-contact"


import "./globals.css"

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
})

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
})

export const metadata: Metadata = {
  title: "StyleHub - Modern Fashion Store",
  description: "Discover the latest trends in men's, women's, and kids' fashion",
    generator: 'v0.app'
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${inter.variable} ${jetbrainsMono.variable} antialiased`}>
      <body className="font-sans bg-background text-foreground">

        <AuthProvider>
          <CartProvider>
            {children}
            <Toaster />
            <WhatsAppContact />
          </CartProvider>
        </AuthProvider>
      </body>
    </html>
  )
}
