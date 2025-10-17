import { NextResponse } from 'next/server'
import bcrypt from 'bcryptjs'
import dbConnect from '@/lib/mongodb'
import User from '@/models/user'
import userStore from '@/lib/user-store'

export async function POST(request) {
  try {
    const { name, email, password } = await request.json()

    // Validation
    if (!name || !email || !password) {
      return NextResponse.json({ error: 'All fields are required' }, { status: 400 })
    }

    if (password.length < 6) {
      return NextResponse.json({ error: 'Password must be at least 6 characters' }, { status: 400 })
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(email)) {
      return NextResponse.json({ error: 'Invalid email format' }, { status: 400 })
    }

    // Check if user already exists (demo version)
    if (userStore.userExists(email)) {
      return NextResponse.json({ error: 'Email already exists' }, { status: 400 })
    }

    // Create user (demo version)
    const demoUser = {
      _id: Date.now().toString(),
      name: name.trim(),
      email: email.toLowerCase().trim(),
      role: 'customer',
      status: 'active',
      loginCount: 0,
      orderCount: 0,
      totalSpent: 0,
      createdAt: new Date()
    }
    
    userStore.addUser(email, { ...demoUser, password })
    
    return NextResponse.json({ 
      message: 'User created successfully',
      user: demoUser 
    }, { status: 201 })

    // Database version (uncomment when ready)
    /*
    try {
      const connection = await dbConnect()
      
      if (connection && connection.isConnected) {
        const existingUser = await User.findOne({ email: email.toLowerCase().trim() })
        if (existingUser) {
          return NextResponse.json({ error: 'Email already exists' }, { status: 400 })
        }

        const hashedPassword = await bcrypt.hash(password, 12)

        const user = new User({
          name: name.trim(),
          email: email.toLowerCase().trim(),
          password: hashedPassword,
          role: 'customer',
          status: 'active',
          loginCount: 0,
          orderCount: 0,
          totalSpent: 0
        })

        await user.save()
        const { password: _, ...userWithoutPassword } = user.toObject()
        
        return NextResponse.json({ 
          message: 'User created successfully',
          user: userWithoutPassword 
        }, { status: 201 })
      }
    } catch (dbError) {
      console.error('Database error:', dbError)
      return NextResponse.json({ error: 'Database connection failed' }, { status: 500 })
    }
    */

  } catch (error) {
    console.error('Registration error:', error)
    return NextResponse.json({ error: 'Registration failed' }, { status: 500 })
  }
}