import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/Footer"

export default function ReturnsPage() {
  return (
    <>
      <Navbar />
      <div className="min-h-screen bg-gray-50 py-12">
        <div className="max-w-4xl mx-auto px-4">
          <h1 className="text-4xl font-bold mb-8">Returns</h1>
          <div className="bg-white rounded-lg shadow-md p-8 space-y-6">
            <div>
              <h2 className="text-2xl font-semibold mb-3">How to Return</h2>
              <p className="text-gray-700">Contact our customer service team to initiate a return. We'll provide you with a return shipping label.</p>
            </div>
            <div>
              <h2 className="text-2xl font-semibold mb-3">Return Shipping</h2>
              <p className="text-gray-700">Return shipping is free for defective or incorrect items. For other returns, shipping charges may apply.</p>
            </div>
            <div>
              <h2 className="text-2xl font-semibold mb-3">Exchange Policy</h2>
              <p className="text-gray-700">We offer free exchanges for size or color within 7 days of delivery.</p>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </>
  )
}
