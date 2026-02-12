import { NextRequest, NextResponse } from 'next/server'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { message, sessionId } = body

    if (!message) {
      return NextResponse.json({ error: 'No message provided' }, { status: 400 })
    }

    const rukhFormData = new FormData()
    rukhFormData.append('message', message)
    rukhFormData.append('model', 'anthropic')
    rukhFormData.append('context', 'med')

    if (sessionId) {
      rukhFormData.append('sessionId', sessionId)
    }

    const response = await fetch('https://rukh.w3hc.org/ask', {
      method: 'POST',
      headers: {
        accept: 'application/json',
      },
      body: rukhFormData,
    })

    if (!response.ok) {
      const errorText = await response.text()
      return NextResponse.json(
        { error: `Rukh API error: ${errorText}` },
        { status: response.status }
      )
    }

    const data = await response.json()
    return NextResponse.json(data)
  } catch (error) {
    console.error('Error calling Rukh API:', error)
    return NextResponse.json({ error: 'Failed to process request' }, { status: 500 })
  }
}
