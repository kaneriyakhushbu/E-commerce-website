"use client"

export interface Message {
  id: string
  type: 'order_confirmation' | 'payment_success' | 'payment_failed' | 'support' | 'general'
  title: string
  content: string
  timestamp: number
  read: boolean
  orderId?: string
  paymentId?: string
}

const MESSAGES_KEY = 'fashion_store_messages'

// Get all messages from localStorage
export const getMessages = (): Message[] => {
  if (typeof window === 'undefined') return []
  
  try {
    const stored = localStorage.getItem(MESSAGES_KEY)
    return stored ? JSON.parse(stored) : []
  } catch {
    return []
  }
}

// Save message to localStorage
export const saveMessage = (message: Omit<Message, 'id' | 'timestamp'>): void => {
  if (typeof window === 'undefined') return
  
  const messages = getMessages()
  const newMessage: Message = {
    ...message,
    id: `msg_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
    timestamp: Date.now()
  }
  
  messages.unshift(newMessage) // Add to beginning
  localStorage.setItem(MESSAGES_KEY, JSON.stringify(messages))
}

// Mark message as read
export const markMessageAsRead = (messageId: string): void => {
  if (typeof window === 'undefined') return
  
  const messages = getMessages()
  const updated = messages.map(msg => 
    msg.id === messageId ? { ...msg, read: true } : msg
  )
  localStorage.setItem(MESSAGES_KEY, JSON.stringify(updated))
}

// Delete message
export const deleteMessage = (messageId: string): void => {
  if (typeof window === 'undefined') return
  
  const messages = getMessages()
  const filtered = messages.filter(msg => msg.id !== messageId)
  localStorage.setItem(MESSAGES_KEY, JSON.stringify(filtered))
}

// Clear all messages
export const clearAllMessages = (): void => {
  if (typeof window === 'undefined') return
  localStorage.removeItem(MESSAGES_KEY)
}

// Get unread message count
export const getUnreadCount = (): number => {
  return getMessages().filter(msg => !msg.read).length
}