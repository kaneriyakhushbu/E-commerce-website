"use client"

import { useState, useEffect, useRef } from "react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { useCart } from "@/lib/cart-context"
import { useToast } from "@/hooks/use-toast"
import { Heart, ShoppingBag, Star } from "lucide-react"
import Link from "next/link"

const allProducts = [
  {
    id: 1,
    name: "Classic White Shirt",
    price: 89,
    originalPrice: 120,
    rating: 4.8,
    reviews: 124,
    image: "/classic-white-shirt-fashion-product.jpg",
    category: "Men",
    brand: "StyleHub",
    colors: ["white", "blue"],
    sizes: ["S", "M", "L", "XL"],
    isNew: false,
    discount: 26,
  },
  {
    id: 2,
    name: "Elegant Summer Dress",
    price: 156,
    originalPrice: 200,
    rating: 4.9,
    reviews: 89,
    image: "/elegant-summer-dress-fashion-product.jpg",
    category: "Women",
    brand: "Elegant Co",
    colors: ["pink", "blue", "white"],
    sizes: ["XS", "S", "M", "L"],
    isNew: true,
    discount: 22,
  },
  {
    id: 3,
    name: "Casual Denim Jacket",
    price: 134,
    originalPrice: 180,
    rating: 4.7,
    reviews: 156,
    image: "/casual-denim-jacket-fashion-product.jpg",
    category: "Men",
    brand: "Urban Chic",
    colors: ["blue", "black"],
    sizes: ["M", "L", "XL"],
    isNew: false,
    discount: 26,
  },
  {
    id: 4,
    name: "Kids Colorful Hoodie",
    price: 45,
    originalPrice: 60,
    rating: 4.6,
    reviews: 67,
    image: "/kids-colorful-hoodie-fashion-product.jpg",
    category: "Kids",
    brand: "Fun Kids",
    colors: ["red", "blue", "green"],
    sizes: ["XS", "S", "M"],
    isNew: true,
    discount: 25,
  },
  {
    id: 5,
    name: "Premium Wool Sweater",
    price: 199,
    originalPrice: 250,
    rating: 4.9,
    reviews: 89,
    image: "/mens-fashion-clothing-collection-modern-style.jpg",
    category: "Men",
    brand: "Classic Wear",
    colors: ["gray", "navy", "black"],
    sizes: ["S", "M", "L", "XL", "XXL"],
    isNew: true,
    discount: 20,
  },
  {
    id: 6,
    name: "Floral Print Blouse",
    price: 79,
    originalPrice: 100,
    rating: 4.6,
    reviews: 203,
    image: "/womens-fashion-clothing-collection-elegant-style.jpg",
    category: "Women",
    brand: "Floral Fashion",
    colors: ["pink", "white", "blue"],
    sizes: ["XS", "S", "M", "L"],
    isNew: false,
    discount: 21,
  },
  {
    id: 7,
    name: "Kids Denim Overalls",
    price: 65,
    originalPrice: 85,
    rating: 4.7,
    reviews: 45,
    image: "/kids-fashion-clothing-collection-colorful-playful.jpg",
    category: "Kids",
    brand: "Little Style",
    colors: ["blue", "black"],
    sizes: ["XS", "S", "M"],
    isNew: false,
    discount: 24,
  },
  {
    id: 8,
    name: "Casual Jeans",
    price: 89,
    originalPrice: 120,
    rating: 4.8,
    reviews: 156,
    image: "/modern-fashion-model-wearing-stylish-clothing-in-m.jpg",
    category: "Women",
    brand: "Denim Co",
    colors: ["blue", "black"],
    sizes: ["XS", "S", "M", "L", "XL"],
    isNew: true,
    discount: 26,
  },
  {
    id: 32,
    name: "Cotton T-Shirt",
    price: 35,
    originalPrice: 45,
    rating: 4.5,
    reviews: 298,
    image: "/classic-white-shirt-fashion-product.jpg",
    category: "Men",
    brand: "Basic Wear",
    colors: ["white", "black", "gray"],
    sizes: ["S", "M", "L", "XL"],
    isNew: false,
    discount: 22,
  },
  {
    id: 33,
    name: "Pleated Skirt",
    price: 69,
    originalPrice: 89,
    rating: 4.6,
    reviews: 167,
    image: "/elegant-summer-dress-fashion-product.jpg",
    category: "Women",
    brand: "Trendy Co",
    colors: ["navy", "black", "gray"],
    sizes: ["XS", "S", "M", "L"],
    isNew: true,
    discount: 22,
  },
  {
    id: 34,
    name: "Polo Shirt",
    price: 59,
    originalPrice: 75,
    rating: 4.4,
    reviews: 189,
    image: "/casual-denim-jacket-fashion-product.jpg",
    category: "Men",
    brand: "StyleHub",
    colors: ["navy", "white", "red"],
    sizes: ["S", "M", "L", "XL"],
    isNew: false,
    discount: 21,
  },
  {
    id: 35,
    name: "Wrap Dress",
    price: 119,
    originalPrice: 159,
    rating: 4.7,
    reviews: 134,
    image: "/kids-colorful-hoodie-fashion-product.jpg",
    category: "Women",
    brand: "Elegant Co",
    colors: ["floral", "solid-blue", "black"],
    sizes: ["XS", "S", "M", "L", "XL"],
    isNew: true,
    discount: 25,
  },
]

export function AllProducts() {
  const [visibleProducts, setVisibleProducts] = useState(8)
  const { dispatch } = useCart()
  const { toast } = useToast()
  const scrollRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const scrollContainer = scrollRef.current
    if (!scrollContainer) return

    const autoScroll = () => {
      const maxScroll = scrollContainer.scrollWidth - scrollContainer.clientWidth
      const currentScroll = scrollContainer.scrollLeft
      
      if (currentScroll >= maxScroll) {
        scrollContainer.scrollLeft = 0
      } else {
        scrollContainer.scrollLeft += 320 // Width of one product card + gap
      }
    }

    const interval = setInterval(autoScroll, 3000) // Auto-scroll every 3 seconds
    return () => clearInterval(interval)
  }, [visibleProducts])

  const handleAddToCart = (product: typeof allProducts[0]) => {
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

  const loadMore = () => {
    setVisibleProducts((prev) => Math.min(prev + 4, allProducts.length))
  }

  return (
    <section className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold text-foreground mb-4 text-balance">All Products</h2>
          <p className="text-xl text-muted-foreground text-pretty max-w-2xl mx-auto">
            Explore our complete collection of fashion items for men, women, and kids
          </p>
        </div>

        {/* Horizontal scrollable product grid */}
        <div ref={scrollRef} className="overflow-x-auto pb-4 scrollbar-hide" style={{scrollbarWidth: 'none', msOverflowStyle: 'none'}}>
          <div className="flex space-x-6 w-max">
            {allProducts.slice(0, visibleProducts).map((product, index) => (
              <div
                key={product.id}
                className="group bg-card rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 hover-lift w-80 flex-shrink-0"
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

                  {/* Badges */}
                  <div className="absolute top-4 left-4 flex flex-col gap-2">
                    {product.isNew && <Badge className="bg-primary text-primary-foreground">New</Badge>}
                    {product.discount > 0 && <Badge variant="destructive">{product.discount}% OFF</Badge>}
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

                  <h3 className="font-semibold text-foreground mb-2 text-balance">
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
        </div>


      </div>
    </section>
  )
}
