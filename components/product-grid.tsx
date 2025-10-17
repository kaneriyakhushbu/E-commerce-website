"use client"

import { useState, useEffect, useMemo } from "react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { useCart } from "@/lib/cart-context"
import { useToast } from "@/hooks/use-toast"
import { Heart, ShoppingBag, Star, Grid3X3, List, Search } from "lucide-react"
import Link from "next/link"

interface Product {
  _id?: string
  id?: number
  title?: string
  name?: string
  price: number
  originalPrice?: number
  rating?: number
  reviews?: number
  image: string
  category: string
  brand?: string
  colors?: string[]
  sizes?: string[]
  isNew?: boolean
  discount?: number
  stock?: number
  description?: string
}

interface ProductGridProps {
  products: Product[] | undefined
  category: string
}

export function ProductGrid({ products, category }: ProductGridProps) {
  const [sortBy, setSortBy] = useState("featured")
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid")

  // Memoized sorted products for better performance
  const sortedProducts = useMemo(() => {
    if (!products || !Array.isArray(products)) return []
    const sorted = [...products]

    switch (sortBy) {
      case "price-low":
        return sorted.sort((a, b) => a.price - b.price)
      case "price-high":
        return sorted.sort((a, b) => b.price - a.price)
      case "rating":
        return sorted.sort((a, b) => (b.rating || 0) - (a.rating || 0))
      case "newest":
        return sorted.sort((a, b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0))
      case "discount":
        return sorted.sort((a, b) => (b.discount || 0) - (a.discount || 0))
      case "name":
        return sorted.sort((a, b) => (a.title || a.name || '').localeCompare(b.title || b.name || ''))
      default:
        return sorted // Keep original order for "featured"
    }
  }, [products, sortBy])

  const handleSort = (value: string) => {
    setSortBy(value)
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
        <div>
          <h1 className="text-3xl font-bold text-foreground capitalize">{category}'s Fashion</h1>
          <div className="flex items-center gap-4 mt-1">
            <p className="text-muted-foreground">
              {(products?.length || 0) === sortedProducts.length 
                ? `${products?.length || 0} products` 
                : `${sortedProducts.length} of ${products?.length || 0} products`
              }
            </p>
            {(products?.length || 0) !== sortedProducts.length && (
              <Badge variant="secondary" className="text-xs">
                Filtered
              </Badge>
            )}
          </div>
        </div>

        <div className="flex items-center space-x-3">
          {/* View Mode Toggle */}
          <div className="flex items-center border border-border rounded-lg p-1 bg-muted/30">
            <Button 
              variant={viewMode === "grid" ? "default" : "ghost"} 
              size="sm" 
              onClick={() => setViewMode("grid")}
              className="h-8"
            >
              <Grid3X3 className="w-4 h-4" />
            </Button>
            <Button 
              variant={viewMode === "list" ? "default" : "ghost"} 
              size="sm" 
              onClick={() => setViewMode("list")}
              className="h-8"
            >
              <List className="w-4 h-4" />
            </Button>
          </div>

          {/* Sort Dropdown */}
          <Select value={sortBy} onValueChange={handleSort}>
            <SelectTrigger className="w-48">
              <SelectValue placeholder="Sort by" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="featured">Featured</SelectItem>
              <SelectItem value="newest">Newest First</SelectItem>
              <SelectItem value="price-low">Price: Low to High</SelectItem>
              <SelectItem value="price-high">Price: High to Low</SelectItem>
              <SelectItem value="rating">Highest Rated</SelectItem>
              <SelectItem value="discount">Best Discount</SelectItem>
              <SelectItem value="name">Name A-Z</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Products Grid */}
      {sortedProducts.length > 0 ? (
        <>
          <div className={viewMode === "grid" 
            ? "grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6" 
            : "space-y-4"
          }>
            {sortedProducts.map((product) => (
              <ProductCard key={product._id || product.id} product={product} viewMode={viewMode} />
            ))}
          </div>

          {/* Load More - Only show if there are many products */}
          {sortedProducts.length >= 12 && (
            <div className="text-center pt-8">
              <Button variant="outline" size="lg">
                Load More Products
              </Button>
            </div>
          )}
        </>
      ) : (
        /* No Products Found */
        <div className="text-center py-16">
          <Search className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
          <h3 className="text-xl font-semibold text-foreground mb-2">No products found</h3>
          <p className="text-muted-foreground mb-6">
            Try adjusting your filters or search criteria to find what you're looking for.
          </p>
          <Button variant="outline" onClick={() => window.location.reload()}>
            Reset Filters
          </Button>
        </div>
      )}
    </div>
  )
}

