const mongoose = require('mongoose')

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/fashion-store'

const ProductSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: String,
  category: { type: String, required: true },
  subcategory: String,
  brand: String,
  price: { type: Number, required: true },
  discount: { type: Number, default: 0 },
  stock: { type: Number, required: true },
  image: String,
  sizes: [String],
  colors: [String],
  material: String,
  gender: String,
  tags: [String]
}, { timestamps: true })

const Product = mongoose.models.Product || mongoose.model('Product', ProductSchema)

const sampleProducts = [
  {
    title: 'Classic White Shirt',
    description: 'A timeless white shirt perfect for any occasion',
    category: 'men',
    subcategory: 'formal',
    brand: 'StyleHub',
    price: 2499,
    discount: 10,
    stock: 50,
    image: 'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=400',
    sizes: ['S', 'M', 'L', 'XL'],
    colors: ['White'],
    material: 'Cotton',
    gender: 'men',
    tags: ['formal', 'office', 'classic']
  },
  {
    title: 'Men Casual T-Shirt',
    description: 'Comfortable cotton t-shirt for everyday wear',
    category: 'men',
    subcategory: 'casual',
    brand: 'StyleHub',
    price: 1299,
    discount: 5,
    stock: 75,
    image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400',
    sizes: ['S', 'M', 'L', 'XL'],
    colors: ['Black', 'Navy', 'Gray'],
    material: 'Cotton',
    gender: 'men',
    tags: ['casual', 'comfortable', 'everyday']
  },
  {
    title: 'Summer Floral Dress',
    description: 'Light and breezy summer dress with floral print',
    category: 'women',
    subcategory: 'casual',
    brand: 'FashionForward',
    price: 3999,
    discount: 15,
    stock: 30,
    image: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=400',
    sizes: ['XS', 'S', 'M', 'L'],
    colors: ['Blue', 'Pink', 'Yellow'],
    material: 'Cotton Blend',
    gender: 'women',
    tags: ['summer', 'casual', 'floral']
  },
  {
    title: 'Women Elegant Blouse',
    description: 'Sophisticated blouse perfect for office wear',
    category: 'women',
    subcategory: 'formal',
    brand: 'FashionForward',
    price: 2799,
    discount: 12,
    stock: 40,
    image: 'https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=400',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: ['White', 'Black', 'Navy'],
    material: 'Silk Blend',
    gender: 'women',
    tags: ['formal', 'office', 'elegant']
  },
  {
    title: 'Kids Denim Jacket',
    description: 'Stylish denim jacket for kids',
    category: 'kids',
    subcategory: 'outerwear',
    brand: 'KidsStyle',
    price: 1999,
    discount: 20,
    stock: 25,
    image: 'https://images.unsplash.com/photo-1503944583220-79d8926ad5e2?w=400',
    sizes: ['2-3Y', '4-5Y', '6-7Y', '8-9Y'],
    colors: ['Blue', 'Black'],
    material: 'Denim',
    gender: 'unisex',
    tags: ['kids', 'denim', 'casual']
  },
  {
    title: 'Kids Colorful T-Shirt',
    description: 'Fun and colorful t-shirt for active kids',
    category: 'kids',
    subcategory: 'casual',
    brand: 'KidsStyle',
    price: 899,
    discount: 10,
    stock: 60,
    image: 'https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?w=400',
    sizes: ['2-3Y', '4-5Y', '6-7Y', '8-9Y', '10-11Y'],
    colors: ['Red', 'Blue', 'Green', 'Yellow'],
    material: 'Cotton',
    gender: 'unisex',
    tags: ['kids', 'colorful', 'fun', 'casual']
  }
]

async function seedProducts() {
  try {
    await mongoose.connect(MONGODB_URI)
    console.log('Connected to MongoDB')
    
    // Clear existing products
    await Product.deleteMany({})
    console.log('Cleared existing products')
    
    // Insert sample products
    await Product.insertMany(sampleProducts)
    console.log('Sample products inserted successfully')
    
    process.exit(0)
  } catch (error) {
    console.error('Error seeding products:', error)
    process.exit(1)
  }
}

seedProducts()