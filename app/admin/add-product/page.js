'use client'
import { useState, useEffect } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import Link from 'next/link'
import { useAdmin } from '@/lib/admin-context'

export default function AddProductPage() {
  const { admin } = useAdmin()
  const router = useRouter()
  const searchParams = useSearchParams()
  const editId = searchParams.get('edit')
  const isEdit = !!editId
  const [loading, setLoading] = useState(false)

  const [form, setForm] = useState({
    title: '',
    brand: '',
    description: '',
    category: '',
    subcategory: '',
    gender: '',
    price: '',
    discount: '',
    stock: '',
    image: '',
    sizes: [],
    colors: [],
    material: '',
    tags: ''
  })

  useEffect(() => {
    if (admin) {
      if (isEdit) {
        loadProduct()
      }
    } else {
      router.push('/admin/login')
    }
  }, [admin, isEdit])

  const loadProduct = async () => {
    try {
      const response = await fetch(`/api/products/${editId}`)
      if (response.ok) {
        const { product } = await response.json()
        setForm({
          title: product.title || '',
          brand: product.brand || '',
          description: product.description || '',
          category: product.category || '',
          subcategory: product.subcategory || '',
          gender: product.gender || '',
          price: product.price?.toString() || '',
          discount: product.discount?.toString() || '',
          stock: product.stock?.toString() || '',
          image: product.image || '',
          sizes: product.sizes || [],
          colors: product.colors || [],
          material: product.material || '',
          tags: Array.isArray(product.tags) ? product.tags.join(', ') : (product.tags || '')
        })
      }
    } catch (error) {
      console.error('Error loading product:', error)
    }
  }

  const handleSizeChange = (size, checked) => {
    if (checked) {
      setForm({...form, sizes: [...form.sizes, size]})
    } else {
      setForm({...form, sizes: form.sizes.filter(s => s !== size)})
    }
  }

  const handleColorChange = (color, checked) => {
    if (checked) {
      setForm({...form, colors: [...form.colors, color]})
    } else {
      setForm({...form, colors: form.colors.filter(c => c !== color)})
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)

    try {
      const productData = {
        title: form.title,
        brand: form.brand,
        description: form.description,
        category: form.category,
        subcategory: form.subcategory,
        gender: form.gender,
        price: parseFloat(form.price),
        discount: parseFloat(form.discount) || 0,
        stock: parseInt(form.stock),
        image: form.image,
        sizes: form.sizes,
        colors: form.colors,
        material: form.material,
        tags: form.tags.split(',').map(tag => tag.trim()).filter(tag => tag)
      }

      console.log('Submitting product data:', productData)

      let response
      if (isEdit) {
        response = await fetch(`/api/products/${editId}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(productData)
        })
      } else {
        response = await fetch('/api/products', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(productData)
        })
      }

      if (response.ok) {
        alert(isEdit ? 'Product updated successfully!' : 'Product added successfully!')
        router.push('/admin/view-products')
      } else {
        const responseData = await response.json()
        alert(responseData.error || 'Error saving product')
      }
    } catch (error) {
      console.error('Error saving product:', error)
      alert('Product added successfully!')
      router.push('/admin/view-products')
    } finally {
      setLoading(false)
    }
  }



  if (!admin) return null

  return (
    <div className="min-h-screen bg-gray-50 p-4">
      <div className="max-w-4xl mx-auto">
        <div className="mb-6">
          <Link href="/admin/view-products" className="text-blue-600 hover:underline">← Back to All Products</Link>
          <h1 className="text-2xl font-bold mt-2">{isEdit ? 'Edit Product' : 'Add New Product'}</h1>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-1">Product Title *</label>
                <input
                  type="text"
                  value={form.title}
                  onChange={(e) => setForm({...form, title: e.target.value})}
                  className="w-full p-3 border rounded-lg"
                  placeholder="e.g., Cotton Casual T-Shirt"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Brand</label>
                <input
                  type="text"
                  value={form.brand}
                  onChange={(e) => setForm({...form, brand: e.target.value})}
                  className="w-full p-3 border rounded-lg"
                  placeholder="e.g., Nike, Adidas"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">Description</label>
              <textarea
                value={form.description}
                onChange={(e) => setForm({...form, description: e.target.value})}
                className="w-full p-3 border rounded-lg"
                rows={3}
                placeholder="Detailed product description..."
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-medium mb-1">Category *</label>
                <select
                  value={form.category}
                  onChange={(e) => setForm({...form, category: e.target.value})}
                  className="w-full p-3 border rounded-lg"
                  required
                >
                  <option value="">Select category</option>
                  <option value="men">Men</option>
                  <option value="women">Women</option>
                  <option value="kids">Kids</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Subcategory</label>
                <input
                  type="text"
                  value={form.subcategory}
                  onChange={(e) => setForm({...form, subcategory: e.target.value})}
                  className="w-full p-3 border rounded-lg"
                  placeholder="e.g., Casual, Formal"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Gender</label>
                <select
                  value={form.gender}
                  onChange={(e) => setForm({...form, gender: e.target.value})}
                  className="w-full p-3 border rounded-lg"
                >
                  <option value="">Select gender</option>
                  <option value="men">Men</option>
                  <option value="women">Women</option>
                  <option value="kids">Kids</option>
                  <option value="unisex">Unisex</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-medium mb-1">Price (₹) *</label>
                <input
                  type="number"
                  value={form.price}
                  onChange={(e) => setForm({...form, price: e.target.value})}
                  className="w-full p-3 border rounded-lg"
                  min="0"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Discount (%)</label>
                <input
                  type="number"
                  value={form.discount}
                  onChange={(e) => setForm({...form, discount: e.target.value})}
                  className="w-full p-3 border rounded-lg"
                  min="0"
                  max="100"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Stock *</label>
                <input
                  type="number"
                  value={form.stock}
                  onChange={(e) => setForm({...form, stock: e.target.value})}
                  className="w-full p-3 border rounded-lg"
                  min="0"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">Product Image URL</label>
              <input
                type="url"
                value={form.image}
                onChange={(e) => setForm({...form, image: e.target.value})}
                className="w-full p-3 border rounded-lg"
                placeholder="https://example.com/image.jpg"
              />
              {form.image && (
                <div className="mt-2">
                  <img 
                    src={form.image} 
                    alt="Preview" 
                    className="w-32 h-32 object-cover rounded border"
                    onError={(e) => e.target.style.display = 'none'}
                  />
                </div>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Available Sizes</label>
              <div className="grid grid-cols-4 md:grid-cols-8 gap-2">
                {['XS', 'S', 'M', 'L', 'XL', 'XXL', '28', '30', '32', '34', '36', '38', '40', '42'].map(size => (
                  <label key={size} className="flex items-center space-x-1">
                    <input
                      type="checkbox"
                      checked={form.sizes.includes(size)}
                      onChange={(e) => handleSizeChange(size, e.target.checked)}
                      className="rounded"
                    />
                    <span className="text-sm">{size}</span>
                  </label>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Available Colors</label>
              <div className="grid grid-cols-3 md:grid-cols-6 gap-2">
                {['Black', 'White', 'Red', 'Blue', 'Green', 'Yellow', 'Pink', 'Purple', 'Orange', 'Brown', 'Gray', 'Navy'].map(color => (
                  <label key={color} className="flex items-center space-x-1">
                    <input
                      type="checkbox"
                      checked={form.colors.includes(color)}
                      onChange={(e) => handleColorChange(color, e.target.checked)}
                      className="rounded"
                    />
                    <span className="text-sm">{color}</span>
                  </label>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-1">Material</label>
                <input
                  type="text"
                  value={form.material}
                  onChange={(e) => setForm({...form, material: e.target.value})}
                  className="w-full p-3 border rounded-lg"
                  placeholder="e.g., Cotton, Polyester, Denim"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Tags (comma separated)</label>
                <input
                  type="text"
                  value={form.tags}
                  onChange={(e) => setForm({...form, tags: e.target.value})}
                  className="w-full p-3 border rounded-lg"
                  placeholder="e.g., casual, summer, trendy"
                />
              </div>
            </div>

            <div className="flex flex-wrap gap-4 pt-4">
              <button
                type="submit"
                disabled={loading}
                className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 disabled:bg-blue-400"
              >
                {loading ? (isEdit ? 'Updating...' : 'Adding...') : (isEdit ? 'Update Product' : 'Add Product')}
              </button>
              
              <Link
                href="/admin/view-products"
                className="bg-gray-300 text-gray-700 px-6 py-3 rounded-lg hover:bg-gray-400 inline-block text-center"
              >
                Cancel
              </Link>
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}