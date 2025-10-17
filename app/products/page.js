'use client'

const mockProducts = [
  {
    id: 1,
    name: "Men's Cotton Casual T-Shirt",
    category: "T-Shirts",
    price: 899,
    stock: 25,
    image: "https://m.media-amazon.com/images/I/61VuVU94RnL._AC_UY218_.jpg"
  },
  {
    id: 2,
    name: "Women's Denim Jacket",
    category: "Jackets",
    price: 2499,
    stock: 12,
    image: "https://m.media-amazon.com/images/I/71kVQWnWURL._AC_UY218_.jpg"
  },
  {
    id: 3,
    name: "Classic Blue Jeans",
    category: "Jeans",
    price: 1899,
    stock: 0,
    image: "https://m.media-amazon.com/images/I/71cSNVdnEeL._AC_UY218_.jpg"
  },
  {
    id: 4,
    name: "Floral Summer Dress",
    category: "Dresses",
    price: 1599,
    stock: 8,
    image: "https://m.media-amazon.com/images/I/71Y8cv7ClJL._AC_UY218_.jpg"
  },
  {
    id: 5,
    name: "Leather Casual Shoes",
    category: "Shoes",
    price: 3299,
    stock: 15,
    image: "https://m.media-amazon.com/images/I/71qVQkVQzgL._AC_UY218_.jpg"
  },
  {
    id: 6,
    name: "Formal White Shirt",
    category: "Shirts",
    price: 1299,
    stock: 20,
    image: "https://m.media-amazon.com/images/I/61DUO0NqyyL._AC_UY218_.jpg"
  },
  {
    id: 7,
    name: "Sports Running Shoes",
    category: "Shoes",
    price: 2799,
    stock: 30,
    image: "https://m.media-amazon.com/images/I/61N4ydGBTXL._AC_UY218_.jpg"
  },
  {
    id: 8,
    name: "Woolen Winter Sweater",
    category: "Sweaters",
    price: 1999,
    stock: 5,
    image: "https://m.media-amazon.com/images/I/71HblAHs0XL._AC_UY218_.jpg"
  }
]

export default function ViewProducts() {
  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">All Products</h1>
          <p className="text-gray-600 mt-2">Discover our latest fashion collection</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {mockProducts.map((product) => (
            <div
              key={product.id}
              className="bg-white rounded-lg shadow-sm border hover:shadow-lg transition-shadow duration-300 overflow-hidden group"
            >
              <div className="aspect-square overflow-hidden bg-gray-100">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              
              <div className="p-4">
                <div className="mb-2">
                  <span className="text-xs font-medium text-blue-600 bg-blue-50 px-2 py-1 rounded">
                    {product.category}
                  </span>
                </div>
                
                <h3 className="font-semibold text-gray-900 mb-2 line-clamp-2">
                  {product.name}
                </h3>
                
                <div className="flex items-center justify-between mb-3">
                  <span className="text-2xl font-bold text-gray-900">
                    ₹{product.price.toLocaleString()}
                  </span>
                  <div className="text-right">
                    {product.stock > 0 ? (
                      <span className="text-sm text-green-600 font-medium">
                        In Stock ({product.stock})
                      </span>
                    ) : (
                      <span className="text-sm text-red-600 font-medium">
                        Out of Stock
                      </span>
                    )}
                  </div>
                </div>
                
                <button
                  className={`w-full py-2 px-4 rounded-lg font-medium transition-colors duration-200 ${
                    product.stock > 0
                      ? 'bg-blue-600 text-white hover:bg-blue-700'
                      : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                  }`}
                  disabled={product.stock === 0}
                >
                  View Details
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}