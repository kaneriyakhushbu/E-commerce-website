"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { MessageCircle, X } from "lucide-react"

export function WhatsAppContact() {
  const [isOpen, setIsOpen] = useState(false)
  
  // Replace with your actual WhatsApp number (with country code, no + or spaces)
  const whatsappNumber = "919876543210" // Example: Indian number
  
  const quickMessages = [
    "Hi! I'm interested in your fashion collection",
    "Can you help me with sizing information?",
    "I'd like to know about new arrivals",
    "What are your current offers?"
  ]

  const sendWhatsAppMessage = (message: string) => {
    const encodedMessage = encodeURIComponent(message)
    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodedMessage}`
    window.open(whatsappUrl, '_blank')
    setIsOpen(false)
  }

  return (
    <>
      {/* Floating WhatsApp Button */}
      <div className="fixed bottom-6 right-6 z-[9999]">
        <Button
          onClick={() => setIsOpen(!isOpen)}
          size="lg"
          className="rounded-full w-14 h-14 bg-black hover:bg-gray-800 shadow-lg hover:shadow-xl transition-all duration-300"
        >
          {isOpen ? (
            <X className="w-6 h-6 text-white" />
          ) : (
            <MessageCircle className="w-6 h-6 text-white" />
          )}
        </Button>
      </div>

      {/* WhatsApp Chat Popup */}
      {isOpen && (
        <div className="fixed bottom-24 right-6 z-[9999] w-80 bg-card border border-border rounded-lg shadow-xl">
          <div className="bg-black text-white p-4 rounded-t-lg">
            <h3 className="font-semibold">Chat with us on WhatsApp</h3>
            <p className="text-sm opacity-90">We typically reply instantly</p>
          </div>
          
          <div className="p-4 space-y-3">
            <p className="text-sm text-muted-foreground">
              Choose a quick message or click to start chatting:
            </p>
            
            {quickMessages.map((message, index) => (
              <button
                key={index}
                onClick={() => sendWhatsAppMessage(message)}
                className="w-full text-left p-3 bg-accent/50 hover:bg-accent rounded-lg transition-colors text-sm"
              >
                {message}
              </button>
            ))}
            
            <Button
              onClick={() => sendWhatsAppMessage("Hello! I have a question about your fashion store.")}
              className="w-full bg-black hover:bg-gray-800"
            >
              Start Custom Chat
            </Button>
          </div>
        </div>
      )}
    </>
  )
}