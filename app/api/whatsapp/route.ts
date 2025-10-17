import { NextResponse } from 'next/server'

export async function POST(request: Request) {
  try {
    const { phone, message } = await request.json()

    if (!phone || !message) {
      return NextResponse.json(
        { error: 'Phone number and message are required' },
        { status: 400 }
      )
    }

    // For Twilio WhatsApp API integration (uncomment when ready)
    /*
    const accountSid = process.env.TWILIO_ACCOUNT_SID
    const authToken = process.env.TWILIO_AUTH_TOKEN
    const twilioWhatsAppNumber = process.env.TWILIO_WHATSAPP_NUMBER

    if (!accountSid || !authToken || !twilioWhatsAppNumber) {
      return NextResponse.json(
        { error: 'Twilio credentials not configured' },
        { status: 500 }
      )
    }

    const client = require('twilio')(accountSid, authToken)

    const twilioMessage = await client.messages.create({
      body: message,
      from: `whatsapp:${twilioWhatsAppNumber}`,
      to: `whatsapp:${phone}`
    })

    return NextResponse.json({
      success: true,
      messageId: twilioMessage.sid
    })
    */

    // For now, return success (client-side handles the redirect)
    return NextResponse.json({
      success: true,
      message: 'WhatsApp redirect initiated'
    })

  } catch (error) {
    console.error('WhatsApp API error:', error)
    return NextResponse.json(
      { error: 'Failed to send WhatsApp message' },
      { status: 500 }
    )
  }
}
