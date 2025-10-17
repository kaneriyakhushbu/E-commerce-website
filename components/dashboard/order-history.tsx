"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Package, Eye, Truck, CheckCircle, Clock, XCircle, RefreshCw, ShoppingCart, Calendar, CreditCard, Hash, Star } from "lucide-react"
import { useOrders } from "@/hooks/use-orders"
import { useAuth } from "@/lib/auth-context"

export function OrderHistory() {
  const { user } = useAuth()
  const { orders, loading, error, refetch, cancelOrder } = useOrders()
  
  if (!user) {
    return (
      <Card className="border shadow-sm bg-white">
        <CardContent className="text-center py-16">
          <div className="w-20 h-20 bg-gray-600 rounded-full flex items-center justify-center mx-auto mb-6">
            <Package className="w-10 h-10 text-white" />
          </div>
          <h3 className="text-xl font-semibold text-gray-800 mb-2">Authentication Required</h3>
          <p className="text-gray-600">Please log in to view your orders</p>
        </CardContent>
      </Card>
    )
  }
  
  // Additional security check - ensure orders belong to current user
  const userOrders = orders.filter(order => order.email === user.email)
  const getStatusIcon = (status: string) => {
    switch (status.toLowerCase()) {
      case 'placed':
      case 'pending':
        return <Clock className="w-4 h-4" />
      case 'processing':
        return <CheckCircle className="w-4 h-4" />
      case 'shipped':
        return <Truck className="w-4 h-4" />
      case 'delivered':
        return <Package className="w-4 h-4" />
      case 'cancelled':
        return <XCircle className="w-4 h-4" />
      default:
        return <Clock className="w-4 h-4" />
    }
  }

  const getStatusColor = (status: string) => {
    switch (status.toLowerCase()) {
      case 'placed':
      case 'pending':
        return 'bg-gray-500 text-white'
      case 'processing':
        return 'bg-gray-600 text-white'
      case 'shipped':
        return 'bg-gray-700 text-white'
      case 'delivered':
        return 'bg-gray-800 text-white'
      case 'cancelled':
        return 'bg-gray-400 text-white'
      default:
        return 'bg-gray-500 text-white'
    }
  }
  
  if (loading) {
    return (
      <Card className="border shadow-sm bg-white">
        <CardContent className="text-center py-16">
          <div className="animate-spin rounded-full h-16 w-16 border-4 border-gray-200 border-t-gray-600 mx-auto mb-6"></div>
          <h3 className="text-lg font-semibold text-gray-800 mb-2">Loading Orders</h3>
          <p className="text-gray-600">Fetching your order history...</p>
        </CardContent>
      </Card>
    )
  }
  
  if (error) {
    return (
      <Card className="border shadow-sm bg-white">
        <CardContent className="text-center py-16">
          <div className="w-20 h-20 bg-gray-600 rounded-full flex items-center justify-center mx-auto mb-6">
            <XCircle className="w-10 h-10 text-white" />
          </div>
          <h3 className="text-xl font-semibold text-gray-800 mb-2">Something went wrong</h3>
          <p className="text-gray-600 mb-6">{error}</p>
          <Button onClick={refetch} className="bg-gray-600 hover:bg-gray-700 text-white">
            <RefreshCw className="w-4 h-4 mr-2" />
            Try Again
          </Button>
        </CardContent>
      </Card>
    )
  }

  if (userOrders.length === 0) {
    return (
      <Card className="border shadow-sm bg-white">
        <CardContent className="text-center py-20">
          <div className="w-24 h-24 bg-gray-600 rounded-full flex items-center justify-center mx-auto mb-8">
            <ShoppingCart className="w-12 h-12 text-white" />
          </div>
          <h3 className="text-2xl font-bold text-gray-800 mb-3">No orders yet</h3>
          <p className="text-gray-600 mb-8 max-w-md mx-auto">
            Your order history will appear here once you make your first purchase. Discover our amazing collection!
          </p>
          <Button className="bg-gray-600 hover:bg-gray-700 text-white px-8 py-3 text-lg">
            <Star className="w-5 h-5 mr-2" />
            Start Shopping
          </Button>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card className="border shadow-sm bg-white">
      <CardHeader className="bg-gray-700 text-white">
        <CardTitle className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-white/20 rounded-lg">
              <Package className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-xl font-bold">Order History</h2>
              <p className="text-gray-200 text-sm font-normal">{userOrders.length} order{userOrders.length !== 1 ? 's' : ''} found</p>
            </div>
          </div>
          <Button 
            variant="ghost" 
            size="sm" 
            onClick={refetch}
            className="bg-white/20 hover:bg-white/30 text-white"
          >
            <RefreshCw className="w-4 h-4 mr-2" />
            Refresh
          </Button>
        </CardTitle>
      </CardHeader>
      <CardContent className="p-6">
        <div className="space-y-6">
          {userOrders.map((order) => (
            <div key={order._id} className={`relative overflow-hidden rounded-lg border shadow-sm ${order.orderStatus.toLowerCase() === 'cancelled' ? 'bg-gray-50' : 'bg-white'}`}>
              <div className="absolute top-0 left-0 w-full h-1 bg-gray-600"></div>
              <div className="p-6">
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
                  <div className="flex-1">
                    <div className="flex items-center gap-4 mb-4">
                      <div className="flex items-center gap-2">
                        <Hash className="w-5 h-5 text-gray-500" />
                        <h3 className="text-lg font-bold text-gray-800">#{order.orderId}</h3>
                      </div>
                      <Badge className={`flex items-center gap-2 px-3 py-1 rounded-full font-medium ${getStatusColor(order.orderStatus)}`}>
                        {getStatusIcon(order.orderStatus)}
                        {order.orderStatus.charAt(0).toUpperCase() + order.orderStatus.slice(1)}
                      </Badge>
                    </div>
                    
                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
                      <div className="flex items-center gap-3">
                        <div className="p-2 bg-gray-100 rounded-lg">
                          <Calendar className="w-4 h-4 text-gray-600" />
                        </div>
                        <div>
                          <p className="text-xs font-medium text-gray-500 uppercase tracking-wide">Date</p>
                          <p className="text-sm font-semibold text-gray-800">{new Date(order.date).toLocaleDateString()}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <div className="p-2 bg-gray-100 rounded-lg">
                          <Package className="w-4 h-4 text-gray-600" />
                        </div>
                        <div>
                          <p className="text-xs font-medium text-gray-500 uppercase tracking-wide">Items</p>
                          <p className="text-sm font-semibold text-gray-800">{order.products.length} item{order.products.length > 1 ? 's' : ''}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <div className="p-2 bg-gray-100 rounded-lg">
                          <CreditCard className="w-4 h-4 text-gray-600" />
                        </div>
                        <div>
                          <p className="text-xs font-medium text-gray-500 uppercase tracking-wide">Total</p>
                          <p className="text-lg font-bold text-gray-800">${order.total.toFixed(2)}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <div className="p-2 bg-gray-100 rounded-lg">
                          <CreditCard className="w-4 h-4 text-gray-600" />
                        </div>
                        <div>
                          <p className="text-xs font-medium text-gray-500 uppercase tracking-wide">Payment</p>
                          <p className="text-sm font-semibold text-gray-800">{order.paymentMethod}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex flex-col sm:flex-row gap-3">
                    <Button variant="outline" size="sm" className="bg-white hover:bg-gray-50 border-gray-300">
                      <Eye className="w-4 h-4 mr-2" />
                      View Details
                    </Button>
                    {order.orderStatus.toLowerCase() !== 'cancelled' && order.orderStatus.toLowerCase() !== 'delivered' && (
                      <Button 
                        variant="destructive" 
                        size="sm" 
                        onClick={() => cancelOrder(order.orderId)}
                        className="bg-gray-600 hover:bg-gray-700 text-white"
                      >
                        <XCircle className="w-4 h-4 mr-2" />
                        Cancel Order
                      </Button>
                    )}
                  </div>
                </div>
                
                {order.products.length > 0 && (
                  <div className="mt-6 pt-6 border-t border-gray-200">
                    <div className="flex flex-wrap gap-3">
                      {order.products.slice(0, 3).map((item, index) => (
                        <div key={index} className="flex items-center gap-2 bg-gray-50 rounded-lg px-3 py-2 border">
                          <span className="text-sm font-medium text-gray-800">{item.name}</span>
                          <span className="text-xs bg-gray-600 text-white rounded-full px-2 py-1">×{item.qty}</span>
                        </div>
                      ))}
                      {order.products.length > 3 && (
                        <div className="flex items-center text-sm text-gray-600 bg-gray-100 rounded-lg px-3 py-2">
                          <Package className="w-4 h-4 mr-1" />
                          +{order.products.length - 3} more items
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}