"use client"

import { useState } from "react"
import Link from "next/link"
import { motion, AnimatePresence } from "framer-motion"
import { ShoppingBag, Heart, Eye, Star, Check, Plus } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { useCart } from "@/lib/cart-context"
import { useToast } from "@/hooks/use-toast"
import { Product } from "@/lib/products-data"

interface EnhancedProductCardProps {
  product: Product
  viewMode?: "grid" | "list"
}

export function EnhancedProductCard({ product, viewMode = "grid" }: EnhancedProductCardProps) {
  const [isAdded, setIsAdded] = useState(false)
  const [isHovered, setIsHovered] = useState(false)
  const [showNotification, setShowNotification] = useState(false)
  const { dispatch, state } = useCart()
  const { toast } = useToast()

  const productId = product._id || product.id || Math.random()
  const isInCart = state.items.some(item => item.id === (typeof productId === 'string' ? productId.slice(-8) : productId))

  const handleAddToCart = () => {
    const cartItem = {
      id: typeof productId === 'string' ? productId.slice(-8) : productId,
      name: product.name || 'Product',
      price: product.price,
      originalPrice: product.originalPrice,
      image: product.image || '/placeholder.svg',
      category: product.category,
      brand: product.brand || 'Unknown',
      color: product.colors?.[0] || 'Default',
      size: product.sizes?.[0] || 'One Size',
      quantity: 1,
    }

    dispatch({ type: "ADD_ITEM", payload: cartItem })

    setIsAdded(true)
    setShowNotification(true)
    
    toast({
      title: "✅ Added to cart!",
      description: product.name,
      duration: 2000,
    })

    setTimeout(() => {
      setIsAdded(false)
      setShowNotification(false)
    }, 2000)
  }

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    handleAddToCart()
  }

  if (viewMode === "list") {
    return (
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        className="flex bg-white/90 backdrop-blur-sm rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500 border border-amber-200/30 hover:border-amber-300/50"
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
            onError={(e) => {
              e.currentTarget.src = '/placeholder.svg'
            }}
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
            <motion.div
              whileTap={{ scale: 0.95 }}
              className="flex-1"
            >
              <Button 
                className={`w-full transition-all duration-300 ${
                  isAdded || isInCart
                    ? 'bg-green-600 hover:bg-green-700 text-white'
                    : 'bg-gradient-to-r from-amber-600 to-yellow-600 hover:from-amber-700 hover:to-yellow-700 text-white hover:shadow-lg hover:shadow-amber-500/25'
                }`}
                onClick={handleAddToCart}
                disabled={isAdded}
              >
                {isAdded ? (
                  <>
                    <Check className="w-4 h-4 mr-2" />
                    Added to Cart
                  </>
                ) : isInCart ? (
                  <>
                    <Plus className="w-4 h-4 mr-2" />
                    Add More
                  </>
                ) : (
                  <>
                    <ShoppingBag className="w-4 h-4 mr-2" />
                    Add to Cart
                  </>
                )}
              </Button>
            </motion.div>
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
      className="group bg-white/90 backdrop-blur-sm rounded-2xl overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-500 border border-amber-200/30 hover:border-amber-300/50 relative"
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
    >
      {/* Notification */}
      <AnimatePresence>
        {showNotification && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: -20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: -20 }}
            className="absolute top-4 left-4 right-4 z-20 bg-green-500 text-white px-3 py-2 rounded-lg text-sm font-medium text-center shadow-lg"
          >
            ✅ Added to cart!
          </motion.div>
        )}
      </AnimatePresence>

      <div className="relative aspect-[3/4] overflow-hidden">
        <motion.img
          src={product.image || "/placeholder.svg"}
          alt={product.name}
          className="w-full h-full object-cover"
          animate={{ scale: isHovered ? 1.1 : 1 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          onError={(e) => {
            e.currentTarget.src = '/placeholder.svg'
          }}
        />

        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-2">
          {product.isNew && (
            <Badge className="bg-gradient-to-r from-amber-500 to-yellow-500 text-white shadow-lg">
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

        {/* Quick Add Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: isHovered ? 1 : 0, y: isHovered ? 0 : 20 }}
          transition={{ duration: 0.3, delay: 0.1 }}
          className="absolute bottom-3 left-3 right-3 flex gap-2"
        >
          <motion.div
            whileTap={{ scale: 0.95 }}
            className="flex-1"
          >
            <Button
              className={`w-full transition-all duration-300 ${
                isAdded || isInCart
                  ? 'bg-green-600 hover:bg-green-700 text-white'
                  : 'bg-gradient-to-r from-amber-600 to-yellow-600 hover:from-amber-700 hover:to-yellow-700 text-white shadow-lg hover:shadow-amber-500/25'
              }`}
              onClick={handleQuickAdd}
              disabled={isAdded}
            >
              {isAdded ? (
                <>
                  <Check className="w-4 h-4 mr-2" />
                  Added
                </>
              ) : isInCart ? (
                <>
                  <Plus className="w-4 h-4 mr-2" />
                  Add More
                </>
              ) : (
                <>
                  <ShoppingBag className="w-4 h-4 mr-2" />
                  Quick Add
                </>
              )}
            </Button>
          </motion.div>
          <Button
            variant="secondary"
            size="icon"
            className="bg-white/90 backdrop-blur-sm hover:bg-white shadow-lg border-0"
            asChild
          >
            <Link href={`/product/${product._id || product.id}`}>
              <Eye className="w-4 h-4 text-amber-600" />
            </Link>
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
        <div className="flex items-center justify-between mb-2">
          {product.brand && (
            <Badge variant="outline" className="border-amber-300 text-amber-700 bg-amber-50/50">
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

        <h3 className="font-semibold text-amber-900 mb-3 text-balance line-clamp-2 group-hover:text-amber-800 transition-colors">
          {product.name}
        </h3>

        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <span className="text-xl font-bold bg-gradient-to-r from-amber-700 to-yellow-600 bg-clip-text text-transparent">
              ₹{product.price}
            </span>
            {product.originalPrice && product.originalPrice > product.price && (
              <span className="text-sm text-amber-600/60 line-through">
                ₹{product.originalPrice}
              </span>
            )}
          </div>
          <Button
            variant="outline"
            size="sm"
            className="border-amber-300 text-amber-700 hover:bg-amber-50"
            asChild
          >
            <Link href={`/product/${product._id || product.id}`}>
              View Details
            </Link>
          </Button>
        </div>
      </div>
    </motion.div>
  )
}