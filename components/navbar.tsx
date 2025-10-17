"use client"

import { useState, useCallback, memo, useMemo } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { useCart } from "@/lib/cart-context"
import { useAdmin } from "@/lib/admin-context"
import { useAuth } from "@/lib/auth-context"
import { Search, ShoppingBag, User, Menu, X, Shield, Settings, LogOut, LogIn } from "lucide-react"
import { Logo } from "@/components/shared/logo"

const navItems = ["Products", "Men", "Women", "Kids", "Contact"]

const NavItem = memo(({ item }: { item: string }) => (
  <Link 
    key={item} 
    href={`/${item.toLowerCase()}`} 
    className="px-3 py-2 text-sm font-medium text-gray-700 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-colors"
  >
    {item}
  </Link>
))

NavItem.displayName = 'NavItem'

export const Navbar = memo(() => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState("")
  const [showDropdown, setShowDropdown] = useState(false)
  const { state } = useCart()
  const { admin, logout: adminLogout } = useAdmin()
  const { user, logout: userLogout, isAuthenticated } = useAuth()
  const router = useRouter()

  const handleSearch = useCallback((e: React.FormEvent) => {
    e.preventDefault()
    const query = searchQuery.trim()
    if (query) {
      router.push(`/products?search=${encodeURIComponent(query)}`)
      setSearchQuery("")
    }
  }, [searchQuery, router])

  const toggleMenu = useCallback(() => setIsMenuOpen(prev => !prev), [])
  const toggleDropdown = useCallback(() => setShowDropdown(prev => !prev), [])
  const closeDropdown = useCallback(() => setShowDropdown(false), [])
  const closeMenu = useCallback(() => setIsMenuOpen(false), [])
  
  const handleLogout = useCallback(() => {
    userLogout()
    closeDropdown()
  }, [userLogout, closeDropdown])
  
  const handleMobileLogout = useCallback(() => {
    userLogout()
    closeMenu()
  }, [userLogout, closeMenu])

  const navItemsElements = useMemo(() => 
    navItems.map(item => <NavItem key={item} item={item} />), 
    []
  )

  return (
    <nav className="sticky top-0 z-50 bg-white/90 dark:bg-gray-900/90 backdrop-blur-md border-b border-gray-200 dark:border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Modern Logo */}
          <Logo href="/" />

          <div className="hidden md:flex items-center space-x-1">
            {navItemsElements}
          </div>

          <div className="hidden lg:flex flex-1 max-w-sm mx-8">
            <form onSubmit={handleSearch} className="relative w-full">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search..."
                className="w-full pl-10 pr-4 py-2 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </form>
          </div>

          <div className="flex items-center space-x-2">
            
            <div className="relative">
              <Button variant="ghost" size="icon" onClick={toggleDropdown}>
                <User className="w-5 h-5" />
              </Button>
              
              {showDropdown && (
                <div className="absolute right-0 mt-2 w-48 bg-white dark:bg-gray-800 rounded-lg shadow-lg border z-50">
                  <div className="p-2">
                    {isAuthenticated ? (
                      <>
                        <Link href="/profile" className="flex items-center space-x-2 p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded" onClick={closeDropdown}>
                          <User className="w-4 h-4" />
                          <span>Profile</span>
                        </Link>
                        <Link href="/my-orders" className="flex items-center space-x-2 p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded" onClick={closeDropdown}>
                          <ShoppingBag className="w-4 h-4" />
                          <span>Orders</span>
                        </Link>
                        <button onClick={handleLogout} className="flex items-center space-x-2 p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded w-full text-left">
                          <LogOut className="w-4 h-4" />
                          <span>Logout</span>
                        </button>
                      </>
                    ) : (
                      <Link href="/auth" className="flex items-center space-x-2 p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded" onClick={closeDropdown}>
                        <LogIn className="w-4 h-4" />
                        <span>Login</span>
                      </Link>
                    )}
                  </div>
                </div>
              )}
            </div>
            
            {admin ? (
              <>
                <Button variant="ghost" size="icon" onClick={adminLogout}>
                  <Shield className="w-5 h-5 text-red-600" />
                </Button>
                <Button variant="ghost" size="icon" asChild>
                  <Link href="/admin/dashboard">
                    <Settings className="w-5 h-5" />
                  </Link>
                </Button>
              </>
            ) : (
              <Button variant="ghost" size="icon" asChild>
                <Link href="/admin/login">
                  <Shield className="w-5 h-5" />
                </Link>
              </Button>
            )}

            <Button variant="ghost" size="icon" className="relative" asChild>
              <Link href="/cart">
                <ShoppingBag className="w-5 h-5" />
                {state.itemCount > 0 && (
                  <Badge className="absolute -top-1 -right-1 w-5 h-5 p-0 text-xs">
                    {state.itemCount}
                  </Badge>
                )}
              </Link>
            </Button>

            <Button variant="ghost" size="icon" className="md:hidden" onClick={toggleMenu}>
              {isMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </Button>
          </div>
        </div>

        <div className="lg:hidden px-4 pb-3">
          <form onSubmit={handleSearch} className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search..."
              className="w-full pl-10 pr-4 py-2 bg-gray-50 dark:bg-gray-800 border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </form>
        </div>

        {isMenuOpen && (
          <div className="md:hidden border-t bg-white dark:bg-gray-900">
            <div className="px-4 py-3 space-y-2">
              {admin && (
                <div className="flex items-center space-x-2 px-3 py-2 bg-blue-100 dark:bg-blue-900/30 rounded">
                  <Shield className="w-4 h-4" />
                  <span>Admin: {admin.name}</span>
                </div>
              )}
              
              {isAuthenticated ? (
                <div className="flex items-center justify-between px-3 py-2 bg-green-100 dark:bg-green-900/30 rounded">
                  <span>{user?.name}</span>
                  <Button size="sm" onClick={handleMobileLogout}>
                    <LogOut className="w-4 h-4" />
                  </Button>
                </div>
              ) : (
                <Link href="/auth" className="block px-3 py-2 bg-blue-100 dark:bg-blue-900/30 rounded" onClick={closeMenu}>
                  Login
                </Link>
              )}
              
              <Link href="/" className="block px-3 py-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded" onClick={closeMenu}>Home</Link>
              {navItems.map(item => (
                <Link key={item} href={`/${item.toLowerCase()}`} className="block px-3 py-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded" onClick={closeMenu}>
                  {item}
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </nav>
  )
})

Navbar.displayName = 'Navbar'