const mongoose = require('mongoose')

// Your MongoDB connection string
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/fashion-store'

async function removeCustomerName() {
  try {
    await mongoose.connect(MONGODB_URI)
    console.log('Connected to MongoDB')

    // Remove customerName field from all orders
    const result = await mongoose.connection.db.collection('orders').updateMany(
      {},
      { $unset: { customerName: "" } }
    )

    console.log(`Updated ${result.modifiedCount} orders`)
    console.log('customerName field removed successfully!')

    await mongoose.connection.close()
    console.log('Connection closed')
  } catch (error) {
    console.error('Error:', error)
    process.exit(1)
  }
}

removeCustomerName()
