'use client'
import { useState, useEffect } from 'react'
import Link from 'next/link'

export default function ViewUsers() {
  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')

  useEffect(() => {
    fetchUsers()
  }, [])

  const fetchUsers = async () => {
    try {
      const res = await fetch('/api/users')
      const data = await res.json()
      setUsers(data.users || [])
    } catch (error) {
      console.error('Error:', error)
      // Mock data fallback
      setUsers([
        { _id: '1', name: 'John Doe', email: 'john@example.com', role: 'manager', status: 'active', phone: '+1234567890', orderCount: 8, totalSpent: 1250.00 },
        { _id: '2', name: 'Jane Smith', email: 'jane@example.com', role: 'customer', status: 'active', phone: '+0987654321', orderCount: 5, totalSpent: 890.50 },
        { _id: '3', name: 'Mike Johnson', email: 'mike@example.com', role: 'admin', status: 'active', phone: '+1122334455', orderCount: 0, totalSpent: 0 },
        { _id: '4', name: 'Sarah Wilson', email: 'sarah@example.com', role: 'customer', status: 'inactive', phone: '+5566778899', orderCount: 3, totalSpent: 450.75 }
      ])
    } finally {
      setLoading(false)
    }
  }

  const handleDelete = async (userId) => {
    if (confirm('Are you sure you want to delete this user?')) {
      try {
        const res = await fetch(`/api/users/${userId}`, { method: 'DELETE' })
        if (res.ok) {
          setUsers(users.filter(user => user._id !== userId))
          alert('User deleted successfully!')
        } else {
          alert('Failed to delete user')
        }
      } catch (error) {
        alert('Error deleting user')
      }
    }
  }

  const filteredUsers = users.filter(user =>
    user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    user.email.toLowerCase().includes(searchTerm.toLowerCase())
  )

  if (loading) return <div className="p-8">Loading users...</div>

  return (
    <div className="min-h-screen bg-gray-50 p-4">
      <div className="max-w-7xl mx-auto">
        <div className="mb-6">
          <div className="flex justify-between items-center mb-4">
            <div>
              <Link href="/admin" className="text-blue-600 hover:underline">← Back to Admin Dashboard</Link>
              <h1 className="text-2xl font-bold mt-2">All Users</h1>
              <p className="text-gray-600">View and manage all registered users</p>
            </div>
            <div className="space-x-2">
              <Link href="/admin/add-user" className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700">
                Add User
              </Link>
              <Link href="/admin/users" className="bg-gray-600 text-white px-4 py-2 rounded-lg hover:bg-gray-700">
                Advanced View
              </Link>
            </div>
          </div>

          <div className="bg-white p-4 rounded-lg shadow mb-4">
            <input
              type="text"
              placeholder="Search users by name or email..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full border rounded-lg px-3 py-2"
            />
          </div>
        </div>

        <div className="bg-white rounded-lg shadow overflow-hidden">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">User</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Contact</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Role</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Orders</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Spent</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {filteredUsers.map(user => (
                <tr key={user._id} className="hover:bg-gray-50">
                  <td className="px-6 py-4">
                    <div className="flex items-center">
                      <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center mr-3">
                        <span className="text-sm font-bold text-blue-600">
                          {user.name.charAt(0).toUpperCase()}
                        </span>
                      </div>
                      <div>
                        <div className="font-medium">{user.name}</div>
                        <div className="text-sm text-gray-500">ID: {user._id}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div>
                      <div className="text-sm">{user.email}</div>
                      <div className="text-sm text-gray-500">{user.phone || 'No phone'}</div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className="px-2 py-1 text-xs rounded-full bg-blue-100 text-blue-800 capitalize">
                      {user.role}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`px-2 py-1 text-xs rounded-full ${
                      user.status === 'active' ? 'bg-green-100 text-green-800' :
                      user.status === 'inactive' ? 'bg-gray-100 text-gray-800' :
                      'bg-red-100 text-red-800'
                    }`}>
                      {user.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm">{user.orderCount || 0}</td>
                  <td className="px-6 py-4 text-sm">${user.totalSpent?.toFixed(2) || '0.00'}</td>
                  <td className="px-6 py-4 text-sm">
                    <div className="flex space-x-2">
                      <Link
                        href={`/admin/users/${user._id}`}
                        className="bg-blue-600 text-white px-3 py-1 rounded text-xs hover:bg-blue-700"
                      >
                        View
                      </Link>
                      <button
                        onClick={() => handleDelete(user._id)}
                        className="bg-red-600 text-white px-3 py-1 rounded text-xs hover:bg-red-700"
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {filteredUsers.length === 0 && (
          <div className="text-center py-8">
            <p className="text-gray-500">No users found matching your search.</p>
          </div>
        )}
      </div>
    </div>
  )
}