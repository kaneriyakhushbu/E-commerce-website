const mongoose = require('mongoose')

// Connect to MongoDB
mongoose.connect('mongodb://127.0.0.1:27017/fashion-store')

// Define Order schema (same as in models/order.js)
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

const Order = mongoose.model('Order', OrderSchema)

async function testOrders() {
  try {
    console.log('Connecting to MongoDB...')
    
    // Check existing orders
    const existingOrders = await Order.find({})
    console.log(`Found ${existingOrders.length} existing orders:`)
    existingOrders.forEach(order => {
      console.log(`- ${order.orderId}: ${order.customerName} - ₹${order.totalAmount}`)
    })
    
    // Create a test order if none exist
    if (existingOrders.length === 0) {
      console.log('\nCreating test order...')
      const testOrder = new Order({
        orderId: `ORD${Date.now()}`,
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
      })
      
      await testOrder.save()
      console.log('Test order created successfully!')
    }
    
    console.log('\nTest completed successfully!')
    process.exit(0)
  } catch (error) {
    console.error('Error:', error)
    process.exit(1)
  }
}

testOrders()