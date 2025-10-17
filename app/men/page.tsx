"use client"

import { useState, useCallback, useEffect } from "react"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/Footer"
import { fetchProductsByCategory, filterProducts, Product } from "@/lib/products-data"
import { CategoryPageContent } from "@/components/category-page-content"

export default function MenPage() {
  const [products, setProducts] = useState<Product[]>([])
  const [filteredProducts, setFilteredProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)
  const [searchQuery, setSearchQuery] = useState("")
  const [sortBy, setSortBy] = useState("featured")

  useEffect(() => {
    const loadProducts = async () => {
      try {
        const menProducts = await fetchProductsByCategory('men')
        setProducts(menProducts)
        setFilteredProducts(menProducts)
      } catch (error) {
        console.error('Error loading products:', error)
      } finally {
        setLoading(false)
      }
    }
    loadProducts()
  }, [])

  const handleFiltersChange = useCallback((filters: any) => {
    const filtered = filterProducts(products, filters)
    setFilteredProducts(filtered)
  }, [products])

  const handleSearch = useCallback((query: string) => {
    setSearchQuery(query)
    if (!query.trim()) {
      setFilteredProducts(products)
      return
    }
    const filtered = products.filter(product => 
      product.name?.toLowerCase().includes(query.toLowerCase()) ||
      product.brand?.toLowerCase().includes(query.toLowerCase())
    )
    setFilteredProducts(filtered)
  }, [products])

  const handleSort = useCallback((sortOption: string) => {
    setSortBy(sortOption)
    const sorted = [...filteredProducts]
    switch (sortOption) {
      case "price-low":
        sorted.sort((a, b) => a.price - b.price)
        break
      case "price-high":
        sorted.sort((a, b) => b.price - a.price)
        break
      case "name":
        sorted.sort((a, b) => a.name.localeCompare(b.name))
        break
      default:
        break
    }
    setFilteredProducts(sorted)
  }, [filteredProducts])

  return (
    <main className="min-h-screen bg-white">
      <Navbar />
      <CategoryPageContent 
        category="men"
        title="Men's Collection"
        subtitle="Discover our sophisticated collection of men's luxury fashion"
        products={filteredProducts}
        loading={loading}
        searchQuery={searchQuery}
        sortBy={sortBy}
        onSearch={handleSearch}
        onSort={handleSort}
      />
      <Footer />
    </main>
  )
}
