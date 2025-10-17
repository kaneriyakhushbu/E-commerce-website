"use client"

import { useState, useCallback } from 'react'
import { useRouter } from 'next/navigation'

export function useSearch() {
  const [searchQuery, setSearchQuery] = useState('')
  const [isSearching, setIsSearching] = useState(false)
  const router = useRouter()

  const performSearch = useCallback((query: string, redirectToProducts = false) => {
    const trimmedQuery = query.trim()
    
    if (!trimmedQuery) {
      return
    }

    setSearchQuery(trimmedQuery)
    setIsSearching(true)

    if (redirectToProducts) {
      router.push(`/products?search=${encodeURIComponent(trimmedQuery)}`)
    } else {
      router.push(`/?search=${encodeURIComponent(trimmedQuery)}`)
    }

    setIsSearching(false)
  }, [router])

  const clearSearch = useCallback(() => {
    setSearchQuery('')
    router.push('/')
  }, [router])

  return {
    searchQuery,
    isSearching,
    performSearch,
    clearSearch,
    setSearchQuery
  }
}