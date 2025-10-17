const { MongoClient } = require('mongodb');

const uri = process.env.MONGODB_URI || 'mongodb://localhost:27017/fashion-store';

const womenProducts = [
  {
    title: "Elegant Summer Dress",
    price: 1500,
    originalPrice: 2000,
    description: "Beautiful summer dress perfect for any occasion",
    category: "women",
    brand: "StyleHub",
    image: "/elegant-summer-dress-fashion-product.jpg",
    colors: ["blue", "white", "pink"],
    sizes: ["XS", "S", "M", "L"],
    stock: 50,
    rating: 4.5,
    reviews: 89,
    isNew: true,
    discount: 25
  },
  {
    title: "Cotton Top",
    price: 800,
    originalPrice: 1200,
    description: "Comfortable cotton top for daily wear",
    category: "women",
    brand: "Urban Chic",
    image: "/womens-fashion-clothing-collection-elegant-style.jpg",
    colors: ["white", "black", "pink"],
    sizes: ["XS", "S", "M", "L", "XL"],
    stock: 75,
    rating: 4.2,
    reviews: 156,
    isNew: false,
    discount: 33
  },
  {
    title: "Silk Saree",
    price: 3000,
    originalPrice: 4000,
    description: "Traditional silk saree with beautiful patterns",
    category: "women",
    brand: "Traditional Wear",
    image: "/womens-fashion-clothing-collection-elegant-style.jpg",
    colors: ["red", "blue", "gold"],
    sizes: ["One Size"],
    stock: 25,
    rating: 4.8,
    reviews: 234,
    isNew: false,
    discount: 25
  },
  {
    title: "Designer Kurti",
    price: 1200,
    originalPrice: 1600,
    description: "Stylish designer kurti with embroidery",
    category: "women",
    brand: "Ethnic Style",
    image: "/womens-fashion-clothing-collection-elegant-style.jpg",
    colors: ["pink", "blue", "white"],
    sizes: ["XS", "S", "M", "L", "XL"],
    stock: 40,
    rating: 4.6,
    reviews: 189,
    isNew: true,
    discount: 25
  },
  {
    title: "Traditional Choli",
    price: 1000,
    originalPrice: 1400,
    description: "Beautiful traditional choli for festivals",
    category: "women",
    brand: "Traditional Wear",
    image: "/womens-fashion-clothing-collection-elegant-style.jpg",
    colors: ["red", "gold", "green"],
    sizes: ["XS", "S", "M", "L"],
    stock: 30,
    rating: 4.4,
    reviews: 123,
    isNew: false,
    discount: 29
  },
  {
    title: "Women's Jeans",
    price: 1800,
    originalPrice: 2400,
    description: "High-quality denim jeans for women",
    category: "women",
    brand: "Denim Co",
    image: "/womens-fashion-clothing-collection-elegant-style.jpg",
    colors: ["blue", "black", "white"],
    sizes: ["XS", "S", "M", "L", "XL"],
    stock: 60,
    rating: 4.3,
    reviews: 267,
    isNew: false,
    discount: 25
  },
  {
    title: "Women's T-Shirt",
    price: 600,
    originalPrice: 800,
    description: "Comfortable cotton t-shirt for casual wear",
    category: "women",
    brand: "Casual Wear",
    image: "/womens-fashion-clothing-collection-elegant-style.jpg",
    colors: ["white", "pink", "black"],
    sizes: ["XS", "S", "M", "L", "XL"],
    stock: 100,
    rating: 4.1,
    reviews: 345,
    isNew: false,
    discount: 25
  },
  {
    title: "Floral Kurti",
    price: 1400,
    originalPrice: 1800,
    description: "Beautiful floral print kurti",
    category: "women",
    brand: "Ethnic Style",
    image: "/womens-fashion-clothing-collection-elegant-style.jpg",
    colors: ["floral", "pink", "blue"],
    sizes: ["XS", "S", "M", "L"],
    stock: 35,
    rating: 4.7,
    reviews: 203,
    isNew: true,
    discount: 22
  }
];

async function addWomenProducts() {
  const client = new MongoClient(uri);
  
  try {
    await client.connect();
    console.log('Connected to MongoDB');
    
    const db = client.db('fashion-store');
    const collection = db.collection('products');
    
    // Clear existing women products
    await collection.deleteMany({ category: 'women' });
    console.log('Cleared existing women products');
    
    // Add new women products
    const result = await collection.insertMany(womenProducts);
    console.log(`Added ${result.insertedCount} women products to database`);
    
    console.log('Women products added successfully!');
    
  } catch (error) {
    console.error('Error adding products:', error);
  } finally {
    await client.close();
  }
}

addWomenProducts();