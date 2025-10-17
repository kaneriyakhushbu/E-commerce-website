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
  state: AuthState
  dispatch: React.Dispatch<AuthAction>
  login: (email: string, password: string) => Promise<boolean>
  signup: (email: string, password: string, name: string) => Promise<boolean>
  logout: () => void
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

  const login = async (email: string, password: string): Promise<boolean> => {
    dispatch({ type: "SET_LOADING", payload: true })
    
    // Simulate API call
    return new Promise((resolve) => {
      setTimeout(() => {
        // Demo login - accept any email/password combination
        const user: User = {
          id: `user_${Date.now()}`,
          email,
          name: email.split('@')[0],
          wishlist: [],
          orders: []
        }
        
        dispatch({ type: "SET_USER", payload: user })
        resolve(true)
      }, 1000)
    })
  }

  const signup = async (email: string, password: string, name: string): Promise<boolean> => {
    dispatch({ type: "SET_LOADING", payload: true })
    
    // Simulate API call
    return new Promise((resolve) => {
      setTimeout(() => {
        const user: User = {
          id: `user_${Date.now()}`,
          email,
          name,
          wishlist: [],
          orders: []
        }
        
        dispatch({ type: "SET_USER", payload: user })
        resolve(true)
      }, 1000)
    })
  }

  const logout = () => {
    dispatch({ type: "LOGOUT" })
  }

  return (
    <AuthContext.Provider value={{ state, dispatch, login, signup, logout }}>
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