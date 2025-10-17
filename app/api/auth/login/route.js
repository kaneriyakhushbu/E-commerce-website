import { NextResponse } from 'next/server'
import bcrypt from 'bcryptjs'
import dbConnect from '@/lib/mongodb'
import User from '@/models/user'
import userStore from '@/lib/user-store'

export async function POST(request) {
  try {
    const { email, password } = await request.json()

    if (!email || !password) {
      return NextResponse.json({ error: 'Email and password are required' }, { status: 400 })
    }

    const normalizedEmail = email.toLowerCase().trim()

    // Check in-memory store first (demo version)
    const storedUser = userStore.getUser(normalizedEmail)
    if (storedUser && storedUser.password === password) {
      const { password: _, ...userWithoutPassword } = storedUser
      return NextResponse.json({ 
        message: 'Login successful',
        user: userWithoutPassword
      })
    }

    // Demo login fallback - accept any email with password "password"
    if (password === 'password') {
      const demoUser = {
        _id: Date.now().toString(),
        email: normalizedEmail,
        name: email.split('@')[0],
        role: 'customer',
        status: 'active',
        createdAt: new Date(),
        loginCount: 1
      }
      
      return NextResponse.json({ 
        message: 'Login successful',
        user: demoUser
      })
    }

    // Database version (uncomment when ready)
    /*
    try {
      const connection = await dbConnect()
      
      if (connection && connection.isConnected) {
        const user = await User.findOne({ email: normalizedEmail })
        if (!user) {
          return NextResponse.json({ error: 'Invalid credentials' }, { status: 401 })
        }

        const isPasswordValid = await bcrypt.compare(password, user.password)
        if (!isPasswordValid) {
          return NextResponse.json({ error: 'Invalid credentials' }, { status: 401 })
        }

        await User.findByIdAndUpdate(user._id, {
          $inc: { loginCount: 1 },
          lastLogin: new Date()
        })

        const { password: _, ...userWithoutPassword } = user.toObject()
        
        return NextResponse.json({ 
          message: 'Login successful',
          user: userWithoutPassword
        })
      }
    } catch (dbError) {
      console.error('Database error:', dbError)
    }
    */

    return NextResponse.json({ error: 'Invalid credentials' }, { status: 401 })

  } catch (error) {
    console.error('Login error:', error)
    return NextResponse.json({ error: 'Login failed' }, { status: 500 })
  }
}

