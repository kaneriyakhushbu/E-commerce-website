import { NextResponse } from 'next/server'
import dbConnect from '@/lib/mongodb'
import Cart from '@/models/cart'
import Product from '@/models/product'

export async function GET(request) {
  try {
    await dbConnect()
    const { searchParams } = new URL(request.url)
    const userId = searchParams.get('userId')
    
    if (!userId) {
      return NextResponse.json({ error: 'User ID required' }, { status: 400 })
    }

    const cart = await Cart.findOne({ userId }).populate('items.productId')
    
    if (!cart) {
      return NextResponse.json({ items: [], total: 0 })
    }

    return NextResponse.json(cart)
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch cart' }, { status: 500 })
  }
}

export async function POST(request) {
  try {
    await dbConnect()
    const { userId, productId, quantity = 1, size, color } = await request.json()
    
    if (!userId || !productId) {
      return NextResponse.json({ error: 'User ID and Product ID required' }, { status: 400 })
    }

    const product = await Product.findById(productId)
    if (!product) {
      return NextResponse.json({ error: 'Product not found' }, { status: 404 })
    }

    let cart = await Cart.findOne({ userId })
    
    if (!cart) {
      cart = new Cart({ userId, items: [] })
    }

    const existingItem = cart.items.find(item => 
      item.productId.toString() === productId && 
      item.size === size && 
      item.color === color
    )

    if (existingItem) {
      existingItem.quantity += quantity
    } else {
      cart.items.push({
        productId,
        quantity,
        size,
        color,
        price: product.price
      })
    }

    cart.calculateTotal()
    await cart.save()
    
    return NextResponse.json({ message: 'Item added to cart', cart })
  } catch (error) {
    return NextResponse.json({ error: 'Failed to add item to cart' }, { status: 500 })
  }
}

export async function PUT(request) {
  try {
    await dbConnect()
    const { userId, productId, quantity, size, color } = await request.json()
    
    const cart = await Cart.findOne({ userId })
    if (!cart) {
      return NextResponse.json({ error: 'Cart not found' }, { status: 404 })
    }

    const item = cart.items.find(item => 
      item.productId.toString() === productId && 
      item.size === size && 
      item.color === color
    )

    if (!item) {
      return NextResponse.json({ error: 'Item not found in cart' }, { status: 404 })
    }

    if (quantity <= 0) {
      cart.items = cart.items.filter(item => 
        !(item.productId.toString() === productId && 
          item.size === size && 
          item.color === color)
      )
    } else {
      item.quantity = quantity
    }

    cart.calculateTotal()
    await cart.save()
    
    return NextResponse.json({ message: 'Cart updated', cart })
  } catch (error) {
    return NextResponse.json({ error: 'Failed to update cart' }, { status: 500 })
  }
}

export async function DELETE(request) {
  try {
    await dbConnect()
    const { searchParams } = new URL(request.url)
    const userId = searchParams.get('userId')
    const productId = searchParams.get('productId')
    
    if (!userId) {
      return NextResponse.json({ error: 'User ID required' }, { status: 400 })
    }

    const cart = await Cart.findOne({ userId })
    if (!cart) {
      return NextResponse.json({ error: 'Cart not found' }, { status: 404 })
    }

    if (productId) {
      cart.items = cart.items.filter(item => item.productId.toString() !== productId)
    } else {
      cart.items = []
    }

    cart.calculateTotal()
    await cart.save()
    
    return NextResponse.json({ message: 'Cart updated', cart })
  } catch (error) {
    return NextResponse.json({ error: 'Failed to update cart' }, { status: 500 })
  }
}