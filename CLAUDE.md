# CLAUDE.md — Crypto Research Dashboard

## About This Project
A crypto knowledge dashboard and research platform. Starting with stablecoins & cross-border payments, expanding to DATs, DeFi Vaults, and other topics. Built with Next.js, hosted free on Vercel.

## About the User
- Not a developer — explain things simply, avoid jargon
- Learning by doing ("vibe coding")
- Crypto-focused: research, trading, analytics, business development
- Wants step-by-step instructions for anything technical

## Tech Stack
- **Framework**: Next.js (App Router, TypeScript, Tailwind CSS)
- **Hosting**: Vercel (free Hobby tier)
- **APIs**: CoinGecko (free tier), DeFiLlama (free)
- **AI**: Anthropic SDK for built-in AI assistant
- **Content**: Markdown files in `/content/topics/`

## Project Structure
```
/src/app/             — Next.js pages and routes
/content/topics/      — All research and articles (markdown)
  /stablecoins-and-payments/
    /research/        — Imported research docs (markdown, images)
    /articles/        — Written articles
  /dats/
  /defi-vaults/
/public/              — Static assets
```

## Content Workflow
- All research and articles stored as markdown files
- **MarkItDown** (`markitdown`) converts PDFs/Word/HTML to markdown
- **openai-whisper** transcribes podcasts/audio to text
- **Firecrawl** fetches web articles
- Drop a `.md` file in a topic's folder → it shows up on the site

## Adding a New Topic
1. Create folder: `/content/topics/<topic-name>/research/` and `/articles/`
2. Add research markdown files
3. The site automatically picks up new topics

## Key Rules
- Always use markdown files for content — never hardcode research into components
- Keep the site simple and clean — beginner-friendly
- Free tools only — no paid subscriptions
- Explain any code changes in plain English

## Development Commands
- `npm run dev` — Start local dev server
- `npm run build` — Build for production
- `npm run start` — Start production server

## Plan File
See `/home/abelf/.claude/plans/ticklish-roaming-comet.md` for the full project plan.
