'use client'

import { useAdmin } from '@/lib/admin-context'
import { useRouter } from 'next/navigation'
import { useEffect, useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { Search, RefreshCw } from 'lucide-react'
import { useToast } from '@/hooks/use-toast'

interface Bill {
  _id: string
  billId: string
  userId: string
  userName: string
  userEmail: string
  userPhone: string
  items: Array<{
    name: string
    price: number
    quantity: number
    size?: string
    color?: string
  }>
  subtotal: number
  tax: number
  shipping: number
  total: number
  paymentMethod: string
  paymentStatus: 'Pending' | 'Paid'
  shippingAddress: string
  status: 'Pending' | 'Confirmed' | 'Shipped' | 'Delivered' | 'Cancelled'
  createdAt: string
  updatedAt: string
}

export default function AdminBillsPage() {
  const { admin } = useAdmin()
  const router = useRouter()
  const { toast } = useToast()
  const [bills, setBills] = useState<Bill[]>([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')
  const [paymentFilter, setPaymentFilter] = useState('all')
  const [sortBy, setSortBy] = useState('createdAt')
  const [sortOrder, setSortOrder] = useState('desc')

  useEffect(() => {
    if (!admin) router.push('/admin/login')
    else fetchBills()
  }, [admin, router, sortBy, sortOrder])

  const fetchBills = async () => {
    try {
      setLoading(true)
      const response = await fetch(`/api/bills?sortBy=${sortBy}&order=${sortOrder}`)
      const result = await response.json()
      
      if (result.success) {
        setBills(result.bills)
      } else {
        toast({
          title: "Error",
          description: "Failed to fetch bills",
          variant: "destructive",
        })
      }
    } catch (error) {
      console.error('Error fetching bills:', error)
      toast({
        title: "Error",
        description: "Failed to fetch bills",
        variant: "destructive",
      })
    } finally {
      setLoading(false)
    }
  }

  const updateBillStatus = async (billId: string, status: string, paymentStatus?: string) => {
    try {
      const updateData: any = { billId, status }
      if (paymentStatus) updateData.paymentStatus = paymentStatus

      const response = await fetch('/api/bills', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updateData)
      })

      const result = await response.json()
      
      if (result.success) {
        setBills(bills.map(bill => 
          bill.billId === billId 
            ? { ...bill, status: status as any, paymentStatus: paymentStatus as any || bill.paymentStatus }
            : bill
        ))
        toast({
          title: "Success",
          description: "Bill updated successfully",
        })
      } else {
        toast({
          title: "Error",
          description: "Failed to update bill",
          variant: "destructive",
        })
      }
    } catch (error) {
      console.error('Error updating bill:', error)
      toast({
        title: "Error",
        description: "Failed to update bill",
        variant: "destructive",
      })
    }
  }

  const filteredBills = bills.filter(bill => {
    const matchesSearch = bill.billId.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         bill.userName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         bill.userEmail.toLowerCase().includes(searchTerm.toLowerCase())
    
    const matchesStatus = statusFilter === 'all' || bill.status === statusFilter
    const matchesPayment = paymentFilter === 'all' || bill.paymentStatus === paymentFilter
    
    return matchesSearch && matchesStatus && matchesPayment
  })

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Pending': return 'bg-yellow-100 text-yellow-800'
      case 'Confirmed': return 'bg-blue-100 text-blue-800'
      case 'Shipped': return 'bg-purple-100 text-purple-800'
      case 'Delivered': return 'bg-green-100 text-green-800'
      case 'Cancelled': return 'bg-red-100 text-red-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  const getPaymentColor = (status: string) => {
    return status === 'Paid' ? 'bg-green-100 text-green-800' : 'bg-orange-100 text-orange-800'
  }

  if (!admin) return null

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto">
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-gray-900">Bills Management</h1>
          <p className="text-gray-600">View and manage all customer bills and orders</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
          <Card>
            <CardContent className="p-6">
              <div className="text-2xl font-bold text-blue-600">{bills.length}</div>
              <div className="text-sm text-gray-600">Total Bills</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="text-2xl font-bold text-green-600">
                {bills.filter(b => b.paymentStatus === 'Paid').length}
              </div>
              <div className="text-sm text-gray-600">Paid Bills</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="text-2xl font-bold text-orange-600">
                {bills.filter(b => b.paymentStatus === 'Pending').length}
              </div>
              <div className="text-sm text-gray-600">Pending Payment</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="text-2xl font-bold text-purple-600">
                ₹{bills.reduce((sum, bill) => sum + bill.total, 0).toFixed(2)}
              </div>
              <div className="text-sm text-gray-600">Total Revenue</div>
            </CardContent>
          </Card>
        </div>

        <Card className="mb-6">
          <CardContent className="p-6">
            <div className="flex flex-wrap gap-4 items-center">
              <div className="flex-1 min-w-64">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                  <Input
                    placeholder="Search by Bill ID, Customer Name, or Email..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10"
                  />
                </div>
              </div>
              
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger className="w-40">
                  <SelectValue placeholder="Status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Status</SelectItem>
                  <SelectItem value="Pending">Pending</SelectItem>
                  <SelectItem value="Confirmed">Confirmed</SelectItem>
                  <SelectItem value="Shipped">Shipped</SelectItem>
                  <SelectItem value="Delivered">Delivered</SelectItem>
                  <SelectItem value="Cancelled">Cancelled</SelectItem>
                </SelectContent>
              </Select>

              <Select value={paymentFilter} onValueChange={setPaymentFilter}>
                <SelectTrigger className="w-40">
                  <SelectValue placeholder="Payment" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Payment</SelectItem>
                  <SelectItem value="Paid">Paid</SelectItem>
                  <SelectItem value="Pending">Pending</SelectItem>
                </SelectContent>
              </Select>

              <Button onClick={fetchBills} variant="outline" size="sm">
                <RefreshCw className="w-4 h-4 mr-2" />
                Refresh
              </Button>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Bills ({filteredBills.length})</CardTitle>
          </CardHeader>
          <CardContent>
            {loading ? (
              <div className="text-center py-8">Loading bills...</div>
            ) : filteredBills.length === 0 ? (
              <div className="text-center py-8 text-gray-500">No bills found</div>
            ) : (
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Bill ID</TableHead>
                      <TableHead>Customer</TableHead>
                      <TableHead>Items</TableHead>
                      <TableHead>Total</TableHead>
                      <TableHead>Payment</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Date</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredBills.map((bill) => (
                      <TableRow key={bill._id}>
                        <TableCell className="font-medium">{bill.billId}</TableCell>
                        <TableCell>
                          <div>
                            <div className="font-medium">{bill.userName}</div>
                            <div className="text-sm text-gray-500">{bill.userEmail}</div>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="text-sm">
                            {bill.items.length} item(s)
                            <div className="text-xs text-gray-500">
                              {bill.items.slice(0, 2).map(item => item.name).join(', ')}
                              {bill.items.length > 2 && '...'}
                            </div>
                          </div>
                        </TableCell>
                        <TableCell className="font-medium">₹{bill.total.toFixed(2)}</TableCell>
                        <TableCell>
                          <Badge className={getPaymentColor(bill.paymentStatus)}>
                            {bill.paymentStatus}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <Select
                            value={bill.status}
                            onValueChange={(value) => updateBillStatus(bill.billId, value)}
                          >
                            <SelectTrigger className="w-32">
                              <Badge className={getStatusColor(bill.status)}>
                                {bill.status}
                              </Badge>
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="Pending">Pending</SelectItem>
                              <SelectItem value="Confirmed">Confirmed</SelectItem>
                              <SelectItem value="Shipped">Shipped</SelectItem>
                              <SelectItem value="Delivered">Delivered</SelectItem>
                              <SelectItem value="Cancelled">Cancelled</SelectItem>
                            </SelectContent>
                          </Select>
                        </TableCell>
                        <TableCell className="text-sm">
                          {new Date(bill.createdAt).toLocaleDateString()}
                        </TableCell>
                        <TableCell>
                          {bill.paymentStatus === 'Pending' && (
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() => updateBillStatus(bill.billId, bill.status, 'Paid')}
                            >
                              Mark Paid
                            </Button>
                          )}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}