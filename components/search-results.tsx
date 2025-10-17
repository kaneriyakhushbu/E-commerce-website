"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { useCart } from "@/lib/cart-context"
import { useToast } from "@/hooks/use-toast"
import { Heart, ShoppingBag, Star, Search, Package } from "lucide-react"
import Link from "next/link"

interface Product {
  id?: string
  _id?: string
  name?: string
  title?: string
  price: number
  originalPrice?: number
  rating?: number
  reviews?: number
  image?: string
  images?: string[]
  category?: string
  brand?: string
  colors?: string[]
  sizes?: string[]
  isNew?: boolean
  discount?: number
  description?: string
  stock?: number
  inStock?: boolean
}

interface SearchResultsProps {
  searchQuery: string
  onClearSearch: () => void
}

export function SearchResults({ searchQuery, onClearSearch }: SearchResultsProps) {
  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(false)
  const { dispatch } = useCart()
  const { toast } = useToast()

  useEffect(() => {
    if (searchQuery.trim()) {
      searchProducts(searchQuery)
    }
  }, [searchQuery])

  const searchProducts = async (query: string) => {
    try {
      setLoading(true)
      const response = await fetch(`/api/products?search=${encodeURIComponent(query)}`)
      const data = await response.json()
      
      if (data.products) {
        setProducts(data.products.slice(0, 8)) // Show only first 8 results on home page
      }
    } catch (error) {
      console.error('Error searching products:', error)
      setProducts([])
    } finally {
      setLoading(false)
    }
  }

  const handleAddToCart = (product: Product) => {
    dispatch({
      type: "ADD_ITEM",
      payload: {
        id: product.id || product._id || '',
        name: product.name || product.title || '',
        price: product.price,
        originalPrice: product.originalPrice,
        image: product.image || product.images?.[0] || '/placeholder.jpg',
        category: product.category || '',
        brand: product.brand || 'Fashion Store',
        color: product.colors?.[0] || 'default',
        size: product.sizes?.[0] || 'default',
        quantity: 1,
      },
    })

    toast({
      title: "Added to cart!",
      description: product.name || product.title,
    })
  }

  if (!searchQuery.trim()) {
    return null
  }

  return (
    <section className="py-12 bg-gray-50 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-2xl lg:text-3xl font-bold text-foreground mb-2">
              Search Results for "{searchQuery}"
            </h2>
            <p className="text-muted-foreground">
              {loading ? 'Searching...' : `Found ${products.length} products`}
            </p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" onClick={onClearSearch}>
              Clear Search
            </Button>
            <Button asChild>
              <Link href={`/products?search=${encodeURIComponent(searchQuery)}`}>
                View All Results
              </Link>
            </Button>
          </div>
        </div>

        {loading ? (
          <div className="text-center py-16">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
            <p className="text-muted-foreground">Searching products...</p>
          </div>
        ) : products.length === 0 ? (
          <div className="text-center py-16 bg-white dark:bg-gray-800 rounded-lg">
            <Package className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-foreground mb-2">No products found</h3>
            <p className="text-muted-foreground mb-6">
              Try searching with different keywords or browse our categories
            </p>
            <div className="flex gap-2 justify-center">
              <Button variant="outline" onClick={onClearSearch}>
                Clear Search
              </Button>
              <Button asChild>
                <Link href="/products">Browse All Products</Link>
              </Button>
            </div>
          </div>
        ) : (
          <>
            {/* Product grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-8">
              {products.map((product, index) => (
                <div
                  key={product.id || product._id || index}
                  className="group bg-card rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300"
                >
                  <div className="relative aspect-[3/4] overflow-hidden">
                    <img
                      src={product.image || product.images?.[0] || '/placeholder.jpg'}
                      alt={product.name || product.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      onError={(e) => {
                        e.currentTarget.src = "/placeholder.svg"
                      }}
                    />

                    {/* Badges */}
                    <div className="absolute top-4 left-4 flex flex-col gap-2">
                      {product.isNew && <Badge className="bg-primary text-primary-foreground">New</Badge>}
                      {product.discount && product.discount > 0 && (
                        <Badge variant="destructive">{product.discount}% OFF</Badge>
                      )}
                    </div>

                    {/* Wishlist Button */}
                    <Button
                      size="icon"
                      variant="secondary"
                      className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity"
                    >
                      <Heart className="w-4 h-4" />
                    </Button>

                    {/* Quick Add to Cart */}
                    <div className="absolute bottom-4 left-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
                      <Button 
                        className="w-full" 
                        onClick={() => handleAddToCart(product)}
                        disabled={product.inStock === false || (product.stock !== undefined && product.stock <= 0)}
                      >
                        <ShoppingBag className="w-4 h-4 mr-2" />
                        {(product.inStock === false || (product.stock !== undefined && product.stock <= 0)) 
                          ? 'Out of Stock' 
                          : 'Add to Cart'
                        }
                      </Button>
                    </div>
                  </div>

                  <div className="p-6">
                    <div className="flex items-center justify-between mb-2">
                      <Badge variant="outline" className="text-xs">
                        {product.category || 'Fashion'}
                      </Badge>
                      <div className="flex items-center space-x-1">
                        <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                        <span className="text-sm font-medium">{product.rating || 4.0}</span>
                        <span className="text-xs text-muted-foreground">({product.reviews || 0})</span>
                      </div>
                    </div>

                    <h3 className="font-semibold text-foreground mb-2 text-balance">
                      <Link 
                        href={`/product/${product.id || product._id}`} 
                        className="hover:text-primary transition-colors"
                      >
                        {product.name || product.title}
                      </Link>
                    </h3>

                    <div className="flex items-center space-x-2 mb-3">
                      <span className="text-xl font-bold text-foreground">₹{product.price}</span>
                      {product.originalPrice && product.originalPrice > product.price && (
                        <span className="text-sm text-muted-foreground line-through">₹{product.originalPrice}</span>
                      )}
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="flex space-x-1">
                        {product.colors?.slice(0, 3).map((color, i) => (
                          <div
                            key={i}
                            className="w-4 h-4 rounded-full border border-border"
                            style={{ backgroundColor: color === "white" ? "#f8f9fa" : color }}
                          />
                        ))}
                        {product.colors && product.colors.length > 3 && (
                          <span className="text-xs text-muted-foreground">+{product.colors.length - 3}</span>
                        )}
                      </div>
                      <span className="text-xs text-muted-foreground">{product.brand || 'Fashion Store'}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* View All Results Button */}
            <div className="text-center">
              <Button asChild size="lg" className="px-8">
                <Link href={`/products?search=${encodeURIComponent(searchQuery)}`}>
                  View All Search Results
                </Link>
              </Button>
            </div>
          </>
        )}
      </div>
    </section>
  )
}