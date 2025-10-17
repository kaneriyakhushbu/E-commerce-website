"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { useCart } from "@/lib/cart-context"
import { Search, ShoppingBag, User, Menu, X, Shirt, Users, UserCheck, Baby, Heart } from "lucide-react"

export function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isLoaded, setIsLoaded] = useState(false)
  const { state } = useCart()

  useEffect(() => {
    const timer = setTimeout(() => setIsLoaded(true), 100)
    return () => clearTimeout(timer)
  }, [])

  return (
    <nav className={`sticky top-0 z-50 bg-white/80 dark:bg-gray-900/80 backdrop-blur-xl border-b border-gray-200/50 dark:border-gray-800/50 shadow-sm transition-all duration-700 ${
      isLoaded ? 'translate-y-0 opacity-100' : '-translate-y-full opacity-0'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Modern Logo */}
          <Link href="/" className="flex items-center space-x-3 group">
            <div className="relative">
              <div className="w-10 h-10 bg-black dark:bg-white rounded-xl flex items-center justify-center shadow-lg group-hover:shadow-black/25 dark:group-hover:shadow-white/25 transition-all duration-300 group-hover:scale-105">
                <Shirt className="w-5 h-5 text-white dark:text-black" />
              </div>
            </div>
            <div className="hidden sm:block">
              <span className="font-bold text-xl text-gray-900 dark:text-white group-hover:text-black dark:group-hover:text-gray-300 transition-colors duration-300">
                FashionHub
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-1">
            <Link href="/" className="relative group px-4 py-2 rounded-lg text-sm font-medium text-gray-700 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white hover:bg-gray-100 dark:hover:bg-gray-800 transition-all duration-200">
              Home
              <div className="absolute bottom-0 left-1/2 w-0 h-0.5 bg-gray-900 group-hover:w-8 group-hover:left-1/2 group-hover:-translate-x-1/2 transition-all duration-200"></div>
            </Link>
            <Link href="/men" className="relative group flex items-center space-x-1 px-4 py-2 rounded-lg text-sm font-medium text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 hover:bg-gray-100 dark:hover:bg-gray-800 transition-all duration-200">
              {/* <UserCheck className="w-4 h-4" /> */}
              <span>Men</span>
              <div className="absolute bottom-0 left-1/2 w-0 h-0.5 bg-blue-600 group-hover:w-8 group-hover:left-1/2 group-hover:-translate-x-1/2 transition-all duration-200"></div>
            </Link>
            <Link href="/women" className="relative group flex items-center space-x-1 px-4 py-2 rounded-lg text-sm font-medium text-gray-700 dark:text-gray-300 hover:text-pink-600 dark:hover:text-pink-400 hover:bg-gray-100 dark:hover:bg-gray-800 transition-all duration-200">
              {/* <Users className="w-4 h-4" /> */}
              <span>Women</span>
              <div className="absolute bottom-0 left-1/2 w-0 h-0.5 bg-pink-600 group-hover:w-8 group-hover:left-1/2 group-hover:-translate-x-1/2 transition-all duration-200"></div>
            </Link>
            <Link href="/kids" className="relative group flex items-center space-x-1 px-4 py-2 rounded-lg text-sm font-medium text-gray-700 dark:text-gray-300 hover:text-green-600 dark:hover:text-green-400 hover:bg-gray-100 dark:hover:bg-gray-800 transition-all duration-200">
              {/* <Baby className="w-4 h-4" /> */}
              <span>Kids</span>
              <div className="absolute bottom-0 left-1/2 w-0 h-0.5 bg-green-600 group-hover:w-8 group-hover:left-1/2 group-hover:-translate-x-1/2 transition-all duration-200"></div>
            </Link>
            <Link href="/contact" className="relative group px-4 py-2 rounded-lg text-sm font-medium text-gray-700 dark:text-gray-300 hover:text-orange-600 dark:hover:text-orange-400 hover:bg-gray-100 dark:hover:bg-gray-800 transition-all duration-200">
              Contact
              <div className="absolute bottom-0 left-1/2 w-0 h-0.5 bg-orange-600 group-hover:w-8 group-hover:left-1/2 group-hover:-translate-x-1/2 transition-all duration-200"></div>
            </Link>
          </div>

          {/* Enhanced Search Bar */}
          <div className="hidden lg:flex items-center flex-1 max-w-sm mx-8">
            <div className="relative w-full">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
              <input
                type="text"
                placeholder="Search products..."
                className="w-full pl-10 pr-4 py-2.5 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-gray-500 focus:border-transparent transition-all duration-200"
              />
            </div>
          </div>

          {/* Right Side Icons */}
          <div className="flex items-center space-x-2">
            <Button variant="ghost" size="icon" className="hidden md:flex hover:bg-gray-100 dark:hover:bg-gray-800 rounded-xl">
              <Heart className="w-5 h-5 text-gray-600 dark:text-gray-400" />
            </Button>
            <Button variant="ghost" size="icon" className="hidden md:flex hover:bg-gray-100 dark:hover:bg-gray-800 rounded-xl">
              <User className="w-5 h-5 text-gray-600 dark:text-gray-400" />
            </Button>
            <Button variant="ghost" size="icon" className="relative hover:bg-gray-100 dark:hover:bg-gray-800 rounded-xl" asChild>
              <Link href="/cart">
                <ShoppingBag className="w-5 h-5 text-gray-600 dark:text-gray-400" />
                {state.itemCount > 0 && (
                  <Badge className="absolute -top-1 -right-1 w-5 h-5 flex items-center justify-center p-0 text-xs bg-gray-900 hover:bg-gray-800 border-2 border-white dark:border-gray-900">
                    {state.itemCount}
                  </Badge>
                )}
              </Link>
            </Button>

            {/* Mobile Menu Button */}
            <Button 
              variant="ghost" 
              size="icon" 
              className="md:hidden hover:bg-gray-100 dark:hover:bg-gray-800 rounded-xl" 
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </Button>
          </div>
        </div>

        {/* Mobile Search */}
        <div className="lg:hidden px-4 pb-3">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
            <input
              type="text"
              placeholder="Search products..."
              className="w-full pl-10 pr-4 py-2.5 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-gray-500 focus:border-transparent"
            />
          </div>
        </div>

        {/* Enhanced Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden border-t border-gray-200 dark:border-gray-800 bg-white/95 dark:bg-gray-900/95 backdrop-blur-sm">
            <div className="px-4 py-3 space-y-1">
              <Link
                href="/"
                className="flex items-center space-x-3 px-3 py-3 text-gray-700 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white hover:bg-gray-50 dark:hover:bg-gray-800 transition-all duration-200 rounded-lg font-medium"
                onClick={() => setIsMenuOpen(false)}
              >
                <div className="w-8 h-8 bg-gray-100 dark:bg-gray-800 rounded-lg flex items-center justify-center">
                  <span className="text-sm">🏠</span>
                </div>
                <span>Home</span>
              </Link>
              <Link
                href="/men"
                className="flex items-center space-x-3 px-3 py-3 text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 hover:bg-gray-50 dark:hover:bg-gray-800 transition-all duration-200 rounded-lg font-medium"
                onClick={() => setIsMenuOpen(false)}
              >
                <div className="w-8 h-8 bg-blue-100 dark:bg-blue-900/30 rounded-lg flex items-center justify-center">
                  <UserCheck className="w-4 h-4 text-blue-600" />
                </div>
                 <span>Men</span>
              </Link>
              <Link
                href="/women"
                className="flex items-center space-x-3 px-3 py-3 text-gray-700 dark:text-gray-300 hover:text-pink-600 dark:hover:text-pink-400 hover:bg-gray-50 dark:hover:bg-gray-800 transition-all duration-200 rounded-lg font-medium"
                onClick={() => setIsMenuOpen(false)}
              >
                <div className="w-8 h-8 bg-pink-100 dark:bg-pink-900/30 rounded-lg flex items-center justify-center">
                  <Users className="w-4 h-4 text-pink-600" />
                </div>
                <span>Women</span>
              </Link>
              <Link
                href="/kids"
                className="flex items-center space-x-3 px-3 py-3 text-gray-700 dark:text-gray-300 hover:text-green-600 dark:hover:text-green-400 hover:bg-gray-50 dark:hover:bg-gray-800 transition-all duration-200 rounded-lg font-medium"
                onClick={() => setIsMenuOpen(false)}
              >
                <div className="w-8 h-8 bg-green-100 dark:bg-green-900/30 rounded-lg flex items-center justify-center">
                  <Baby className="w-4 h-4 text-green-600" />
                </div>
                <span>Kids</span>
              </Link>
              <Link
                href="/contact"
                className="flex items-center space-x-3 px-3 py-3 text-gray-700 dark:text-gray-300 hover:text-orange-600 dark:hover:text-orange-400 hover:bg-gray-50 dark:hover:bg-gray-800 transition-all duration-200 rounded-lg font-medium"
                onClick={() => setIsMenuOpen(false)}
              >
                <div className="w-8 h-8 bg-orange-100 dark:bg-orange-900/30 rounded-lg flex items-center justify-center">
                  <span className="text-sm">📞</span>
                </div>
                <span>Contact</span>
              </Link>
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}