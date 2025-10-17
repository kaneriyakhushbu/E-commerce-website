const mongoose = require('mongoose')

const MONGODB_URI = 'mongodb://127.0.0.1:27017/fashion-store'

async function testConnection() {
  try {
    console.log('Connecting to MongoDB...')
    await mongoose.connect(MONGODB_URI)
    console.log('✅ MongoDB connected successfully!')
    
    // Test creating a simple product
    const ProductSchema = new mongoose.Schema({
      title: { type: String, required: true },
      description: String,
      category: { type: String, required: true },
      price: { type: Number, required: true },
      stock: { type: Number, required: true }
    }, { timestamps: true })
    
    const Product = mongoose.models.Product || mongoose.model('Product', ProductSchema)
    
    // Create a test product
    const testProduct = new Product({
      title: 'Test Product',
      description: 'This is a test product',
      category: 'test',
      price: 100,
      stock: 10
    })
    
    await testProduct.save()
    console.log('✅ Test product created successfully!')
    console.log('Product ID:', testProduct._id)
    
    // Fetch all products
    const products = await Product.find()
    console.log(`✅ Found ${products.length} products in database`)
    
    // Clean up test product
    await Product.findByIdAndDelete(testProduct._id)
    console.log('✅ Test product cleaned up')
    
  } catch (error) {
    console.error('❌ Database connection error:', error.message)
  } finally {
    await mongoose.disconnect()
    console.log('Disconnected from MongoDB')
  }
}

testConnection()