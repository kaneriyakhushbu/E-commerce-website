export interface OrderData {
  orderId: string
  customerInfo: {
    name: string
    phone: string
  }
  items: Array<{
    name: string
    price: number
    quantity: number
  }>
  total: number
  paymentMethod: string
}

export function formatWhatsAppMessage(orderData: OrderData): string {
  const itemsList = orderData.items
    .map((item) => `• ${item.name} – ₹${item.price.toFixed(2)} (Qty: ${item.quantity})`)
    .join('\n')

  return `📦 *FashionHub Order Confirmation*

✅ Order ID: ${orderData.orderId}
👤 Customer: ${orderData.customerInfo.name}

🛍️ *Items:*
${itemsList}

💰 *Total:* ₹${orderData.total.toFixed(2)}
🧾 *Payment Method:* ${orderData.paymentMethod}

Thank you for shopping with FashionHub! ❤️`
}

export function sendWhatsAppMessage(phone: string, message: string): void {
  const encodedMessage = encodeURIComponent(message)
  const whatsappUrl = `https://api.whatsapp.com/send?phone=${phone}&text=${encodedMessage}`
  window.open(whatsappUrl, '_blank')
}
