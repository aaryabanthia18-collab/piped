import { NextResponse } from "next/server"
import OpenAI from "openai"

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
})

export async function POST(req: Request) {
  try {
    const { description } = await req.json()

    const response = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        {
          role: "system",
          content: `You are an API workflow designer. Given a user's description of what they want to automate, suggest:
1. Which APIs they need (choose from: newsapi, openweather, hackernews, reddit, twitter, github, stockapi)
2. A brief prompt template for processing the data
3. The output format (email, json, or webhook)

Respond in JSON format:
{
  "apis": ["api-name-1", "api-name-2"],
  "prompt": "Process this data and summarize...",
  "outputFormat": "email"
}`
        },
        {
          role: "user",
          content: description
        }
      ],
      response_format: { type: "json_object" }
    })

    const content = response.choices[0].message.content
    if (!content) {
      return NextResponse.json({ error: "No response from AI" }, { status: 500 })
    }

    return NextResponse.json(JSON.parse(content))
  } catch (error) {
    console.error(error)
    return NextResponse.json(
      { error: "Failed to generate config" },
      { status: 500 }
    )
  }
}