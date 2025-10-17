const { MongoClient } = require('mongodb');

async function setupDatabase() {
  const uri = 'mongodb://127.0.0.1:27017';
  const client = new MongoClient(uri);

  try {
    await client.connect();
    console.log('✅ Connected to MongoDB');

    const db = client.db('fashion-store');
    
    // Create users collection
    const users = db.collection('users');
    await users.insertMany([
      {
        name: 'Admin User',
        email: 'admin@fashionhub.com',
        password: '$2a$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/LewdBPj/VcSAg/9qm', // admin123
        role: 'admin',
        status: 'active',
        createdAt: new Date()
      },
      {
        name: 'John Doe',
        email: 'john@example.com', 
        password: '$2a$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/LewdBPj/VcSAg/9qm', // customer123
        role: 'customer',
        status: 'active',
        createdAt: new Date()
      }
    ]);

    // Create products collection
    const products = db.collection('products');
    await products.insertMany([
      {
        title: 'Classic White Shirt',
        description: 'Premium cotton white shirt',
        category: 'men',
        price: 2999,
        stock: 50,
        image: '/classic-white-shirt-fashion-product.jpg',
        sizes: ['S', 'M', 'L', 'XL'],
        colors: ['White'],
        createdAt: new Date()
      },
      {
        title: 'Elegant Summer Dress',
        description: 'Beautiful floral summer dress',
        category: 'women', 
        price: 3999,
        stock: 30,
        image: '/elegant-summer-dress-fashion-product.jpg',
        sizes: ['XS', 'S', 'M', 'L'],
        colors: ['Floral', 'Blue'],
        createdAt: new Date()
      }
    ]);

    console.log('✅ Database "fashion-store" created successfully!');
    console.log('✅ Sample users and products added');
    console.log('\n📋 Login credentials:');
    console.log('Admin: admin@fashionhub.com / admin123');
    console.log('Customer: john@example.com / customer123');
    
  } catch (error) {
    console.error('❌ Error:', error.message);
  } finally {
    await client.close();
  }
}

setupDatabase();