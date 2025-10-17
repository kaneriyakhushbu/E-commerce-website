"use client"

import { useState, useEffect, useMemo } from "react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Slider } from "@/components/ui/slider"
import { Checkbox } from "@/components/ui/checkbox"
import { Label } from "@/components/ui/label"
import { Filter, X, ChevronDown, ChevronUp, RotateCcw } from "lucide-react"

interface FilterProps {
  category: string
  onFiltersChange: (filters: any) => void
}

export function ProductFilters({ category, onFiltersChange }: FilterProps) {
  const [isOpen, setIsOpen] = useState(false)
  const [priceRange, setPriceRange] = useState([0, 500])
  const [selectedSizes, setSelectedSizes] = useState<string[]>([])

  const [selectedBrands, setSelectedBrands] = useState<string[]>([])

  // Category-specific configurations
  const categoryConfig = useMemo(() => {
    const configs = {
      men: {
        sizes: ["S", "M", "L", "XL", "XXL"],
        colors: [
          { name: "Black", value: "black", color: "#000000" },
          { name: "White", value: "white", color: "#FFFFFF" },
          { name: "Navy", value: "navy", color: "#1e3a8a" },
          { name: "Gray", value: "gray", color: "#6b7280" },
          { name: "Blue", value: "blue", color: "#2563eb" },
          { name: "Brown", value: "brown", color: "#92400e" },
          { name: "Charcoal", value: "charcoal", color: "#374151" },
          { name: "Light Blue", value: "light-blue", color: "#60a5fa" },
        ],
        brands: ["StyleHub", "Urban Chic", "Classic Wear", "Modern Fit", "Trendy Co"]
      },
      women: {
        sizes: ["XS", "S", "M", "L", "XL"],
        colors: [
          { name: "Black", value: "black", color: "#000000" },
          { name: "White", value: "white", color: "#FFFFFF" },
          { name: "Navy", value: "navy", color: "#1e3a8a" },
          { name: "Gray", value: "gray", color: "#6b7280" },
          { name: "Pink", value: "pink", color: "#ec4899" },
          { name: "Blue", value: "blue", color: "#2563eb" },
          { name: "Cream", value: "cream", color: "#fef3c7" },
          { name: "Floral", value: "floral", color: "#f3e8ff" },
          { name: "Tan", value: "tan", color: "#d2b48c" },
        ],
        brands: ["StyleHub", "Urban Chic", "Classic Wear", "Modern Fit", "Trendy Co"]
      },
      kids: {
        sizes: ["XS", "S", "M", "L"],
        colors: [
          { name: "Red", value: "red", color: "#dc2626" },
          { name: "Blue", value: "blue", color: "#2563eb" },
          { name: "Green", value: "green", color: "#16a34a" },
          { name: "Pink", value: "pink", color: "#ec4899" },
          { name: "Yellow", value: "yellow", color: "#eab308" },
          { name: "Purple", value: "purple", color: "#9333ea" },
          { name: "White", value: "white", color: "#FFFFFF" },
          { name: "Black", value: "black", color: "#000000" },
          { name: "Navy", value: "navy", color: "#1e3a8a" },
          { name: "Light Blue", value: "light-blue", color: "#60a5fa" },
          { name: "Dark Blue", value: "dark-blue", color: "#1e40af" },
          { name: "Khaki", value: "khaki", color: "#a3a3a3" },
        ],
        brands: ["StyleHub", "Urban Chic", "Classic Wear", "Modern Fit", "Trendy Co", "Fun Kids", "School Style", "Little Princess", "Adventure Kids"]
      }
    }
    return configs[category as keyof typeof configs] || configs.men
  }, [category])

  const { sizes, colors, brands } = categoryConfig

  // Update filters whenever any filter changes
  useEffect(() => {
    const filters = {
      priceRange,
      sizes: selectedSizes,

      brands: selectedBrands,
    }
    onFiltersChange(filters)
  }, [priceRange, selectedSizes, selectedBrands])

  const handleSizeChange = (size: string, checked: boolean) => {
    setSelectedSizes(prev => 
      checked ? [...prev, size] : prev.filter(s => s !== size)
    )
  }



  const handleBrandChange = (brand: string, checked: boolean) => {
    setSelectedBrands(prev => 
      checked ? [...prev, brand] : prev.filter(b => b !== brand)
    )
  }

  const handlePriceChange = (value: number[]) => {
    setPriceRange(value)
  }

  const clearAllFilters = () => {
    setPriceRange([0, 500])
    setSelectedSizes([])

    setSelectedBrands([])
  }

  const clearSpecificFilter = (type: 'sizes' | 'brands', value: string) => {
    switch (type) {
      case 'sizes':
        setSelectedSizes(prev => prev.filter(s => s !== value))
        break
      case 'brands':
        setSelectedBrands(prev => prev.filter(b => b !== value))
        break
    }
  }

  const activeFiltersCount = selectedSizes.length + selectedBrands.length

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
              {selectedSizes.map(size => (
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

              {selectedBrands.map(brand => (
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
              ${priceRange[0]} - ${priceRange[1]}
            </span>
          </Label>
          <div className="px-2">
            <Slider
              value={priceRange}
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
                  checked={selectedSizes.includes(size)}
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
            {selectedBrands.length > 0 && (
              <span className="text-xs text-muted-foreground font-normal">
                {selectedBrands.length} selected
              </span>
            )}
          </Label>
          <div className="space-y-2 max-h-48 overflow-y-auto">
            {brands.map((brand) => (
              <div key={brand} className="flex items-center space-x-2 hover:bg-muted/50 p-1 rounded transition-colors">
                <Checkbox
                  id={`brand-${brand}`}
                  checked={selectedBrands.includes(brand)}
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
