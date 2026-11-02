import { NextRequest, NextResponse } from 'next/server'

export const runtime = 'edge'

export async function POST(req: NextRequest) {
  try {
    const { code, language } = await req.json()

    if (!code || code.trim().length < 5) {
      return NextResponse.json(
        { error: 'Paste some actual code first. A variable name isn\'t enough.' },
        { status: 400 }
      )
    }

    const apiKey = process.env.GROQ_API_KEY
    if (!apiKey) {
      return NextResponse.json(
        { error: 'API key not configured. Tell the site owner to fix this.' },
        { status: 500 }
      )
    }

    const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: 'llama-3.3-70b-versatile',
        messages: [
          {
            role: 'system',
            content: `You are a senior software engineer explaining code to a junior developer. 
Be concise but thorough. Break down complex logic step by step. 
Identify potential bugs, security issues, or performance problems if you see them.
Use plain English. Avoid jargon unless you explain it.
Format your response with clear sections:
1. **What this does** (one sentence summary)
2. **Step by step** (numbered breakdown)
3. **Key concepts** (any patterns, algorithms, or language features used)
4. **Potential issues** (bugs, edge cases, security concerns — only if relevant)
5. **How to improve** (optional, only if there's an obvious better way)

If the code is obviously broken or incomplete, say so upfront.`
          },
          {
            role: 'user',
            content: `Explain this ${language || 'code'}:\n\n\`\`\`\n${code}\n\`\`\``
          }
        ],
        temperature: 0.3,
        max_tokens: 1500,
      }),
    })

    if (!response.ok) {
      const error = await response.text()
      console.error('Groq API error:', error)
      return NextResponse.json(
        { error: 'AI is having a moment. Try again in a few seconds.' },
        { status: 502 }
      )
    }

    const data = await response.json()
    const explanation = data.choices[0]?.message?.content

    if (!explanation) {
      return NextResponse.json(
        { error: 'Got nothing back from the AI. Weird. Try again?' },
        { status: 502 }
      )
    }

    return NextResponse.json({ explanation })

  } catch (err) {
    console.error('Explain code error:', err)
    return NextResponse.json(
      { error: 'Something broke on our end. Not your fault. Try again?' },
      { status: 500 }
    )
  }
}