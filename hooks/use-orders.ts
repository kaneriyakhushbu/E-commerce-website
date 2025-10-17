"use client"

import { useState, useEffect, useCallback } from 'react'
import { useAuth } from '@/lib/auth-context'
import { orderWebSocket } from '@/lib/order-websocket'

interface Order {
  _id: string
  orderId: string
  userId: string
  firstName: string
  lastName: string
  email: string
  products: Array<{
    name: string
    qty: number
    price: number
    image?: string
    size?: string
    color?: string
  }>
  total: number
  paymentMethod: string
  paymentStatus: string
  orderStatus: string
  date: string
}

export function useOrders() {
  const { user } = useAuth()
  const [orders, setOrders] = useState<Order[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const fetchOrders = useCallback(async () => {
    if (!user?.email) {
      setOrders([])
      return
    }
    
    setLoading(true)
    setError(null)
    
    try {
      const response = await fetch(`/api/orders?email=${encodeURIComponent(user.email)}`)
      const data = await response.json()
      
      if (data.success) {
        // Filter orders by logged-in user's email
        const userOrders = data.orders.filter(order => order.email === user.email)
        setOrders(userOrders)
      } else {
        setError(data.error || 'Failed to fetch orders')
        setOrders([])
      }
    } catch (err) {
      setError('Network error')
      setOrders([])
    } finally {
      setLoading(false)
    }
  }, [user?.email])

  const cancelOrder = useCallback(async (orderId: string) => {
    if (!user?.email) return false
    
    try {
      const response = await fetch('/api/orders/cancel', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ orderId, userEmail: user.email })
      })
      
      const data = await response.json()
      
      if (data.success) {
        // Only update orders that belong to current user
        setOrders(prev => prev.map(order => 
          order.orderId === orderId && order.email === user.email
            ? { ...order, orderStatus: 'Cancelled' }
            : order
        ))
        return true
      } else {
        setError(data.error || 'Failed to cancel order')
        return false
      }
    } catch (err) {
      setError('Network error')
      return false
    }
  }, [user?.email])

  useEffect(() => {
    fetchOrders()
  }, [fetchOrders])

  // Real-time updates with polling fallback
  useEffect(() => {
    if (!user?.email) return

    // Try WebSocket first, fallback to polling
    const unsubscribe = orderWebSocket.subscribe(user.email, (update) => {
      switch (update.type) {
        case 'ORDER_CREATED':
          if (update.order && update.order.email === user.email) {
            setOrders(prev => [update.order, ...prev])
          }
          break
        case 'ORDER_CANCELLED':
          setOrders(prev => prev.map(order => 
            order.orderId === update.orderId && order.email === user.email
              ? { ...order, orderStatus: 'Cancelled' }
              : order
          ))
          break
        case 'ORDER_STATUS_CHANGED':
          setOrders(prev => prev.map(order => 
            order.orderId === update.orderId && order.email === user.email
              ? { ...order, orderStatus: update.status || order.orderStatus }
              : order
          ))
          break
      }
    })

    // Polling fallback every 30 seconds
    const pollInterval = setInterval(() => {
      if (!loading) fetchOrders()
    }, 30000)

    return () => {
      unsubscribe()
      clearInterval(pollInterval)
    }
  }, [user?.email, loading, fetchOrders])

  return {
    orders,
    loading,
    error,
    refetch: fetchOrders,
    cancelOrder
  }
}