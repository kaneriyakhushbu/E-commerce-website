"use client"

import { createContext, useContext, useReducer, useEffect, type ReactNode } from "react"

export interface User {
  id: string
  email: string
  name: string
  phone?: string
  address?: {
    street: string
    city: string
    state: string
    zipCode: string
  }
  wishlist: number[]
  orders: Order[]
}

export interface Order {
  id: string
  date: number
  items: Array<{
    id: number
    name: string
    price: number
    quantity: number
    image: string
  }>
  total: number
  status: 'pending' | 'confirmed' | 'shipped' | 'delivered'
  paymentMethod: string
  paymentId?: string
}

interface AuthState {
  user: User | null
  isLoading: boolean
}

type AuthAction =
  | { type: "SET_USER"; payload: User }
  | { type: "LOGOUT" }
  | { type: "SET_LOADING"; payload: boolean }
  | { type: "ADD_TO_WISHLIST"; payload: number }
  | { type: "REMOVE_FROM_WISHLIST"; payload: number }
  | { type: "ADD_ORDER"; payload: Order }
  | { type: "UPDATE_PROFILE"; payload: Partial<User> }

const AuthContext = createContext<{
  state: AuthState & { isAuthenticated: boolean }
  dispatch: React.Dispatch<AuthAction>
  login: (email: string, password: string) => Promise<{ success: boolean; error?: string }>
  register: (name: string, email: string, password: string) => Promise<{ success: boolean; error?: string }>
  signup: (email: string, password: string, name: string) => Promise<boolean>
  logout: () => void
  user: User | null
  isAuthenticated: boolean
  updateProfile: (data: Partial<User>) => void
  addToWishlist: (productId: number) => void
  removeFromWishlist: (productId: number) => void
  addOrder: (order: Order) => void
} | null>(null)

function authReducer(state: AuthState, action: AuthAction): AuthState {
  switch (action.type) {
    case "SET_USER":
      return { ...state, user: action.payload, isLoading: false }
    case "LOGOUT":
      return { ...state, user: null, isLoading: false }
    case "SET_LOADING":
      return { ...state, isLoading: action.payload }
    case "ADD_TO_WISHLIST":
      if (!state.user) return state
      return {
        ...state,
        user: {
          ...state.user,
          wishlist: [...state.user.wishlist, action.payload]
        }
      }
    case "REMOVE_FROM_WISHLIST":
      if (!state.user) return state
      return {
        ...state,
        user: {
          ...state.user,
          wishlist: state.user.wishlist.filter(id => id !== action.payload)
        }
      }
    case "ADD_ORDER":
      if (!state.user) return state
      return {
        ...state,
        user: {
          ...state.user,
          orders: [action.payload, ...state.user.orders]
        }
      }
    case "UPDATE_PROFILE":
      if (!state.user) return state
      return {
        ...state,
        user: { ...state.user, ...action.payload }
      }
    default:
      return state
  }
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(authReducer, {
    user: null,
    isLoading: true
  })

  // Load user from localStorage on mount
  useEffect(() => {
    const stored = localStorage.getItem('fashion_store_user')
    if (stored) {
      try {
        const user = JSON.parse(stored)
        dispatch({ type: "SET_USER", payload: user })
      } catch {
        dispatch({ type: "SET_LOADING", payload: false })
      }
    } else {
      dispatch({ type: "SET_LOADING", payload: false })
    }
  }, [])

  // Save user to localStorage when user changes
  useEffect(() => {
    if (state.user) {
      localStorage.setItem('fashion_store_user', JSON.stringify(state.user))
    } else {
      localStorage.removeItem('fashion_store_user')
    }
  }, [state.user])

  const login = async (email: string, password: string): Promise<{ success: boolean; error?: string }> => {
    dispatch({ type: "SET_LOADING", payload: true })
    
    try {
      const response = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      })
      
      const data = await response.json()
      
      if (response.ok) {
        const user: User = {
          id: data.user._id,
          email: data.user.email,
          name: data.user.name,
          wishlist: [],
          orders: []
        }
        
        dispatch({ type: "SET_USER", payload: user })
        return { success: true }
      } else {
        return { success: false, error: data.error || 'Login failed' }
      }
    } catch (error) {
      console.error('Login error:', error)
      return { success: false, error: 'Network error. Please try again.' }
    } finally {
      dispatch({ type: "SET_LOADING", payload: false })
    }
  }

  const register = async (name: string, email: string, password: string): Promise<{ success: boolean; error?: string }> => {
    dispatch({ type: "SET_LOADING", payload: true })
    
    try {
      const response = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, password })
      })
      
      const data = await response.json()
      
      if (response.ok) {
        const user: User = {
          id: data.user._id,
          email: data.user.email,
          name: data.user.name,
          wishlist: [],
          orders: []
        }
        
        dispatch({ type: "SET_USER", payload: user })
        return { success: true }
      } else {
        return { success: false, error: data.error || 'Registration failed' }
      }
    } catch (error) {
      console.error('Registration error:', error)
      return { success: false, error: 'Network error. Please try again.' }
    } finally {
      dispatch({ type: "SET_LOADING", payload: false })
    }
  }

  const signup = async (email: string, password: string, name: string): Promise<boolean> => {
    dispatch({ type: "SET_LOADING", payload: true })
    
    try {
      const response = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, password })
      })
      
      if (response.ok) {
        const data = await response.json()
        const user: User = {
          id: data.user._id,
          email: data.user.email,
          name: data.user.name,
          wishlist: [],
          orders: []
        }
        
        dispatch({ type: "SET_USER", payload: user })
        dispatch({ type: "SET_LOADING", payload: false })
        return true
      }
    } catch (error) {
      console.error('Signup error:', error)
    }
    
    dispatch({ type: "SET_LOADING", payload: false })
    return false
  }

  const logout = () => {
    dispatch({ type: "LOGOUT" })
  }

  const updateProfile = (data: Partial<User>) => {
    dispatch({ type: "UPDATE_PROFILE", payload: data })
  }

  const addToWishlist = (productId: number) => {
    dispatch({ type: "ADD_TO_WISHLIST", payload: productId })
  }

  const removeFromWishlist = (productId: number) => {
    dispatch({ type: "REMOVE_FROM_WISHLIST", payload: productId })
  }

  const addOrder = (order: Order) => {
    dispatch({ type: "ADD_ORDER", payload: order })
  }

  return (
    <AuthContext.Provider value={{ 
      state: { ...state, isAuthenticated: !!state.user }, 
      dispatch, 
      login,
      register, 
      signup, 
      logout,
      user: state.user,
      isAuthenticated: !!state.user,
      updateProfile,
      addToWishlist,
      removeFromWishlist,
      addOrder
    }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider")
  }
  return context
}