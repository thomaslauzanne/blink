# Blink

A mobile-first app that turns your doomscrolling time into meaningful moments.

## Tech Stack

- React 19 + TypeScript + Vite
- Tailwind CSS v3
- Supabase (database + auth)
- React Router v6
- Zustand (state management)

## Setup

### 1. Install dependencies
```bash
npm install
```

### 2. Configure Supabase
Edit `.env.local`:
```
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your_anon_key_here
```

### 3. Run the database schema
In your Supabase dashboard → SQL Editor, run the contents of `schema.sql`.  
This creates all tables and inserts seed data (Egyptian Gods quiz + 2 more activities).

### 4. Start the dev server
```bash
npm run dev
```
Open [http://localhost:5173](http://localhost:5173) — mobile-first, max-width 390px.

## App Flow

```
/ (Splash, 1.5s auto-advance)
  → /onboarding/intro
  → /onboarding/value-prop
  → /onboarding/social-proof
  → /onboarding/vibe-check      (scroll time selector)
  → /onboarding/goal            (goal selector)
  → /onboarding/subjects        (free text subjects)
  → /onboarding/confirmation
  → /home

/home → /session/location → /session/setup → /session/pick
  → /quiz/:id            (quiz intro)
  → /quiz/:id/question   (10 questions, 59s timer each)
  → /home                (post-session: time saved card)
  → /sketch/:id          (sketch intro)
```

## Note on Supabase

The quiz falls back to hardcoded seed questions if Supabase isn't configured, so the full quiz flow works offline. All other Supabase calls (user profile save) fail silently and fall through to local Zustand state.
