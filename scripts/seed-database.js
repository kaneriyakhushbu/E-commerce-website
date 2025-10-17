const mongoose = require('mongoose')
const bcrypt = require('bcryptjs')

// MongoDB connection
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/fashion-store'

// Schemas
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

const UserSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  phone: String,
  role: { type: String, enum: ['customer', 'admin', 'manager'], default: 'customer' },
  status: { type: String, enum: ['active', 'inactive', 'suspended'], default: 'active' },
  avatar: String,
  address: {
    street: String,
    city: String,
    state: String,
    zipCode: String,
    country: String
  },
  lastLogin: Date,
  loginCount: { type: Number, default: 0 },
  orderCount: { type: Number, default: 0 },
  totalSpent: { type: Number, default: 0 },
  permissions: [String]
}, { timestamps: true })

// Models
const Product = mongoose.models.Product || mongoose.model('Product', ProductSchema)
const User = mongoose.models.User || mongoose.model('User', UserSchema)

// Sample data
const products = [
  {
    title: "Classic White Shirt",
    description: "Premium cotton white shirt perfect for formal and casual wear",
    category: "men",
    subcategory: "shirts",
    brand: "FashionHub",
    price: 2999,
    discount: 10,
    stock: 50,
    image: "/classic-white-shirt-fashion-product.jpg",
    sizes: ["S", "M", "L", "XL"],
    colors: ["White"],
    material: "Cotton",
    gender: "men",
    tags: ["formal", "casual", "cotton"]
  },
  {
    title: "Elegant Summer Dress",
    description: "Beautiful floral summer dress for women",
    category: "women",
    subcategory: "dresses",
    brand: "FashionHub",
    price: 3999,
    discount: 15,
    stock: 30,
    image: "/elegant-summer-dress-fashion-product.jpg",
    sizes: ["XS", "S", "M", "L"],
    colors: ["Floral", "Blue", "Pink"],
    material: "Polyester",
    gender: "women",
    tags: ["summer", "casual", "floral"]
  },
  {
    title: "Casual Denim Jacket",
    description: "Stylish denim jacket for everyday wear",
    category: "men",
    subcategory: "jackets",
    brand: "FashionHub",
    price: 4999,
    discount: 20,
    stock: 25,
    image: "/casual-denim-jacket-fashion-product.jpg",
    sizes: ["M", "L", "XL", "XXL"],
    colors: ["Blue", "Black"],
    material: "Denim",
    gender: "men",
    tags: ["casual", "denim", "jacket"]
  },
  {
    title: "Kids Colorful Hoodie",
    description: "Comfortable and colorful hoodie for kids",
    category: "kids",
    subcategory: "hoodies",
    brand: "FashionHub",
    price: 1999,
    discount: 5,
    stock: 40,
    image: "/kids-colorful-hoodie-fashion-product.jpg",
    sizes: ["XS", "S", "M"],
    colors: ["Red", "Blue", "Green", "Yellow"],
    material: "Cotton Blend",
    gender: "unisex",
    tags: ["kids", "colorful", "comfortable"]
  },
  {
    title: "Women's Leather Handbag",
    description: "Premium leather handbag with multiple compartments",
    category: "women",
    subcategory: "accessories",
    brand: "FashionHub",
    price: 5999,
    discount: 25,
    stock: 15,
    image: "/placeholder.jpg",
    sizes: ["One Size"],
    colors: ["Black", "Brown", "Tan"],
    material: "Leather",
    gender: "women",
    tags: ["accessories", "leather", "handbag"]
  },
  {
    title: "Men's Sports Sneakers",
    description: "Comfortable sports sneakers for running and gym",
    category: "men",
    subcategory: "shoes",
    brand: "FashionHub",
    price: 3499,
    discount: 12,
    stock: 35,
    image: "/placeholder.jpg",
    sizes: ["7", "8", "9", "10", "11"],
    colors: ["White", "Black", "Gray"],
    material: "Synthetic",
    gender: "men",
    tags: ["sports", "sneakers", "comfortable"]
  },
  {
    title: "Women's Silk Scarf",
    description: "Elegant silk scarf with beautiful patterns",
    category: "women",
    subcategory: "accessories",
    brand: "FashionHub",
    price: 1499,
    discount: 8,
    stock: 60,
    image: "/placeholder.jpg",
    sizes: ["One Size"],
    colors: ["Red", "Blue", "Gold", "Silver"],
    material: "Silk",
    gender: "women",
    tags: ["accessories", "silk", "elegant"]
  },
  {
    title: "Kids Denim Jeans",
    description: "Durable and comfortable denim jeans for kids",
    category: "kids",
    subcategory: "jeans",
    brand: "FashionHub",
    price: 2499,
    discount: 15,
    stock: 45,
    image: "/placeholder.jpg",
    sizes: ["XS", "S", "M", "L"],
    colors: ["Blue", "Black"],
    material: "Denim",
    gender: "unisex",
    tags: ["kids", "denim", "durable"]
  }
]

const users = [
  {
    name: "Admin User",
    email: "admin@fashionhub.com",
    password: "admin123",
    role: "admin",
    phone: "+1234567890",
    permissions: ["read_users", "write_users", "delete_users", "read_products", "write_products", "delete_products", "read_orders", "write_orders"]
  },
  {
    name: "Manager User",
    email: "manager@fashionhub.com",
    password: "manager123",
    role: "manager",
    phone: "+1234567891",
    permissions: ["read_users", "read_products", "write_products", "read_orders", "write_orders"]
  },
  {
    name: "John Doe",
    email: "john@example.com",
    password: "customer123",
    role: "customer",
    phone: "+1234567892"
  }
]

async function seedDatabase() {
  try {
    console.log('Connecting to MongoDB...')
    await mongoose.connect(MONGODB_URI)
    console.log('Connected to MongoDB')

    // Clear existing data
    console.log('Clearing existing data...')
    await Product.deleteMany({})
    await User.deleteMany({})
    console.log('Existing data cleared')

    // Hash passwords for users
    console.log('Hashing passwords...')
    for (let user of users) {
      user.password = await bcrypt.hash(user.password, 12)
    }

    // Insert products
    console.log('Inserting products...')
    const insertedProducts = await Product.insertMany(products)
    console.log(`${insertedProducts.length} products inserted`)

    // Insert users
    console.log('Inserting users...')
    const insertedUsers = await User.insertMany(users)
    console.log(`${insertedUsers.length} users inserted`)

    console.log('Database seeded successfully!')
    console.log('\nLogin credentials:')
    console.log('Admin: admin@fashionhub.com / admin123')
    console.log('Manager: manager@fashionhub.com / manager123')
    console.log('Customer: john@example.com / customer123')

  } catch (error) {
    console.error('Error seeding database:', error)
  } finally {
    await mongoose.connection.close()
    console.log('Database connection closed')
  }
}

// Run the seeding function
seedDatabase()