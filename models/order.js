import mongoose from 'mongoose'

const OrderSchema = new mongoose.Schema({
  userId: {
    type: String,
    required: [true, 'User ID is required'],
    trim: true
  },
  orderId: { 
    type: String, 
    required: [true, 'Order ID is required'], 
    unique: true,
    trim: true
  },
  firstName: { 
    type: String, 
    required: [true, 'First name is required'],
    trim: true
  },
  lastName: { 
    type: String, 
    required: [true, 'Last name is required'],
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
    street: { type: String, required: [true, 'Street is required'] },
    city: { type: String, required: [true, 'City is required'] },
    state: { type: String, required: [true, 'State is required'] },
    zip: { type: String, required: [true, 'ZIP is required'] }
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
  total: { 
    type: Number, 
    required: [true, 'Total is required'],
    min: [0, 'Total cannot be negative']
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

export default mongoose.models.Order || mongoose.model('Order', OrderSchema)