# Piped - API Alchemist

Describe your need, AI builds the solution.

## Features

- **Natural Language Recipes**: Describe what you want, AI suggests APIs and configuration
- **Instant Generation**: Get a working automation in seconds
- **Run on Demand**: Execute recipes manually or schedule them
- **AI-Powered Output**: Smart processing and summarization

## Tech Stack

- Next.js 14
- React 18
- TypeScript
- Tailwind CSS
- OpenAI GPT-4o-mini

## Getting Started

1. Clone the repository
2. Install dependencies: `npm install`
3. Set up environment variables in `.env.local`:
   ```
   OPENAI_API_KEY=your_key_here
   ```
4. Run dev server: `npm run dev`
5. Open http://localhost:3000

## How It Works

1. Describe what you want to automate (e.g., "Daily news brief with weather")
2. AI analyzes and suggests APIs and configuration
3. Create the recipe
4. Run it manually or schedule it
5. Get results via the UI (email integration coming soon)

## Roadmap

- [ ] Database persistence (Neon/Prisma)
- [ ] Authentication (Clerk)
- [ ] Email delivery (AgentMail)
- [ ] Real API integrations (RapidAPI)
- [ ] Scheduled execution (Vercel Cron)
- [ ] Template marketplace

## License

MIT