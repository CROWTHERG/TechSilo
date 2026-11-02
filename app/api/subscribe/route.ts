import { NextRequest, NextResponse } from 'next/server'
import fs from 'fs'
import path from 'path'

export async function POST(req: NextRequest) {
  try {
    const { email } = await req.json()

    if (!email || !email.includes('@')) {
      return NextResponse.json({ error: 'Invalid email' }, { status: 400 })
    }

    const dataDir = path.join(process.cwd(), 'data')
    const subscribersFile = path.join(dataDir, 'subscribers.csv')

    if (!fs.existsSync(dataDir)) {
      fs.mkdirSync(dataDir, { recursive: true })
    }

    // Check if already subscribed
    if (fs.existsSync(subscribersFile)) {
      const content = fs.readFileSync(subscribersFile, 'utf8')
      const lines = content.split('\n').filter(line => line.trim())
      const emails = lines.map(line => line.split(',')[0].toLowerCase())
      if (emails.includes(email.toLowerCase())) {
        return NextResponse.json({ error: 'Already subscribed' }, { status: 409 })
      }
    }

    // Add subscriber
    const timestamp = new Date().toISOString()
    const line = `${email},${timestamp}\n`
    fs.appendFileSync(subscribersFile, line)

    return NextResponse.json({ 
      success: true, 
      message: 'Subscribed successfully',
      email 
    })

  } catch (err) {
    console.error('Subscribe error:', err)
    return NextResponse.json({ error: 'Server error' }, { status: 500 })
  }
}