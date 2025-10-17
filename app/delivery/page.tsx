import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/Footer"

export default function DeliveryPage() {
  return (
    <>
      <Navbar />
      <div className="min-h-screen bg-gray-50 py-12">
        <div className="max-w-4xl mx-auto px-4">
          <h1 className="text-4xl font-bold mb-8">Delivery Information</h1>
          <div className="bg-white rounded-lg shadow-md p-8 space-y-6">
            <div>
              <h2 className="text-2xl font-semibold mb-3">Shipping Methods</h2>
              <p className="text-gray-700">We offer standard and express shipping options to meet your needs.</p>
            </div>
            <div>
              <h2 className="text-2xl font-semibold mb-3">Delivery Time</h2>
              <p className="text-gray-700">Standard delivery: 5-7 business days</p>
              <p className="text-gray-700">Express delivery: 2-3 business days</p>
            </div>
            <div>
              <h2 className="text-2xl font-semibold mb-3">Shipping Charges</h2>
              <p className="text-gray-700">Free shipping on orders above ₹999. Standard charges apply for orders below ₹999.</p>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </>
  )
}
