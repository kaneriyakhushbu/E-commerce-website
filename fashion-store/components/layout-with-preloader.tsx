"use client"

import { Preloader } from "@/components/preloader"
import { Navbar } from "@/components/navbar"

interface LayoutWithPreloaderProps {
  children: React.ReactNode
}

export function LayoutWithPreloader({ children }: LayoutWithPreloaderProps) {
  return (
    <>
      <Preloader />
      <Navbar />
      {children}
    </>
  )
}