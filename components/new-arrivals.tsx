"use client"

import { useState } from "react"
import { ShoppingCart, Heart, Eye, Sparkles } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useCart } from "@/lib/cart-context"
import { CartToast } from "@/components/cart-toast"
import Link from "next/link"

const newArrivals = [
  {
    id: 1,
    name: "Premium Leather Jacket",
    category: "Men",
    price: 8999,
    originalPrice: 12999,
    image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=500&h=600&fit=crop",
    badge: "NEW",
    discount: "31% OFF"
  },
  {
    id: 2,
    name: "Floral Maxi Dress",
    category: "Women",
    price: 3499,
    originalPrice: 5999,
    image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=500&h=600&fit=crop",
    badge: "NEW",
    discount: "42% OFF"
  },
  {
    id: 3,
    name: "Casual Denim Shirt",
    category: "Men",
    price: 1999,
    originalPrice: 3499,
    image: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=500&h=600&fit=crop",
    badge: "NEW",
    discount: "43% OFF"
  },
  {
    id: 4,
    name: "Elegant Evening Gown",
    category: "Women",
    price: 6999,
    originalPrice: 9999,
    image: "https://images.unsplash.com/photo-1566174053879-31528523f8ae?w=500&h=600&fit=crop",
    badge: "NEW",
    discount: "30% OFF"
  },
  {
    id: 5,
    name: "Kids Cartoon T-Shirt",
    category: "Kids",
    price: 799,
    originalPrice: 1299,
    image: "https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?w=500&h=600&fit=crop",
    badge: "NEW",
    discount: "38% OFF"
  },
  {
    id: 6,
    name: "Slim Fit Chinos",
    category: "Men",
    price: 2499,
    originalPrice: 3999,
    image: "https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=500&h=600&fit=crop",
    badge: "NEW",
    discount: "38% OFF"
  },
  {
    id: 7,
    name: "Bohemian Blouse",
    category: "Women",
    price: 1899,
    originalPrice: 2999,
    image: "/elegant-summer-dress-fashion-product.jpg",
    badge: "NEW",
    discount: "37% OFF"
  },
  {
    id: 8,
    name: "Kids Denim Jacket",
    category: "Kids",
    price: 1499,
    originalPrice: 2499,
    image: "https://images.unsplash.com/photo-1622290291468-a28f7a7dc6a8?w=500&h=600&fit=crop",
    badge: "NEW",
    discount: "40% OFF"
  }
]

export function NewArrivals() {
  const [hoveredId, setHoveredId] = useState<number | null>(null)
  const [showToast, setShowToast] = useState(false)
  const [addedProduct, setAddedProduct] = useState("")
  const { dispatch } = useCart()

  const handleAddToCart = (product: typeof newArrivals[0]) => {
    dispatch({
      type: "ADD_ITEM",
      payload: {
        id: product.id,
        name: product.name,
        price: product.price,
        originalPrice: product.originalPrice,
        image: product.image,
        category: product.category,
        brand: "FashionHub",
        color: "default",
        size: "default",
        quantity: 1,
      },
    })
    
    setAddedProduct(product.name)
    setShowToast(true)
  }

  return (
    <section className="py-20 bg-gradient-to-b from-background to-muted/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center space-x-2 bg-primary/10 px-4 py-2 rounded-full mb-4">
            <Sparkles className="w-5 h-5 text-primary" />
            <span className="text-sm font-semibold text-primary">JUST DROPPED</span>
          </div>
          <h2 className="text-4xl lg:text-5xl font-bold text-foreground mb-4">
            New Arrivals
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Fresh styles just landed! Be the first to grab the latest trends
          </p>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {newArrivals.map((product) => (
            <div
              key={product.id}
              className="group relative bg-card rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-border"
              onMouseEnter={() => setHoveredId(product.id)}
              onMouseLeave={() => setHoveredId(null)}
            >
              {/* Image Container */}
              <div className="relative aspect-[3/4] overflow-hidden bg-muted">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                
                {/* Badges */}
                <div className="absolute top-3 left-3 flex flex-col gap-2">
                  <span className="bg-primary text-primary-foreground text-xs font-bold px-3 py-1 rounded-full">
                    {product.badge}
                  </span>
                  <span className="bg-red-500 text-white text-xs font-bold px-3 py-1 rounded-full">
                    {product.discount}
                  </span>
                </div>

                {/* Quick Actions */}
                <div className={`absolute top-3 right-3 flex flex-col gap-2 transition-all duration-300 ${
                  hoveredId === product.id ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-4'
                }`}>
                  <button className="bg-white/90 backdrop-blur-sm p-2 rounded-full hover:bg-white transition-colors shadow-lg">
                    <Heart className="w-5 h-5 text-foreground" />
                  </button>
                  <button className="bg-white/90 backdrop-blur-sm p-2 rounded-full hover:bg-white transition-colors shadow-lg">
                    <Eye className="w-5 h-5 text-foreground" />
                  </button>
                </div>

                {/* Add to Cart Overlay */}
                <div className={`absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/80 to-transparent transition-all duration-300 ${
                  hoveredId === product.id ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
                }`}>
                  <Button className="w-full" size="sm" onClick={() => handleAddToCart(product)}>
                    <ShoppingCart className="w-4 h-4 mr-2" />
                    Add to Cart
                  </Button>
                </div>
              </div>

              {/* Product Info */}
              <div className="p-4">
                <div className="text-xs text-primary font-semibold mb-1">
                  {product.category}
                </div>
                <h3 className="font-semibold text-foreground mb-2 line-clamp-1">
                  {product.name}
                </h3>
                <div className="flex items-center gap-2">
                  <span className="text-lg font-bold text-foreground">
                    ₹{product.price.toLocaleString()}
                  </span>
                  <span className="text-sm text-muted-foreground line-through">
                    ₹{product.originalPrice.toLocaleString()}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      
      <CartToast 
        show={showToast} 
        productName={addedProduct}
        onClose={() => setShowToast(false)}
      />
    </section>
  )
}
