import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/Footer"

export default function RefundPage() {
  return (
    <>
      <Navbar />
      <div className="min-h-screen bg-gray-50 py-12">
        <div className="max-w-4xl mx-auto px-4">
          <h1 className="text-4xl font-bold mb-8">Return and Refund Policy</h1>
          <div className="bg-white rounded-lg shadow-md p-8 space-y-6">
            <div>
              <h2 className="text-2xl font-semibold mb-3">Return Period</h2>
              <p className="text-gray-700">You may return items within 7 days of delivery for a full refund or exchange.</p>
            </div>
            <div>
              <h2 className="text-2xl font-semibold mb-3">Return Conditions</h2>
              <p className="text-gray-700">Items must be unused, unwashed, and in original packaging with all tags attached.</p>
            </div>
            <div>
              <h2 className="text-2xl font-semibold mb-3">Refund Process</h2>
              <p className="text-gray-700">Refunds will be processed within 7-10 business days after we receive the returned item.</p>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </>
  )
}
