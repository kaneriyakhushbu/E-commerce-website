"use client"

import { useState, useEffect, useRef } from "react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { useCart } from "@/lib/cart-context"
import { CartToast } from "@/components/cart-toast"
import { Heart, ShoppingBag, Star, ChevronLeft, ChevronRight, Pause, Play } from "lucide-react"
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
]

export function AllProducts() {
  const [visibleProducts, setVisibleProducts] = useState(8)
  const [showToast, setShowToast] = useState(false)
  const [addedProduct, setAddedProduct] = useState("")
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isAutoScrolling, setIsAutoScrolling] = useState(true)
  const scrollContainerRef = useRef<HTMLDivElement>(null)
  const { dispatch } = useCart()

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

    setAddedProduct(product.name)
    setShowToast(true)
  }

  // Auto-scroll functionality
  useEffect(() => {
    if (!isAutoScrolling) return

    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => {
        const maxIndex = Math.max(0, allProducts.length - 4)
        return prevIndex >= maxIndex ? 0 : prevIndex + 1
      })
    }, 3000)

    return () => clearInterval(interval)
  }, [isAutoScrolling])

  // Scroll to current index
  useEffect(() => {
    if (scrollContainerRef.current) {
      const cardWidth = 320
      scrollContainerRef.current.scrollTo({
        left: currentIndex * cardWidth,
        behavior: 'smooth'
      })
    }
  }, [currentIndex])

  const handlePrevious = () => {
    setCurrentIndex((prevIndex) => {
      const maxIndex = Math.max(0, allProducts.length - 4)
      return prevIndex <= 0 ? maxIndex : prevIndex - 1
    })
  }

  const handleNext = () => {
    setCurrentIndex((prevIndex) => {
      const maxIndex = Math.max(0, allProducts.length - 4)
      return prevIndex >= maxIndex ? 0 : prevIndex + 1
    })
  }

  const toggleAutoScroll = () => {
    setIsAutoScrolling(!isAutoScrolling)
  }

  const loadMore = () => {
    setVisibleProducts((prev) => Math.min(prev + 4, allProducts.length))
  }

  return (
    <section className="py-20 bg-gradient-to-br from-background via-background to-muted/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium mb-4">
            <Star className="w-4 h-4" />
            Featured Collection
          </div>
          <h2 className="text-4xl lg:text-5xl font-bold text-foreground mb-4 text-balance">
            All Products
          </h2>
          <p className="text-xl text-muted-foreground text-pretty max-w-2xl mx-auto">
            Explore our complete collection of fashion items for men, women, and kids
          </p>
        </div>

        {/* Auto-scrolling Product Carousel */}
        <div className="relative mb-16">
          {/* Controls */}
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-4">
              <Button
                variant="outline"
                size="icon"
                onClick={handlePrevious}
                className="rounded-full hover:bg-primary hover:text-primary-foreground transition-all duration-200"
              >
                <ChevronLeft className="w-4 h-4" />
              </Button>
              <Button
                variant="outline"
                size="icon"
                onClick={handleNext}
                className="rounded-full hover:bg-primary hover:text-primary-foreground transition-all duration-200"
              >
                <ChevronRight className="w-4 h-4" />
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={toggleAutoScroll}
                className="rounded-full hover:bg-primary hover:text-primary-foreground transition-all duration-200"
              >
                {isAutoScrolling ? (
                  <>
                    <Pause className="w-4 h-4 mr-2" /> Pause
                  </>
                ) : (
                  <>
                    <Play className="w-4 h-4 mr-2" /> Play
                  </>
                )}
              </Button>
            </div>
            <div className="text-sm text-muted-foreground">
              {currentIndex + 1} - {Math.min(currentIndex + 4, allProducts.length)} of {allProducts.length}
            </div>
          </div>

          {/* Scrolling Container */}
          <div 
            ref={scrollContainerRef}
            className="flex gap-6 overflow-x-auto scrollbar-hide scroll-smooth pb-4"
            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
            onMouseEnter={() => setIsAutoScrolling(false)}
            onMouseLeave={() => setIsAutoScrolling(true)}
          >
            {allProducts.map((product) => (
              <div
                key={product.id}
                className="group bg-card rounded-2xl overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-500 hover-lift flex-shrink-0 w-80 border border-border/50 hover:border-primary/20"
              >
                <div className="relative aspect-[3/4] overflow-hidden bg-gradient-to-br from-muted/50 to-muted">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
                    onError={(e) => {
                      e.currentTarget.src = "/placeholder.svg"
                    }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                  {/* Enhanced Badges */}
                  <div className="absolute top-4 left-4 flex flex-col gap-2">
                    {product.isNew && (
                      <Badge className="bg-gradient-to-r from-primary to-primary/80 text-primary-foreground shadow-lg animate-pulse">
                        ✨ New
                      </Badge>
                    )}
                    {product.discount > 0 && (
                      <Badge className="bg-gradient-to-r from-red-500 to-red-600 text-white shadow-lg">
                        🔥 {product.discount}% OFF
                      </Badge>
                    )}
                  </div>

                  {/* Enhanced Wishlist Button */}
                  <Button
                    size="icon"
                    variant="secondary"
                    className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-all duration-300 hover:scale-110 bg-white/90 hover:bg-white shadow-lg backdrop-blur-sm"
                  >
                    <Heart className="w-4 h-4 hover:text-red-500 transition-colors" />
                  </Button>

                  {/* Enhanced Quick Add to Cart */}
                  <div className="absolute bottom-4 left-4 right-4 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-2 group-hover:translate-y-0">
                    <Button 
                      className="w-full bg-gradient-to-r from-primary to-primary/80 hover:from-primary/90 hover:to-primary shadow-lg backdrop-blur-sm" 
                      onClick={() => handleAddToCart(product)}
                    >
                      <ShoppingBag className="w-4 h-4 mr-2" />
                      Add to Cart
                    </Button>
                  </div>
                </div>

                <div className="p-6 bg-gradient-to-b from-card to-card/95">
                  <div className="flex items-center justify-between mb-3">
                    <Badge variant="outline" className="text-xs bg-gradient-to-r from-muted to-muted/80 border-primary/20">
                      {product.category}
                    </Badge>
                    <div className="flex items-center space-x-1 bg-yellow-50 dark:bg-yellow-900/20 px-2 py-1 rounded-full">
                      <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                      <span className="text-sm font-medium">{product.rating}</span>
                      <span className="text-xs text-muted-foreground">({product.reviews})</span>
                    </div>
                  </div>

                  <h3 className="font-semibold text-foreground mb-3 text-balance leading-tight">
                    <Link href={`/product/${product.id}`} className="hover:text-primary transition-all duration-200 hover:underline decoration-primary/30 underline-offset-2">
                      {product.name}
                    </Link>
                  </h3>

                  <div className="flex items-center space-x-2 mb-4">
                    <span className="text-2xl font-bold bg-gradient-to-r from-primary to-primary/80 bg-clip-text text-transparent">
                      ${product.price}
                    </span>
                    {product.originalPrice > product.price && (
                      <span className="text-sm text-muted-foreground line-through bg-muted/50 px-2 py-1 rounded">
                        ${product.originalPrice}
                      </span>
                    )}
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <div className="flex space-x-1">
                        {product.colors.slice(0, 3).map((color, i) => (
                          <div
                            key={i}
                            className="w-5 h-5 rounded-full border-2 border-white shadow-sm hover:scale-110 transition-transform cursor-pointer"
                            style={{ backgroundColor: color === "white" ? "#f8f9fa" : color }}
                          />
                        ))}
                        {product.colors.length > 3 && (
                          <span className="text-xs text-muted-foreground bg-muted/50 px-2 py-1 rounded-full">
                            +{product.colors.length - 3}
                          </span>
                        )}
                      </div>
                    </div>
                    <span className="text-xs font-medium text-muted-foreground bg-muted/30 px-2 py-1 rounded-full">
                      {product.brand}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Progress Indicators */}
          <div className="flex justify-center mt-6 space-x-2">
            {Array.from({ length: Math.ceil(allProducts.length / 4) }).map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index * 4)}
                className={`w-2 h-2 rounded-full transition-all duration-300 ${
                  Math.floor(currentIndex / 4) === index
                    ? 'bg-primary w-8'
                    : 'bg-muted-foreground/30 hover:bg-muted-foreground/50'
                }`}
              />
            ))}
          </div>
        </div>

        {/* Traditional Grid View */}
        <div className="mb-12">
          <div className="flex items-center justify-between mb-8">
            <h3 className="text-2xl font-bold text-foreground">Browse All Products</h3>
            <Badge variant="outline" className="text-sm">
              {allProducts.length} Products
            </Badge>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {allProducts.slice(0, visibleProducts).map((product) => (
              <div
                key={`grid-${product.id}`}
                className="group bg-card rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 hover-lift border border-border/50 hover:border-primary/20"
              >
                <div className="relative aspect-[3/4] overflow-hidden bg-gradient-to-br from-muted/50 to-muted">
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

        {/* Load More Button */}
        {visibleProducts < allProducts.length && (
          <div className="text-center">
            <Button 
              onClick={loadMore} 
              size="lg" 
              className="px-8 bg-gradient-to-r from-primary to-primary/80 hover:from-primary/90 hover:to-primary shadow-lg"
            >
              Load More Products ({allProducts.length - visibleProducts} remaining)
            </Button>
          </div>
        )}
      </div>
      
      <CartToast 
        show={showToast} 
        productName={addedProduct}
        onClose={() => setShowToast(false)}
      />
    </section>
  )
}