import { NextResponse } from "next/server"
import OpenAI from "openai"

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
})

export async function POST(req: Request) {
  try {
    const { recipeId } = await req.json()

    // Simulate running a recipe
    // In production, this would fetch the recipe, call APIs, process with AI
    
    const response = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        {
          role: "system",
          content: "Generate a sample output for a daily brief including news summary, weather, and one insight."
        }
      ]
    })

    const output = response.choices[0].message.content || "No output generated"

    return NextResponse.json({ 
      success: true, 
      output,
      recipeId 
    })
  } catch (error) {
    console.error(error)
    return NextResponse.json(
      { error: "Failed to run recipe" },
      { status: 500 }
    )
  }
}