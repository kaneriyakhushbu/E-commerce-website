import { NextResponse } from 'next/server'

let users = [
  { id: '1', name: 'John Doe', email: 'john@example.com', phone: '+91 9876543210', address: 'Mumbai, India', orders: 5, totalSpent: 15000, joinDate: '2024-01-15' },
  { id: '2', name: 'Jane Smith', email: 'jane@example.com', phone: '+91 9876543211', address: 'Delhi, India', orders: 3, totalSpent: 8500, joinDate: '2024-02-10' },
  { id: '3', name: 'Raj Patel', email: 'raj@example.com', phone: '+91 9876543212', address: 'Ahmedabad, India', orders: 8, totalSpent: 25000, joinDate: '2024-01-05' },
  { id: '4', name: 'Priya Sharma', email: 'priya@example.com', phone: '+91 9876543213', address: 'Bangalore, India', orders: 2, totalSpent: 4500, joinDate: '2024-03-01' },
  { id: '5', name: 'Amit Kumar', email: 'amit@example.com', phone: '+91 9876543214', address: 'Pune, India', orders: 6, totalSpent: 18000, joinDate: '2024-01-20' }
]

export async function GET(request, { params }) {
  const user = users.find(u => u.id === params.id)
  if (!user) {
    return NextResponse.json({ error: 'User not found' }, { status: 404 })
  }
  return NextResponse.json({ user })
}

export async function PUT(request, { params }) {
  const userData = await request.json()
  const userIndex = users.findIndex(u => u.id === params.id)
  if (userIndex === -1) {
    return NextResponse.json({ error: 'User not found' }, { status: 404 })
  }
  users[userIndex] = { ...users[userIndex], ...userData }
  return NextResponse.json({ user: users[userIndex] })
}