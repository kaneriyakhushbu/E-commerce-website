'use client'
import { useState, useEffect } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'

export default function UserProfile({ params }) {
  const router = useRouter()
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)
  const [editing, setEditing] = useState(false)
  const [formData, setFormData] = useState({})
  const [userStats, setUserStats] = useState({
    orders: [],
    activities: [],
    preferences: {}
  })

  useEffect(() => {
    fetchUser()
  }, [params.id])

  const fetchUser = async () => {
    try {
      const res = await fetch(`/api/users/${params.id}`)
      if (res.ok) {
        const data = await res.json()
        setUser(data.user)
        setFormData(data.user)
        fetchUserStats()
      } else {
        // Fallback to mock data
        const mockUser = {
          _id: params.id,
          name: 'John Doe',
          email: 'john@example.com',
          phone: '+1234567890',
          role: 'customer',
          status: 'active',
          totalSpent: 1250.00,
          orderCount: 8,
          lastLogin: new Date().toISOString(),
          createdAt: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString()
        }
        setUser(mockUser)
        setFormData(mockUser)
        fetchUserStats()
      }
    } catch (error) {
      console.error('Error fetching user:', error)
    } finally {
      setLoading(false)
    }
  }

  const fetchUserStats = async () => {
    try {
      // Mock user statistics
      const mockStats = {
        orders: [
          { _id: '1', total: 299.99, status: 'delivered', date: '2024-01-15', items: ['T-Shirt', 'Jeans'] },
          { _id: '2', total: 149.99, status: 'shipped', date: '2024-01-20', items: ['Sneakers'] },
          { _id: '3', total: 89.99, status: 'processing', date: '2024-01-25', items: ['Cap'] }
        ],
        activities: [
          { action: 'Login', timestamp: new Date().toISOString(), details: 'Web login' },
          { action: 'Order placed', timestamp: new Date(Date.now() - 86400000).toISOString(), details: 'Order #3' },
          { action: 'Profile updated', timestamp: new Date(Date.now() - 172800000).toISOString(), details: 'Phone number changed' },
          { action: 'Password changed', timestamp: new Date(Date.now() - 259200000).toISOString(), details: 'Security update' }
        ],
        preferences: { 
          newsletter: true, 
          sms: false, 
          notifications: true,
          language: 'English',
          currency: 'USD'
        }
      }
      setUserStats(mockStats)
    } catch (error) {
      console.error('Error fetching user stats:', error)
    }
  }

  const handleUpdate = async (e) => {
    e.preventDefault()
    try {
      const res = await fetch(`/api/users/${params.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      })
      
      if (res.ok) {
        const data = await res.json()
        setUser(data.user || formData)
        setEditing(false)
        alert('User updated successfully!')
      } else {
        alert('Failed to update user')
      }
    } catch (error) {
      alert('Error updating user')
    }
  }

  const handleDelete = async () => {
    if (confirm('Are you sure you want to delete this user? This action cannot be undone.')) {
      try {
        const res = await fetch(`/api/users/${params.id}`, { method: 'DELETE' })
        if (res.ok) {
          alert('User deleted successfully!')
          router.push('/admin/view-users')
        } else {
          alert('Failed to delete user')
        }
      } catch (error) {
        alert('Error deleting user')
      }
    }
  }

  if (loading) return <div className="p-8">Loading user profile...</div>

  if (!user) return <div className="p-8">User not found</div>

  return (
    <div className="min-h-screen bg-gray-50 p-4">
      <div className="max-w-6xl mx-auto">
        <div className="mb-6">
          <Link href="/admin/view-users" className="text-blue-600 hover:underline">
            ← Back to Users
          </Link>
          <div className="flex justify-between items-center mt-2">
            <div>
              <h1 className="text-2xl font-bold">User Profile</h1>
              <p className="text-gray-600">ID: {user._id}</p>
            </div>
            <div className="space-x-2">
              <button
                onClick={() => setEditing(!editing)}
                className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
              >
                {editing ? 'Cancel' : 'Edit'}
              </button>
              <button
                onClick={handleDelete}
                className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700"
              >
                Delete User
              </button>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* User Information */}
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-white rounded-lg shadow p-6">
              <h2 className="text-lg font-semibold mb-4">Personal Information</h2>
              
              {editing ? (
                <form onSubmit={handleUpdate} className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium mb-1">Name</label>
                      <input
                        type="text"
                        value={formData.name || ''}
                        onChange={(e) => setFormData({...formData, name: e.target.value})}
                        className="w-full border rounded-lg px-3 py-2"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-1">Email</label>
                      <input
                        type="email"
                        value={formData.email || ''}
                        onChange={(e) => setFormData({...formData, email: e.target.value})}
                        className="w-full border rounded-lg px-3 py-2"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-1">Phone</label>
                      <input
                        type="tel"
                        value={formData.phone || ''}
                        onChange={(e) => setFormData({...formData, phone: e.target.value})}
                        className="w-full border rounded-lg px-3 py-2"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-1">Role</label>
                      <select
                        value={formData.role || 'customer'}
                        onChange={(e) => setFormData({...formData, role: e.target.value})}
                        className="w-full border rounded-lg px-3 py-2"
                      >
                        <option value="customer">Customer</option>
                        <option value="admin">Admin</option>
                        <option value="manager">Manager</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-1">Status</label>
                      <select
                        value={formData.status || 'active'}
                        onChange={(e) => setFormData({...formData, status: e.target.value})}
                        className="w-full border rounded-lg px-3 py-2"
                      >
                        <option value="active">Active</option>
                        <option value="inactive">Inactive</option>
                        <option value="suspended">Suspended</option>
                      </select>
                    </div>
                  </div>
                  <div className="flex justify-end space-x-2">
                    <button
                      type="button"
                      onClick={() => setEditing(false)}
                      className="px-4 py-2 text-gray-600 border rounded-lg hover:bg-gray-50"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                    >
                      Save Changes
                    </button>
                  </div>
                </form>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-600">Name</label>
                    <p className="text-lg">{user.name}</p>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-600">Email</label>
                    <p className="text-lg">{user.email}</p>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-600">Phone</label>
                    <p className="text-lg">{user.phone || 'Not provided'}</p>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-600">Role</label>
                    <span className="px-2 py-1 text-sm rounded-full bg-blue-100 text-blue-800 capitalize">
                      {user.role}
                    </span>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-600">Status</label>
                    <span className={`px-2 py-1 text-sm rounded-full ${
                      user.status === 'active' ? 'bg-green-100 text-green-800' :
                      user.status === 'inactive' ? 'bg-yellow-100 text-yellow-800' :
                      'bg-red-100 text-red-800'
                    } capitalize`}>
                      {user.status}
                    </span>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-600">Member Since</label>
                    <p className="text-lg">{new Date(user.createdAt || Date.now()).toLocaleDateString()}</p>
                  </div>
                </div>
              )}
            </div>

            {/* Order History */}
            <div className="bg-white rounded-lg shadow p-6">
              <h2 className="text-lg font-semibold mb-4">Order History</h2>
              <div className="space-y-3">
                {userStats.orders.map(order => (
                  <div key={order._id} className="border rounded-lg p-4">
                    <div className="flex justify-between items-start">
                      <div>
                        <h4 className="font-medium">Order #{order._id}</h4>
                        <p className="text-sm text-gray-600">{new Date(order.date).toLocaleDateString()}</p>
                        <p className="text-sm text-gray-600">Items: {order.items.join(', ')}</p>
                      </div>
                      <div className="text-right">
                        <p className="font-semibold">${order.total}</p>
                        <span className={`px-2 py-1 text-xs rounded-full ${
                          order.status === 'delivered' ? 'bg-green-100 text-green-800' :
                          order.status === 'shipped' ? 'bg-blue-100 text-blue-800' :
                          'bg-yellow-100 text-yellow-800'
                        } capitalize`}>
                          {order.status}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Activity Log */}
            <div className="bg-white rounded-lg shadow p-6">
              <h2 className="text-lg font-semibold mb-4">Recent Activity</h2>
              <div className="space-y-3">
                {userStats.activities.map((activity, index) => (
                  <div key={index} className="flex items-center space-x-3 py-2">
                    <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                    <div className="flex-1">
                      <p className="font-medium">{activity.action}</p>
                      <p className="text-sm text-gray-600">{activity.details}</p>
                      <p className="text-xs text-gray-500">{new Date(activity.timestamp).toLocaleString()}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Statistics & Preferences */}
          <div className="space-y-6">
            {/* Statistics */}
            <div className="bg-white rounded-lg shadow p-6">
              <h2 className="text-lg font-semibold mb-4">Statistics</h2>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-600">Total Orders</label>
                  <p className="text-2xl font-bold text-blue-600">{user.orderCount || 0}</p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-600">Total Spent</label>
                  <p className="text-2xl font-bold text-green-600">${user.totalSpent || 0}</p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-600">Last Login</label>
                  <p className="text-sm">{user.lastLogin ? new Date(user.lastLogin).toLocaleString() : 'Never'}</p>
                </div>
              </div>
            </div>

            {/* Preferences */}
            <div className="bg-white rounded-lg shadow p-6">
              <h2 className="text-lg font-semibold mb-4">Preferences</h2>
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span>Newsletter</span>
                  <span className={`px-2 py-1 text-xs rounded-full ${
                    userStats.preferences.newsletter ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                  }`}>
                    {userStats.preferences.newsletter ? 'Enabled' : 'Disabled'}
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span>SMS Notifications</span>
                  <span className={`px-2 py-1 text-xs rounded-full ${
                    userStats.preferences.sms ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                  }`}>
                    {userStats.preferences.sms ? 'Enabled' : 'Disabled'}
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span>Push Notifications</span>
                  <span className={`px-2 py-1 text-xs rounded-full ${
                    userStats.preferences.notifications ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                  }`}>
                    {userStats.preferences.notifications ? 'Enabled' : 'Disabled'}
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span>Language</span>
                  <span className="text-sm text-gray-600">{userStats.preferences.language}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span>Currency</span>
                  <span className="text-sm text-gray-600">{userStats.preferences.currency}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}