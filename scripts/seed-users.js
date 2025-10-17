const mongoose = require('mongoose')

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
  permissions: [String]
}, { timestamps: true })

const User = mongoose.models.User || mongoose.model('User', UserSchema)

const sampleUsers = [
  {
    name: 'John Doe',
    email: 'john@example.com',
    password: 'password123',
    phone: '+1234567890',
    role: 'manager',
    status: 'active',
    loginCount: 15,
    orderCount: 5,
    totalSpent: 299.99
  },
  {
    name: 'Jane Smith',
    email: 'jane@example.com',
    password: 'password123',
    phone: '+1234567891',
    role: 'customer',
    status: 'active',
    loginCount: 8,
    orderCount: 3,
    totalSpent: 149.99
  },
  {
    name: 'Mike Johnson',
    email: 'mike@example.com',
    password: 'password123',
    phone: '+1234567892',
    role: 'admin',
    status: 'active',
    loginCount: 25,
    orderCount: 0,
    totalSpent: 0
  },
  {
    name: 'Sarah Wilson',
    email: 'sarah@example.com',
    password: 'password123',
    phone: '+1234567893',
    role: 'customer',
    status: 'inactive',
    loginCount: 2,
    orderCount: 1,
    totalSpent: 79.99
  }
]

async function seedUsers() {
  try {
    await mongoose.connect('mongodb://localhost:27017/fashion-store')
    console.log('Connected to MongoDB')
    
    await User.deleteMany({})
    console.log('Cleared existing users')
    
    await User.insertMany(sampleUsers)
    console.log('Sample users created successfully')
    
    process.exit(0)
  } catch (error) {
    console.error('Error seeding users:', error)
    process.exit(1)
  }
}

seedUsers()