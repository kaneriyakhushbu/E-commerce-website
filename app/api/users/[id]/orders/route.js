import { NextResponse } from 'next/server'
import dbConnect from '@/lib/dbConnect'
import Order from '@/models/order'

export async function GET(request, { params }) {
  try {
    await dbConnect()
    const userId = params.id
    
    if (!userId) {
      return NextResponse.json({ 
        success: false, 
        error: 'User ID is required' 
      }, { status: 400 })
    }
    
    // Fetch orders only for the specified user
    const orders = await Order.find({ userId: userId }).sort({ date: -1 })
    
    return NextResponse.json({ 
      success: true, 
      orders,
      message: `Found ${orders.length} orders for user ${userId}`
    })
  } catch (error) {
    console.error('Fetch user orders error:', error)
    return NextResponse.json({ 
      success: false, 
      error: error.message || 'Failed to fetch user orders' 
    }, { status: 500 })
  }
}