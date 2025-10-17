"use client"

import { useState, useEffect, useRef } from "react"
import { Star, Quote, ChevronLeft, ChevronRight, Play, Pause, Users, ThumbsUp, Headphones } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"

const customerReviews = [
  {
    id: 1,
    name: "Priya Sharma",
    rating: 5,
    comment: "Amazing quality and fast delivery! The dress fits perfectly and looks exactly like the picture.",
    product: "Elegant Summer Dress",
    date: "2024-01-15",
    avatar: "/placeholder-user.jpg",
    verified: true
  },
  {
    id: 2,
    name: "Rahul Kumar",
    rating: 5,
    comment: "Great collection for men. The shirt quality is excellent and the price is very reasonable.",
    product: "Classic White Shirt",
    date: "2024-01-12",
    avatar: "/placeholder-user.jpg",
    verified: true
  },
  {
    id: 3,
    name: "Anita Patel",
    rating: 4,
    comment: "Love the variety of products. Customer service is also very helpful and responsive.",
    product: "Casual Denim Jacket",
    date: "2024-01-10",
    avatar: "/placeholder-user.jpg",
    verified: true
  },
  {
    id: 4,
    name: "Vikash Singh",
    rating: 5,
    comment: "Best online fashion store! Quick delivery and excellent packaging. Highly recommended!",
    product: "Premium Wool Sweater",
    date: "2024-01-08",
    avatar: "/placeholder-user.jpg",
    verified: true
  },
  {
    id: 5,
    name: "Meera Joshi",
    rating: 5,
    comment: "Beautiful collection for women. The fabric quality is outstanding and fits perfectly.",
    product: "Floral Print Blouse",
    date: "2024-01-05",
    avatar: "/placeholder-user.jpg",
    verified: true
  },
  {
    id: 6,
    name: "Arjun Reddy",
    rating: 4,
    comment: "Good quality products at affordable prices. Will definitely shop again!",
    product: "Cotton T-Shirt",
    date: "2024-01-03",
    avatar: "/placeholder-user.jpg",
    verified: true
  }
]

export function CustomerReviews() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isAutoPlaying, setIsAutoPlaying] = useState(true)
  const [scrollPosition, setScrollPosition] = useState(0)
  const scrollContainerRef = useRef<HTMLDivElement>(null)
  const animationRef = useRef<number>()

  // Duplicate reviews for infinite scroll
  const duplicatedReviews = [...customerReviews, ...customerReviews, ...customerReviews]

  useEffect(() => {
    if (!isAutoPlaying) return

    const startAnimation = () => {
      const animate = () => {
        setScrollPosition(prev => {
          const newPosition = prev + 0.5 // Smooth scroll speed
          const reviewWidth = 320 // Approximate width of each review card
          const maxScroll = reviewWidth * customerReviews.length
          
          // Reset position when we've scrolled through one set of reviews
          if (newPosition >= maxScroll) {
            return 0
          }
          return newPosition
        })
        animationRef.current = requestAnimationFrame(animate)
      }
      animationRef.current = requestAnimationFrame(animate)
    }

    startAnimation()

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current)
      }
    }
  }, [isAutoPlaying])

  // Fallback discrete scroll for manual navigation
  useEffect(() => {
    if (isAutoPlaying) return

    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % customerReviews.length)
    }, 4000)

    return () => clearInterval(interval)
  }, [isAutoPlaying])

  const toggleAutoPlay = () => {
    setIsAutoPlaying(!isAutoPlaying)
  }

  const nextReview = () => {
    setCurrentIndex((prev) => (prev + 1) % customerReviews.length)
    setIsAutoPlaying(false)
    setTimeout(() => setIsAutoPlaying(true), 3000) // Resume auto-play after 3 seconds
  }

  const prevReview = () => {
    setCurrentIndex((prev) => (prev - 1 + customerReviews.length) % customerReviews.length)
    setIsAutoPlaying(false)
    setTimeout(() => setIsAutoPlaying(true), 3000) // Resume auto-play after 3 seconds
  }

  const getVisibleReviews = () => {
    const reviews = []
    for (let i = 0; i < 3; i++) {
      const index = (currentIndex + i) % customerReviews.length
      reviews.push(customerReviews[index])
    }
    return reviews
  }

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        className={`w-4 h-4 ${
          i < rating ? "fill-yellow-400 text-yellow-400" : "text-gray-300"
        }`}
      />
    ))
  }

  return (
    <section className="py-20 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold text-foreground mb-4">
            What Our Customers Say
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Real reviews from our satisfied customers across India
          </p>
        </div>

        <div className="relative">
          {/* Control Buttons */}
          <div className="flex justify-center mb-6 space-x-4">
            <Button
              variant="outline"
              size="sm"
              onClick={toggleAutoPlay}
              className="bg-background/80 backdrop-blur-sm"
            >
              {isAutoPlaying ? <Pause className="w-4 h-4 mr-2" /> : <Play className="w-4 h-4 mr-2" />}
              {isAutoPlaying ? 'Pause' : 'Play'}
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={prevReview}
              className="bg-background/80 backdrop-blur-sm"
            >
              <ChevronLeft className="w-4 h-4 mr-2" />
              Previous
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={nextReview}
              className="bg-background/80 backdrop-blur-sm"
            >
              Next
              <ChevronRight className="w-4 h-4 ml-2" />
            </Button>
          </div>

          {/* Continuous Scroll Container */}
          <div className="overflow-hidden">
            <div 
              ref={scrollContainerRef}
              className="flex transition-transform duration-100 ease-linear"
              style={{
                transform: isAutoPlaying 
                  ? `translateX(-${scrollPosition}px)` 
                  : `translateX(-${currentIndex * 320}px)`,
                width: `${duplicatedReviews.length * 320}px`
              }}
            >
              {duplicatedReviews.map((review, index) => (
                <div
                  key={`${review.id}-${index}`}
                  className="flex-shrink-0 w-80 mx-3 bg-card rounded-2xl p-6 shadow-sm hover:shadow-md transition-all duration-300 border border-border"
                >
                  <div className="flex items-center mb-4">
                    <Avatar className="w-12 h-12 mr-4">
                      <AvatarImage src={review.avatar} alt={review.name} />
                      <AvatarFallback>{review.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                    </Avatar>
                    <div>
                      <h4 className="font-semibold text-foreground">{review.name}</h4>
                      <div className="flex items-center space-x-1">
                        {renderStars(review.rating)}
                      </div>
                    </div>
                  </div>

                  <div className="relative mb-4">
                    <Quote className="absolute -top-2 -left-2 w-8 h-8 text-primary/20" />
                    <p className="text-muted-foreground leading-relaxed pl-6">
                      {review.comment}
                    </p>
                  </div>

                  <div className="flex items-center justify-between text-sm">
                    <span className="text-primary font-medium">{review.product}</span>
                    <div className="flex items-center space-x-2">
                      {review.verified && (
                        <span className="text-green-600 text-xs bg-green-100 px-2 py-1 rounded-full">
                          Verified Purchase
                        </span>
                      )}
                      <span className="text-muted-foreground">
                        {new Date(review.date).toLocaleDateString('en-IN')}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Dots Indicator */}
          <div className="flex justify-center mt-8 space-x-2">
            {customerReviews.map((_, index) => (
              <button
                key={index}
                className={`w-2 h-2 rounded-full transition-colors ${
                  index === currentIndex ? "bg-primary" : "bg-muted-foreground/30"
                }`}
                onClick={() => {
                  setCurrentIndex(index)
                  setIsAutoPlaying(false)
                }}
              />
            ))}
          </div>
        </div>


      </div>
    </section>
  )
}