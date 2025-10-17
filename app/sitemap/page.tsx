import Link from "next/link"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/Footer"

export default function SitemapPage() {
  return (
    <>
      <Navbar />
      <div className="min-h-screen bg-gray-50 py-12">
        <div className="max-w-4xl mx-auto px-4">
          <h1 className="text-4xl font-bold mb-8">Site Map</h1>
          <div className="bg-white rounded-lg shadow-md p-8">
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <h2 className="text-xl font-semibold mb-4">Shop</h2>
                <ul className="space-y-2">
                  <li><Link href="/products" className="text-blue-600 hover:underline">All Products</Link></li>
                  <li><Link href="/men" className="text-blue-600 hover:underline">Men</Link></li>
                  <li><Link href="/women" className="text-blue-600 hover:underline">Women</Link></li>
                  <li><Link href="/kids" className="text-blue-600 hover:underline">Kids</Link></li>
                </ul>
              </div>
              <div>
                <h2 className="text-xl font-semibold mb-4">Information</h2>
                <ul className="space-y-2">
                  <li><Link href="/about" className="text-blue-600 hover:underline">About Us</Link></li>
                  <li><Link href="/contact" className="text-blue-600 hover:underline">Contact</Link></li>
                  <li><Link href="/delivery" className="text-blue-600 hover:underline">Delivery Information</Link></li>
                  <li><Link href="/privacy" className="text-blue-600 hover:underline">Privacy Policy</Link></li>
                  <li><Link href="/terms" className="text-blue-600 hover:underline">Terms & Conditions</Link></li>
                  <li><Link href="/refund" className="text-blue-600 hover:underline">Return and Refund Policy</Link></li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </>
  )
}
