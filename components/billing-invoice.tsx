"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"

import { 
  CheckCircle, 
  Download, 
  Mail, 
  Phone, 
  MapPin, 
  Calendar,
  Package,
  CreditCard,
  Truck,
  Star,
  Share2,
  Print
} from "lucide-react"

interface BillingInvoiceProps {
  orderData: {
    orderId: string
    orderDate: string
    customerInfo: {
      name: string
      email: string
      phone: string
      address: string
    }
    items: Array<{
      id: string
      name: string
      image: string
      price: number
      quantity: number
      color: string
      size: string
    }>
    paymentMethod: string
    subtotal: number
    tax: number
    shipping: number
    total: number
    status: string
  }
  onClose: () => void
}

export function BillingInvoice({ orderData, onClose }: BillingInvoiceProps) {
  const [isDownloading, setIsDownloading] = useState(false)

  const handleDownload = () => {
    setIsDownloading(true)
    // Simulate download
    setTimeout(() => {
      setIsDownloading(false)
      // Here you would implement actual PDF generation
      console.log("Downloading invoice...")
    }, 2000)
  }

  const handlePrint = () => {
    window.print()
  }

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="bg-gradient-to-r from-green-600 to-blue-600 text-white p-8 rounded-t-2xl">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="bg-white/20 p-3 rounded-full">
                <CheckCircle className="w-8 h-8" />
              </div>
              <div>
                <h1 className="text-3xl font-bold">Order Confirmed!</h1>
                <p className="text-green-100">Thank you for your purchase</p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-sm text-green-100">Order ID</p>
              <p className="text-xl font-mono font-bold">#{orderData.orderId}</p>
            </div>
          </div>
        </div>

        {/* Invoice Content */}
        <div className="p-8">
          {/* Company & Customer Info */}
          <div className="grid md:grid-cols-2 gap-8 mb-8">
            {/* Company Info */}
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">FashionHub</h2>
              <div className="space-y-2 text-gray-600">
                <div className="flex items-center space-x-2">
                  <MapPin className="w-4 h-4" />
                  <span>123 Fashion Street, Style City, SC 12345</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Phone className="w-4 h-4" />
                  <span>+1 (555) 123-4567</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Mail className="w-4 h-4" />
                  <span>orders@fashionhub.com</span>
                </div>
              </div>
            </div>

            {/* Customer Info */}
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Bill To:</h3>
              <div className="space-y-2 text-gray-600">
                <p className="font-medium text-gray-900">{orderData.customerInfo.name}</p>
                <div className="flex items-center space-x-2">
                  <Mail className="w-4 h-4" />
                  <span>{orderData.customerInfo.email}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Phone className="w-4 h-4" />
                  <span>{orderData.customerInfo.phone}</span>
                </div>
                <div className="flex items-start space-x-2">
                  <MapPin className="w-4 h-4 mt-1" />
                  <span>{orderData.customerInfo.address}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Order Details */}
          <div className="grid md:grid-cols-3 gap-6 mb-8">
            <Card className="border-2 border-blue-100">
              <CardContent className="p-6 text-center">
                <Calendar className="w-8 h-8 text-blue-600 mx-auto mb-2" />
                <p className="text-sm text-gray-600">Order Date</p>
                <p className="font-semibold">{orderData.orderDate}</p>
              </CardContent>
            </Card>
            
            <Card className="border-2 border-green-100">
              <CardContent className="p-6 text-center">
                <CreditCard className="w-8 h-8 text-green-600 mx-auto mb-2" />
                <p className="text-sm text-gray-600">Payment Method</p>
                <p className="font-semibold">{orderData.paymentMethod}</p>
              </CardContent>
            </Card>
            
            <Card className="border-2 border-purple-100">
              <CardContent className="p-6 text-center">
                <Truck className="w-8 h-8 text-purple-600 mx-auto mb-2" />
                <p className="text-sm text-gray-600">Status</p>
                <Badge className="bg-green-100 text-green-800 hover:bg-green-100">
                  {orderData.status}
                </Badge>
              </CardContent>
            </Card>
          </div>

          {/* Items Table */}
          <Card className="mb-8">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Package className="w-5 h-5" />
                <span>Order Items</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {orderData.items.map((item, index) => (
                  <div key={index} className="flex items-center space-x-4 p-4 bg-gray-50 rounded-lg">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-16 h-16 object-cover rounded-lg"
                    />
                    <div className="flex-1">
                      <h4 className="font-semibold text-gray-900">{item.name}</h4>
                      <div className="flex items-center space-x-4 text-sm text-gray-600">
                        <span>Color: {item.color}</span>
                        <span>Size: {item.size}</span>
                        <span>Qty: {item.quantity}</span>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-semibold text-lg">₹{(item.price * item.quantity).toLocaleString()}</p>
                      <p className="text-sm text-gray-600">₹{item.price.toLocaleString()} each</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Billing Summary */}
          <Card className="mb-8">
            <CardContent className="p-6">
              <div className="space-y-4">
                <div className="flex justify-between text-gray-600">
                  <span>Subtotal</span>
                  <span>₹{orderData.subtotal.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-gray-600">
                  <span>Shipping</span>
                  <span>{orderData.shipping === 0 ? 'Free' : `₹${orderData.shipping.toLocaleString()}`}</span>
                </div>
                <div className="flex justify-between text-gray-600">
                  <span>Tax (10%)</span>
                  <span>₹{orderData.tax.toLocaleString()}</span>
                </div>
                <div className="border-t" />
                <div className="flex justify-between text-xl font-bold text-gray-900">
                  <span>Total Amount</span>
                  <span>₹{orderData.total.toLocaleString()}</span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Thank You Message */}
          <Card className="bg-gradient-to-r from-blue-50 to-purple-50 border-0 mb-8">
            <CardContent className="p-6 text-center">
              <div className="flex justify-center mb-4">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star key={star} className="w-6 h-6 text-yellow-400 fill-current" />
                ))}
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Thank You for Your Order!</h3>
              <p className="text-gray-600 mb-4">
                We appreciate your business. Your order will be processed and shipped within 2-3 business days.
              </p>
              <p className="text-sm text-gray-500">
                You will receive a tracking number via email once your order ships.
              </p>
            </CardContent>
          </Card>

          {/* Action Buttons */}
          <div className="flex flex-wrap gap-4 justify-center">
            <Button 
              onClick={handleDownload} 
              disabled={isDownloading}
              className="bg-blue-600 hover:bg-blue-700"
            >
              <Download className="w-4 h-4 mr-2" />
              {isDownloading ? 'Downloading...' : 'Download Invoice'}
            </Button>
            
            <Button variant="outline" onClick={handlePrint}>
              <Print className="w-4 h-4 mr-2" />
              Print Invoice
            </Button>
            
            <Button variant="outline">
              <Share2 className="w-4 h-4 mr-2" />
              Share
            </Button>
            
            <Button variant="outline" onClick={onClose}>
              Continue Shopping
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default BillingInvoice