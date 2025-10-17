import { NextResponse } from 'next/server'
import dbConnect from '@/lib/mongodb'
import Wishlist from '@/models/wishlist'
import Product from '@/models/product'

export async function GET(request) {
  try {
    await dbConnect()
    const { searchParams } = new URL(request.url)
    const userId = searchParams.get('userId')
    
    if (!userId) {
      return NextResponse.json({ error: 'User ID required' }, { status: 400 })
    }

    const wishlist = await Wishlist.findOne({ userId }).populate('products')
    
    if (!wishlist) {
      return NextResponse.json({ products: [] })
    }

    return NextResponse.json(wishlist)
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch wishlist' }, { status: 500 })
  }
}

export async function POST(request) {
  try {
    await dbConnect()
    const { userId, productId } = await request.json()
    
    if (!userId || !productId) {
      return NextResponse.json({ error: 'User ID and Product ID required' }, { status: 400 })
    }

    const product = await Product.findById(productId)
    if (!product) {
      return NextResponse.json({ error: 'Product not found' }, { status: 404 })
    }

    let wishlist = await Wishlist.findOne({ userId })
    
    if (!wishlist) {
      wishlist = new Wishlist({ userId, products: [] })
    }

    if (!wishlist.products.includes(productId)) {
      wishlist.products.push(productId)
      await wishlist.save()
    }
    
    return NextResponse.json({ message: 'Product added to wishlist', wishlist })
  } catch (error) {
    return NextResponse.json({ error: 'Failed to add to wishlist' }, { status: 500 })
  }
}

export async function DELETE(request) {
  try {
    await dbConnect()
    const { searchParams } = new URL(request.url)
    const userId = searchParams.get('userId')
    const productId = searchParams.get('productId')
    
    if (!userId || !productId) {
      return NextResponse.json({ error: 'User ID and Product ID required' }, { status: 400 })
    }

    const wishlist = await Wishlist.findOne({ userId })
    if (!wishlist) {
      return NextResponse.json({ error: 'Wishlist not found' }, { status: 404 })
    }

    wishlist.products = wishlist.products.filter(id => id.toString() !== productId)
    await wishlist.save()
    
    return NextResponse.json({ message: 'Product removed from wishlist', wishlist })
  } catch (error) {
    return NextResponse.json({ error: 'Failed to remove from wishlist' }, { status: 500 })
  }
}