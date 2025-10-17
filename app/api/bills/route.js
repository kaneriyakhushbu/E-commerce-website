import { NextResponse } from 'next/server'
import dbConnect from '@/lib/mongodb'
import Bill from '@/models/bill'

// GET all bills or bills by userId
export async function GET(request) {
  try {
    await dbConnect()
    const { searchParams } = new URL(request.url)
    const userId = searchParams.get('userId')
    const sortBy = searchParams.get('sortBy') || 'createdAt'
    const order = searchParams.get('order') || 'desc'
    
    let query = {}
    if (userId) query.userId = userId
    
    const bills = await Bill.find(query)
      .sort({ [sortBy]: order === 'desc' ? -1 : 1 })
    
    return NextResponse.json({ success: true, bills })
  } catch (error) {
    console.error('Error fetching bills:', error)
    return NextResponse.json({ success: false, error: 'Failed to fetch bills' }, { status: 500 })
  }
}

// POST - Create new bill
export async function POST(request) {
  try {
    await dbConnect()
    const data = await request.json()
    
    const billId = `BILL${Date.now()}`
    
    const bill = new Bill({
      billId,
      userId: data.userId,
      userName: data.userName,
      userEmail: data.userEmail,
      userPhone: data.userPhone || '',
      items: data.items,
      subtotal: data.subtotal,
      tax: data.tax,
      shipping: data.shipping || 0,
      total: data.total,
      paymentMethod: data.paymentMethod,
      paymentStatus: data.paymentStatus || 'Pending',
      shippingAddress: data.shippingAddress,
      status: data.status || 'Confirmed'
    })

    await bill.save()
    
    return NextResponse.json({ success: true, bill }, { status: 201 })
  } catch (error) {
    console.error('Error creating bill:', error)
    return NextResponse.json({ success: false, error: 'Failed to create bill' }, { status: 500 })
  }
}

// PUT - Update bill status
export async function PUT(request) {
  try {
    await dbConnect()
    const { billId, paymentStatus, status } = await request.json()
    
    if (!billId) {
      return NextResponse.json({ success: false, error: 'Bill ID required' }, { status: 400 })
    }

    const updateData = {}
    if (paymentStatus) updateData.paymentStatus = paymentStatus
    if (status) updateData.status = status

    const bill = await Bill.findOneAndUpdate(
      { billId },
      updateData,
      { new: true }
    )
    
    if (!bill) {
      return NextResponse.json({ success: false, error: 'Bill not found' }, { status: 404 })
    }
    
    return NextResponse.json({ success: true, bill })
  } catch (error) {
    console.error('Error updating bill:', error)
    return NextResponse.json({ success: false, error: 'Failed to update bill' }, { status: 500 })
  }
}
