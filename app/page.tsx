"use client"

import { useState } from "react"

interface Recipe {
  id: string
  name: string
  description: string
  status: "idle" | "running" | "completed" | "failed"
  output?: string
}

export default function Home() {
  const [recipes, setRecipes] = useState<Recipe[]>([])
  const [name, setName] = useState("")
  const [description, setDescription] = useState("")
  const [isCreating, setIsCreating] = useState(false)
  const [aiConfig, setAiConfig] = useState<any>(null)

  const generateConfig = async () => {
    if (!name || !description) return
    setIsCreating(true)
    
    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ description })
      })
      const config = await res.json()
      setAiConfig(config)
    } catch (error) {
      console.error(error)
    }
    
    setIsCreating(false)
  }

  const createRecipe = () => {
    if (!aiConfig) return
    
    const newRecipe: Recipe = {
      id: Date.now().toString(),
      name,
      description,
      status: "idle"
    }
    
    setRecipes([newRecipe, ...recipes])
    setName("")
    setDescription("")
    setAiConfig(null)
  }

  const runRecipe = async (id: string) => {
    setRecipes(recipes.map(r => r.id === id ? { ...r, status: "running" } : r))
    
    try {
      const res = await fetch("/api/run", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ recipeId: id })
      })
      const result = await res.json()
      
      setRecipes(recipes.map(r => 
        r.id === id ? { ...r, status: "completed", output: result.output } : r
      ))
    } catch (error) {
      setRecipes(recipes.map(r => 
        r.id === id ? { ...r, status: "failed" } : r
      ))
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
            <span className="text-xl font-bold">Piped</span>
          </div>
          <button className="bg-gray-900 text-white px-4 py-2 rounded-md text-sm font-medium">
            Sign In
          </button>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 py-8">
        {/* Hero */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Describe your need.
            <br />
            AI builds the solution.
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Connect APIs, automate workflows, and get insights delivered to your inbox.
            No coding required.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Create Recipe */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg border p-6">
              <h2 className="text-lg font-semibold mb-1">Create Recipe</h2>
              <p className="text-sm text-gray-500 mb-4">Describe what you want to automate</p>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium mb-1">Name</label>
                  <input
                    type="text"
                    className="w-full px-3 py-2 border rounded-md"
                    placeholder="Daily News Brief"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium mb-1">Description</label>
                  <textarea
                    className="w-full px-3 py-2 border rounded-md"
                    rows={4}
                    placeholder="Every morning, get top Hacker News posts, weather for NYC, and a summary sent to my email"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                  />
                </div>
                
                {!aiConfig ? (
                  <button
                    onClick={generateConfig}
                    disabled={isCreating || !name || !description}
                    className="w-full bg-gray-900 text-white py-2 rounded-md font-medium disabled:opacity-50"
                  >
                    {isCreating ? "Analyzing..." : "Generate Recipe"}
                  </button>
                ) : (
                  <div className="space-y-3">
                    <div className="bg-gray-50 p-3 rounded-md text-sm">
                      <p className="font-medium">AI Configuration:</p>
                      <p className="text-gray-600">APIs: {aiConfig.apis?.join(", ")}</p>
                      <p className="text-gray-600">Output: {aiConfig.outputFormat}</p>
                    </div>
                    <button
                      onClick={createRecipe}
                      className="w-full bg-green-600 text-white py-2 rounded-md font-medium"
                    >
                      Create Recipe
                    </button>
                    <button
                      onClick={() => setAiConfig(null)}
                      className="w-full bg-gray-200 text-gray-800 py-2 rounded-md font-medium"
                    >
                      Regenerate
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Recipes List */}
          <div className="lg:col-span-2">
            <h2 className="text-lg font-semibold mb-4">Your Recipes</h2>
            
            {recipes.length === 0 ? (
              <div className="bg-white rounded-lg border p-8 text-center">
                <p className="text-gray-500">No recipes yet. Create your first one!</p>
              </div>
            ) : (
              <div className="space-y-4">
                {recipes.map((recipe) => (
                  <div key={recipe.id} className="bg-white rounded-lg border p-6">
                    <div className="flex items-start justify-between">
                      <div>
                        <div className="flex items-center gap-2 mb-2">
                          <h3 className="font-semibold">{recipe.name}</h3>
                          <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${
                            recipe.status === "completed" ? "bg-green-100 text-green-800" :
                            recipe.status === "running" ? "bg-yellow-100 text-yellow-800" :
                            recipe.status === "failed" ? "bg-red-100 text-red-800" :
                            "bg-gray-100 text-gray-800"
                          }`}>
                            {recipe.status}
                          </span>
                        </div>
                        <p className="text-sm text-gray-600 mb-4">{recipe.description}</p>
                        
                        {recipe.output && (
                          <div className="bg-gray-50 p-3 rounded-md text-sm mb-4">
                            <p className="font-medium mb-1">Last Output:</p>
                            <p className="text-gray-600">{recipe.output}</p>
                          </div>
                        )}
                      </div>
                      
                      <button
                        onClick={() => runRecipe(recipe.id)}
                        disabled={recipe.status === "running"}
                        className="px-3 py-1 border rounded-md text-sm font-medium disabled:opacity-50"
                      >
                        {recipe.status === "running" ? "Running..." : "Run"}
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  )
}
