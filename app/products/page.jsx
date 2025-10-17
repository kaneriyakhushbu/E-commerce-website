'use client'
import { motion } from 'framer-motion'
import { ShoppingBag, User } from 'lucide-react'
import Link from 'next/link'
import ProductCard from '@/components/ecommerce/ProductCard'
import { useCart } from '@/context/CartContext'

const products = [
  { id: 101, name: "Summer Dress", price: 1299, image: "/elegant-summer-dress-fashion-product.jpg" },
  { id: 102, name: "Denim Jacket", price: 2499, image: "/casual-denim-jacket-fashion-product.jpg" },
  { id: 103, name: "White Sneakers", price: 1999, image: "/placeholder.jpg" },
  { id: 104, name: "Cotton T-Shirt", price: 899, image: "/classic-white-shirt-fashion-product.jpg" },
  { id: 105, name: "Black Jeans", price: 1799, image: "/placeholder.jpg" },
  { id: 106, name: "Casual Hoodie", price: 1599, image: "/kids-colorful-hoodie-fashion-product.jpg" }
]

export default function ProductsPage() {
  const { getCartCount } = useCart()

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center gap-2">
              <ShoppingBag className="w-8 h-8 text-blue-600" />
              <h1 className="text-2xl font-bold text-gray-900">Fashion Store</h1>
            </div>
            
            <Link href="/user">
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg relative"
              >
                <User className="w-5 h-5" />
                <span>View Cart</span>
                {getCartCount() > 0 && (
                  <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full w-6 h-6 flex items-center justify-center">
                    {getCartCount()}
                  </span>
                )}
              </motion.div>
            </Link>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-2">Featured Products</h2>
          <p className="text-gray-600">Discover our latest fashion collection</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {products.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <ProductCard product={product} />
            </motion.div>
          ))}
        </div>
      </main>
    </div>
  )
}