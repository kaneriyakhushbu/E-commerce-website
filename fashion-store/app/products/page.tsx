"use client"

import { useState, useEffect } from "react"
import { useSearchParams } from "next/navigation"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { useCart } from "@/lib/cart-context"
import { useToast } from "@/hooks/use-toast"
import { getAllProducts } from "@/lib/products-data"
import { Heart, ShoppingBag, Star } from "lucide-react"
import Link from "next/link"



export default function ProductsPage() {
  const searchParams = useSearchParams()
  const searchQuery = searchParams.get('search') || ''
  const [filteredProducts, setFilteredProducts] = useState(getAllProducts())
  const { dispatch } = useCart()
  const { toast } = useToast()
  
  useEffect(() => {
    const allProducts = getAllProducts()
    if (searchQuery.trim()) {
      const filtered = allProducts.filter(product => 
        product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.brand.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.category.toLowerCase().includes(searchQuery.toLowerCase())
      )
      setFilteredProducts(filtered)
    } else {
      setFilteredProducts(allProducts)
    }
  }, [searchQuery])

  const handleAddToCart = (product: any) => {
    dispatch({
      type: "ADD_ITEM",
      payload: {
        id: product.id,
        name: product.name,
        price: product.price,
        originalPrice: product.originalPrice,
        image: product.image,
        category: product.category,
        brand: product.brand,
        color: product.colors[0],
        size: product.sizes[0],
        quantity: 1,
      },
    })

    toast({
      title: "Added to cart!",
      description: product.name,
    })
  }

  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-16">
          <h1 className="text-4xl lg:text-5xl font-bold text-foreground mb-4">
            {searchQuery ? `Search Results for "${searchQuery}"` : 'All Products'}
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            {searchQuery 
              ? `Found ${filteredProducts.length} products matching your search`
              : 'Explore our complete collection of fashion items for men, women, and kids'
            }
          </p>
        </div>

        {filteredProducts.length === 0 ? (
          <div className="text-center py-16">
            <h3 className="text-2xl font-semibold text-foreground mb-4">No products found</h3>
            <p className="text-muted-foreground mb-8">Try searching with different keywords</p>
            <Button asChild>
              <Link href="/">Back to Home</Link>
            </Button>
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {filteredProducts.map((product) => (
            <div
              key={product.id}
              className="group bg-card rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300"
            >
              <div className="relative aspect-[3/4] overflow-hidden">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  onError={(e) => {
                    e.currentTarget.src = "/placeholder.svg"
                  }}
                />

                <div className="absolute top-4 left-4 flex flex-col gap-2">
                  {product.isNew && <Badge className="bg-primary text-primary-foreground">New</Badge>}
                  {product.discount > 0 && <Badge variant="destructive">{product.discount}% OFF</Badge>}
                </div>

                <Button
                  size="icon"
                  variant="secondary"
                  className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity"
                >
                  <Heart className="w-4 h-4" />
                </Button>

                <div className="absolute bottom-4 left-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
                  <Button className="w-full" onClick={() => handleAddToCart(product)}>
                    <ShoppingBag className="w-4 h-4 mr-2" />
                    Add to Cart
                  </Button>
                </div>
              </div>

              <div className="p-6">
                <div className="flex items-center justify-between mb-2">
                  <Badge variant="outline" className="text-xs">
                    {product.category}
                  </Badge>
                  <div className="flex items-center space-x-1">
                    <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                    <span className="text-sm font-medium">{product.rating}</span>
                    <span className="text-xs text-muted-foreground">({product.reviews})</span>
                  </div>
                </div>

                <h3 className="font-semibold text-foreground mb-2">
                  <Link href={`/product/${product.id}`} className="hover:text-primary transition-colors">
                    {product.name}
                  </Link>
                </h3>

                <div className="flex items-center space-x-2 mb-3">
                  <span className="text-xl font-bold text-foreground">${product.price}</span>
                  {product.originalPrice > product.price && (
                    <span className="text-sm text-muted-foreground line-through">${product.originalPrice}</span>
                  )}
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex space-x-1">
                    {product.colors.slice(0, 3).map((color, i) => (
                      <div
                        key={i}
                        className="w-4 h-4 rounded-full border border-border"
                        style={{ backgroundColor: color === "white" ? "#f8f9fa" : color }}
                      />
                    ))}
                    {product.colors.length > 3 && (
                      <span className="text-xs text-muted-foreground">+{product.colors.length - 3}</span>
                    )}
                  </div>
                  <span className="text-xs text-muted-foreground">{product.brand}</span>
                </div>
              </div>
            </div>
            ))}
          </div>
        )}
      </div>
      
      <Footer />
    </main>
  )
}