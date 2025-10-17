import mongoose from 'mongoose'

const UserSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  phone: String,
  role: { 
    type: String, 
    enum: ['customer', 'admin', 'manager'], 
    default: 'customer' 
  },
  status: { 
    type: String, 
    enum: ['active', 'inactive', 'suspended'], 
    default: 'active' 
  },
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
  permissions: [{
    type: String,
    enum: ['read_users', 'write_users', 'delete_users', 'read_products', 'write_products', 'delete_products', 'read_orders', 'write_orders']
  }]
}, { timestamps: true })

export default mongoose.models.User || mongoose.model('User', UserSchema)