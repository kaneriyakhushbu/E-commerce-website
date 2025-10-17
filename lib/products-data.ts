// Product interface for the fashion store
export interface Product {
  _id?: string
  id?: number
  name: string
  price: number
  originalPrice?: number
  rating?: number
  reviews?: number
  image: string
  category: string
  brand?: string
  colors?: string[]
  sizes?: string[]
  isNew?: boolean
  discount?: number
  description?: string
  stock?: number
}

// Database product fetching functions
export const fetchProductsFromDB = async (): Promise<Product[]> => {
  try {
    const response = await fetch('/api/products')
    if (!response.ok) throw new Error('Failed to fetch products')
    const data = await response.json()
    return data.products || []
  } catch (error) {
    console.error('Error fetching products:', error)
    return []
  }
}

export const fetchProductsByCategory = async (category: string): Promise<Product[]> => {
  try {
    const response = await fetch(`/api/products?category=${category}`)
    if (!response.ok) throw new Error('Failed to fetch products')
    const data = await response.json()
    return data.products || []
  } catch (error) {
    console.error('Error fetching products by category:', error)
    return []
  }
}

export const fetchProductById = async (id: string): Promise<Product | null> => {
  try {
    const response = await fetch(`/api/products/${id}`)
    if (!response.ok) throw new Error('Failed to fetch product')
    return await response.json()
  } catch (error) {
    console.error('Error fetching product by ID:', error)
    return null
  }
}

// Legacy functions for backward compatibility (now fetch from database)
export const menProducts = async (): Promise<Product[]> => {
  return await fetchProductsByCategory('men')
}

export const womenProducts = async (): Promise<Product[]> => {
  return await fetchProductsByCategory('women')
}

export const kidsProducts = async (): Promise<Product[]> => {
  return await fetchProductsByCategory('kids')
}

// Filter utility functions
export const filterProducts = (products: Product[] | undefined, filters: any): Product[] => {
  if (!products || !Array.isArray(products)) return []
  let filtered = [...products]

  // Filter by price range
  if (filters.priceRange && filters.priceRange.length === 2) {
    filtered = filtered.filter(
      (product) => product.price >= filters.priceRange[0] && product.price <= filters.priceRange[1]
    )
  }

  // Filter by brands
  if (filters.brands && filters.brands.length > 0) {
    filtered = filtered.filter((product) => filters.brands?.includes(product.brand))
  }

  // Filter by sizes
  if (filters.sizes && filters.sizes.length > 0) {
    filtered = filtered.filter((product) => 
      product.sizes?.some((size) => filters.sizes.includes(size))
    )
  }

  return filtered
}

// Get all products from database
export const getAllProducts = async (): Promise<Product[]> => {
  return await fetchProductsFromDB()
}

// Get products by category from database
export const getProductsByCategory = async (category: string): Promise<Product[]> => {
  return await fetchProductsByCategory(category)
}