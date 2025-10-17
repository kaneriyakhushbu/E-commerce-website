import { NextResponse } from 'next/server'
import { connectDB } from '@/lib/mongodb'
import User from '@/models/user'

export async function GET(request) {
  try {
    await connectDB()
    const { searchParams } = new URL(request.url)
    const page = parseInt(searchParams.get('page')) || 1
    const limit = parseInt(searchParams.get('limit')) || 10
    const search = searchParams.get('search') || ''
    const role = searchParams.get('role') || ''
    const status = searchParams.get('status') || ''

    const query = {}
    
    if (search) {
      query.$or = [
        { name: { $regex: search, $options: 'i' } },
        { email: { $regex: search, $options: 'i' } }
      ]
    }
    
    if (role) query.role = role
    if (status) query.status = status

    const skip = (page - 1) * limit
    
    const [users, total] = await Promise.all([
      User.find(query)
        .select('-password')
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(limit),
      User.countDocuments(query)
    ])

    return NextResponse.json({
      users,
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit)
      }
    })
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch users' }, { status: 500 })
  }
}

export async function POST(request) {
  try {
    await connectDB()
    const { action, userIds, updates } = await request.json()

    switch (action) {
      case 'bulk_update':
        await User.updateMany(
          { _id: { $in: userIds } },
          updates
        )
        return NextResponse.json({ message: 'Users updated successfully' })

      case 'bulk_delete':
        await User.deleteMany({ _id: { $in: userIds } })
        return NextResponse.json({ message: 'Users deleted successfully' })

      case 'export':
        const users = await User.find({ _id: { $in: userIds } }).select('-password')
        return NextResponse.json({ users })

      default:
        return NextResponse.json({ error: 'Invalid action' }, { status: 400 })
    }
  } catch (error) {
    return NextResponse.json({ error: 'Operation failed' }, { status: 500 })
  }
}