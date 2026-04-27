# EZ Prava — Setup & Deployment Guide

## 1. Install dependencies
```bash
cd ez-prava
npm install
```

## 2. Configure environment variables
Open `.env.local` and fill in:
```
NEXT_PUBLIC_SUPABASE_URL=https://lvdndseuobzbgzrarygu.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
ANTHROPIC_API_KEY=sk-ant-your-key
```

## 3. Run locally
```bash
npm run dev
```
Open http://localhost:3000

## 4. Deploy to Vercel (free)
1. Push this folder to GitHub
2. Go to vercel.com → New Project → Import your repo
3. Add environment variables in Vercel dashboard
4. Click Deploy — done in 2 minutes

## 5. Add payments (Payme)
- Register at payme.uz/business
- Add your merchant ID to .env.local as PAYME_MERCHANT_ID
- Payme sends webhooks to /api/payment/webhook when users pay

## Folder structure
```
app/
  page.js          — Main quiz app
  landing/page.js  — Marketing landing page
  api/
    ai-tip/        — AI feedback endpoint
    study-plan/    — AI study plan endpoint
lib/
  supabase.js      — Database queries
  constants.js     — Brand colors, translations
```
