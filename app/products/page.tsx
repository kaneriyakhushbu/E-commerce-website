"use client"

import { useState, useEffect } from "react"
import { useSearchParams } from "next/navigation"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/Footer"
import { Search, Star, Package, ShoppingCart, Check, Filter } from "lucide-react"
import { useCart } from "@/lib/cart-context"
import { useToast } from "@/hooks/use-toast"
import { fetchProductsFromDB } from "@/lib/products-data"

// Mock data
const mockProducts = [
  {
    id: 1,
    name: "Cotton Casual T-Shirt",
    description: "Premium 100% cotton t-shirt with comfortable fit",
    price: 799,
    rating: 4.5,
    reviews: 234,
    image: "/placeholder.jpg",
    category: "T-Shirts",
    stock: 15,
    inStock: true
  },
  {
    id: 2,
    name: "Formal White Shirt",
    description: "Classic white formal shirt perfect for office wear",
    price: 1299,
    rating: 4.7,
    reviews: 189,
    image: "/placeholder.jpg",
    category: "Shirts",
    stock: 8,
    inStock: true
  },
  {
    id: 3,
    name: "Blue Denim Jeans",
    description: "Comfortable slim-fit jeans with stretch fabric",
    price: 2199,
    rating: 4.3,
    reviews: 156,
    image: "/placeholder.jpg",
    category: "Jeans",
    stock: 12,
    inStock: true
  },
  {
    id: 4,
    name: "Elegant Summer Dress",
    description: "Beautiful floral dress perfect for summer occasions",
    price: 1899,
    rating: 4.6,
    reviews: 145,
    image: "/placeholder.jpg",
    category: "Dresses",
    stock: 0,
    inStock: false
  },
  {
    id: 5,
    name: "Leather Jacket",
    description: "Premium leather jacket with modern biker style",
    price: 4999,
    rating: 4.8,
    reviews: 89,
    image: "/placeholder.jpg",
    category: "Jackets",
    stock: 5,
    inStock: true
  },
  {
    id: 6,
    name: "Running Sports Shoes",
    description: "Lightweight running shoes with excellent grip",
    price: 3299,
    rating: 4.4,
    reviews: 312,
    image: "/placeholder.jpg",
    category: "Shoes",
    stock: 18,
    inStock: true
  },
  {
    id: 7,
    name: "Designer Watch",
    description: "Stylish analog watch with leather strap",
    price: 2799,
    rating: 4.2,
    reviews: 78,
    image: "/placeholder.jpg",
    category: "Accessories",
    stock: 10,
    inStock: true
  },
  {
    id: 8,
    name: "Casual Polo Shirt",
    description: "Comfortable polo shirt for casual and semi-formal wear",
    price: 999,
    rating: 4.1,
    reviews: 167,
    image: "/placeholder.jpg",
    category: "Shirts",
    stock: 0,
    inStock: false
  },
  {
    id: 9,
    name: "Black Skinny Jeans",
    description: "Trendy black skinny jeans with perfect fit",
    price: 1799,
    rating: 4.5,
    reviews: 203,
    image: "/placeholder.jpg",
    category: "Jeans",
    stock: 14,
    inStock: true
  },
  {
    id: 10,
    name: "Party Dress",
    description: "Glamorous party dress with sequin details",
    price: 3499,
    rating: 4.7,
    reviews: 92,
    image: "/placeholder.jpg",
    category: "Dresses",
    stock: 7,
    inStock: true
  },
  {
    id: 11,
    name: "Denim Jacket",
    description: "Classic blue denim jacket with vintage wash",
    price: 2299,
    rating: 4.3,
    reviews: 134,
    image: "/placeholder.jpg",
    category: "Jackets",
    stock: 9,
    inStock: true
  },
  {
    id: 12,
    name: "Formal Leather Shoes",
    description: "Premium leather formal shoes for business wear",
    price: 4299,
    rating: 4.6,
    reviews: 178,
    image: "/placeholder.jpg",
    category: "Shoes",
    stock: 6,
    inStock: true
  }
]

function AddToCartButton({ product }) {
  const { dispatch } = useCart()
  const { toast } = useToast()
  const [isAdded, setIsAdded] = useState(false)

  const handleAddToCart = () => {
    dispatch({ 
      type: 'ADD_ITEM', 
      payload: {
        id: product.id || product._id,
        name: product.name || product.title,
        price: product.price,
        image: product.image || product.images?.[0] || '/placeholder.jpg',
        category: product.category || '',
        brand: product.brand || 'Fashion Store',
        color: 'default',
        size: 'default',
        quantity: 1
      }
    })
    setIsAdded(true)
    
    toast({
      title: "Added to cart!",
      description: `${product.name} has been added to your cart.`,
    })
    
    setTimeout(() => {
      setIsAdded(false)
    }, 2000)
  }

  return (
    <button
      onClick={handleAddToCart}
      disabled={!(product.inStock !== false && (product.stock === undefined || product.stock > 0)) || isAdded}
      className={`w-full py-2 px-4 rounded-lg font-medium transition-colors text-sm flex items-center justify-center gap-2 ${
        !(product.inStock !== false && (product.stock === undefined || product.stock > 0))
          ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
          : isAdded
          ? 'bg-green-500 text-white'
          : 'bg-blue-600 hover:bg-blue-700 text-white'
      }`}
    >
      {!(product.inStock !== false && (product.stock === undefined || product.stock > 0)) ? (
        'Out of Stock'
      ) : isAdded ? (
        <>
          <Check className="w-4 h-4" />
          Added to Cart
        </>
      ) : (
        <>
          <ShoppingCart className="w-4 h-4" />
          Add to Cart
        </>
      )}
    </button>
  )
}

