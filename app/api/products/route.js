import { NextResponse } from 'next/server'
import dbConnect from '@/lib/mongodb'
import Product from '@/models/product'

export async function POST(request) {
  try {
    await dbConnect()
    const body = await request.json()
    
    if (!body.title || !body.price || body.stock === undefined) {
      return NextResponse.json({ error: 'Title, price, and stock required' }, { status: 400 })
    }

    const product = new Product(body)
    await product.save()
    
    console.log('Product saved to MongoDB:', product)
    
    return NextResponse.json({ message: 'Product created successfully', product }, { status: 201 })
  } catch (error) {
    console.error('Error saving product:', error)
    return NextResponse.json({ error: 'Failed to save product to database' }, { status: 500 })
  }
}

export async function GET(request) {
  try {
    await dbConnect()
    const { searchParams } = new URL(request.url)
    const category = searchParams.get('category')
    const search = searchParams.get('search')
    const page = parseInt(searchParams.get('page')) || 1
    const limit = parseInt(searchParams.get('limit')) || 50
    
    let query = {}
    
    if (category) {
      query.category = category
    }
    
    if (search) {
      query.$or = [
        { title: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } },
        { brand: { $regex: search, $options: 'i' } }
      ]
    }
    
    const total = await Product.countDocuments(query)
    const products = await Product.find(query)
      .skip((page - 1) * limit)
      .limit(limit)
      .sort({ createdAt: -1 })
    
    return NextResponse.json({ 
      products, 
      pagination: { 
        page, 
        limit, 
        total, 
        pages: Math.ceil(total / limit) 
      } 
    })
  } catch (error) {
    console.error('Error fetching products:', error)
    return NextResponse.json({ 
      error: 'Failed to fetch products',
      products: [],
      pagination: { page: 1, limit: 50, total: 0, pages: 0 }
    }, { status: 500 })
  }
}

export async function PUT(request) {
  try {
    await dbConnect()
    const body = await request.json()
    
    if (!body._id) {
      return NextResponse.json({ error: 'Product ID required' }, { status: 400 })
    }

    const product = await Product.findByIdAndUpdate(
      body._id,
      { $set: body },
      { new: true, runValidators: true }
    )
    
    if (!product) {
      return NextResponse.json({ error: 'Product not found' }, { status: 404 })
    }
    
    return NextResponse.json({ message: 'Product updated successfully', product })
  } catch (error) {
    console.error('Error:', error)
    return NextResponse.json({ error: 'Failed to update product' }, { status: 500 })
  }
}

export async function DELETE(request) {
  try {
    await dbConnect()
    const { searchParams } = new URL(request.url)
    const id = searchParams.get('id')
    
    if (!id) {
      return NextResponse.json({ error: 'Product ID required' }, { status: 400 })
    }

    const product = await Product.findByIdAndDelete(id)
    
    if (!product) {
      return NextResponse.json({ error: 'Product not found' }, { status: 404 })
    }
    
    return NextResponse.json({ message: 'Product deleted successfully' })
  } catch (error) {
    console.error('Error:', error)
    return NextResponse.json({ error: 'Failed to delete product' }, { status: 500 })
  }
}
