"use client"

import { useState, useCallback } from "react"
import { Navbar } from "@/components/navbar"
import { ProductFilters } from "@/components/product-filters"
import { ProductGrid } from "@/components/product-grid"
import { Footer } from "@/components/footer"
import { menProducts, filterProducts } from "@/lib/products-data"

export default function MenPage() {
  const [filteredProducts, setFilteredProducts] = useState(menProducts)

  const handleFiltersChange = useCallback((filters: any) => {
    const filtered = filterProducts(menProducts, filters)
    setFilteredProducts(filtered)
  }, [])

  return (
    <main className="min-h-screen bg-background">
      <Navbar />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid lg:grid-cols-4 gap-8">
          {/* Filters Sidebar */}
          <div className="lg:col-span-1">
            <ProductFilters category="men" onFiltersChange={handleFiltersChange} />
          </div>

          {/* Products Grid */}
          <div className="lg:col-span-3">
            <ProductGrid products={filteredProducts} category="men" />
          </div>
        </div>
      </div>

      <Footer />
    </main>
  )
}
