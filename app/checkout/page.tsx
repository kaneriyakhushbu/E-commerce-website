"use client"

import { useState, useEffect, useRef } from "react"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/Footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { useCart } from "@/lib/cart-context"
import { useAuth } from "@/lib/auth-context"
import { useToast } from "@/hooks/use-toast"
import { AuthModal } from "@/components/auth-modal"
import { CreditCard, Banknote, Truck, Smartphone, MessageCircle } from "lucide-react"
import { useRouter } from "next/navigation"
import { formatWhatsAppMessage, sendWhatsAppMessage } from "@/lib/whatsapp-service"


export default function CheckoutPage() {
  const { state, dispatch } = useCart()
  const { toast } = useToast()
  const router = useRouter()
  const [isProcessing, setIsProcessing] = useState(false)
  const [showBill, setShowBill] = useState(false)
  const [billData, setBillData] = useState<any>(null)
  const submittingRef = useRef(false)

  const [emptyCartPrefs, setEmptyCartPrefs] = useState({
    firstName: "",
    lastName: "",
    address: "",
    city: "",
    zipCode: "",
    paymentMethod: "credit" as "credit" | "cash" | "upi",
    cardNumber: "",
    expiryDate: "",
    cvv: "",
    upiId: "",
  })
  
  const [formData, setFormData] = useState({
    // Personal Info
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    
    // Delivery Address
    address: "",
    city: "",
    state: "",
    zipCode: "",
    
    // Payment
    paymentMethod: "credit",
    
    // Credit Card (if selected)
    cardNumber: "",
    expiryDate: "",
    cvv: "",
    cardName: "",
    
    // UPI (if selected)
    upiId: "",
  })

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handlePaymentMethodChange = (value: string) => {
    setFormData({
      ...formData,
      paymentMethod: value
    })
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    
    // Prevent duplicate submissions
    if (isProcessing || submittingRef.current) return
    submittingRef.current = true
    
    // Basic validation
    if (!formData.firstName?.trim() || !formData.lastName?.trim() || !formData.email?.trim() || !formData.address?.trim()) {
      toast({
        title: "Please fill all required fields",
        description: "First Name, Last Name, Email, and Address are required.",
        variant: "destructive",
      })
      return
    }

    if (formData.paymentMethod === "credit" && (!formData.cardNumber || !formData.expiryDate || !formData.cvv)) {
      toast({
        title: "Please fill all credit card details",
        variant: "destructive",
      })
      return
    }

    if (formData.paymentMethod === "upi" && !formData.upiId) {
      toast({
        title: "Please enter UPI ID",
        variant: "destructive",
      })
      return
    }

    setIsProcessing(true)
    
    // Process payment and save bill to database immediately
    ;(async () => {
      try {
        let orderId = `ORD-${Date.now()}-${Math.floor(performance.now() * 1000)}-${Math.random().toString(36).substr(2, 5).toUpperCase()}`
        const billData = {
          userId: `USER${Date.now()}`,
          userName: `${formData.firstName} ${formData.lastName}`,
          userEmail: formData.email,
          userPhone: formData.phone || '',
          items: state.items,
          subtotal: state.total,
          tax: state.total * 0.1,
          shipping: 0,
          total: state.total * 1.1,
          paymentMethod: formData.paymentMethod === "credit" ? "Credit Card" : formData.paymentMethod === "upi" ? "UPI" : "Cash on Delivery",
          paymentStatus: formData.paymentMethod === "cash" ? "Pending" : "Paid",
          shippingAddress: `${formData.address}, ${formData.city}, ${formData.state} ${formData.zipCode}`,
          status: "Confirmed"
        }

        // Validate cart items
        if (!state.items || state.items.length === 0) {
          throw new Error('Cart is empty')
        }

        // Get logged-in user's email from localStorage
        const loggedInUser = localStorage.getItem('fashion_store_user')
        const userEmail = loggedInUser ? JSON.parse(loggedInUser).email : formData.email.trim()
        
        // Save order to database
        const orderData = {
          userId: `USER${Date.now()}`,
          orderId: orderId,
          firstName: formData.firstName.trim() || 'N/A',
          lastName: formData.lastName.trim() || 'N/A',
          email: userEmail,
          phone: formData.phone?.trim() || '',
          address: {
            street: formData.address.trim() || 'N/A',
            city: formData.city.trim() || 'N/A',
            state: formData.state?.trim() || 'N/A',
            zip: formData.zipCode?.trim() || 'N/A'
          },
          products: state.items.map(item => ({
            name: item.name || 'Unknown Product',
            qty: parseInt(item.quantity) || 1,
            price: parseFloat(item.price) || 0,
            image: item.image || '',
            size: item.size || '',
            color: item.color || ''
          })),
          total: parseFloat((state.total * 1.1).toFixed(2)),
          paymentMethod: formData.paymentMethod === "credit" ? "Credit Card" : formData.paymentMethod === "upi" ? "UPI" : "COD",
          paymentStatus: formData.paymentMethod === "cash" ? "Pending" : "Paid",
          orderStatus: "Placed"
        }
        


        const orderResponse = await fetch('/api/orders', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(orderData)
        })
        
        if (!orderResponse.ok) {
          throw new Error(`HTTP ${orderResponse.status}: ${await orderResponse.text()}`)
        }
        
        const orderResult = await orderResponse.json()
        
        if (!orderResult.success) {
          throw new Error(orderResult.error || 'Failed to create order')
        }

        const response = await fetch('/api/bills', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(billData)
        })

        const result = await response.json()
        
        if (result.success) {
          const newOrderData = {
            orderId: result.bill.billId,
            orderDate: new Date().toLocaleDateString('en-US', { 
              year: 'numeric', 
              month: 'long', 
              day: 'numeric' 
            }),
            customerInfo: {
              name: billData.userName,
              email: billData.userEmail,
              phone: billData.userPhone || 'Not provided',
              address: billData.shippingAddress
            },
            items: billData.items,
            paymentMethod: billData.paymentMethod,
            subtotal: billData.subtotal,
            tax: billData.tax,
            shipping: billData.shipping,
            total: billData.total,
            status: billData.status
          }
          
          setBillData(newOrderData)
          setIsProcessing(false)
          setShowBill(true)
          
          toast({
            title: "Order Placed Successfully!",
            description: `Your order ${result.bill.billId} has been confirmed.`,
          })
          
          if (formData.phone) {
            const whatsappMessage = formatWhatsAppMessage({
              orderId: newOrderData.orderId,
              customerInfo: {
                name: newOrderData.customerInfo.name,
                phone: newOrderData.customerInfo.phone
              },
              items: newOrderData.items.map((item: any) => ({
                name: item.name,
                price: item.price,
                quantity: item.quantity
              })),
              total: newOrderData.total,
              paymentMethod: newOrderData.paymentMethod
            })
            sendWhatsAppMessage(formData.phone, whatsappMessage)
          }
        } else {
          throw new Error(result.error || 'Failed to create bill')
        }
      } catch (error) {
        console.error('Error creating order:', error)
        setIsProcessing(false)
        submittingRef.current = false
        toast({
          title: "Order Failed",
          description: error.message || "There was an error processing your order. Please try again.",
          variant: "destructive",
        })
      }
    })()
  }

  // Handle empty cart case
  if (state.items.length === 0) {
    return (
      <main className="min-h-screen bg-background">
        <Navbar />
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <Card>
            <CardHeader>
              <CardTitle className="text-center text-2xl">Cart is Empty</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <p className="text-center text-muted-foreground">
                Your cart is empty, but you can still set up delivery and payment preferences.
              </p>
              
              <div className="space-y-6">
                {/* Delivery Address for Empty Cart */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-2">
                      <Truck className="w-5 h-5" />
                      <span>Set Delivery Address</span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="emptyFirstName">First Name</Label>
                        <Input 
                          id="emptyFirstName" 
                          placeholder="Enter first name" 
                          value={emptyCartPrefs.firstName}
                          onChange={(e) => setEmptyCartPrefs({...emptyCartPrefs, firstName: e.target.value})}
                        />
                      </div>
                      <div>
                        <Label htmlFor="emptyLastName">Last Name</Label>
                        <Input 
                          id="emptyLastName" 
                          placeholder="Enter last name" 
                          value={emptyCartPrefs.lastName}
                          onChange={(e) => setEmptyCartPrefs({...emptyCartPrefs, lastName: e.target.value})}
                        />
                      </div>
                    </div>
                    <div>
                      <Label htmlFor="emptyAddress">Address</Label>
                      <Input 
                        id="emptyAddress" 
                        placeholder="Enter delivery address" 
                        value={emptyCartPrefs.address}
                        onChange={(e) => setEmptyCartPrefs({...emptyCartPrefs, address: e.target.value})}
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="emptyCity">City</Label>
                        <Input 
                          id="emptyCity" 
                          placeholder="Enter city" 
                          value={emptyCartPrefs.city}
                          onChange={(e) => setEmptyCartPrefs({...emptyCartPrefs, city: e.target.value})}
                        />
                      </div>
                      <div>
                        <Label htmlFor="emptyZip">ZIP Code</Label>
                        <Input 
                          id="emptyZip" 
                          placeholder="Enter ZIP" 
                          value={emptyCartPrefs.zipCode}
                          onChange={(e) => setEmptyCartPrefs({...emptyCartPrefs, zipCode: e.target.value})}
                        />
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Payment Method for Empty Cart */}
                <Card>
                  <CardHeader>
                    <CardTitle>Set Payment Method</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <RadioGroup 
                      value={emptyCartPrefs.paymentMethod} 
                      onValueChange={(value) => setEmptyCartPrefs({...emptyCartPrefs, paymentMethod: value as "credit" | "cash"})}
                    >
                      <div className="flex items-center space-x-2 p-4 border rounded-lg">
                        <RadioGroupItem value="credit" id="emptyCreditCard" />
                        <Label htmlFor="emptyCreditCard" className="flex items-center space-x-2 cursor-pointer">
                          <CreditCard className="w-5 h-5" />
                          <span>Credit Card</span>
                        </Label>
                      </div>
                      <div className="flex items-center space-x-2 p-4 border rounded-lg">
                        <RadioGroupItem value="upi" id="emptyUpi" />
                        <Label htmlFor="emptyUpi" className="flex items-center space-x-2 cursor-pointer">
                          <Smartphone className="w-5 h-5" />
                          <span>UPI</span>
                        </Label>
                      </div>
                      <div className="flex items-center space-x-2 p-4 border rounded-lg">
                        <RadioGroupItem value="cash" id="emptyCash" />
                        <Label htmlFor="emptyCash" className="flex items-center space-x-2 cursor-pointer">
                          <Banknote className="w-5 h-5" />
                          <span>Cash on Delivery</span>
                        </Label>
                      </div>
                    </RadioGroup>

                    {/* Credit Card Setup */}
                    {emptyCartPrefs.paymentMethod === "credit" && (
                      <div className="mt-6 space-y-4">
                        <div>
                          <Label htmlFor="emptyCardNumber">Card Number</Label>
                          <Input 
                            id="emptyCardNumber" 
                            placeholder="1234 5678 9012 3456" 
                            value={emptyCartPrefs.cardNumber}
                            onChange={(e) => setEmptyCartPrefs({...emptyCartPrefs, cardNumber: e.target.value})}
                          />
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <Label htmlFor="emptyExpiry">Expiry Date</Label>
                            <Input 
                              id="emptyExpiry" 
                              placeholder="MM/YY" 
                              value={emptyCartPrefs.expiryDate}
                              onChange={(e) => setEmptyCartPrefs({...emptyCartPrefs, expiryDate: e.target.value})}
                            />
                          </div>
                          <div>
                            <Label htmlFor="emptyCvv">CVV</Label>
                            <Input 
                              id="emptyCvv" 
                              placeholder="123" 
                              value={emptyCartPrefs.cvv}
                              onChange={(e) => setEmptyCartPrefs({...emptyCartPrefs, cvv: e.target.value})}
                            />
                          </div>
                        </div>
                      </div>
                    )}

                    {/* UPI Setup */}
                    {emptyCartPrefs.paymentMethod === "upi" && (
                      <div className="mt-6 space-y-4">
                        <div>
                          <Label htmlFor="emptyUpiId">UPI ID</Label>
                          <Input 
                            id="emptyUpiId" 
                            placeholder="yourname@upi" 
                            value={emptyCartPrefs.upiId}
                            onChange={(e) => setEmptyCartPrefs({...emptyCartPrefs, upiId: e.target.value})}
                          />
                        </div>
                      </div>
                    )}
                  </CardContent>
                </Card>
              </div>

              <div className="flex space-x-4 justify-center">
                <Button 
                  onClick={() => {
                    // Validate required fields
                    if (!emptyCartPrefs.firstName || !emptyCartPrefs.lastName || !emptyCartPrefs.address || !emptyCartPrefs.city || !emptyCartPrefs.zipCode) {
                      toast({
                        title: "Missing Information",
                        description: "Please fill in all delivery details: Name, Address, City, and ZIP Code.",
                        variant: "destructive",
                      })
                      return
                    }

                    // Validate credit card details if credit card is selected
                    if (emptyCartPrefs.paymentMethod === "credit") {
                      if (!emptyCartPrefs.cardNumber || !emptyCartPrefs.expiryDate || !emptyCartPrefs.cvv) {
                        toast({
                          title: "Credit Card Details Required",
                          description: "Please fill in all credit card details: Card Number, Expiry Date, and CVV.",
                          variant: "destructive",
                        })
                        return
                      }
                    }

                    // Validate UPI ID if UPI is selected
                    if (emptyCartPrefs.paymentMethod === "upi") {
                      if (!emptyCartPrefs.upiId) {
                        toast({
                          title: "UPI ID Required",
                          description: "Please enter your UPI ID.",
                          variant: "destructive",
                        })
                        return
                      }
                    }

                    // Save preferences to cart context
                    dispatch({
                      type: "SAVE_PREFERENCES",
                      payload: {
                        deliveryAddress: {
                          firstName: emptyCartPrefs.firstName,
                          lastName: emptyCartPrefs.lastName,
                          address: emptyCartPrefs.address,
                          city: emptyCartPrefs.city,
                          zipCode: emptyCartPrefs.zipCode,
                        },
                        paymentMethod: {
                          type: emptyCartPrefs.paymentMethod,
                          cardNumber: emptyCartPrefs.cardNumber,
                          expiryDate: emptyCartPrefs.expiryDate,
                          cvv: emptyCartPrefs.cvv,
                        },
                      },
                    })
                    
                    toast({
                      title: "Preferences Saved",
                      description: "Your delivery and payment preferences have been saved for future orders.",
                    })
                    router.push("/")
                  }}
                >
                  Save Preferences
                </Button>
                <Button variant="outline" onClick={() => router.push("/")}>
                  Continue Shopping
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
        <Footer />
      </main>
    )
  }

  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      
      {showBill && billData && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <h2 className="text-2xl font-bold mb-4">Order Bill</h2>
              <div className="space-y-4">
                <div className="border-b pb-4">
                  <p className="text-sm text-gray-600">Order ID</p>
                  <p className="font-bold">{billData.orderId}</p>
                  <p className="text-sm text-gray-600 mt-2">{billData.orderDate}</p>
                </div>
                
                <div className="border-b pb-4">
                  <p className="font-semibold mb-2">Customer Info</p>
                  <p>{billData.customerInfo.name}</p>
                  <p className="text-sm text-gray-600">{billData.customerInfo.email}</p>
                  <p className="text-sm text-gray-600">{billData.customerInfo.phone}</p>
                  <p className="text-sm text-gray-600">{billData.customerInfo.address}</p>
                </div>
                
                <div className="border-b pb-4">
                  <p className="font-semibold mb-2">Items</p>
                  {billData.items.map((item: any, i: number) => (
                    <div key={i} className="flex justify-between py-2">
                      <div>
                        <p className="font-medium">{item.name}</p>
                        <p className="text-sm text-gray-600">{item.color} | {item.size} | Qty: {item.quantity}</p>
                      </div>
                      <p className="font-medium">₹{(item.price * item.quantity).toFixed(2)}</p>
                    </div>
                  ))}
                </div>
                
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span>Subtotal</span>
                    <span>₹{billData.subtotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Tax (10%)</span>
                    <span>₹{billData.tax.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Shipping</span>
                    <span>{billData.shipping === 0 ? 'Free' : `₹${billData.shipping}`}</span>
                  </div>
                  <div className="flex justify-between font-bold text-lg border-t pt-2">
                    <span>Total</span>
                    <span>₹{billData.total.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span>Payment Method</span>
                    <span className="font-medium">{billData.paymentMethod}</span>
                  </div>
                </div>
                
                <div className="space-y-3">
                  <Button 
                    className="w-full bg-green-600 hover:bg-green-700" 
                    onClick={() => {
                      const message = `*Order Bill - ${billData.orderId}*%0A%0A*Customer:* ${billData.customerInfo.name}%0A*Phone:* ${billData.customerInfo.phone}%0A*Email:* ${billData.customerInfo.email}%0A*Address:* ${billData.customerInfo.address}%0A%0A*Items:*%0A${billData.items.map((item: any) => `- ${item.name} (${item.color}, ${item.size}) x${item.quantity} = ₹${(item.price * item.quantity).toFixed(2)}`).join('%0A')}%0A%0A*Subtotal:* ₹${billData.subtotal.toFixed(2)}%0A*Tax:* ₹${billData.tax.toFixed(2)}%0A*Shipping:* ${billData.shipping === 0 ? 'Free' : `₹${billData.shipping}`}%0A*Total:* ₹${billData.total.toFixed(2)}%0A%0A*Payment:* ${billData.paymentMethod}%0A*Date:* ${billData.orderDate}`
                      window.open(`https://wa.me/?text=${message}`, '_blank')
                    }}
                  >
                    <MessageCircle className="w-4 h-4 mr-2" />
                    Send Bill via WhatsApp
                  </Button>
                  <Button 
                    className="w-full" 
                    variant="outline"
                    onClick={() => {
                      dispatch({ type: "CLEAR_CART" })
                      router.push("/")
                    }}
                  >
                    Continue Shopping
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h1 className="text-3xl font-bold text-foreground mb-8">Checkout</h1>
        
        <form onSubmit={handleSubmit}>
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Checkout Form */}
            <div className="lg:col-span-2 space-y-6">
              
              {/* Personal Information */}
              <Card>
                <CardHeader>
                  <CardTitle>Personal Information</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="firstName">First Name *</Label>
                      <Input
                        id="firstName"
                        name="firstName"
                        value={formData.firstName}
                        onChange={handleInputChange}
                        required
                      />
                    </div>
                    <div>
                      <Label htmlFor="lastName">Last Name *</Label>
                      <Input
                        id="lastName"
                        name="lastName"
                        value={formData.lastName}
                        onChange={handleInputChange}
                        required
                      />
                    </div>
                  </div>
                  <div>
                    <Label htmlFor="email">Email *</Label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="phone">Phone Number</Label>
                    <Input
                      id="phone"
                      name="phone"
                      type="tel"
                      value={formData.phone}
                      onChange={handleInputChange}
                    />
                  </div>
                </CardContent>
              </Card>

              {/* Delivery Address */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Truck className="w-5 h-5" />
                    <span>Delivery Address</span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <Label htmlFor="address">Street Address *</Label>
                    <Input
                      id="address"
                      name="address"
                      value={formData.address}
                      onChange={handleInputChange}
                      required
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="city">City *</Label>
                      <Input
                        id="city"
                        name="city"
                        value={formData.city}
                        onChange={handleInputChange}
                        required
                      />
                    </div>
                    <div>
                      <Label htmlFor="state">State</Label>
                      <Input
                        id="state"
                        name="state"
                        value={formData.state}
                        onChange={handleInputChange}
                      />
                    </div>
                  </div>
                  <div>
                    <Label htmlFor="zipCode">ZIP Code</Label>
                    <Input
                      id="zipCode"
                      name="zipCode"
                      value={formData.zipCode}
                      onChange={handleInputChange}
                    />
                  </div>
                </CardContent>
              </Card>

              {/* Payment Method */}
              <Card>
                <CardHeader>
                  <CardTitle>Payment Method</CardTitle>
                </CardHeader>
                <CardContent>
                  <RadioGroup value={formData.paymentMethod} onValueChange={handlePaymentMethodChange}>
                    <div className="flex items-center space-x-2 p-4 border rounded-lg">
                      <RadioGroupItem value="credit" id="credit" />
                      <Label htmlFor="credit" className="flex items-center space-x-2 cursor-pointer">
                        <CreditCard className="w-5 h-5" />
                        <span>Credit Card</span>
                      </Label>
                    </div>
                    <div className="flex items-center space-x-2 p-4 border rounded-lg">
                      <RadioGroupItem value="upi" id="upi" />
                      <Label htmlFor="upi" className="flex items-center space-x-2 cursor-pointer">
                        <Smartphone className="w-5 h-5" />
                        <span>UPI</span>
                      </Label>
                    </div>
                    <div className="flex items-center space-x-2 p-4 border rounded-lg">
                      <RadioGroupItem value="cash" id="cash" />
                      <Label htmlFor="cash" className="flex items-center space-x-2 cursor-pointer">
                        <Banknote className="w-5 h-5" />
                        <span>Cash on Delivery</span>
                      </Label>
                    </div>
                  </RadioGroup>

                  {/* Credit Card Details */}
                  {formData.paymentMethod === "credit" && (
                    <div className="mt-6 space-y-4">
                      <div>
                        <Label htmlFor="cardNumber">Card Number *</Label>
                        <Input
                          id="cardNumber"
                          name="cardNumber"
                          placeholder="1234 5678 9012 3456"
                          value={formData.cardNumber}
                          onChange={handleInputChange}
                        />
                      </div>
                      <div>
                        <Label htmlFor="cardName">Name on Card *</Label>
                        <Input
                          id="cardName"
                          name="cardName"
                          value={formData.cardName}
                          onChange={handleInputChange}
                        />
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <Label htmlFor="expiryDate">Expiry Date *</Label>
                          <Input
                            id="expiryDate"
                            name="expiryDate"
                            placeholder="MM/YY"
                            value={formData.expiryDate}
                            onChange={handleInputChange}
                          />
                        </div>
                        <div>
                          <Label htmlFor="cvv">CVV *</Label>
                          <Input
                            id="cvv"
                            name="cvv"
                            placeholder="123"
                            value={formData.cvv}
                            onChange={handleInputChange}
                          />
                        </div>
                      </div>
                    </div>
                  )}

                  {/* UPI Details */}
                  {formData.paymentMethod === "upi" && (
                    <div className="mt-6 space-y-4">
                      <div>
                        <Label htmlFor="upiId">UPI ID *</Label>
                        <Input
                          id="upiId"
                          name="upiId"
                          placeholder="yourname@upi"
                          value={formData.upiId}
                          onChange={handleInputChange}
                        />
                        <p className="text-xs text-muted-foreground mt-1">Enter your UPI ID (e.g., 9876543210@paytm, username@oksbi)</p>
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>

            {/* Order Summary */}
            <div className="lg:col-span-1">
              <Card>
                <CardHeader>
                  <CardTitle>Order Summary</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {state.items.map((item) => (
                      <div key={`${item.id}-${item.color}-${item.size}`} className="flex items-center space-x-3">
                        <img
                          src={item.image}
                          alt={item.name}
                          className="w-12 h-12 object-cover rounded"
                        />
                        <div className="flex-1">
                          <p className="text-sm font-medium">{item.name}</p>
                          <p className="text-xs text-muted-foreground">
                            {item.color} | {item.size} | Qty: {item.quantity}
                          </p>
                        </div>
                        <p className="text-sm font-medium">${(item.price * item.quantity).toFixed(2)}</p>
                      </div>
                    ))}
                    
                    <hr />
                    
                    <div className="space-y-2">
                      <div className="flex justify-between">
                        <span>Subtotal</span>
                        <span>${state.total.toFixed(2)}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Shipping</span>
                        <span>Free</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Tax</span>
                        <span>${(state.total * 0.1).toFixed(2)}</span>
                      </div>
                      <hr />
                      <div className="flex justify-between font-bold text-lg">
                        <span>Total</span>
                        <span>${(state.total * 1.1).toFixed(2)}</span>
                      </div>
                    </div>
                    
                    <Button 
                      type="submit" 
                      className="w-full" 
                      size="lg"
                      disabled={isProcessing}
                    >
                      {isProcessing ? "Processing Payment..." : "Place Order"}
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </form>
      </div>
      
      <Footer />
    </main>
  )
}