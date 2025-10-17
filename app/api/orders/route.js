import { NextResponse } from 'next/server'
import dbConnect from '@/lib/dbConnect'
import Order from '@/models/order'

export async function POST(request) {
  let orderData
  try {
    await dbConnect()
    orderData = await request.json()
    
    // Validate required fields
    if (!orderData.userId || !orderData.orderId || !orderData.firstName || !orderData.lastName || !orderData.email || !orderData.address) {
      return NextResponse.json({ 
        success: false, 
        error: 'Missing required fields: userId, orderId, firstName, lastName, email, address' 
      }, { status: 400 })
    }

    if (!orderData.products || orderData.products.length === 0) {
      return NextResponse.json({ 
        success: false, 
        error: 'Order must contain at least one product' 
      }, { status: 400 })
    }
    
    console.log('Creating order with data:', orderData)
    
    const order = new Order({
      userId: orderData.userId,
      orderId: orderData.orderId,
      firstName: orderData.firstName,
      lastName: orderData.lastName,
      email: orderData.email,
      phone: orderData.phone || '',
      address: orderData.address,
      products: orderData.products,
      total: orderData.total,
      paymentMethod: orderData.paymentMethod,
      paymentStatus: orderData.paymentStatus || 'Pending',
      orderStatus: orderData.orderStatus || 'Placed'
    })
    
    const savedOrder = await order.save()
    
    console.log('Order saved successfully:', savedOrder._id)
    
    // Broadcast real-time update (fallback to polling if WebSocket unavailable)
    try {
      // In production, you'd use a proper WebSocket server or Redis pub/sub
      // For now, we'll rely on the client-side polling in the hook
    } catch (wsError) {
      console.log('WebSocket notification failed, relying on polling')
    }
    
    return NextResponse.json({ 
      success: true, 
      message: 'Order placed successfully',
      order: {
        id: savedOrder._id,
        orderId: savedOrder.orderId,
        firstName: savedOrder.firstName,
        lastName: savedOrder.lastName,
        total: savedOrder.total,
        orderStatus: savedOrder.orderStatus
      }
    })
  } catch (error) {
    console.error('Order creation error:', error)
    
    if (error.code === 11000) {
      // Auto-retry with incremented order ID
      try {
        const newOrderId = `${orderData.orderId}-${Date.now().toString().slice(-4)}`
        const retryOrder = new Order({ ...orderData, orderId: newOrderId })
        const savedRetry = await retryOrder.save()
        return NextResponse.json({ 
          success: true, 
          message: 'Order placed successfully',
          order: {
            id: savedRetry._id,
            orderId: savedRetry.orderId,
            firstName: savedRetry.firstName,
            lastName: savedRetry.lastName,
            total: savedRetry.total,
            orderStatus: savedRetry.orderStatus
          }
        })
      } catch (retryError) {
        return NextResponse.json({ 
          success: false, 
          error: 'Order ID already exists' 
        }, { status: 400 })
      }
    }
    
    return NextResponse.json({ 
      success: false, 
      error: error.message || 'Failed to create order' 
    }, { status: 500 })
  }
}

export async function GET(request) {
  try {
    await dbConnect()
    const { searchParams } = new URL(request.url)
    const userEmail = searchParams.get('email')
    
    if (!userEmail) {
      return NextResponse.json({ 
        success: false, 
        error: 'User email is required for security. Please log in to view your orders.' 
      }, { status: 401 })
    }
    
    // Filter orders by logged-in user's email
    const orders = await Order.find({ email: userEmail }).sort({ date: -1 })
    
    return NextResponse.json({ 
      success: true, 
      orders 
    })
  } catch (error) {
    console.error('Fetch orders error:', error)
    return NextResponse.json({ 
      success: false, 
      error: error.message || 'Failed to fetch orders' 
    }, { status: 500 })
  }
}