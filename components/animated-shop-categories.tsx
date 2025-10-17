"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"

const categories = [
  {
    title: "Men's Collection",
    description: "Sophisticated styles for the modern man",
    image: "/mens-fashion-clothing-collection-modern-style.jpg",
    href: "/men",
    color: "from-blue-50 to-indigo-50",
  },
  {
    title: "Women's Collection",
    description: "Elegant and trendy pieces for every occasion",
    image: "/womens-fashion-clothing-collection-elegant-style.jpg",
    href: "/women",
    color: "from-pink-50 to-rose-50",
  },
  {
    title: "Kids' Collection",
    description: "Comfortable and playful styles for little ones",
    image: "/kids-fashion-clothing-collection-colorful-playful.jpg",
    href: "/kids",
    color: "from-green-50 to-emerald-50",
  },
]

export function AnimatedShopCategories() {
  return (
    <section className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 animate-fade-in-up">
          <h2 className="text-4xl lg:text-5xl font-bold text-foreground mb-4 text-balance">Shop by Category</h2>
          <p className="text-xl text-muted-foreground text-pretty max-w-2xl mx-auto">
            Explore our curated collections designed for every style and occasion
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {categories.map((category, index) => (
            <div
              key={category.title}
              className={`group relative overflow-hidden rounded-2xl bg-gradient-to-br ${category.color} hover-lift animate-fade-in-up`}
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="aspect-[3/4] relative">
                <img
                  src={category.image || "/placeholder.svg"}
                  alt={category.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

                <div className="absolute bottom-6 left-6 right-6">
                  <h3 className="text-2xl font-bold text-white mb-2 text-balance">{category.title}</h3>
                  <p className="text-white/90 mb-4 text-pretty">{category.description}</p>
                  <Button asChild variant="secondary" className="group/btn">
                    <Link href={category.href}>
                      Shop Now
                      <ArrowRight className="ml-2 w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                    </Link>
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}