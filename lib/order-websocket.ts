"use client"

interface OrderUpdate {
  type: 'ORDER_CREATED' | 'ORDER_CANCELLED' | 'ORDER_STATUS_CHANGED'
  userId: string
  orderId: string
  order?: any
  status?: string
}

class OrderWebSocketService {
  private ws: WebSocket | null = null
  private listeners: Map<string, Set<(update: OrderUpdate) => void>> = new Map()
  private reconnectAttempts = 0
  private maxReconnectAttempts = 5

  connect(userId: string) {
    if (this.ws?.readyState === WebSocket.OPEN) return

    try {
      this.ws = new WebSocket(`ws://localhost:3001/orders/${userId}`)
      
      this.ws.onopen = () => {
        console.log('Order WebSocket connected')
        this.reconnectAttempts = 0
      }

      this.ws.onmessage = (event) => {
        try {
          const update: OrderUpdate = JSON.parse(event.data)
          this.notifyListeners(update.userId, update)
        } catch (error) {
          console.error('Failed to parse WebSocket message:', error)
        }
      }

      this.ws.onclose = () => {
        console.log('Order WebSocket disconnected')
        this.reconnect(userId)
      }

      this.ws.onerror = (error) => {
        console.error('Order WebSocket error:', error)
      }
    } catch (error) {
      console.error('Failed to connect to WebSocket:', error)
      this.reconnect(userId)
    }
  }

  private reconnect(userId: string) {
    if (this.reconnectAttempts < this.maxReconnectAttempts) {
      this.reconnectAttempts++
      setTimeout(() => this.connect(userId), 1000 * this.reconnectAttempts)
    }
  }

  subscribe(userId: string, callback: (update: OrderUpdate) => void) {
    if (!this.listeners.has(userId)) {
      this.listeners.set(userId, new Set())
    }
    this.listeners.get(userId)!.add(callback)
    
    this.connect(userId)
    
    return () => {
      this.listeners.get(userId)?.delete(callback)
      if (this.listeners.get(userId)?.size === 0) {
        this.listeners.delete(userId)
      }
    }
  }

  private notifyListeners(userId: string, update: OrderUpdate) {
    this.listeners.get(userId)?.forEach(callback => callback(update))
  }

  disconnect() {
    this.ws?.close()
    this.ws = null
    this.listeners.clear()
  }
}

export const orderWebSocket = new OrderWebSocketService()