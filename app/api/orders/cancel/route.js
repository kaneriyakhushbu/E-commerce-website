import { NextResponse } from 'next/server'
import dbConnect from '@/lib/dbConnect'
import Order from '@/models/order'

export async function POST(request) {
  try {
    await dbConnect()
    const { orderId, userEmail } = await request.json()
    
    if (!orderId || !userEmail) {
      return NextResponse.json({ 
        success: false, 
        error: 'Order ID and User Email are required for security' 
      }, { status: 400 })
    }

    // Ensure user can only cancel their own orders by email
    const order = await Order.findOneAndUpdate(
      { orderId: orderId, email: userEmail },
      { orderStatus: 'Cancelled' },
      { new: true }
    )
    
    if (!order) {
      return NextResponse.json({ 
        success: false, 
        error: 'Order not found or you do not have permission to cancel this order' 
      }, { status: 404 })
    }
    
    return NextResponse.json({ 
      success: true, 
      message: 'Order cancelled successfully',
      order: {
        orderId: order.orderId,
        orderStatus: order.orderStatus
      }
    })
  } catch (error) {
    console.error('Cancel order error:', error)
    return NextResponse.json({ 
      success: false, 
      error: 'Failed to cancel order' 
    }, { status: 500 })
  }
}

export async function PATCH(request) {
  return POST(request)
}