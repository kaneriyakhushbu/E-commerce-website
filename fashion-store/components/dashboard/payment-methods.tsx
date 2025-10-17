"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Badge } from "@/components/ui/badge"
import { CreditCard, Plus, Edit, Trash2, Smartphone } from "lucide-react"

interface PaymentMethod {
  id: string
  type: 'card' | 'upi'
  name: string
  last4?: string
  expiryMonth?: string
  expiryYear?: string
  upiId?: string
  isDefault: boolean
}

interface PaymentMethodsProps {
  paymentMethods: PaymentMethod[]
  onAddPaymentMethod: (method: Omit<PaymentMethod, 'id'>) => void
  onUpdatePaymentMethod: (id: string, method: Partial<PaymentMethod>) => void
  onDeletePaymentMethod: (id: string) => void
}

export function PaymentMethods({ 
  paymentMethods, 
  onAddPaymentMethod, 
  onUpdatePaymentMethod, 
  onDeletePaymentMethod 
}: PaymentMethodsProps) {
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [editingMethod, setEditingMethod] = useState<PaymentMethod | null>(null)
  const [formData, setFormData] = useState({
    type: 'card' as const,
    name: '',
    cardNumber: '',
    expiryMonth: '',
    expiryYear: '',
    cvv: '',
    upiId: '',
    isDefault: false
  })

  const resetForm = () => {
    setFormData({
      type: 'card',
      name: '',
      cardNumber: '',
      expiryMonth: '',
      expiryYear: '',
      cvv: '',
      upiId: '',
      isDefault: false
    })
    setEditingMethod(null)
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    
    const methodData: Omit<PaymentMethod, 'id'> = {
      type: formData.type,
      name: formData.name,
      isDefault: formData.isDefault
    }

    if (formData.type === 'card') {
      methodData.last4 = formData.cardNumber.slice(-4)
      methodData.expiryMonth = formData.expiryMonth
      methodData.expiryYear = formData.expiryYear
    } else {
      methodData.upiId = formData.upiId
    }

    if (editingMethod) {
      onUpdatePaymentMethod(editingMethod.id, methodData)
    } else {
      onAddPaymentMethod(methodData)
    }
    
    setIsDialogOpen(false)
    resetForm()
  }

  const handleEdit = (method: PaymentMethod) => {
    setEditingMethod(method)
    setFormData({
      type: method.type,
      name: method.name,
      cardNumber: method.last4 ? `****-****-****-${method.last4}` : '',
      expiryMonth: method.expiryMonth || '',
      expiryYear: method.expiryYear || '',
      cvv: '',
      upiId: method.upiId || '',
      isDefault: method.isDefault
    })
    setIsDialogOpen(true)
  }

  const getCardBrand = (last4: string) => {
    // Simple card brand detection based on first digit
    const firstDigit = last4[0]
    if (firstDigit === '4') return 'Visa'
    if (firstDigit === '5') return 'Mastercard'
    if (firstDigit === '3') return 'Amex'
    return 'Card'
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Payment Methods</h2>
          <p className="text-gray-600 mt-1">Manage your saved payment methods for quick checkout</p>
        </div>
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button onClick={resetForm} className="bg-blue-600 hover:bg-blue-700">
              <Plus className="w-4 h-4 mr-2" />
              Add Payment
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-md">
            <DialogHeader>
              <DialogTitle>
                {editingMethod ? 'Edit Payment Method' : 'Add Payment Method'}
              </DialogTitle>
            </DialogHeader>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <Label htmlFor="type">Payment Type</Label>
                <select
                  id="type"
                  value={formData.type}
                  onChange={(e) => setFormData({...formData, type: e.target.value as 'card' | 'upi'})}
                  className="w-full mt-1 p-2 border rounded-md"
                >
                  <option value="card">Credit/Debit Card</option>
                  <option value="upi">UPI</option>
                </select>
              </div>
              
              <div>
                <Label htmlFor="name">Name</Label>
                <Input
                  id="name"
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  placeholder={formData.type === 'card' ? 'Card nickname' : 'UPI nickname'}
                  required
                />
              </div>
              
              {formData.type === 'card' ? (
                <>
                  <div>
                    <Label htmlFor="cardNumber">Card Number</Label>
                    <Input
                      id="cardNumber"
                      value={formData.cardNumber}
                      onChange={(e) => setFormData({...formData, cardNumber: e.target.value})}
                      placeholder="1234 5678 9012 3456"
                      maxLength={19}
                      required={!editingMethod}
                      disabled={!!editingMethod}
                    />
                  </div>
                  
                  <div className="grid grid-cols-3 gap-4">
                    <div>
                      <Label htmlFor="expiryMonth">Month</Label>
                      <select
                        id="expiryMonth"
                        value={formData.expiryMonth}
                        onChange={(e) => setFormData({...formData, expiryMonth: e.target.value})}
                        className="w-full mt-1 p-2 border rounded-md"
                        required
                      >
                        <option value="">MM</option>
                        {Array.from({length: 12}, (_, i) => (
                          <option key={i + 1} value={String(i + 1).padStart(2, '0')}>
                            {String(i + 1).padStart(2, '0')}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <Label htmlFor="expiryYear">Year</Label>
                      <select
                        id="expiryYear"
                        value={formData.expiryYear}
                        onChange={(e) => setFormData({...formData, expiryYear: e.target.value})}
                        className="w-full mt-1 p-2 border rounded-md"
                        required
                      >
                        <option value="">YY</option>
                        {Array.from({length: 10}, (_, i) => {
                          const year = new Date().getFullYear() + i
                          return (
                            <option key={year} value={String(year).slice(-2)}>
                              {String(year).slice(-2)}
                            </option>
                          )
                        })}
                      </select>
                    </div>
                    <div>
                      <Label htmlFor="cvv">CVV</Label>
                      <Input
                        id="cvv"
                        value={formData.cvv}
                        onChange={(e) => setFormData({...formData, cvv: e.target.value})}
                        placeholder="123"
                        maxLength={4}
                        required={!editingMethod}
                      />
                    </div>
                  </div>
                </>
              ) : (
                <div>
                  <Label htmlFor="upiId">UPI ID</Label>
                  <Input
                    id="upiId"
                    value={formData.upiId}
                    onChange={(e) => setFormData({...formData, upiId: e.target.value})}
                    placeholder="yourname@paytm"
                    required
                  />
                </div>
              )}
              
              <div className="flex items-center space-x-2">
                <input
                  type="checkbox"
                  id="isDefault"
                  checked={formData.isDefault}
                  onChange={(e) => setFormData({...formData, isDefault: e.target.checked})}
                  className="rounded"
                />
                <Label htmlFor="isDefault">Set as default payment method</Label>
              </div>
              
              <div className="flex gap-2 pt-4">
                <Button type="button" variant="outline" onClick={() => setIsDialogOpen(false)} className="flex-1">
                  Cancel
                </Button>
                <Button type="submit" className="flex-1">
                  {editingMethod ? 'Update' : 'Add'} Method
                </Button>
              </div>
            </form>
          </DialogContent>
        </Dialog>
      </CardHeader>
      
      
      {paymentMethods.length === 0 ? (
        <div className="text-center py-16">
          <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <CreditCard className="w-12 h-12 text-gray-400" />
          </div>
          <h3 className="text-xl font-semibold text-gray-900 mb-3">No payment methods</h3>
          <p className="text-gray-500 mb-8 max-w-md mx-auto">
            Add a payment method for faster and more secure checkout experience
          </p>
        </div>
      ) : (
        <div className="grid gap-4">
          {paymentMethods.map((method) => (
            <div key={method.id} className="bg-white border border-gray-200 rounded-xl overflow-hidden hover:shadow-lg transition-all duration-300 hover:border-gray-300">
              {method.type === 'card' ? (
                <div className="bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600 p-6 text-white relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -translate-y-16 translate-x-16" />
                  <div className="absolute bottom-0 left-0 w-24 h-24 bg-white/5 rounded-full translate-y-12 -translate-x-12" />
                  
                  <div className="relative z-10">
                    <div className="flex items-center justify-between mb-8">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-8 bg-white/20 rounded flex items-center justify-center backdrop-blur-sm">
                          <CreditCard className="w-5 h-5" />
                        </div>
                        <span className="font-medium">{getCardBrand(method.last4!)}</span>
                      </div>
                      {method.isDefault && (
                        <Badge className="bg-yellow-500/20 text-yellow-100 border-yellow-400/30">
                          Default
                        </Badge>
                      )}
                    </div>
                    
                    <div className="space-y-4">
                      <div className="text-2xl font-mono tracking-wider">
                        •••• •••• •••• {method.last4}
                      </div>
                      
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-xs text-white/70 uppercase tracking-wide">Cardholder</p>
                          <p className="font-medium">{method.name}</p>
                        </div>
                        <div>
                          <p className="text-xs text-white/70 uppercase tracking-wide">Expires</p>
                          <p className="font-medium">{method.expiryMonth}/{method.expiryYear}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="bg-gradient-to-r from-green-500 to-emerald-600 p-6 text-white relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -translate-y-16 translate-x-16" />
                  
                  <div className="relative z-10">
                    <div className="flex items-center justify-between mb-6">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-8 bg-white/20 rounded flex items-center justify-center backdrop-blur-sm">
                          <Smartphone className="w-5 h-5" />
                        </div>
                        <span className="font-medium">UPI Payment</span>
                      </div>
                      {method.isDefault && (
                        <Badge className="bg-yellow-500/20 text-yellow-100 border-yellow-400/30">
                          Default
                        </Badge>
                      )}
                    </div>
                    
                    <div className="space-y-3">
                      <div>
                        <p className="text-xs text-white/70 uppercase tracking-wide">UPI ID</p>
                        <p className="text-lg font-medium">{method.upiId}</p>
                      </div>
                      <div>
                        <p className="text-xs text-white/70 uppercase tracking-wide">Name</p>
                        <p className="font-medium">{method.name}</p>
                      </div>
                    </div>
                  </div>
                </div>
              )}
              
              <div className="p-4 bg-gray-50 flex items-center justify-end gap-2">
                <Button variant="ghost" size="sm" onClick={() => handleEdit(method)} className="hover:bg-blue-50 hover:text-blue-600">
                  <Edit className="w-4 h-4 mr-2" />
                  Edit
                </Button>
                <Button variant="ghost" size="sm" onClick={() => onDeletePaymentMethod(method.id)} className="hover:bg-red-50 hover:text-red-600">
                  <Trash2 className="w-4 h-4 mr-2" />
                  Delete
                </Button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}