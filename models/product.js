import mongoose from 'mongoose'

const ProductSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: String,
  category: { type: String, required: true },
  subcategory: String,
  brand: String,
  price: { type: Number, required: true },
  discount: { type: Number, default: 0 },
  stock: { type: Number, required: true },
  image: String,
  sizes: [String],
  colors: [String],
  material: String,
  gender: String,
  tags: [String]
}, { timestamps: true })

export default mongoose.models.Product || mongoose.model('Product', ProductSchema)
