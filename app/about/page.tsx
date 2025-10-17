import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/Footer"

export default function AboutPage() {
  return (
    <>
      <Navbar />
      <div className="min-h-screen bg-gray-50 py-12">
        <div className="max-w-4xl mx-auto px-4">
          <h1 className="text-4xl font-bold mb-8">About Us</h1>
          <div className="bg-white rounded-lg shadow-md p-8 space-y-6">
            <p className="text-gray-700 leading-relaxed">
              Welcome to FashionHub, your premier destination for the latest trends in fashion. We are dedicated to bringing you high-quality clothing for men, women, and kids.
            </p>
            <p className="text-gray-700 leading-relaxed">
              Our mission is to provide stylish, comfortable, and affordable fashion that makes you look and feel your best. With a carefully curated collection, we ensure that every piece meets our high standards of quality and design.
            </p>
            <p className="text-gray-700 leading-relaxed">
              Thank you for choosing FashionHub. We're committed to delivering an exceptional shopping experience.
            </p>
          </div>
        </div>
      </div>
      <Footer />
    </>
  )
}
