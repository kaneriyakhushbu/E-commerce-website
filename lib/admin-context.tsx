// 'use client'

// import { createContext, useContext, useState, useEffect, ReactNode } from 'react'

// interface Admin {
//   id: string
//   email: string
//   name: string
// }

// interface AdminContextType {
//   admin: Admin | null
//   isLoading: boolean
//   login: (email: string, password: string) => Promise<boolean>
//   logout: () => Promise<void>
// }

// const AdminContext = createContext<AdminContextType | undefined>(undefined)

// export function AdminProvider({ children }: { children: ReactNode }) {
//   const [admin, setAdmin] = useState<Admin | null>(null)
//   const [isLoading, setIsLoading] = useState(true)

//   const login = async (email: string, password: string): Promise<boolean> => {
//     try {
//       const response = await fetch('/api/admin/auth/login', {
//         method: 'POST',
//         headers: { 'Content-Type': 'application/json' },
//         body: JSON.stringify({ email, password })
//       })

//       if (response.ok) {
//         const data = await response.json()
//         setAdmin(data.admin)
//         return true
//       }
//       return false
//     } catch (error) {
//       return false
//     }
//   }

//   const logout = async () => {
//     try {
//       await fetch('/api/admin/auth/logout', { method: 'POST' })
//       setAdmin(null)
//     } catch (error) {
//       console.error('Logout failed:', error)
//     }
//   }

//   useEffect(() => {
//     setIsLoading(false)
//   }, [])

//   return (
//     <AdminContext.Provider value={{ admin, isLoading, login, logout }}>
//       {children}
//     </AdminContext.Provider>
//   )
// }

// export const useAdmin = () => {
//   const context = useContext(AdminContext)
//   if (!context) {
//     throw new Error('useAdmin must be used within AdminProvider')
//   }
//   return context
// }









'use client'

import { createContext, useContext, useState, useEffect, ReactNode } from 'react'

interface Admin {
  id: string
  email: string
  name: string
}

interface AdminContextType {
  admin: Admin | null
  isLoading: boolean
  login: (email: string, password: string) => Promise<boolean>
  logout: () => void
}

const AdminContext = createContext<AdminContextType | undefined>(undefined)

export function AdminProvider({ children }: { children: ReactNode }) {
  const [admin, setAdmin] = useState<Admin | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  const login = async (email: string, password: string): Promise<boolean> => {
    if (email === 'admin@test.com' && password === 'admin123') {
      const adminData = { id: '1', email, name: 'Admin User' }
      setAdmin(adminData)
      if (typeof window !== 'undefined') {
        localStorage.setItem('admin', JSON.stringify(adminData))
      }
      return true
    }
    return false
  }

  const logout = () => {
    setAdmin(null)
    if (typeof window !== 'undefined') {
      localStorage.removeItem('admin')
    }
  }

  useEffect(() => {
    // Check for existing admin session on load
    if (typeof window !== 'undefined') {
      const savedAdmin = localStorage.getItem('admin')
      if (savedAdmin) {
        try {
          setAdmin(JSON.parse(savedAdmin))
        } catch (error) {
          localStorage.removeItem('admin')
        }
      }
    }
    setIsLoading(false)
  }, [])

  return (
    <AdminContext.Provider value={{ admin, isLoading, login, logout }}>
      {children}
    </AdminContext.Provider>
  )
}

export const useAdmin = () => {
  const context = useContext(AdminContext)
  if (!context) {
    throw new Error('useAdmin must be used within AdminProvider')
  }
  return context
}
