import { NextResponse } from 'next/server'
import dbConnect from '@/lib/mongodb'
import User from '@/models/user'

export async function GET(request, { params }) {
  try {
    await dbConnect()
    const { id } = params
    
    if (!id) {
      return NextResponse.json({ error: 'User ID required' }, { status: 400 })
    }

    const user = await User.findById(id).select('loginHistory lastLogin')
    
    if (!user) {
      return NextResponse.json({ error: 'User not found' }, { status: 404 })
    }
    
    // Return login history or create mock data if not available
    const history = user.loginHistory || [
      {
        type: 'login',
        timestamp: user.lastLogin || new Date(),
        ip: '127.0.0.1'
      }
    ]
    
    return NextResponse.json({ 
      success: true, 
      history: history.slice(-10) // Return last 10 entries
    })
  } catch (error) {
    console.error('Error fetching login history:', error)
    return NextResponse.json({ error: 'Failed to fetch login history' }, { status: 500 })
  }
}