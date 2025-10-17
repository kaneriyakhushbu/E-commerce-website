"use client"

import { useState } from "react"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { useCart } from "@/lib/cart-context"
import { useToast } from "@/hooks/use-toast"
import { CreditCard, Banknote, Truck } from "lucide-react"
import { useRouter } from "next/navigation"

export default function CheckoutPage() {
  const { state, dispatch } = useCart()
  const { toast } = useToast()
  const router = useRouter()
  const [isProcessing, setIsProcessing] = useState(false)
  const [emptyCartPrefs, setEmptyCartPrefs] = useState({
    firstName: "",
    lastName: "",
    address: "",
    city: "",
    zipCode: "",
    paymentMethod: "credit" as "credit" | "cash",
    cardNumber: "",
    expiryDate: "",
    cvv: "",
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
    
    // Basic validation
    if (!formData.firstName || !formData.lastName || !formData.email || !formData.address) {
      toast({
        title: "Please fill all required fields",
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

    setIsProcessing(true)
    
    // Simulate payment processing
    setTimeout(() => {
      dispatch({ type: "CLEAR_CART" })
      setIsProcessing(false)
      
      toast({
        title: "Order placed successfully!",
        description: `Payment via ${formData.paymentMethod === "credit" ? "Credit Card" : "Cash on Delivery"}`,
      })
      
      router.push("/")
    }, 3000)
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