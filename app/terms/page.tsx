import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/Footer"

export default function TermsPage() {
  return (
    <>
      <Navbar />
      <div className="min-h-screen bg-gray-50 py-12">
        <div className="max-w-4xl mx-auto px-4">
          <h1 className="text-4xl font-bold mb-8">Terms & Conditions</h1>
          <div className="bg-white rounded-lg shadow-md p-8 space-y-6">
            <div>
              <h2 className="text-2xl font-semibold mb-3">Acceptance of Terms</h2>
              <p className="text-gray-700">By accessing and using this website, you accept and agree to be bound by these terms and conditions.</p>
            </div>
            <div>
              <h2 className="text-2xl font-semibold mb-3">Use of Website</h2>
              <p className="text-gray-700">You agree to use this website only for lawful purposes and in a way that does not infringe the rights of others.</p>
            </div>
            <div>
              <h2 className="text-2xl font-semibold mb-3">Product Information</h2>
              <p className="text-gray-700">We strive to provide accurate product information, but we do not warrant that product descriptions are error-free.</p>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </>
  )
}
