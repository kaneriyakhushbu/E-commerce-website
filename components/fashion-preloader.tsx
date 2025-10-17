'use client'

import { Logo } from "@/components/shared/logo"

export function FashionPreloader() {
  return (
    <div className="fixed inset-0 z-[99999] bg-white flex items-center justify-center">
      <div className="text-center">
        <div className="animate-bounce-smooth mb-4 flex justify-center">
          <Logo size="lg" showText={false} />
        </div>
        <h1 className="text-2xl font-bold tracking-widest mb-6" style={{ fontFamily: 'Arial, sans-serif' }}>
          FASHIONHUB
        </h1>
        <div className="flex justify-center space-x-2">
          <div className="w-2 h-2 bg-black rounded-full animate-dot-1"></div>
          <div className="w-2 h-2 bg-black rounded-full animate-dot-2"></div>
          <div className="w-2 h-2 bg-black rounded-full animate-dot-3"></div>
        </div>
      </div>

      <style jsx>{`
        @keyframes bounce-smooth {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-20px); }
        }
        @keyframes dot-bounce {
          0%, 80%, 100% { transform: translateY(0); opacity: 0.5; }
          40% { transform: translateY(-10px); opacity: 1; }
        }
        .animate-bounce-smooth {
          animation: bounce-smooth 1s ease-in-out infinite;
        }
        .animate-dot-1 {
          animation: dot-bounce 1.4s infinite ease-in-out;
        }
        .animate-dot-2 {
          animation: dot-bounce 1.4s infinite ease-in-out 0.2s;
        }
        .animate-dot-3 {
          animation: dot-bounce 1.4s infinite ease-in-out 0.4s;
        }
      `}</style>
    </div>
  )
}
