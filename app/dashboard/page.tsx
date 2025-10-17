"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { useAuth } from "@/lib/auth-context"
import { useToast } from "@/hooks/use-toast"
import { getMessages, deleteMessage, clearAllMessages, markMessageAsRead } from "@/lib/message-service"
import { User, Package, Heart, Settings, LogOut, Trash2, Mail, Bell, CreditCard, MapPin, RotateCcw, Download, Eye, Star, Gift, HelpCircle, Shield, XCircle } from "lucide-react"

export default function DashboardPage() {
  const { state, dispatch, logout } = useAuth()
  const { user, isLoading } = state
  const { toast } = useToast()
  const router = useRouter()
  const isAuthenticated = !!user
  const [messages, setMessages] = useState<any[]>([])
  const [profileData, setProfileData] = useState({
    name: "",
    email: "",
    phone: "",
    address: {
      street: "",
      city: "",
      state: "",
      zipCode: ""
    }
  })
  const [paymentMethods, setPaymentMethods] = useState([
    { id: 1, type: 'card', last4: '4242', brand: 'Visa', isDefault: true },
    { id: 2, type: 'card', last4: '5555', brand: 'Mastercard', isDefault: false }
  ])
  const [addresses, setAddresses] = useState([
    { id: 1, type: 'Home', street: '123 Main St', city: 'Mumbai', state: 'Maharashtra', zipCode: '400001', isDefault: true },
    { id: 2, type: 'Office', street: '456 Business Ave', city: 'Delhi', state: 'Delhi', zipCode: '110001', isDefault: false }
  ])
  const [returns, setReturns] = useState([
    { id: 'RET001', orderId: 'ORD123', productName: 'Cotton T-Shirt', reason: 'Size too small', status: 'Processing', date: '2024-01-15' },
    { id: 'RET002', orderId: 'ORD124', productName: 'Denim Jeans', reason: 'Defective item', status: 'Approved', date: '2024-01-10' }
  ])
  const [loyaltyPoints, setLoyaltyPoints] = useState(1250)
  const [coupons, setCoupons] = useState([
    { id: 'SAVE20', code: 'SAVE20', discount: '20%', expiry: '2024-02-28', used: false },
    { id: 'FIRST10', code: 'FIRST10', discount: '₹100', expiry: '2024-03-15', used: true }
  ])

  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      router.push("/auth")
      return
    }
    
    if (user) {
      setProfileData({
        name: user.name || "John Doe",
        email: user.email || "john@example.com",
        phone: user.phone || "+91 9876543210",
        address: user.address || {
          street: "123 Fashion Street",
          city: "Mumbai",
          state: "Maharashtra",
          zipCode: "400001"
        }
      })
      
      // Add mock orders if user has no orders
      if (!user.orders || user.orders.length === 0) {
        const mockOrders = [
          {
            id: 'ORD001',
            date: '2024-01-20',
            items: [{ id: 1, name: 'Cotton T-Shirt', price: 999, quantity: 2, image: '/placeholder.jpg' }],
            total: 1998,
            status: 'delivered',
            paymentMethod: 'Credit Card'
          },
          {
            id: 'ORD002', 
            date: '2024-01-18',
            items: [{ id: 2, name: 'Denim Jeans', price: 2499, quantity: 1, image: '/placeholder.jpg' }],
            total: 2499,
            status: 'shipped',
            paymentMethod: 'UPI'
          }
        ]
        dispatch({ type: 'UPDATE_PROFILE', payload: { orders: mockOrders } })
      }
      
      // Add mock wishlist if empty
      if (!user.wishlist || user.wishlist.length === 0) {
        dispatch({ type: 'UPDATE_PROFILE', payload: { wishlist: [1, 2, 3] } })
      }
    }

    // Load messages
    setMessages(getMessages())
  }, [user, isAuthenticated, isLoading, router, dispatch])

  const handleLogout = () => {
    logout()
    toast({
      title: "Logged out successfully",
      description: "See you next time!"
    })
    router.push("/")
  }

  const handleProfileUpdate = (e: React.FormEvent) => {
    e.preventDefault()
    dispatch({ type: 'UPDATE_PROFILE', payload: profileData })
    toast({
      title: "Profile updated",
      description: "Your profile has been updated successfully"
    })
  }

  const handleDeleteMessage = (messageId: string) => {
    deleteMessage(messageId)
    setMessages(getMessages())
    toast({
      title: "Message deleted",
      description: "Message has been removed"
    })
  }

  const handleClearAllMessages = () => {
    clearAllMessages()
    setMessages([])
    toast({
      title: "All messages cleared",
      description: "All messages have been deleted"
    })
  }

  const handleMarkAsRead = (messageId: string) => {
    markMessageAsRead(messageId)
    setMessages(getMessages())
  }

  const handleCancelOrder = async (orderId: string) => {
    if (!confirm('Are you sure you want to cancel this order?')) return
    
    try {
      const res = await fetch('/api/orders/cancel', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ orderId })
      })
      
      const data = await res.json()
      
      if (data.success) {
        const updatedOrders = user.orders?.map(order => 
          order.id === orderId ? { ...order, status: 'cancelled' } : order
        )
        dispatch({ type: 'UPDATE_PROFILE', payload: { orders: updatedOrders } })
        
        toast({
          title: "Order cancelled",
          description: "Your order has been cancelled successfully"
        })
      } else {
        toast({
          title: "Error",
          description: data.error || "Failed to cancel order",
          variant: "destructive"
        })
      }
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to cancel order",
        variant: "destructive"
      })
    }
  }

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p>Loading dashboard...</p>
        </div>
      </div>
    )
  }

  if (!isAuthenticated || !user) {
    return null
  }

  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-3xl font-bold">Welcome back, {user.name || 'User'}!</h1>
          <div className="flex gap-2">
            <Button variant="outline" onClick={() => router.push('/auth')}>
              <User className="w-4 h-4 mr-2" />
              Login Page
            </Button>
            <Button variant="outline" onClick={handleLogout}>
              <LogOut className="w-4 h-4 mr-2" />
              Logout
            </Button>
          </div>
        </div>

        <Tabs defaultValue="credentials" className="w-full">
          <TabsList className="grid w-full grid-cols-3 lg:grid-cols-10">
            <TabsTrigger value="credentials">
              <Shield className="w-4 h-4 mr-2" />
              Login Info
            </TabsTrigger>
            <TabsTrigger value="overview">
              <User className="w-4 h-4 mr-2" />
              Overview
            </TabsTrigger>
            <TabsTrigger value="orders">
              <Package className="w-4 h-4 mr-2" />
              Orders
            </TabsTrigger>
            <TabsTrigger value="returns">
              <RotateCcw className="w-4 h-4 mr-2" />
              Returns
            </TabsTrigger>
            <TabsTrigger value="wishlist">
              <Heart className="w-4 h-4 mr-2" />
              Wishlist
            </TabsTrigger>
            <TabsTrigger value="payments">
              <CreditCard className="w-4 h-4 mr-2" />
              Payments
            </TabsTrigger>
            <TabsTrigger value="addresses">
              <MapPin className="w-4 h-4 mr-2" />
              Addresses
            </TabsTrigger>
            <TabsTrigger value="rewards">
              <Gift className="w-4 h-4 mr-2" />
              Rewards
            </TabsTrigger>
            <TabsTrigger value="messages">
              <Bell className="w-4 h-4 mr-2" />
              Messages ({messages.filter(m => !m.read).length})
            </TabsTrigger>
            <TabsTrigger value="settings">
              <Settings className="w-4 h-4 mr-2" />
              Settings
            </TabsTrigger>
          </TabsList>

          <TabsContent value="credentials" className="mt-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Shield className="w-5 h-5 mr-2" />
                    Your Login Credentials
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg border">
                    <div className="space-y-3">
                      <div>
                        <Label className="text-sm font-medium text-muted-foreground">Email Address</Label>
                        <div className="flex items-center justify-between mt-1">
                          <p className="font-mono text-lg">{user.email}</p>
                          <Button 
                            variant="outline" 
                            size="sm"
                            onClick={() => navigator.clipboard.writeText(user.email)}
                          >
                            Copy
                          </Button>
                        </div>
                      </div>
                      <div>
                        <Label className="text-sm font-medium text-muted-foreground">Password</Label>
                        <div className="flex items-center justify-between mt-1">
                          <p className="font-mono text-lg">password</p>
                          <Button 
                            variant="outline" 
                            size="sm"
                            onClick={() => navigator.clipboard.writeText('password')}
                          >
                            Copy
                          </Button>
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  <div className="p-4 bg-green-50 dark:bg-green-900/20 rounded-lg border border-green-200">
                    <p className="text-sm text-green-700 dark:text-green-400 font-medium mb-2">
                      ✅ Successfully Logged In
                    </p>
                    <p className="text-xs text-green-600 dark:text-green-500">
                      You are currently logged in with the above credentials
                    </p>
                  </div>
                </CardContent>
              </Card>
              
              <Card>
                <CardHeader>
                  <CardTitle>Quick Actions</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <Button 
                    className="w-full justify-start" 
                    variant="outline"
                    onClick={() => router.push('/auth')}
                  >
                    <User className="w-4 h-4 mr-2" />
                    Go to Login Page
                  </Button>
                  <Button 
                    className="w-full justify-start" 
                    variant="outline"
                    onClick={handleLogout}
                  >
                    <LogOut className="w-4 h-4 mr-2" />
                    Logout & Go to Login
                  </Button>
                  <Button 
                    className="w-full justify-start" 
                    variant="outline"
                    onClick={() => router.push('/')}
                  >
                    <Package className="w-4 h-4 mr-2" />
                    Go to Home Page
                  </Button>
                  <div className="p-3 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg border border-yellow-200">
                    <p className="text-sm text-yellow-700 dark:text-yellow-400 font-medium mb-1">
                      💡 Demo Mode
                    </p>
                    <p className="text-xs text-yellow-600 dark:text-yellow-500">
                      Use any email with password "password" to login
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="overview" className="mt-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">Total Orders</p>
                      <p className="text-2xl font-bold">{user.orders?.length || 0}</p>
                    </div>
                    <Package className="w-8 h-8 text-blue-600" />
                  </div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">Loyalty Points</p>
                      <p className="text-2xl font-bold">{loyaltyPoints}</p>
                    </div>
                    <Star className="w-8 h-8 text-yellow-600" />
                  </div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">Wishlist Items</p>
                      <p className="text-2xl font-bold">{user.wishlist?.length || 0}</p>
                    </div>
                    <Heart className="w-8 h-8 text-red-600" />
                  </div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">Active Coupons</p>
                      <p className="text-2xl font-bold">{coupons.filter(c => !c.used).length}</p>
                    </div>
                    <Gift className="w-8 h-8 text-green-600" />
                  </div>
                </CardContent>
              </Card>
            </div>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Recent Orders</CardTitle>
                </CardHeader>
                <CardContent>
                  {user.orders?.slice(0, 3).map((order) => (
                    <div key={order.id} className="flex justify-between items-center py-2 border-b last:border-0">
                      <div>
                        <p className="font-medium">Order #{order.id}</p>
                        <p className="text-sm text-muted-foreground">{order.date}</p>
                      </div>
                      <Badge variant={order.status === 'delivered' ? 'default' : 'secondary'}>
                        {order.status}
                      </Badge>
                    </div>
                  )) || <p className="text-muted-foreground">No recent orders</p>}
                </CardContent>
              </Card>
              
              <Card>
                <CardHeader>
                  <CardTitle>Quick Actions</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <Button className="w-full justify-start" variant="outline" onClick={() => router.push("/")}>
                    <Package className="w-4 h-4 mr-2" />
                    Continue Shopping
                  </Button>
                  <Button className="w-full justify-start" variant="outline">
                    <Eye className="w-4 h-4 mr-2" />
                    Track Order
                  </Button>
                  <Button className="w-full justify-start" variant="outline">
                    <RotateCcw className="w-4 h-4 mr-2" />
                    Return/Exchange
                  </Button>
                  <Button className="w-full justify-start" variant="outline">
                    <HelpCircle className="w-4 h-4 mr-2" />
                    Customer Support
                  </Button>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="orders" className="mt-6">
            <Card>
              <CardHeader>
                <CardTitle>Order History</CardTitle>
              </CardHeader>
              <CardContent>
                {!user.orders || user.orders.length === 0 ? (
                  <div className="text-center py-8">
                    <Package className="w-16 h-16 mx-auto text-muted-foreground mb-4" />
                    <p className="text-muted-foreground">No orders yet</p>
                    <Button className="mt-4" onClick={() => router.push("/")}>
                      Start Shopping
                    </Button>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {(user.orders || []).map((order) => (
                      <div key={order.id} className={`border rounded-lg p-4 ${order.status === 'cancelled' ? 'bg-red-50 border-red-200' : ''}`}>
                        <div className="flex justify-between items-start mb-2">
                          <div>
                            <p className="font-semibold">Order #{order.id}</p>
                            <p className="text-sm text-muted-foreground">{order.date}</p>
                          </div>
                          <Badge variant={order.status === 'delivered' ? 'default' : order.status === 'cancelled' ? 'destructive' : 'secondary'}>
                            {order.status}
                          </Badge>
                        </div>
                        <p className="text-sm">Items: {order.items?.length || 0}</p>
                        <p className="font-semibold">Total: ₹{order.total?.toFixed(2) || '0.00'}</p>
                        <p className="text-sm text-muted-foreground">Payment: {order.paymentMethod || 'N/A'}</p>
                        <div className="flex gap-2 mt-3">
                          <Button size="sm" variant="outline">
                            <Eye className="w-4 h-4 mr-1" />
                            Track
                          </Button>
                          <Button size="sm" variant="outline">
                            <Download className="w-4 h-4 mr-1" />
                            Invoice
                          </Button>
                          {order.status === 'delivered' && (
                            <Button size="sm" variant="outline">
                              <RotateCcw className="w-4 h-4 mr-1" />
                              Return
                            </Button>
                          )}
                          {order.status !== 'cancelled' && order.status !== 'delivered' && (
                            <Button size="sm" variant="destructive" onClick={() => handleCancelOrder(order.id)}>
                              <XCircle className="w-4 h-4 mr-1" />
                              Cancel
                            </Button>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="returns" className="mt-6">
            <Card>
              <CardHeader>
                <CardTitle>Returns & Exchanges</CardTitle>
              </CardHeader>
              <CardContent>
                {returns.length === 0 ? (
                  <div className="text-center py-8">
                    <RotateCcw className="w-16 h-16 mx-auto text-muted-foreground mb-4" />
                    <p className="text-muted-foreground">No return requests</p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {returns.map((returnItem) => (
                      <div key={returnItem.id} className="border rounded-lg p-4">
                        <div className="flex justify-between items-start mb-2">
                          <div>
                            <p className="font-semibold">Return #{returnItem.id}</p>
                            <p className="text-sm text-muted-foreground">Order #{returnItem.orderId}</p>
                          </div>
                          <Badge variant={returnItem.status === 'Approved' ? 'default' : 'secondary'}>
                            {returnItem.status}
                          </Badge>
                        </div>
                        <p className="text-sm">Product: {returnItem.productName}</p>
                        <p className="text-sm text-muted-foreground">Reason: {returnItem.reason}</p>
                        <p className="text-sm text-muted-foreground">Date: {returnItem.date}</p>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="wishlist" className="mt-6">
            <Card>
              <CardHeader>
                <CardTitle>My Wishlist</CardTitle>
              </CardHeader>
              <CardContent>
                {!user.wishlist || user.wishlist.length === 0 ? (
                  <div className="text-center py-8">
                    <Heart className="w-16 h-16 mx-auto text-muted-foreground mb-4" />
                    <p className="text-muted-foreground">No items in wishlist</p>
                    <Button className="mt-4" onClick={() => router.push("/")}>
                      Browse Products
                    </Button>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {(user.wishlist || []).map((productId) => (
                      <div key={productId} className="border rounded-lg p-4">
                        <p>Product ID: {productId}</p>
                        <Button size="sm" className="mt-2">View Product</Button>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="payments" className="mt-6">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle>Payment Methods</CardTitle>
                <Button>
                  <CreditCard className="w-4 h-4 mr-2" />
                  Add New Card
                </Button>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {paymentMethods.map((method) => (
                    <div key={method.id} className="border rounded-lg p-4">
                      <div className="flex justify-between items-center">
                        <div className="flex items-center space-x-3">
                          <CreditCard className="w-8 h-8 text-muted-foreground" />
                          <div>
                            <p className="font-semibold">{method.brand} •••• {method.last4}</p>
                            {method.isDefault && <Badge variant="outline">Default</Badge>}
                          </div>
                        </div>
                        <div className="flex space-x-2">
                          <Button variant="outline" size="sm">Edit</Button>
                          <Button variant="outline" size="sm">Remove</Button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="addresses" className="mt-6">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle>Saved Addresses</CardTitle>
                <Button>
                  <MapPin className="w-4 h-4 mr-2" />
                  Add New Address
                </Button>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {addresses.map((address) => (
                    <div key={address.id} className="border rounded-lg p-4">
                      <div className="flex justify-between items-start">
                        <div>
                          <div className="flex items-center space-x-2 mb-2">
                            <p className="font-semibold">{address.type}</p>
                            {address.isDefault && <Badge variant="outline">Default</Badge>}
                          </div>
                          <p className="text-sm text-muted-foreground">
                            {address.street}<br />
                            {address.city}, {address.state} {address.zipCode}
                          </p>
                        </div>
                        <div className="flex space-x-2">
                          <Button variant="outline" size="sm">Edit</Button>
                          <Button variant="outline" size="sm">Remove</Button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="rewards" className="mt-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Loyalty Points</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-center py-6">
                    <Star className="w-16 h-16 mx-auto text-yellow-500 mb-4" />
                    <p className="text-3xl font-bold">{loyaltyPoints}</p>
                    <p className="text-muted-foreground">Available Points</p>
                    <Button className="mt-4">Redeem Points</Button>
                  </div>
                </CardContent>
              </Card>
              
              <Card>
                <CardHeader>
                  <CardTitle>Available Coupons</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {coupons.filter(c => !c.used).map((coupon) => (
                      <div key={coupon.id} className="border rounded-lg p-3">
                        <div className="flex justify-between items-center">
                          <div>
                            <p className="font-semibold">{coupon.code}</p>
                            <p className="text-sm text-muted-foreground">Save {coupon.discount}</p>
                            <p className="text-xs text-muted-foreground">Expires: {coupon.expiry}</p>
                          </div>
                          <Button size="sm">Use Now</Button>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="messages" className="mt-6">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle>Messages & Notifications</CardTitle>
                {messages.length > 0 && (
                  <Button variant="outline" size="sm" onClick={handleClearAllMessages}>
                    <Trash2 className="w-4 h-4 mr-2" />
                    Clear All
                  </Button>
                )}
              </CardHeader>
              <CardContent>
                {messages.length === 0 ? (
                  <div className="text-center py-8">
                    <Mail className="w-16 h-16 mx-auto text-muted-foreground mb-4" />
                    <p className="text-muted-foreground">No messages</p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {messages.map((message) => (
                      <div 
                        key={message.id} 
                        className={`border rounded-lg p-4 ${!message.read ? 'bg-blue-50 border-blue-200' : ''}`}
                      >
                        <div className="flex justify-between items-start mb-2">
                          <div className="flex items-center space-x-2">
                            <h3 className="font-semibold">{message.title}</h3>
                            {!message.read && <Badge variant="default" className="text-xs">New</Badge>}
                          </div>
                          <div className="flex space-x-2">
                            {!message.read && (
                              <Button 
                                variant="ghost" 
                                size="sm"
                                onClick={() => handleMarkAsRead(message.id)}
                              >
                                Mark Read
                              </Button>
                            )}
                            <Button 
                              variant="ghost" 
                              size="sm"
                              onClick={() => handleDeleteMessage(message.id)}
                            >
                              <Trash2 className="w-4 h-4" />
                            </Button>
                          </div>
                        </div>
                        <p className="text-sm text-muted-foreground mb-2">{message.content}</p>
                        <p className="text-xs text-muted-foreground">
                          {new Date(message.timestamp).toLocaleString()}
                        </p>
                        {message.orderId && (
                          <p className="text-xs text-muted-foreground">Order: {message.orderId}</p>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="profile" className="mt-6">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <Card className="lg:col-span-2">
                <CardHeader>
                  <CardTitle>Profile Information</CardTitle>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleProfileUpdate} className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="name">Full Name</Label>
                        <Input
                          id="name"
                          value={profileData.name}
                          onChange={(e) => setProfileData({...profileData, name: e.target.value})}
                        />
                      </div>
                      <div>
                        <Label htmlFor="email">Email</Label>
                        <Input
                          id="email"
                          type="email"
                          value={profileData.email}
                          onChange={(e) => setProfileData({...profileData, email: e.target.value})}
                        />
                      </div>
                    </div>
                    
                    <div>
                      <Label htmlFor="phone">Phone Number</Label>
                      <Input
                        id="phone"
                        value={profileData.phone}
                        onChange={(e) => setProfileData({...profileData, phone: e.target.value})}
                      />
                    </div>
                    
                    <div className="space-y-4">
                      <h3 className="font-semibold">Primary Address</h3>
                      <div>
                        <Label htmlFor="street">Street Address</Label>
                        <Input
                          id="street"
                          value={profileData.address.street}
                          onChange={(e) => setProfileData({
                            ...profileData, 
                            address: {...profileData.address, street: e.target.value}
                          })}
                        />
                      </div>
                      <div className="grid grid-cols-3 gap-4">
                        <div>
                          <Label htmlFor="city">City</Label>
                          <Input
                            id="city"
                            value={profileData.address.city}
                            onChange={(e) => setProfileData({
                              ...profileData, 
                              address: {...profileData.address, city: e.target.value}
                            })}
                          />
                        </div>
                        <div>
                          <Label htmlFor="state">State</Label>
                          <Input
                            id="state"
                            value={profileData.address.state}
                            onChange={(e) => setProfileData({
                              ...profileData, 
                              address: {...profileData.address, state: e.target.value}
                            })}
                          />
                        </div>
                        <div>
                          <Label htmlFor="zipCode">ZIP Code</Label>
                          <Input
                            id="zipCode"
                            value={profileData.address.zipCode}
                            onChange={(e) => setProfileData({
                              ...profileData, 
                              address: {...profileData.address, zipCode: e.target.value}
                            })}
                          />
                        </div>
                      </div>
                    </div>
                    
                    <Button type="submit">Update Profile</Button>
                  </form>
                </CardContent>
              </Card>
              
              <Card>
                <CardHeader>
                  <CardTitle>Account Security</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center justify-between p-3 border rounded">
                    <div>
                      <p className="font-medium">Password</p>
                      <p className="text-sm text-muted-foreground">Last changed 30 days ago</p>
                    </div>
                    <Button variant="outline" size="sm">Change</Button>
                  </div>
                  
                  <div className="flex items-center justify-between p-3 border rounded">
                    <div>
                      <p className="font-medium">Two-Factor Auth</p>
                      <p className="text-sm text-muted-foreground">Not enabled</p>
                    </div>
                    <Button variant="outline" size="sm">Enable</Button>
                  </div>
                  
                  <div className="flex items-center justify-between p-3 border rounded">
                    <div>
                      <p className="font-medium">Login Sessions</p>
                      <p className="text-sm text-muted-foreground">2 active sessions</p>
                    </div>
                    <Button variant="outline" size="sm">Manage</Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="settings" className="mt-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Notification Preferences</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center justify-between p-3 border rounded">
                    <div>
                      <p className="font-medium">Order Updates</p>
                      <p className="text-sm text-muted-foreground">Get notified about order status</p>
                    </div>
                    <input type="checkbox" defaultChecked className="rounded" />
                  </div>
                  
                  <div className="flex items-center justify-between p-3 border rounded">
                    <div>
                      <p className="font-medium">Promotional Emails</p>
                      <p className="text-sm text-muted-foreground">Receive offers and deals</p>
                    </div>
                    <input type="checkbox" defaultChecked className="rounded" />
                  </div>
                  
                  <div className="flex items-center justify-between p-3 border rounded">
                    <div>
                      <p className="font-medium">SMS Notifications</p>
                      <p className="text-sm text-muted-foreground">Get SMS for important updates</p>
                    </div>
                    <input type="checkbox" className="rounded" />
                  </div>
                  
                  <div className="flex items-center justify-between p-3 border rounded">
                    <div>
                      <p className="font-medium">Push Notifications</p>
                      <p className="text-sm text-muted-foreground">Browser notifications</p>
                    </div>
                    <input type="checkbox" defaultChecked className="rounded" />
                  </div>
                </CardContent>
              </Card>
              
              <Card>
                <CardHeader>
                  <CardTitle>Account Management</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center justify-between p-3 border rounded">
                    <div>
                      <p className="font-medium">Download Data</p>
                      <p className="text-sm text-muted-foreground">Export your account data</p>
                    </div>
                    <Button variant="outline" size="sm">
                      <Download className="w-4 h-4 mr-1" />
                      Export
                    </Button>
                  </div>
                  
                  <div className="flex items-center justify-between p-3 border rounded">
                    <div>
                      <p className="font-medium">Privacy Settings</p>
                      <p className="text-sm text-muted-foreground">Manage data sharing</p>
                    </div>
                    <Button variant="outline" size="sm">
                      <Shield className="w-4 h-4 mr-1" />
                      Manage
                    </Button>
                  </div>
                  
                  <div className="flex items-center justify-between p-3 border rounded">
                    <div>
                      <p className="font-medium">Customer Support</p>
                      <p className="text-sm text-muted-foreground">Get help with your account</p>
                    </div>
                    <Button variant="outline" size="sm">
                      <HelpCircle className="w-4 h-4 mr-1" />
                      Contact
                    </Button>
                  </div>
                  
                  <div className="flex items-center justify-between p-3 border rounded border-red-200">
                    <div>
                      <p className="font-medium text-red-600">Delete Account</p>
                      <p className="text-sm text-muted-foreground">Permanently delete your account</p>
                    </div>
                    <Button variant="destructive" size="sm">Delete</Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
      
      <Footer />
    </main>
  )
}