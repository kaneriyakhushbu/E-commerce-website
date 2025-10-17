"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { X, Send } from "lucide-react"

interface BillData {
  billId: string
  customerName: string
  phone: string
  email: string
  items: Array<{
    name: string
    quantity: number
    price: number
  }>
  total: number
  date: string
}

interface BillPopupProps {
  billData: BillData
  onClose: () => void
  onSend: () => void
}

export function BillPopup({ billData, onClose, onSend }: BillPopupProps) {
  const [isSending, setIsSending] = useState(false)

  const handleSend = async () => {
    setIsSending(true)
    await onSend()
    setIsSending(false)
  }

  return (
    <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-lg max-w-md w-full shadow-2xl">
        <div className="p-6">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-xl font-bold text-gray-900">Send Bill</h3>
            <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
              <X className="w-5 h-5" />
            </button>
          </div>
          
          <p className="text-gray-600 mb-6">
            Do you want to send this bill to your registered mobile number?
          </p>

          <div className="bg-gray-50 rounded-lg p-4 mb-6 space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-gray-600">Bill ID:</span>
              <span className="font-semibold">{billData.billId}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Customer:</span>
              <span className="font-semibold">{billData.customerName}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Phone:</span>
              <span className="font-semibold">{billData.phone}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Total Amount:</span>
              <span className="font-semibold text-green-600">₹{billData.total.toFixed(2)}</span>
            </div>
          </div>

          <div className="flex gap-3">
            <Button
              onClick={handleSend}
              disabled={isSending}
              className="flex-1 bg-black hover:bg-gray-800"
            >
              <Send className="w-4 h-4 mr-2" />
              {isSending ? "Sending..." : "Yes, Send"}
            </Button>
            <Button
              onClick={onClose}
              variant="outline"
              className="flex-1"
              disabled={isSending}
            >
              No, Skip
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
