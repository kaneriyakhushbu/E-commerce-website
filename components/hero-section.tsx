"use client"

import { useState, useEffect, useMemo, useCallback } from "react"
import { ArrowRight, ChevronLeft, ChevronRight, Sparkles } from "lucide-react"
import Link from "next/link"
import { Button } from "@/components/ui/button"

const BANNERS = [
  {
    id: 'men',
    title: 'Men\'s Collection',
    subtitle: 'defines you',
    description: 'Discover premium men\'s fashion with the perfect blend of style, comfort, and quality. From casual wear to formal attire.',
    image: 'https://minion-vinovatheme.myshopify.com/cdn/shop/files/img-10_274012ed-9ab0-4bae-b282-8e13a7e57fad_1200x.jpg?v=1699862843',
    link: '/men',
    badge: 'New Arrivals 2025'
  },
  {
    id: 'women',
    title: 'Women\'s Collection',
    subtitle: 'empowers you',
    description: 'Elegant and trendy women\'s fashion that celebrates your unique style. From everyday essentials to statement pieces.',
    image: '/modern-fashion-model-wearing-stylish-clothing-in-m.jpg',
    link: '/women',
    badge: 'Trending Now'
  },
  {
    id: 'kids',
    title: 'Kids Collection',
    subtitle: 'grows with you',
    description: 'Comfortable and playful kids fashion designed for active lifestyles. Quality clothing that keeps up with their adventures.',
    image: 'https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?w=600&h=600&fit=crop&crop=face',
    link: '/kids',
    badge: 'Fun & Comfort'
  }
]

export function HeroSection() {
  const [currentSlide, setCurrentSlide] = useState(0)

  const nextSlide = useCallback(() => setCurrentSlide(prev => (prev + 1) % BANNERS.length), [])
  const prevSlide = useCallback(() => setCurrentSlide(prev => prev === 0 ? BANNERS.length - 1 : prev - 1), [])
  
  const currentBanner = useMemo(() => BANNERS[currentSlide], [currentSlide])

  useEffect(() => {
    const interval = setInterval(nextSlide, 5000)
    return () => clearInterval(interval)
  }, [nextSlide])

  return (
    <section className="relative min-h-[80vh] overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-20 left-20 w-32 h-32 border border-primary rounded-full"></div>
        <div className="absolute top-40 right-32 w-24 h-24 border border-primary rounded-full"></div>
        <div className="absolute bottom-32 left-1/3 w-16 h-16 border border-primary rounded-full"></div>
      </div>

      {/* Navigation Arrows */}
      <button
        onClick={prevSlide}
        className="absolute left-4 top-1/2 -translate-y-1/2 z-10 bg-card/80 backdrop-blur-sm p-3 rounded-full shadow-lg border border-border hover:bg-card transition-all duration-200 hover:scale-110"
      >
        <ChevronLeft className="w-5 h-5 text-foreground" />
      </button>
      <button
        onClick={nextSlide}
        className="absolute right-4 top-1/2 -translate-y-1/2 z-10 bg-card/80 backdrop-blur-sm p-3 rounded-full shadow-lg border border-border hover:bg-card transition-all duration-200 hover:scale-110"
      >
        <ChevronRight className="w-5 h-5 text-foreground" />
      </button>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 overflow-hidden">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-8">
            <div key={currentBanner.id}>
              <div className="inline-flex items-center space-x-2 bg-accent/50 px-4 py-2 rounded-full">
                <Sparkles className="w-4 h-4 text-primary" />
                <span className="text-sm font-medium text-muted-foreground">{currentBanner.badge}</span>
              </div>

              <h1 className="text-5xl lg:text-7xl font-bold text-foreground leading-tight text-balance">
                {currentBanner.title}
                <span className="block text-primary">{currentBanner.subtitle}</span>
              </h1>

              <p className="text-xl text-muted-foreground leading-relaxed text-pretty max-w-lg">
                {currentBanner.description}
              </p>

              <div className="flex flex-col sm:flex-row gap-4">
                <Link href={currentBanner.link}>
                  <Button size="lg" className="group">
                    Shop Collection
                    <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </Link>
          </div>

              <div className="flex items-center space-x-8 pt-8">
                <div>
                  <div className="text-2xl font-bold text-foreground">10K+</div>
                  <div className="text-sm text-muted-foreground">Happy Customers</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-foreground">500+</div>
                  <div className="text-sm text-muted-foreground">Products</div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Content - Hero Image */}
          <div className="relative">
            <div className="relative overflow-hidden rounded-2xl">
              <img
                src={currentBanner.image}
                alt={`${currentBanner.title} Model`}
                className="w-full h-[600px] object-cover shadow-2xl transition-opacity duration-500"
              />

              {/* Floating Cards */}
              <div className="absolute -top-4 -left-4 bg-card p-4 rounded-xl shadow-lg border border-border hover-lift z-10">
                <div className="text-sm font-medium text-foreground">Free Shipping</div>
                <div className="text-xs text-muted-foreground">On orders over $100</div>
              </div>

              <div className="absolute -bottom-4 -right-4 bg-card p-4 rounded-xl shadow-lg border border-border hover-lift z-10">
                <div className="text-sm font-medium text-foreground">30-Day Returns</div>
                <div className="text-xs text-muted-foreground">Hassle-free returns</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Slide Indicators */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex space-x-2">
        {BANNERS.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`w-3 h-3 rounded-full transition-all duration-300 ${
              index === currentSlide
                ? 'bg-primary scale-125'
                : 'bg-muted-foreground/30 hover:bg-muted-foreground/50'
            }`}
          />
        ))}
      </div>
    </section>
  )
}