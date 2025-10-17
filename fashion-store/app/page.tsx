import { PageWrapper } from "@/components/page-wrapper"
import { Navbar } from "@/components/navbar"
import { HeroSection } from "@/components/hero-section"
import { FeaturedCategories } from "@/components/featured-categories"
import { TrendingProducts } from "@/components/trending-products"
import { AllProducts } from "@/components/all-products"
import { Footer } from "@/components/footer"

export default function HomePage() {
  return (
    <PageWrapper>
      <main className="min-h-screen">
        <Navbar />
        <HeroSection />
        <FeaturedCategories />
        <TrendingProducts />
        <AllProducts />
        <Footer />
      </main>
    </PageWrapper>
  )
}
