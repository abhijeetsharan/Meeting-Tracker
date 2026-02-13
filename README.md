# Meeting Action Items Tracker

A mini workspace app that extracts structured action items from meeting transcripts using an LLM.

## Tech Stack

- Next.js (App Router)
- Supabase (PostgreSQL)
- Gemini 1.5 Flash (Google AI Studio)
- Tailwind CSS
- Vercel (Hosting)

## Features

- Paste meeting transcript
- Automatic action item extraction
- Edit, add, delete tasks
- Mark tasks as done
- Filter (All / Open / Done)
- Transcript history (last 5)
- System health status page

## How to Run Locally

1. Clone repo
2. Install dependencies:

   npm install

3. Create `.env.local`:

   GEMINI_API_KEY=
   NEXT_PUBLIC_SUPABASE_URL=
   NEXT_PUBLIC_SUPABASE_ANON_KEY=

4. Run:

   npm run dev

Visit http://localhost:3000

## What Is Done

- Full CRUD for action items
- Transcript history
- Status monitoring
- Input validation
- LLM structured extraction

## What Is Not Done

- Authentication
- Multi-user support
- Production-grade error logging
- Pagination for large datasets

## Live Deployment

Hosted on Vercel:
[Add your link here]
