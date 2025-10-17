"use client"

import type React from "react"

import { createContext, useContext, useReducer, useEffect, useState, type ReactNode } from "react"

export interface CartItem {
  id: number
  name: string
  price: number
  originalPrice?: number
  image: string
  category: string
  brand: string
  color: string
  size: string
  quantity: number
}

export interface UserPreferences {
  deliveryAddress?: {
    firstName: string
    lastName: string
    address: string
    city: string
    zipCode: string
  }
  paymentMethod?: {
    type: 'credit' | 'cash'
    cardNumber?: string
    expiryDate?: string
    cvv?: string
  }
}

interface CartState {
  items: CartItem[]
  total: number
  itemCount: number
  userPreferences: UserPreferences
}

type CartAction =
  | { type: "ADD_ITEM"; payload: CartItem }
  | { type: "REMOVE_ITEM"; payload: number }
  | { type: "UPDATE_QUANTITY"; payload: { id: number; quantity: number } }
  | { type: "CLEAR_CART" }
  | { type: "SAVE_PREFERENCES"; payload: UserPreferences }
  | { type: "RESTORE_CART"; payload: CartState }

const CartContext = createContext<{
  state: CartState
  dispatch: React.Dispatch<CartAction>
} | null>(null)

function cartReducer(state: CartState, action: CartAction): CartState {
  let newState: CartState
  
  switch (action.type) {
    case "ADD_ITEM": {
      const existingItemIndex = state.items.findIndex(
        (item) =>
          item.id === action.payload.id && item.color === action.payload.color && item.size === action.payload.size,
      )

      let newItems: CartItem[]
      if (existingItemIndex > -1) {
        newItems = state.items.map((item, index) =>
          index === existingItemIndex ? { ...item, quantity: item.quantity + action.payload.quantity } : item,
        )
      } else {
        newItems = [...state.items, action.payload]
      }

      const total = newItems.reduce((sum, item) => sum + item.price * item.quantity, 0)
      const itemCount = newItems.reduce((sum, item) => sum + item.quantity, 0)

      newState = { ...state, items: newItems, total, itemCount }
      return newState
    }

    case "REMOVE_ITEM": {
      const newItems = state.items.filter((item) => item.id !== action.payload)
      const total = newItems.reduce((sum, item) => sum + item.price * item.quantity, 0)
      const itemCount = newItems.reduce((sum, item) => sum + item.quantity, 0)

      newState = { ...state, items: newItems, total, itemCount }
      return newState
    }

    case "UPDATE_QUANTITY": {
      const newItems = state.items
        .map((item) =>
          item.id === action.payload.id ? { ...item, quantity: Math.max(0, action.payload.quantity) } : item,
        )
        .filter((item) => item.quantity > 0)

      const total = newItems.reduce((sum, item) => sum + item.price * item.quantity, 0)
      const itemCount = newItems.reduce((sum, item) => sum + item.quantity, 0)

      newState = { ...state, items: newItems, total, itemCount }
      return newState
    }

    case "CLEAR_CART":
      newState = { items: [], total: 0, itemCount: 0, userPreferences: state.userPreferences }
      return newState

    case "SAVE_PREFERENCES":
      newState = { ...state, userPreferences: { ...state.userPreferences, ...action.payload } }
      return newState

    case "RESTORE_CART":
      return {
        ...action.payload,
        userPreferences: { ...state.userPreferences, ...action.payload.userPreferences }
      }

    default:
      return state
  }
}

// Helper functions for localStorage
const getStoredCart = (): CartState => {
  if (typeof window === 'undefined') {
    return {
      items: [],
      total: 0,
      itemCount: 0,
      userPreferences: {},
    }
  }
  
  try {
    const stored = localStorage.getItem('cart')
    if (stored) {
      return JSON.parse(stored)
    }
  } catch (error) {
    console.error('Error loading cart from localStorage:', error)
  }
  
  return {
    items: [],
    total: 0,
    itemCount: 0,
    userPreferences: {},
  }
}

const saveCartToStorage = (state: CartState) => {
  if (typeof window !== 'undefined') {
    try {
      localStorage.setItem('cart', JSON.stringify(state))
    } catch (error) {
      console.error('Error saving cart to localStorage:', error)
    }
  }
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(cartReducer, {
    items: [],
    total: 0,
    itemCount: 0,
    userPreferences: {},
  })
  const [isRestoring, setIsRestoring] = useState(true)

  // Load cart from localStorage on mount
  useEffect(() => {
    const storedCart = getStoredCart()
    if (storedCart.items && storedCart.items.length > 0) {
      // Restore the entire cart state
      dispatch({ type: "RESTORE_CART", payload: storedCart })
    }
    setIsRestoring(false)
  }, [])

  // Save cart to localStorage whenever state changes (but not during restoration)
  useEffect(() => {
    if (!isRestoring) {
      saveCartToStorage(state)
    }
  }, [state, isRestoring])

  return <CartContext.Provider value={{ state, dispatch }}>{children}</CartContext.Provider>
}

export function useCart() {
  const context = useContext(CartContext)
  if (!context) {
    throw new Error("useCart must be used within a CartProvider")
  }
  return context
}
