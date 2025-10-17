"use client"

import { useState, useEffect } from "react"
import { useSearchParams } from "next/navigation"
import { PageWrapper } from "@/components/page-wrapper"
import { Navbar } from "@/components/navbar"
import { HeroSection } from "@/components/hero-section"
import { AnimatedShopCategories } from "@/components/animated-shop-categories"
import { TrendingProducts } from "@/components/trending-products"

import { NewArrivals } from "@/components/new-arrivals"
import { SearchResults } from "@/components/search-results"
import { CustomerReviews } from "@/components/customer-reviews"

import { Footer } from "@/components/Footer"

export default function HomePage() {
  const [searchQuery, setSearchQuery] = useState("")
  const searchParams = useSearchParams()

  useEffect(() => {
    const urlSearch = searchParams.get('search')
    if (urlSearch) {
      setSearchQuery(urlSearch)
    }
  }, [searchParams])

  const handleClearSearch = () => {
    setSearchQuery("")
    window.history.replaceState({}, '', '/')
  }

  return (
    <PageWrapper>
      <main className="min-h-screen">
        <Navbar />
        {searchQuery ? (
          <SearchResults searchQuery={searchQuery} onClearSearch={handleClearSearch} />
        ) : (
          <>
            <HeroSection />
            <AnimatedShopCategories />
            <TrendingProducts />
            <NewArrivals />
            <CustomerReviews />
          </>
        )}
        <Footer />
      </main>
    </PageWrapper>
  )
}