export default function ViewProductsPage() {
  const [products, setProducts] = useState([])
  const [filteredProducts, setFilteredProducts] = useState([])
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [loading, setLoading] = useState(true)
  const searchParams = useSearchParams()
  
  const categories = ['All', 'men', 'women', 'kids']
  
  useEffect(() => {
    // Get search query from URL parameters
    const urlSearch = searchParams.get('search')
    if (urlSearch) {
      setSearchTerm(urlSearch)
    }
    fetchProducts()
  }, [])
  
  useEffect(() => {
    filterProducts()
  }, [searchTerm, selectedCategory, products])

  const fetchProducts = async () => {
    try {
      setLoading(true)
      const dbProducts = await fetchProductsFromDB()
      
      if (dbProducts && dbProducts.length > 0) {
        setProducts(dbProducts)
      } else {
        // Fallback to mock data if no products in database
        setProducts(mockProducts)
      }
    } catch (error) {
      console.error('Error fetching products:', error)
      // Fallback to mock data on error
      setProducts(mockProducts)
    } finally {
      setLoading(false)
    }
  }

  const filterProducts = () => {
    let filtered = products

    // Filter by search term
    if (searchTerm.trim()) {
      filtered = filtered.filter(product => 
        (product.name || product.title || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
        (product.description || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
        (product.brand || '').toLowerCase().includes(searchTerm.toLowerCase())
      )
    }

    // Filter by category
    if (selectedCategory !== 'All') {
      filtered = filtered.filter(product => 
        product.category === selectedCategory
      )
    }

    setFilteredProducts(filtered)
  }

  const renderStars = (rating) => {
    const stars = []
    const fullStars = Math.floor(rating)
    const hasHalfStar = rating % 1 !== 0
    
    for (let i = 0; i < fullStars; i++) {
      stars.push(<Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />)
    }
    
    if (hasHalfStar) {
      stars.push(<Star key="half" className="w-4 h-4 fill-yellow-400/50 text-yellow-400" />)
    }
    
    const remainingStars = 5 - Math.ceil(rating)
    for (let i = 0; i < remainingStars; i++) {
      stars.push(<Star key={`empty-${i}`} className="w-4 h-4 text-gray-300" />)
    }
    
    return stars
  }

  return (
    <main className="min-h-screen bg-gray-50">
      <Navbar />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            All Products
          </h1>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Discover our amazing collection of fashion products for men, women, and kids
          </p>
        </div>

        {/* Search and Filter Bar */}
        <div className="bg-white rounded-lg shadow-sm p-6 mb-8">
          <div className="flex flex-col md:flex-row gap-4">
            {/* Search Bar */}
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Search products by name..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            
            {/* Category Filter */}
            <div className="md:w-64 relative">
              <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent appearance-none bg-white"
              >
                {categories.map(category => (
                  <option key={category} value={category}>
                    {category === 'All' ? 'All Categories' : category.charAt(0).toUpperCase() + category.slice(1)}
                  </option>
                ))}
              </select>
            </div>
          </div>
          
          {/* Results Count */}
          <div className="mt-4 text-sm text-gray-600">
            {searchParams.get('search') && (
              <span className="font-medium">Search results for "{searchParams.get('search')}": </span>
            )}
            Showing {filteredProducts.length} of {products.length} products
          </div>
        </div>

        {/* Products Grid */}
        {loading ? (
          <div className="text-center py-16 bg-white rounded-lg shadow-sm">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
            <p className="text-gray-600">Loading products...</p>
          </div>
        ) : filteredProducts.length === 0 ? (
          <div className="text-center py-16 bg-white rounded-lg shadow-sm">
            <Package className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-2xl font-semibold text-gray-900 mb-4">No products available</h3>
            <p className="text-gray-600 mb-8">
              Try adjusting your search or filter criteria
            </p>
            <button 
              onClick={() => { 
                setSearchTerm(''); 
                setSelectedCategory('All')
                window.history.replaceState({}, '', '/products')
              }}
              className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors"
            >
              Clear Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredProducts.map((product) => (
              <div
                key={product.id}
                className="bg-white rounded-lg shadow-sm hover:shadow-lg transition-all duration-300 overflow-hidden border border-gray-200"
              >
                {/* Product Image */}
                <div className="relative aspect-square overflow-hidden">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                    onError={(e) => {
                      e.currentTarget.src = "/placeholder.svg"
                    }}
                  />
                </div>

                {/* Product Info */}
                <div className="p-4">
                  {/* Product Name */}
                  <h3 className="font-medium text-gray-900 mb-2 line-clamp-2 text-sm">
                    {product.name || product.title}
                  </h3>

                  {/* Description */}
                  <p className="text-sm text-gray-600 mb-3 line-clamp-2">
                    {product.description}
                  </p>

                  {/* Price */}
                  <div className="mb-3">
                    <span className="text-xl font-bold text-gray-900">
                      ₹{(product.price || 0).toLocaleString()}
                    </span>
                  </div>

                  {/* Rating */}
                  <div className="flex items-center mb-3">
                    <div className="flex items-center mr-2">
                      {renderStars(product.rating || 4.0)}
                    </div>
                    <span className="text-sm text-gray-600">
                      {product.rating || 4.0} ({product.reviews || 0} reviews)
                    </span>
                  </div>

                  {/* Stock Status */}
                  <div className="mb-4">
                    {(product.inStock !== false && (product.stock === undefined || product.stock > 0)) ? (
                      <span className="text-sm text-green-600 font-medium">In Stock</span>
                    ) : (
                      <span className="text-sm text-red-600 font-medium">Out of Stock</span>
                    )}
                  </div>

                  {/* Add to Cart Button */}
                  <AddToCartButton product={product} />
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