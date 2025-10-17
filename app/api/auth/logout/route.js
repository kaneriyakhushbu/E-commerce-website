import { NextResponse } from 'next/server'
import dbConnect from '@/lib/mongodb'
import User from '@/models/user'

export async function POST(request) {
  try {
    const { userId } = await request.json()
    
    if (userId) {
      try {
        await dbConnect()
        
        // Record logout in user's login history
        await User.findByIdAndUpdate(userId, {
          $push: {
            loginHistory: {
              type: 'logout',
              timestamp: new Date(),
              ip: request.headers.get('x-forwarded-for') || 'unknown'
            }
          },
          lastLogout: new Date()
        })
      } catch (dbError) {
        console.error('Database error during logout:', dbError)
      }
    }
    
    return NextResponse.json({ 
      message: 'Logout successful' 
    })
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 })
  }
}