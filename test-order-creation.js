const mongoose = require('mongoose')

// MongoDB connection
const MONGODB_URI = 'mongodb://127.0.0.1:27017/fashion-store'

// Order Schema
const OrderSchema = new mongoose.Schema({
  orderId: { type: String, required: true, unique: true },
  customerName: { type: String, required: true },
  email: { type: String, required: true },
  phone: { type: String, required: true },
  address: { type: String, required: true },
  products: [{
    name: { type: String, required: true },
    qty: { type: Number, required: true },
    price: { type: Number, required: true },
    image: { type: String },
    size: { type: String },
    color: { type: String }
  }],
  totalAmount: { type: Number, required: true },
  paymentMethod: { type: String, required: true },
  paymentStatus: { type: String, default: 'Pending' },
  orderStatus: { type: String, default: 'Placed' },
  date: { type: Date, default: Date.now }
})

async function testOrderCreation() {
  try {
    // Connect to MongoDB
    await mongoose.connect(MONGODB_URI)
    console.log('✅ Connected to MongoDB')

    // Get or create Order model
    const Order = mongoose.models.Order || mongoose.model('Order', OrderSchema)

    // Create test order
    const testOrder = {
      orderId: `TEST${Date.now()}`,
      customerName: 'Test Customer',
      email: 'test@example.com',
      phone: '1234567890',
      address: '123 Test Street, Test City, Test State 12345',
      products: [{
        name: 'Test Product',
        qty: 1,
        price: 100,
        image: '/placeholder.jpg',
        size: 'M',
        color: 'Blue'
      }],
      totalAmount: 110,
      paymentMethod: 'COD',
      paymentStatus: 'Pending',
      orderStatus: 'Placed'
    }

    const order = new Order(testOrder)
    const savedOrder = await order.save()
    console.log('✅ Test order created:', savedOrder.orderId)

    // Fetch all orders
    const allOrders = await Order.find({})
    console.log(`✅ Total orders in database: ${allOrders.length}`)

    // List recent orders
    console.log('\n📋 Recent orders:')
    allOrders.slice(0, 5).forEach(order => {
      console.log(`- ${order.orderId}: ${order.customerName} (${order.orderStatus})`)
    })

  } catch (error) {
    console.error('❌ Error:', error.message)
  } finally {
    await mongoose.disconnect()
    console.log('🔌 Disconnected from MongoDB')
  }
}

testOrderCreation()