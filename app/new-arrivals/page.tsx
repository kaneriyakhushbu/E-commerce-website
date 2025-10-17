"use client"

import { PageWrapper } from "@/components/page-wrapper"
import { Navbar } from "@/components/navbar"
import { NewArrivals } from "@/components/new-arrivals"
import { Footer } from "@/components/Footer"

export default function NewArrivalsPage() {
  return (
    <PageWrapper>
      <main className="min-h-screen">
        <Navbar />
        <div className="pt-20">
          <NewArrivals />
        </div>
        <Footer />
      </main>
    </PageWrapper>
  )
}