const { MongoClient } = require('mongodb');

async function checkDatabase() {
  const uri = 'mongodb://127.0.0.1:27017';
  const client = new MongoClient(uri);

  try {
    await client.connect();
    console.log('✅ Connected to MongoDB');

    const db = client.db('fashion-store');
    
    // List all collections
    const collections = await db.listCollections().toArray();
    console.log('\n📁 Collections in fashion-store database:');
    collections.forEach(col => console.log(`  - ${col.name}`));

    // Count documents in each collection
    const users = await db.collection('users').countDocuments();
    const products = await db.collection('products').countDocuments();
    
    console.log('\n📊 Document counts:');
    console.log(`  Users: ${users}`);
    console.log(`  Products: ${products}`);

    // Show sample user
    const sampleUser = await db.collection('users').findOne({});
    console.log('\n👤 Sample user:');
    console.log(`  Name: ${sampleUser?.name}`);
    console.log(`  Email: ${sampleUser?.email}`);
    console.log(`  Role: ${sampleUser?.role}`);

    // Show sample product
    const sampleProduct = await db.collection('products').findOne({});
    console.log('\n🛍️ Sample product:');
    console.log(`  Title: ${sampleProduct?.title}`);
    console.log(`  Price: ₹${sampleProduct?.price}`);
    console.log(`  Category: ${sampleProduct?.category}`);
    
  } catch (error) {
    console.error('❌ Error:', error.message);
  } finally {
    await client.close();
  }
}

checkDatabase();