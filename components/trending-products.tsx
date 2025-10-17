"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { useCart } from "@/lib/cart-context"
import { useToast } from "@/hooks/use-toast"
import { Heart, ShoppingBag, Star, Package } from "lucide-react"
import Link from "next/link"

export function TrendingProducts() {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const { dispatch } = useCart()
  const { toast } = useToast()

  useEffect(() => {
    fetchProducts()
  }, [])

  const fetchProducts = async () => {
    try {
      const res = await fetch('/api/products')
      
      if (!res.ok) {
        throw new Error(`HTTP error! status: ${res.status}`)
      }
      
      const contentType = res.headers.get('content-type')
      if (!contentType || !contentType.includes('application/json')) {
        throw new Error('Response is not JSON')
      }
      
      const data = await res.json()
      setProducts((data.products || []).slice(0, 8))
    } catch (error) {
      console.error('Error fetching products:', error)
      // Set empty array on error to prevent crashes
      setProducts([])
      
      toast({
        title: "Error loading products",
        description: "Unable to load trending products. Please try again later.",
        variant: "destructive"
      })
    } finally {
      setLoading(false)
    }
  }

  const handleAddToCart = (product: any) => {
    dispatch({
      type: "ADD_ITEM",
      payload: {
        id: product._id,
        name: product.title,
        price: product.price,
        originalPrice: product.price,
        image: product.image,
        category: product.category,
        brand: product.brand || "StyleHub",
        color: product.colors?.[0] || "default",
        size: product.sizes?.[0] || "M",
        quantity: 1,
      },
    })

    toast({
      title: "Added to cart!",
      description: product.title,
    })
  }
  return (
    <section className="py-20 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 animate-fade-in-up">
          <h2 className="text-4xl lg:text-5xl font-bold text-foreground mb-4 text-balance">Trending Now</h2>
          <p className="text-xl text-muted-foreground text-pretty max-w-2xl mx-auto">
            Discover what's popular this season with our best-selling pieces
          </p>
        </div>

        {loading ? (
          <div className="flex items-center justify-center py-16">
            <Package className="w-12 h-12 text-blue-600 animate-spin" />
            <span className="ml-4 text-lg text-muted-foreground">Loading trending products...</span>
          </div>
        ) : products.length === 0 ? (
          <div className="text-center py-16">
            <h3 className="text-2xl font-semibold text-foreground mb-4">No products available</h3>
            <p className="text-muted-foreground mb-8">Check back later for new arrivals</p>
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {products.map((product, index) => (
              <div
                key={product._id}
                className={`group bg-card rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 hover-lift animate-fade-in-up`}
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="relative aspect-[3/4] overflow-hidden">
                  <img
                    src={product.image || "/placeholder.svg"}
                    alt={product.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    onError={(e) => {
                      e.currentTarget.src = "/placeholder.svg"
                    }}
                  />

                  <div className="absolute top-4 left-4 flex flex-col gap-2">
                    {product.discount > 0 && <Badge variant="destructive">{product.discount}% OFF</Badge>}
                    {product.stock < 10 && product.stock > 0 && <Badge className="bg-orange-500">Low Stock</Badge>}
                    {product.stock === 0 && <Badge variant="secondary">Out of Stock</Badge>}
                  </div>

                  <Button
                    size="icon"
                    variant="secondary"
                    className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    <Heart className="w-4 h-4" />
                  </Button>

                  <div className="absolute bottom-4 left-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
                    <Button 
                      className="w-full group/btn" 
                      onClick={() => handleAddToCart(product)}
                      disabled={product.stock === 0}
                    >
                      <ShoppingBag className="w-4 h-4 mr-2" />
                      {product.stock === 0 ? 'Out of Stock' : 'Add to Cart'}
                    </Button>
                  </div>
                </div>

                <div className="p-6">
                  <div className="flex items-center justify-between mb-2">
                    <Badge variant="outline" className="text-xs capitalize">
                      {product.category}
                    </Badge>
                    <div className="flex items-center space-x-1">
                      <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                      <span className="text-sm font-medium">4.5</span>
                      <span className="text-xs text-muted-foreground">(12)</span>
                    </div>
                  </div>

                  <h3 className="font-semibold text-foreground mb-2 text-balance">
                    <Link href={`/product/${product._id}`} className="hover:text-primary transition-colors">
                      {product.title}
                    </Link>
                  </h3>

                  <div className="flex items-center space-x-2">
                    <span className="text-xl font-bold text-foreground">₹{product.price}</span>
                    {product.discount > 0 && (
                      <span className="text-sm text-muted-foreground line-through">
                        ₹{Math.round(product.price / (1 - product.discount / 100))}
                      </span>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        <div className="text-center mt-12 animate-fade-in-up animate-delay-300">
          <Button size="lg" variant="outline" asChild>
            <Link href="/products">View All Products</Link>
          </Button>
        </div>
      </div>
    </section>
  )
}
