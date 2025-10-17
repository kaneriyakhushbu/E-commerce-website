// Quick setup script for MongoDB Atlas
const readline = require('readline')

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
})

console.log('🚀 Fashion Store Database Setup')
console.log('================================')
console.log('')
console.log('Choose your database option:')
console.log('1. Use MongoDB Atlas (Cloud) - Recommended')
console.log('2. Use local MongoDB (requires MongoDB installed)')
console.log('3. Skip database setup (use mock data)')
console.log('')

rl.question('Enter your choice (1-3): ', (choice) => {
  switch(choice) {
    case '1':
      console.log('')
      console.log('📋 MongoDB Atlas Setup Instructions:')
      console.log('1. Go to https://cloud.mongodb.com/')
      console.log('2. Create a free account')
      console.log('3. Create a new cluster')
      console.log('4. Get your connection string')
      console.log('5. Replace MONGODB_URI in .env.local with your connection string')
      console.log('')
      console.log('Example: MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/fashion-store')
      break
    case '2':
      console.log('')
      console.log('📋 Local MongoDB Setup Instructions:')
      console.log('1. Download MongoDB from https://www.mongodb.com/try/download/community')
      console.log('2. Install and start MongoDB service')
      console.log('3. Your .env.local is already configured for local MongoDB')
      break
    case '3':
      console.log('')
      console.log('📋 Mock Data Setup:')
      console.log('The application will use localStorage for data storage.')
      console.log('This is suitable for development and testing.')
      break
    default:
      console.log('Invalid choice. Please run the script again.')
  }
  
  console.log('')
  console.log('✅ Setup complete! Run "npm run dev" to start the application.')
  rl.close()
})