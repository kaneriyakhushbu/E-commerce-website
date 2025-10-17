"use client"

import { useState, useEffect, useMemo } from "react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Slider } from "@/components/ui/slider"
import { Checkbox } from "@/components/ui/checkbox"
import { Label } from "@/components/ui/label"
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet"
import { Filter, X, RotateCcw, SlidersHorizontal } from "lucide-react"
import { motion, AnimatePresence } from "framer-motion"

export interface FilterState {
  priceRange: number[]
  sizes: string[]
  brands: string[]
  colors: string[]
}

interface FilterSidebarProps {
  category: string
  onFiltersChange: (filters: FilterState) => void
  className?: string
}

export function FilterSidebar({ category, onFiltersChange, className = "" }: FilterSidebarProps) {
  const [filters, setFilters] = useState<FilterState>({
    priceRange: [0, 10000],
    sizes: [],
    brands: [],
    colors: []
  })

  const { sizes, brands, colors } = useMemo(() => {
    const configs = {
      men: { 
        sizes: ["S", "M", "L", "XL", "XXL"], 
        brands: ["Nike", "Adidas", "Zara", "H&M", "Uniqlo", "Levi's"],
        colors: ["Black", "White", "Navy", "Gray", "Brown", "Blue"]
      },
      women: { 
        sizes: ["XS", "S", "M", "L", "XL"], 
        brands: ["Zara", "H&M", "Forever 21", "Mango", "Nike", "Adidas"],
        colors: ["Black", "White", "Red", "Pink", "Blue", "Gold", "Silver"]
      },
      kids: { 
        sizes: ["2-3Y", "4-5Y", "6-7Y", "8-9Y", "10-11Y", "12-13Y"], 
        brands: ["Nike", "Adidas", "Gap Kids", "H&M Kids", "Zara Kids"],
        colors: ["Red", "Blue", "Pink", "Yellow", "Green", "Purple", "Orange"]
      }
    }
    return configs[category as keyof typeof configs] || configs.men
  }, [category])

  useEffect(() => {
    onFiltersChange(filters)
  }, [filters, onFiltersChange])

  const handleFilterChange = (type: keyof FilterState, value: string, checked: boolean) => {
    setFilters(prev => ({
      ...prev,
      [type]: checked 
        ? [...(prev[type] as string[]), value]
        : (prev[type] as string[]).filter(item => item !== value)
    }))
  }

  const handlePriceChange = (priceRange: number[]) => {
    setFilters(prev => ({ ...prev, priceRange }))
  }

  const clearAllFilters = () => {
    setFilters({ priceRange: [0, 10000], sizes: [], brands: [], colors: [] })
  }

  const clearSpecificFilter = (type: keyof FilterState, value: string) => {
    setFilters(prev => ({
      ...prev,
      [type]: (prev[type] as string[]).filter(item => item !== value)
    }))
  }

  const activeFiltersCount = filters.sizes.length + filters.brands.length + filters.colors.length

  const FilterContent = () => (
    <div className="space-y-6">
      {/* Active Filters */}
      <AnimatePresence>
        {activeFiltersCount > 0 && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="space-y-3"
          >
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium">Active Filters ({activeFiltersCount})</span>
              <Button variant="ghost" size="sm" onClick={clearAllFilters} className="h-8 px-2">
                <RotateCcw className="w-3 h-3 mr-1" />
                Clear All
              </Button>
            </div>
            
            <div className="flex flex-wrap gap-2">
              {filters.sizes.map(size => (
                <Badge key={size} variant="secondary" className="text-xs bg-amber-100 text-amber-800">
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
                <Badge key={brand} variant="secondary" className="text-xs bg-blue-100 text-blue-800">
                  {brand}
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
              {filters.colors.map(color => (
                <Badge key={color} variant="secondary" className="text-xs bg-green-100 text-green-800">
                  {color}
                  <Button 
                    variant="ghost" 
                    size="sm" 
                    className="ml-1 h-auto p-0 hover:bg-transparent"
                    onClick={() => clearSpecificFilter('colors', color)}
                  >
                    <X className="w-3 h-3" />
                  </Button>
                </Badge>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Price Range */}
      <div className="space-y-4">
        <Label className="text-sm font-medium flex items-center justify-between">
          Price Range
          <span className="text-xs text-muted-foreground font-normal">
            ₹{filters.priceRange[0]} - ₹{filters.priceRange[1]}
          </span>
        </Label>
        <div className="px-2">
          <Slider
            value={filters.priceRange}
            onValueChange={handlePriceChange}
            max={10000}
            min={0}
            step={100}
            className="w-full"
          />
          <div className="flex justify-between text-xs text-muted-foreground mt-2">
            <span>₹0</span>
            <span>₹10,000+</span>
          </div>
        </div>
      </div>

      {/* Sizes */}
      <div className="space-y-3">
        <Label className="text-sm font-medium">Size</Label>
        <div className="grid grid-cols-3 gap-2">
          {sizes.map((size) => (
            <motion.div 
              key={size} 
              className="flex items-center space-x-2"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <Checkbox
                id={`size-${size}`}
                checked={filters.sizes.includes(size)}
                onCheckedChange={(checked) => handleFilterChange('sizes', size, checked as boolean)}
                className="data-[state=checked]:bg-amber-600 data-[state=checked]:border-amber-600"
              />
              <Label htmlFor={`size-${size}`} className="text-sm cursor-pointer">
                {size}
              </Label>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Colors */}
      <div className="space-y-3">
        <Label className="text-sm font-medium">Color</Label>
        <div className="grid grid-cols-2 gap-2">
          {colors.map((color) => (
            <motion.div 
              key={color} 
              className="flex items-center space-x-2"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <Checkbox
                id={`color-${color}`}
                checked={filters.colors.includes(color)}
                onCheckedChange={(checked) => handleFilterChange('colors', color, checked as boolean)}
                className="data-[state=checked]:bg-amber-600 data-[state=checked]:border-amber-600"
              />
              <Label htmlFor={`color-${color}`} className="text-sm cursor-pointer flex items-center">
                <div 
                  className="w-3 h-3 rounded-full mr-2 border border-gray-300"
                  style={{ backgroundColor: color.toLowerCase() === 'gold' ? '#D4AF37' : color.toLowerCase() === 'silver' ? '#C0C0C0' : color.toLowerCase() }}
                />
                {color}
              </Label>
            </motion.div>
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
            <motion.div 
              key={brand} 
              className="flex items-center space-x-2 hover:bg-muted/50 p-1 rounded transition-colors"
              whileHover={{ scale: 1.01 }}
              whileTap={{ scale: 0.99 }}
            >
              <Checkbox
                id={`brand-${brand}`}
                checked={filters.brands.includes(brand)}
                onCheckedChange={(checked) => handleFilterChange('brands', brand, checked as boolean)}
                className="data-[state=checked]:bg-amber-600 data-[state=checked]:border-amber-600"
              />
              <Label htmlFor={`brand-${brand}`} className="text-sm cursor-pointer flex-1">
                {brand}
              </Label>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  )

  return (
    <>
      {/* Desktop Sidebar */}
      <div className={`hidden lg:block bg-white/80 backdrop-blur-sm rounded-2xl border border-amber-200/30 shadow-sm p-6 ${className}`}>
        <div className="flex items-center space-x-2 mb-6">
          <SlidersHorizontal className="w-5 h-5 text-amber-600" />
          <h2 className="text-lg font-semibold text-amber-900">Filters</h2>
        </div>
        <FilterContent />
      </div>

      {/* Mobile Filter Sheet */}
      <div className="lg:hidden">
        <Sheet>
          <SheetTrigger asChild>
            <Button variant="outline" className="w-full justify-between border-amber-200 hover:bg-amber-50">
              <div className="flex items-center space-x-2">
                <Filter className="w-4 h-4" />
                <span>Filters</span>
                {activeFiltersCount > 0 && (
                  <Badge variant="secondary" className="bg-amber-100 text-amber-800">
                    {activeFiltersCount}
                  </Badge>
                )}
              </div>
            </Button>
          </SheetTrigger>
          <SheetContent side="left" className="w-80">
            <SheetHeader>
              <SheetTitle className="flex items-center space-x-2">
                <SlidersHorizontal className="w-5 h-5 text-amber-600" />
                <span>Filters</span>
              </SheetTitle>
            </SheetHeader>
            <div className="mt-6">
              <FilterContent />
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </>
  )
}