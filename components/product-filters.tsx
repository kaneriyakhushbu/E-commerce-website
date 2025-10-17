"use client"

import { useState, useEffect, useMemo } from "react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Slider } from "@/components/ui/slider"
import { Checkbox } from "@/components/ui/checkbox"
import { Label } from "@/components/ui/label"
import { Filter, X, ChevronDown, ChevronUp, RotateCcw } from "lucide-react"

interface Filters {
  priceRange: number[]
  sizes: string[]
  brands: string[]
}

interface FilterProps {
  category: string
  onFiltersChange: (filters: Filters) => void
}

export function ProductFilters({ category, onFiltersChange }: FilterProps) {
  const [isOpen, setIsOpen] = useState(false)
  const [filters, setFilters] = useState<Filters>({
    priceRange: [0, 500],
    sizes: [],
    brands: []
  })

  const { sizes, brands } = useMemo(() => {
    const configs = {
      men: { sizes: ["S", "M", "L", "XL", "XXL"], brands: ["StyleHub", "Urban Chic", "Classic Wear", "Modern Fit", "Trendy Co"] },
      women: { sizes: ["XS", "S", "M", "L", "XL"], brands: ["StyleHub", "Urban Chic", "Classic Wear", "Modern Fit", "Trendy Co"] },
      kids: { sizes: ["XS", "S", "M", "L"], brands: ["StyleHub", "Urban Chic", "Classic Wear", "Modern Fit", "Trendy Co", "Fun Kids", "School Style", "Little Princess", "Adventure Kids"] }
    }
    return configs[category as keyof typeof configs] || configs.men
  }, [category])

  useEffect(() => {
    onFiltersChange(filters)
  }, [filters, onFiltersChange])

  const handleSizeChange = (size: string, checked: boolean) => {
    setFilters(prev => ({
      ...prev,
      sizes: checked ? [...prev.sizes, size] : prev.sizes.filter(s => s !== size)
    }))
  }

  const handleBrandChange = (brand: string, checked: boolean) => {
    setFilters(prev => ({
      ...prev,
      brands: checked ? [...prev.brands, brand] : prev.brands.filter(b => b !== brand)
    }))
  }

  const handlePriceChange = (priceRange: number[]) => {
    setFilters(prev => ({ ...prev, priceRange }))
  }

  const clearAllFilters = () => {
    setFilters({ priceRange: [0, 500], sizes: [], brands: [] })
  }

  const clearSpecificFilter = (type: 'sizes' | 'brands', value: string) => {
    setFilters(prev => ({
      ...prev,
      [type]: prev[type].filter((item: string) => item !== value)
    }))
  }

  const activeFiltersCount = filters.sizes.length + filters.brands.length

  return (
    <div className="bg-card border border-border rounded-lg">
      {/* Mobile Filter Toggle */}
      <div className="lg:hidden">
        <Button variant="outline" onClick={() => setIsOpen(!isOpen)} className="w-full justify-between p-4">
          <div className="flex items-center space-x-2">
            <Filter className="w-4 h-4" />
            <span>Filters</span>
            {activeFiltersCount > 0 && <Badge variant="secondary">{activeFiltersCount}</Badge>}
          </div>
          {isOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
        </Button>
      </div>

      {/* Filter Content */}
      <div className={`${isOpen ? "block" : "hidden"} lg:block p-6 space-y-6`}>
        {/* Active Filters & Clear */}
        {activeFiltersCount > 0 && (
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium">Active Filters ({activeFiltersCount})</span>
              <Button variant="ghost" size="sm" onClick={clearAllFilters}>
                <RotateCcw className="w-4 h-4 mr-1" />
                Clear All
              </Button>
            </div>
            
            {/* Active Filter Tags */}
            <div className="flex flex-wrap gap-2">
              {filters.sizes.map(size => (
                <Badge key={size} variant="secondary" className="text-xs">
                  Size: {size}
                  <Button 
                    variant="ghost" 
                    size="sm" 
                    className="ml-1 h-auto p-0 hover:bg-transparent"
                    onClick={() => clearSpecificFilter('sizes', size)}
                  >
                    <X className="w-3 h-3" />
                  </Button>
                </Badge>
              ))}
              {filters.brands.map(brand => (
                <Badge key={brand} variant="secondary" className="text-xs">
                  Brand: {brand}
                  <Button 
                    variant="ghost" 
                    size="sm" 
                    className="ml-1 h-auto p-0 hover:bg-transparent"
                    onClick={() => clearSpecificFilter('brands', brand)}
                  >
                    <X className="w-3 h-3" />
                  </Button>
                </Badge>
              ))}
            </div>
          </div>
        )}

        {/* Price Range */}
        <div className="space-y-3">
          <Label className="text-sm font-medium flex items-center justify-between">
            Price Range
            <span className="text-xs text-muted-foreground font-normal">
              ${filters.priceRange[0]} - ${filters.priceRange[1]}
            </span>
          </Label>
          <div className="px-2">
            <Slider
              value={filters.priceRange}
              onValueChange={handlePriceChange}
              max={500}
              min={0}
              step={5}
              className="w-full"
            />
            <div className="flex justify-between text-xs text-muted-foreground mt-2">
              <span>$0</span>
              <span>$500+</span>
            </div>
          </div>
        </div>

        {/* Sizes */}
        <div className="space-y-3">
          <Label className="text-sm font-medium">Size</Label>
          <div className="grid grid-cols-3 gap-2">
            {sizes.map((size) => (
              <div key={size} className="flex items-center space-x-2">
                <Checkbox
                  id={`size-${size}`}
                  checked={filters.sizes.includes(size)}
                  onCheckedChange={(checked) => handleSizeChange(size, checked as boolean)}
                />
                <Label htmlFor={`size-${size}`} className="text-sm cursor-pointer">
                  {size}
                </Label>
              </div>
            ))}
          </div>
        </div>



        {/* Brands */}
        <div className="space-y-3">
          <Label className="text-sm font-medium flex items-center justify-between">
            Brand
            {filters.brands.length > 0 && (
              <span className="text-xs text-muted-foreground font-normal">
                {filters.brands.length} selected
              </span>
            )}
          </Label>
          <div className="space-y-2 max-h-48 overflow-y-auto">
            {brands.map((brand) => (
              <div key={brand} className="flex items-center space-x-2 hover:bg-muted/50 p-1 rounded transition-colors">
                <Checkbox
                  id={`brand-${brand}`}
                  checked={filters.brands.includes(brand)}
                  onCheckedChange={(checked) => handleBrandChange(brand, checked as boolean)}
                />
                <Label htmlFor={`brand-${brand}`} className="text-sm cursor-pointer flex-1">
                  {brand}
                </Label>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
