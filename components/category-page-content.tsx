"use client"

import { useState } from "react"
import { Search, Grid3X3, List, Sparkles } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { ProductCard } from "@/components/product-card"
import { ProductSkeleton } from "@/components/product-skeleton"
import { Product } from "@/lib/products-data"

interface CategoryPageContentProps {
  category: string
  title: string
  subtitle: string
  products: Product[]
  loading: boolean
  searchQuery: string
  sortBy: string
  onSearch: (query: string) => void
  onSort: (sortBy: string) => void
}

export function CategoryPageContent({
  category,
  title,
  subtitle,
  products,
  loading,
  searchQuery,
  sortBy,
  onSearch,
  onSort
}: CategoryPageContentProps) {
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid")

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section - Modern & Clean */}
      <div className="relative bg-gradient-to-b from-gray-50 to-white dark:from-gray-900 dark:to-background border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
          {/* Decorative Elements */}
          <div className="absolute inset-0 overflow-hidden opacity-5">
            <div className="absolute -top-10 -right-10 w-72 h-72 bg-foreground rounded-full blur-3xl"></div>
            <div className="absolute -bottom-10 -left-10 w-72 h-72 bg-foreground rounded-full blur-3xl"></div>
          </div>
          
          <div className="relative text-center space-y-6">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-card border border-border rounded-full shadow-sm">
              <Sparkles className="w-4 h-4 text-foreground" />
              <span className="text-sm font-medium text-muted-foreground">
                {category.charAt(0).toUpperCase() + category.slice(1)}'s Collection
              </span>
            </div>
            
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-foreground tracking-tight">
              {title}
            </h1>
            
            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
              {subtitle}
            </p>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Filters Bar - Sleek Design */}
        <div className="mb-8 space-y-4">
          <div className="flex flex-col lg:flex-row gap-4 items-start lg:items-center justify-between">
            {/* Search */}
            <div className="relative w-full lg:w-96">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground w-5 h-5" />
              <Input
                type="text"
                placeholder={`Search ${category}'s products...`}
                value={searchQuery}
                onChange={(e) => onSearch(e.target.value)}
                className="pl-12 h-12 bg-card border-border rounded-xl shadow-sm focus:shadow-md transition-shadow"
              />
            </div>

            <div className="flex items-center gap-3 w-full lg:w-auto">
              {/* Sort */}
              <Select value={sortBy} onValueChange={onSort}>
                <SelectTrigger className="h-12 w-full lg:w-52 bg-card border-border rounded-xl shadow-sm">
                  <SelectValue placeholder="Sort by" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="featured">Featured</SelectItem>
                  <SelectItem value="price-low">Price: Low to High</SelectItem>
                  <SelectItem value="price-high">Price: High to Low</SelectItem>
                  <SelectItem value="name">Name A-Z</SelectItem>
                </SelectContent>
              </Select>

              {/* View Mode */}
              <div className="flex items-center gap-1 p-1 bg-card border border-border rounded-xl shadow-sm">
                <Button
                  variant={viewMode === "grid" ? "default" : "ghost"}
                  size="icon"
                  onClick={() => setViewMode("grid")}
                  className="h-10 w-10"
                >
                  <Grid3X3 className="w-4 h-4" />
                </Button>
                <Button
                  variant={viewMode === "list" ? "default" : "ghost"}
                  size="icon"
                  onClick={() => setViewMode("list")}
                  className="h-10 w-10"
                >
                  <List className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </div>

          {/* Products Count */}
          <div className="flex items-center justify-between">
            <p className="text-sm text-muted-foreground">
              {loading ? "Loading products..." : `Showing ${products.length} ${products.length === 1 ? 'product' : 'products'}`}
            </p>
          </div>
        </div>

        {/* Products Grid/List */}
        {loading ? (
          <div className={viewMode === "grid" 
            ? "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6" 
            : "space-y-4"
          }>
            {Array.from({ length: 8 }).map((_, i) => (
              <ProductSkeleton key={i} viewMode={viewMode} />
            ))}
          </div>
        ) : products.length > 0 ? (
          <div className={viewMode === "grid" 
            ? "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6" 
            : "space-y-4"
          }>
            {products.map((product) => (
              <ProductCard 
                key={product._id || product.id} 
                product={product} 
                viewMode={viewMode} 
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-20">
            <div className="inline-flex items-center justify-center w-20 h-20 mb-6 bg-muted rounded-full">
              <Search className="w-10 h-10 text-muted-foreground" />
            </div>
            <h3 className="text-2xl font-semibold text-foreground mb-2">No products found</h3>
            <p className="text-muted-foreground mb-6 max-w-md mx-auto">
              We couldn't find any products matching your search. Try adjusting your filters.
            </p>
            <Button 
              onClick={() => onSearch("")}
              variant="outline"
              size="lg"
            >
              Clear Search
            </Button>
          </div>
        )}
      </div>
    </div>
  )
}