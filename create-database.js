const { MongoClient } = require('mongodb');

async function createDatabase() {
  const uri = 'mongodb://localhost:27017';
  const client = new MongoClient(uri);

  try {
    await client.connect();
    console.log('Connected to MongoDB');

    // Create database and collection
    const db = client.db('fashion-store');
    
    // Create users collection with sample data
    const users = db.collection('users');
    await users.insertMany([
      {
        name: 'John Doe',
        email: 'john@example.com',
        password: '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', // password123
        role: 'customer',
        status: 'active',
        createdAt: new Date()
      },
      {
        name: 'Jane Smith', 
        email: 'jane@example.com',
        password: '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', // password123
        role: 'customer',
        status: 'active',
        createdAt: new Date()
      }
    ]);

    // Create products collection
    const products = db.collection('products');
    await products.insertMany([
      {
        name: 'Classic White Shirt',
        price: 89,
        category: 'Men',
        brand: 'StyleHub',
        inStock: true,
        createdAt: new Date()
      },
      {
        name: 'Blue Jeans',
        price: 120,
        category: 'Men',
        brand: 'StyleHub',
        inStock: true,
        createdAt: new Date()
      }
    ]);

    console.log('Database "fashion-store" created successfully!');
    console.log('Collections created: users, products');
    
  } catch (error) {
    console.error('Error:', error);
  } finally {
    await client.close();
  }
}

createDatabase();