function ProductCard({ product, viewMode }: { product: Product; viewMode: "grid" | "list" }) {
  const { dispatch } = useCart()
  const { toast } = useToast()

  const handleAddToCart = () => {
    const productId = product._id || product.id || Math.random()
    const productName = product.title || product.name || 'Product'
    const productBrand = product.brand || 'Unknown'
    const productColors = product.colors || ['Default']
    const productSizes = product.sizes || ['One Size']
    
    dispatch({
      type: "ADD_ITEM",
      payload: {
        id: typeof productId === 'string' ? productId.slice(-8) : productId,
        name: productName,
        price: product.price,
        originalPrice: product.originalPrice,
        image: product.image || '/placeholder.svg',
        category: product.category,
        brand: productBrand,
        color: productColors[0],
        size: productSizes[0],
        quantity: 1,
      },
    })

    toast({
      title: "Added to cart!",
      description: productName,
    })
  }
  if (viewMode === "list") {
    return (
      <div className="flex bg-card rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-all duration-300 border border-border/50">
        <div className="w-48 h-48 flex-shrink-0 relative">
          <img 
            src={product.image || "/placeholder.svg"} 
            alt={product.name} 
            className="w-full h-full object-cover" 
          />
          {/* Badges */}
          <div className="absolute top-2 left-2 flex flex-col gap-1">
            {product.isNew && <Badge className="bg-primary text-primary-foreground text-xs">New</Badge>}
            {product.discount && product.discount > 0 && (
              <Badge variant="destructive" className="text-xs">{product.discount}% OFF</Badge>
            )}
          </div>
        </div>
        <div className="flex-1 p-6 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-2">
              <Badge variant="outline" className="text-xs">
                {product.brand}
              </Badge>
              <div className="flex items-center space-x-1">
                <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                <span className="text-sm font-medium">{product.rating}</span>
                <span className="text-xs text-muted-foreground">({product.reviews})</span>
              </div>
            </div>
            <h3 className="font-semibold text-lg text-foreground mb-2">
              <Link href={`/product/${product._id || product.id}`} className="hover:text-primary transition-colors">
                {product.title || product.name}
              </Link>
            </h3>
            
            {/* Available Colors & Sizes */}
            <div className="flex items-center gap-4 mb-3 text-xs text-muted-foreground">
              <span>Colors: {product.colors?.length || 0}</span>
              <span>Sizes: {product.sizes?.join(', ') || 'One Size'}</span>
            </div>
            
            <div className="flex items-center space-x-2 mb-4">
              <span className="text-xl font-bold text-foreground">${product.price}</span>
              {product.originalPrice && product.originalPrice > product.price && (
                <span className="text-sm text-muted-foreground line-through">${product.originalPrice}</span>
              )}
              {product.discount && (
                <Badge variant="destructive" className="text-xs">
                  Save ${(product.originalPrice || product.price) - product.price}
                </Badge>
              )}
            </div>
          </div>
          <div className="flex items-center space-x-2">
            <Button className="flex-1" onClick={handleAddToCart}>
              <ShoppingBag className="w-4 h-4 mr-2" />
              Add to Cart
            </Button>
            <Button variant="outline" size="icon">
              <Heart className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="group bg-card rounded-lg overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-border/50 hover:border-primary/20">
      <div className="relative aspect-[3/4] overflow-hidden">
        <img
          src={product.image || "/placeholder.svg"}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />

        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-2">
          {product.isNew && <Badge className="bg-primary text-primary-foreground text-xs">New</Badge>}
          {product.discount && product.discount > 0 && (
            <Badge variant="destructive" className="text-xs">{product.discount}% OFF</Badge>
          )}
        </div>

        {/* Wishlist Button */}
        <Button
          size="icon"
          variant="secondary"
          className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-all duration-300 hover:scale-110"
        >
          <Heart className="w-4 h-4" />
        </Button>

        {/* Quick Add to Cart */}
        <div className="absolute bottom-3 left-3 right-3 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-2 group-hover:translate-y-0">
          <Button className="w-full shadow-lg" onClick={handleAddToCart}>
            <ShoppingBag className="w-4 h-4 mr-2" />
            Quick Add
          </Button>
        </div>
      </div>

      <div className="p-4">
        <div className="flex items-center justify-between mb-2">
          {product.brand && (
            <Badge variant="outline" className="text-xs">
              {product.brand}
            </Badge>
          )}
          {product.rating && (
            <div className="flex items-center space-x-1">
              <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
              <span className="text-sm font-medium">{product.rating}</span>
              <span className="text-xs text-muted-foreground">({product.reviews || 0})</span>
            </div>
          )}
        </div>

        <h3 className="font-semibold text-foreground mb-2 text-balance line-clamp-2">
          <Link href={`/product/${product._id || product.id}`} className="hover:text-primary transition-colors">
            {product.title || product.name}
          </Link>
        </h3>

        {/* Available options */}
        <div className="flex items-center gap-2 mb-3 text-xs text-muted-foreground">
          <span>{product.colors?.length || 0} colors</span>
          <span>•</span>
          <span>{product.sizes?.length || 0} sizes</span>
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <span className="text-lg font-bold text-foreground">${product.price}</span>
            {product.originalPrice && product.originalPrice > product.price && (
              <span className="text-sm text-muted-foreground line-through">${product.originalPrice}</span>
            )}
          </div>
          {product.discount && (
            <Badge variant="secondary" className="text-xs">
              Save ${(product.originalPrice || product.price) - product.price}
            </Badge>
          )}
        </div>
      </div>
    </div>
  )
}
