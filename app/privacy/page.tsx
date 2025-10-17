import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/Footer"

export default function PrivacyPage() {
  return (
    <>
      <Navbar />
      <div className="min-h-screen bg-gray-50 py-12">
        <div className="max-w-4xl mx-auto px-4">
          <h1 className="text-4xl font-bold mb-8">Privacy Policy</h1>
          <div className="bg-white rounded-lg shadow-md p-8 space-y-6">
            <div>
              <h2 className="text-2xl font-semibold mb-3">Information Collection</h2>
              <p className="text-gray-700">We collect information you provide directly to us when you create an account, make a purchase, or contact us.</p>
            </div>
            <div>
              <h2 className="text-2xl font-semibold mb-3">Use of Information</h2>
              <p className="text-gray-700">We use your information to process orders, improve our services, and communicate with you about your purchases.</p>
            </div>
            <div>
              <h2 className="text-2xl font-semibold mb-3">Data Security</h2>
              <p className="text-gray-700">We implement appropriate security measures to protect your personal information.</p>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </>
  )
}
