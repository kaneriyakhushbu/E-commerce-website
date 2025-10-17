import { NextResponse } from 'next/server'
import dbConnect from '@/lib/dbConnect'
import Order from '@/models/order'

export async function GET() {
  try {
    await dbConnect()
    
    const orders = await Order.find({}).sort({ date: -1 })
    
    console.log('Admin fetched orders:', orders.length)
    
    return NextResponse.json({ 
      success: true,
      orders 
    })
  } catch (error) {
    console.error('Error fetching orders:', error)
    return NextResponse.json({ 
      success: false,
      error: error.message || 'Failed to fetch orders' 
    }, { status: 500 })
  }
}

export async function PUT(request) {
  try {
    await dbConnect()
    const { orderId, orderStatus } = await request.json()
    
    if (!orderId || !orderStatus) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 })
    }

    const order = await Order.findOneAndUpdate(
      { orderId },
      { orderStatus },
      { new: true }
    )
    
    if (!order) {
      return NextResponse.json({ error: 'Order not found' }, { status: 404 })
    }
    
    return NextResponse.json({ message: 'Order updated successfully', order })
  } catch (error) {
    console.error('Error updating order:', error)
    return NextResponse.json({ error: 'Failed to update order' }, { status: 500 })
  }
}

export async function DELETE(request) {
  try {
    await dbConnect()
    const { orderId, email } = await request.json()
    
    if (!orderId && !email) {
      return NextResponse.json({ error: 'Order ID or email required' }, { status: 400 })
    }

    let result
    if (email) {
      // Delete all orders for a specific email
      result = await Order.deleteMany({ email })
      return NextResponse.json({ 
        message: `${result.deletedCount} orders deleted successfully for email: ${email}`,
        deletedCount: result.deletedCount
      })
    } else {
      // Delete single order by ID
      const order = await Order.findOneAndDelete({ orderId })
      
      if (!order) {
        return NextResponse.json({ error: 'Order not found' }, { status: 404 })
      }
      
      return NextResponse.json({ message: 'Order deleted successfully' })
    }
  } catch (error) {
    console.error('Error deleting order:', error)
    return NextResponse.json({ error: 'Failed to delete order' }, { status: 500 })
  }
}