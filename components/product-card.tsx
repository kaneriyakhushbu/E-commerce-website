"use client"

import { useState } from "react"
import Link from "next/link"
import { motion } from "framer-motion"
import { ShoppingBag, Heart, Eye, Star, Check } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { useCart } from "@/lib/cart-context"
import { toast } from "sonner"
import { Product } from "@/lib/products-data"

interface ProductCardProps {
  product: Product
  viewMode?: "grid" | "list"
}

export function ProductCard({ product, viewMode = "grid" }: ProductCardProps) {
  const [isAdded, setIsAdded] = useState(false)
  const [isHovered, setIsHovered] = useState(false)
  const { addToCart } = useCart()

  const handleAddToCart = (e?: React.MouseEvent) => {
    e?.preventDefault()
    e?.stopPropagation()
    
    addToCart(product)
    
    setIsAdded(true)
    toast.success(`✅ ${product.name} added to cart!`, {
      description: `Price: ₹${product.price}`
    })

    setTimeout(() => setIsAdded(false), 2000)
  }

  if (viewMode === "list") {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex bg-white/80 backdrop-blur-sm rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500 border border-amber-200/30 hover:border-amber-300/50"
        onHoverStart={() => setIsHovered(true)}
        onHoverEnd={() => setIsHovered(false)}
      >
        <div className="w-48 h-48 flex-shrink-0 relative overflow-hidden">
          <motion.img
            src={product.image || "/placeholder.svg"}
            alt={product.name}
            className="w-full h-full object-cover"
            animate={{ scale: isHovered ? 1.05 : 1 }}
            transition={{ duration: 0.5 }}
          />
          {product.isNew && (
            <Badge className="absolute top-3 left-3 bg-gradient-to-r from-amber-500 to-yellow-500 text-white">
              New
            </Badge>
          )}
          {product.discount && product.discount > 0 && (
            <Badge className="absolute top-3 right-3 bg-gradient-to-r from-red-500 to-pink-500 text-white">
              -{product.discount}%
            </Badge>
          )}
        </div>
        
        <div className="flex-1 p-6 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-2">
              {product.brand && (
                <Badge variant="outline" className="border-amber-300 text-amber-700">
                  {product.brand}
                </Badge>
              )}
              {product.rating && (
                <div className="flex items-center space-x-1">
                  <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                  <span className="text-sm font-medium text-amber-700">{product.rating}</span>
                  <span className="text-xs text-amber-600">({product.reviews || 0})</span>
                </div>
              )}
            </div>
            
            <h3 className="font-semibold text-lg text-amber-900 mb-2 line-clamp-2">
              {product.name}
            </h3>
            
            <div className="flex items-center space-x-2 mb-4">
              <span className="text-2xl font-bold bg-gradient-to-r from-amber-700 to-yellow-600 bg-clip-text text-transparent">
                ₹{product.price}
              </span>
              {product.originalPrice && product.originalPrice > product.price && (
                <span className="text-sm text-amber-600/60 line-through">
                  ₹{product.originalPrice}
                </span>
              )}
            </div>
          </div>
          
          <div className="flex items-center space-x-2">
            <Button 
              className="flex-1 bg-gradient-to-r from-amber-600 to-yellow-600 hover:from-amber-700 hover:to-yellow-700 text-white" 
              onClick={handleAddToCart}
              disabled={isAdded}
            >
              {isAdded ? (
                <>
                  <Check className="w-4 h-4 mr-2" />
                  Added
                </>
              ) : (
                <>
                  <ShoppingBag className="w-4 h-4 mr-2" />
                  Add to Cart
                </>
              )}
            </Button>
            <Button variant="outline" size="icon" className="border-amber-300 text-amber-700 hover:bg-amber-50">
              <Heart className="w-4 h-4" />
            </Button>
            <Button variant="outline" size="icon" className="border-amber-300 text-amber-700 hover:bg-amber-50" asChild>
              <Link href={`/product/${product._id || product.id}`}>
                <Eye className="w-4 h-4" />
              </Link>
            </Button>
          </div>
        </div>
      </motion.div>
    )
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -8 }}
      className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500 border border-gray-200 hover:border-gray-300"
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
    >
      <div className="relative aspect-[3/4] overflow-hidden">
        <motion.img
          src={product.image || "/placeholder.svg"}
          alt={product.name}
          className="w-full h-full object-cover"
          animate={{ scale: isHovered ? 1.1 : 1 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        />

        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-2">
          {product.isNew && (
            <Badge className="bg-blue-600 text-white shadow-lg">
              New
            </Badge>
          )}
          {product.discount && product.discount > 0 && (
            <Badge className="bg-gradient-to-r from-red-500 to-pink-500 text-white shadow-lg">
              -{product.discount}%
            </Badge>
          )}
        </div>

        {/* Wishlist Button */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: isHovered ? 1 : 0, scale: isHovered ? 1 : 0.8 }}
          transition={{ duration: 0.3 }}
          className="absolute top-3 right-3"
        >
          <Button
            size="icon"
            variant="secondary"
            className="bg-white/90 backdrop-blur-sm hover:bg-white shadow-lg border-0"
          >
            <Heart className="w-4 h-4 text-amber-600" />
          </Button>
        </motion.div>



        {/* Gradient Overlay */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: isHovered ? 1 : 0 }}
          transition={{ duration: 0.3 }}
          className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent"
        />
      </div>

      <div className="p-5">
        {/* Brand and Rating */}
        <div className="flex items-center justify-between mb-2">
          {product.brand && (
            <Badge variant="outline" className="border-gray-300 text-gray-700 bg-gray-50 text-xs">
              {product.brand}
            </Badge>
          )}
          {product.rating && (
            <div className="flex items-center space-x-1">
              <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
              <span className="text-xs font-medium text-gray-700">{product.rating}</span>
            </div>
          )}
        </div>

        {/* Product Name - ABOVE PRICE */}
        <h3 className="font-semibold text-lg text-black mb-3 line-clamp-2 leading-tight">
          {product.name || product.title}
        </h3>

        {/* Price */}
        <div className="flex items-center space-x-2 mb-3">
          <span className="text-2xl font-bold text-gray-900">
            ₹{product.price}
          </span>
          {product.originalPrice && product.originalPrice > product.price && (
            <span className="text-sm text-gray-500 line-through">
              ₹{product.originalPrice}
            </span>
          )}
        </div>

        {/* Add to Cart Button */}
        <Button
          className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold"
          onClick={handleAddToCart}
          disabled={isAdded}
        >
          {isAdded ? (
            <>
              <Check className="w-5 h-5 mr-2" />
              Added to Cart
            </>
          ) : (
            <>
              <ShoppingBag className="w-5 h-5 mr-2" />
              Add to Cart
            </>
          )}
        </Button>
      </div>
    </motion.div>
  )
}