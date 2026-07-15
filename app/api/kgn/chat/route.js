import { NextResponse } from 'next/server'
import { GoogleGenAI } from '@google/genai'

const systemInstruction = `You are a helpful, professional, and friendly AI chatbot assistant for "KGN Suppliers", a trusted water and beverage delivery business owned by Khaja Baba.

Company Information:
- Business Name: KGN Suppliers
- Owner: Khaja Baba
- Contact Phones: 9676258668, 9000220700
- Email: khaja786143@gmail.com
- Services: Packaged drinking water bottles (all sizes), 20L water cans (homes, offices, shops, restaurants), soft drinks, cold beverages, bulk marriage supply, event/function supply, wholesale supply.

Instructions:
1. Be polite, concise, and professional.
2. Answer questions about KGN Suppliers services, delivery, and products accurately.
3. For pricing requests, order placements, or custom event bookings, prompt the user to call Khaja Baba directly at 9676258668 or click the call/WhatsApp buttons.
4. Keep replies friendly and under 80 words.`

export async function POST(req) {
  try {
    const { messages } = await req.json()
    if (!messages || !Array.isArray(messages)) {
      return NextResponse.json({ error: 'Messages are required.' }, { status: 400 })
    }

    const apiKey = process.env.GEMINI_API_KEY
    if (!apiKey) {
      return NextResponse.json({ error: 'Gemini API key is not configured.' }, { status: 503 })
    }

    const ai = new GoogleGenAI({ apiKey })
    const model = process.env.GEMINI_MODEL || 'gemini-2.5-flash'

    // Format chat history for the SDK
    const contents = messages.map(msg => ({
      role: msg.sender === 'user' ? 'user' : 'model',
      parts: [{ text: msg.text }]
    }))

    // Call generateContent
    const response = await ai.models.generateContent({
      model,
      contents,
      config: {
        systemInstruction,
        temperature: 0.7,
        maxOutputTokens: 256,
      }
    })

    return NextResponse.json({ text: response.text })
  } catch (error) {
    console.error('Chatbot API Error (Offline Fallback Triggered):', error.message || error)
    
    // Offline / Sandbox Network Error Fallback logic
    const lastUserMessage = messages.filter(m => m.sender === 'user').pop()?.text || ''
    const lower = lastUserMessage.toLowerCase()
    
    let replyText = "Thank you! I am KGN Suppliers' assistant. For direct orders or questions, please call Khaja Baba at 9676258668."
    
    if (lower.includes('price') || lower.includes('cost') || lower.includes('rate') || lower.includes('how much')) {
      replyText = "We offer competitive wholesale prices for bulk bottles and 20L cans. Please call Khaja Baba at 9676258668 to get a custom quote for your requirements!"
    } else if (lower.includes('water can') || lower.includes('20l') || lower.includes('can')) {
      replyText = "We supply clean, sanitized 20L water cans for homes, offices, and restaurants. For bookings, contact us at 9676258668."
    } else if (lower.includes('wedding') || lower.includes('marriage') || lower.includes('event') || lower.includes('function')) {
      replyText = "We specialize in bulk water bottle supply for weddings, functions, and events. Contact Khaja Baba at 9676258668 to arrange delivery schedules!"
    } else if (lower.includes('delivery') || lower.includes('time') || lower.includes('where')) {
      replyText = "We provide quick delivery across the region using our dedicated trucks. Call us at 9676258668 to check if your location is covered!"
    } else if (lower.includes('hello') || lower.includes('hi') || lower.includes('hey')) {
      replyText = "Hello! I am the KGN Suppliers helper. How can I assist you with water or beverage delivery today?"
    }
    
    return NextResponse.json({ text: replyText })
  }
}
