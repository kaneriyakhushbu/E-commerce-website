const mongoose = require('mongoose')

// Set MongoDB URI directly
const MONGODB_URI = 'mongodb://127.0.0.1:27017/fashion-store'

// Order Schema
const OrderSchema = new mongoose.Schema({
  orderId: { 
    type: String, 
    required: [true, 'Order ID is required'], 
    unique: true,
    trim: true
  },
  customerName: { 
    type: String, 
    required: [true, 'Customer name is required'],
    trim: true
  },
  email: { 
    type: String, 
    required: [true, 'Email is required'],
    trim: true,
    lowercase: true
  },
  phone: { 
    type: String, 
    default: '',
    trim: true
  },
  address: { 
    type: String, 
    required: [true, 'Address is required'],
    trim: true
  },
  products: [{
    name: { 
      type: String, 
      required: [true, 'Product name is required'],
      trim: true
    },
    qty: { 
      type: Number, 
      required: [true, 'Quantity is required'],
      min: [1, 'Quantity must be at least 1']
    },
    price: { 
      type: Number, 
      required: [true, 'Price is required'],
      min: [0, 'Price cannot be negative']
    },
    image: { type: String, default: '' },
    size: { type: String, default: '' },
    color: { type: String, default: '' }
  }],
  totalAmount: { 
    type: Number, 
    required: [true, 'Total amount is required'],
    min: [0, 'Total amount cannot be negative']
  },
  paymentMethod: { 
    type: String, 
    required: [true, 'Payment method is required'],
    enum: ['Credit Card', 'UPI', 'COD']
  },
  paymentStatus: { 
    type: String, 
    default: 'Pending',
    enum: ['Pending', 'Paid', 'Failed']
  },
  orderStatus: { 
    type: String, 
    default: 'Placed',
    enum: ['Placed', 'Processing', 'Shipped', 'Delivered', 'Cancelled']
  },
  date: { type: Date, default: Date.now }
}, {
  timestamps: true
})

const Order = mongoose.model('Order', OrderSchema)

async function testOrderSave() {
  try {
    console.log('Connecting to MongoDB...')
    await mongoose.connect(MONGODB_URI)
    console.log('Connected successfully!')

    const testOrder = {
      orderId: `TEST${Date.now()}`,
      customerName: 'Test Customer',
      email: 'test@example.com',
      phone: '1234567890',
      address: 'Test Address, Test City',
      products: [{
        name: 'Test Product',
        qty: 1,
        price: 100,
        image: 'test.jpg',
        size: 'M',
        color: 'Blue'
      }],
      totalAmount: 110,
      paymentMethod: 'COD',
      paymentStatus: 'Pending',
      orderStatus: 'Placed'
    }

    console.log('Creating test order...')
    const order = new Order(testOrder)
    const savedOrder = await order.save()
    
    console.log('✅ Order saved successfully!')
    console.log('Order ID:', savedOrder.orderId)
    console.log('MongoDB _id:', savedOrder._id)
    
    // Clean up - delete the test order
    await Order.deleteOne({ _id: savedOrder._id })
    console.log('✅ Test order cleaned up')
    
  } catch (error) {
    console.error('❌ Error:', error.message)
    if (error.errors) {
      Object.keys(error.errors).forEach(key => {
        console.error(`  - ${key}: ${error.errors[key].message}`)
      })
    }
  } finally {
    await mongoose.disconnect()
    console.log('Disconnected from MongoDB')
  }
}

testOrderSave()