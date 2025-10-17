"use client"

import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { useCart } from "@/lib/cart-context"
import { useToast } from "@/hooks/use-toast"
import { Heart, ShoppingBag, Star } from "lucide-react"
import Link from "next/link"

const products = [
  {
    id: 1,
    name: "Classic White Shirt",
    price: 89,
    originalPrice: 120,
    rating: 4.8,
    reviews: 124,
    image: "/classic-white-shirt-fashion-product.jpg",
    category: "Men",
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
    isNew: true,
    discount: 25,
  },
  {
    id: 28,
    name: "Striped T-Shirt",
    price: 49,
    originalPrice: 65,
    rating: 4.6,
    reviews: 234,
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&h=600&fit=crop&crop=center",
    category: "Women",
    isNew: true,
    discount: 25,
  },
  {
    id: 29,
    name: "Formal Blazer",
    price: 199,
    originalPrice: 259,
    rating: 4.8,
    reviews: 156,
    image: "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=400&h=600&fit=crop&crop=center",
    category: "Men",
    isNew: true,
    discount: 23,
  },
  {
    id: 30,
    name: "Floral Midi Dress",
    price: 129,
    originalPrice: 180,
    rating: 4.7,
    reviews: 189,
    image: "https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?w=400&h=600&fit=crop&crop=center",
    category: "Women",
    isNew: false,
    discount: 28,
  },
  {
    id: 31,
    name: "Knit Cardigan",
    price: 89,
    originalPrice: 119,
    rating: 4.5,
    reviews: 267,
    image: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=400&h=600&fit=crop&crop=center",
    category: "Women",
    isNew: true,
    discount: 25,
  },
]

export function TrendingProducts() {
  const { dispatch } = useCart()
  const { toast } = useToast()

  const handleAddToCart = (product: typeof products[0]) => {
    dispatch({
      type: "ADD_ITEM",
      payload: {
        id: product.id,
        name: product.name,
        price: product.price,
        originalPrice: product.originalPrice,
        image: product.image,
        category: product.category,
        brand: "StyleHub",
        color: "default",
        size: "M",
        quantity: 1,
      },
    })

    toast({
      title: "Added to cart!",
      description: product.name,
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

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {products.map((product, index) => (
            <div
              key={product.id}
              className={`group bg-card rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 hover-lift animate-fade-in-up`}
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="relative aspect-[3/4] overflow-hidden">
                <img
                  src={product.image || "/placeholder.svg"}
                  alt={product.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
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
                  <Button className="w-full group/btn" onClick={() => handleAddToCart(product)}>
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

                <div className="flex items-center space-x-2">
                  <span className="text-xl font-bold text-foreground">${product.price}</span>
                  {product.originalPrice > product.price && (
                    <span className="text-sm text-muted-foreground line-through">${product.originalPrice}</span>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12 animate-fade-in-up animate-delay-300">
          <Button size="lg" variant="outline" asChild>
            <Link href="/products">View All Products</Link>
          </Button>
        </div>
      </div>
    </section>
  )
}
