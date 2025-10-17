import { NextResponse } from 'next/server'

// Global listeners for order updates
if (typeof global !== 'undefined' && !global.orderUpdateListeners) {
  global.orderUpdateListeners = new Set()
}

export async function GET() {
  const encoder = new TextEncoder()
  
  const stream = new ReadableStream({
    start(controller) {
      // Send initial connection message
      const data = `data: ${JSON.stringify({ type: 'CONNECTED', message: 'Connected to order updates' })}\n\n`
      controller.enqueue(encoder.encode(data))
      
      // Add listener for order updates
      const listener = (update) => {
        const data = `data: ${JSON.stringify(update)}\n\n`
        try {
          controller.enqueue(encoder.encode(data))
        } catch (error) {
          console.error('Error sending SSE update:', error)
        }
      }
      
      global.orderUpdateListeners.add(listener)
      
      // Cleanup on close
      const cleanup = () => {
        global.orderUpdateListeners.delete(listener)
      }
      
      // Store cleanup function for later use
      controller.cleanup = cleanup
    },
    
    cancel() {
      if (this.cleanup) {
        this.cleanup()
      }
    }
  })
  
  return new Response(stream, {
    headers: {
      'Content-Type': 'text/event-stream',
      'Cache-Control': 'no-cache',
      'Connection': 'keep-alive',
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Headers': 'Cache-Control'
    }
  })
}