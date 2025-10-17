const { MongoClient } = require('mongodb');

const uri = process.env.MONGODB_URI || 'mongodb://localhost:27017/fashion-store';

const sampleProducts = [
  // Men's Products
  {
    name: "Classic Denim Jacket",
    price: 2999,
    originalPrice: 3999,
    rating: 4.5,
    reviews: 128,
    image: "/casual-denim-jacket-fashion-product.jpg",
    category: "men",
    brand: "StyleCraft",
    colors: ["Blue", "Black", "Gray"],
    sizes: ["S", "M", "L", "XL"],
    isNew: true,
    discount: 25,
    description: "Premium denim jacket with modern fit",
    stock: 50
  },
  {
    name: "Formal White Shirt",
    price: 1899,
    originalPrice: 2499,
    rating: 4.7,
    reviews: 89,
    image: "/classic-white-shirt-fashion-product.jpg",
    category: "men",
    brand: "FormalWear",
    colors: ["White", "Light Blue"],
    sizes: ["S", "M", "L", "XL", "XXL"],
    isNew: false,
    discount: 24,
    description: "Crisp cotton formal shirt for office wear",
    stock: 75
  },
  {
    name: "Casual Cotton T-Shirt",
    price: 899,
    originalPrice: 1199,
    rating: 4.3,
    reviews: 156,
    image: "/placeholder.jpg",
    category: "men",
    brand: "ComfortWear",
    colors: ["Black", "White", "Navy", "Gray"],
    sizes: ["S", "M", "L", "XL"],
    isNew: false,
    discount: 25,
    description: "Soft cotton t-shirt for everyday comfort",
    stock: 100
  },
  {
    name: "Leather Formal Shoes",
    price: 4999,
    originalPrice: 6999,
    rating: 4.6,
    reviews: 67,
    image: "/placeholder.jpg",
    category: "men",
    brand: "LeatherCraft",
    colors: ["Black", "Brown"],
    sizes: ["7", "8", "9", "10", "11"],
    isNew: true,
    discount: 29,
    description: "Genuine leather formal shoes",
    stock: 30
  },

  // Women's Products
  {
    name: "Elegant Summer Dress",
    price: 3499,
    originalPrice: 4999,
    rating: 4.8,
    reviews: 203,
    image: "/elegant-summer-dress-fashion-product.jpg",
    category: "women",
    brand: "ElegantStyle",
    colors: ["Floral", "Solid Blue", "Pink"],
    sizes: ["XS", "S", "M", "L", "XL"],
    isNew: true,
    discount: 30,
    description: "Beautiful summer dress for special occasions",
    stock: 45
  },
  {
    name: "Designer Handbag",
    price: 5999,
    originalPrice: 7999,
    rating: 4.7,
    reviews: 134,
    image: "/placeholder.jpg",
    category: "women",
    brand: "LuxeBags",
    colors: ["Black", "Brown", "Beige"],
    sizes: ["One Size"],
    isNew: false,
    discount: 25,
    description: "Premium leather designer handbag",
    stock: 25
  },
  {
    name: "Silk Blouse",
    price: 2799,
    originalPrice: 3799,
    rating: 4.5,
    reviews: 98,
    image: "/placeholder.jpg",
    category: "women",
    brand: "SilkWear",
    colors: ["White", "Cream", "Light Pink"],
    sizes: ["XS", "S", "M", "L"],
    isNew: true,
    discount: 26,
    description: "Luxurious silk blouse for office wear",
    stock: 60
  },
  {
    name: "High Heel Sandals",
    price: 3999,
    originalPrice: 5499,
    rating: 4.4,
    reviews: 87,
    image: "/placeholder.jpg",
    category: "women",
    brand: "HeelCraft",
    colors: ["Black", "Nude", "Red"],
    sizes: ["5", "6", "7", "8", "9"],
    isNew: false,
    discount: 27,
    description: "Comfortable high heel sandals",
    stock: 40
  },

  // Kids Products
  {
    name: "Colorful Kids Hoodie",
    price: 1599,
    originalPrice: 2199,
    rating: 4.6,
    reviews: 145,
    image: "/kids-colorful-hoodie-fashion-product.jpg",
    category: "kids",
    brand: "KidsFun",
    colors: ["Rainbow", "Blue", "Pink", "Green"],
    sizes: ["2-3Y", "4-5Y", "6-7Y", "8-9Y"],
    isNew: true,
    discount: 27,
    description: "Fun and colorful hoodie for active kids",
    stock: 80
  },
  {
    name: "Kids Denim Jeans",
    price: 1299,
    originalPrice: 1799,
    rating: 4.4,
    reviews: 112,
    image: "/placeholder.jpg",
    category: "kids",
    brand: "KidsDenim",
    colors: ["Blue", "Black"],
    sizes: ["2-3Y", "4-5Y", "6-7Y", "8-9Y", "10-11Y"],
    isNew: false,
    discount: 28,
    description: "Comfortable denim jeans for kids",
    stock: 90
  },
  {
    name: "School Uniform Shirt",
    price: 799,
    originalPrice: 1099,
    rating: 4.3,
    reviews: 89,
    image: "/placeholder.jpg",
    category: "kids",
    brand: "SchoolWear",
    colors: ["White", "Light Blue"],
    sizes: ["2-3Y", "4-5Y", "6-7Y", "8-9Y", "10-11Y"],
    isNew: false,
    discount: 27,
    description: "Quality school uniform shirt",
    stock: 120
  },
  {
    name: "Kids Sneakers",
    price: 2199,
    originalPrice: 2999,
    rating: 4.7,
    reviews: 156,
    image: "/placeholder.jpg",
    category: "kids",
    brand: "KidsShoes",
    colors: ["White", "Black", "Red", "Blue"],
    sizes: ["25", "26", "27", "28", "29", "30"],
    isNew: true,
    discount: 27,
    description: "Comfortable sneakers for active kids",
    stock: 70
  }
];

async function addSampleProducts() {
  const client = new MongoClient(uri);
  
  try {
    await client.connect();
    console.log('Connected to MongoDB');
    
    const db = client.db('fashion-store');
    const collection = db.collection('products');
    
    // Clear existing products
    await collection.deleteMany({});
    console.log('Cleared existing products');
    
    // Insert sample products
    const result = await collection.insertMany(sampleProducts);
    console.log(`Added ${result.insertedCount} sample products`);
    
    console.log('Sample products added successfully!');
  } catch (error) {
    console.error('Error adding sample products:', error);
  } finally {
    await client.close();
  }
}

addSampleProducts();