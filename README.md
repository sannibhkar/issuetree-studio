# IssueTree Studio

An interactive, **Google Material Design 3** structured problem-solving workbench powered by **Gemini 3.5 Flash Lite**. Built so both executives (non-technical readers) and analysts can turn messy business problems into crisp, data-backed decisions.

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/your-username/issuetree-studio)

## Key Features

- **Google Material Design 3 UI:** Clean tonal surface hierarchy, `Plus Jakarta Sans` + `Inter` + `JetBrains Mono`, pill navigation, expressive sliders, and seamless Light / Dark themes.
- **Live Gemini AI + Smart Local Fallback:**
  - Generate custom MECE issue trees from any plain-English business problem (`/api/generate-tree`).
  - Built-in **AI Partner Copilot** floating drawer (`/api/ai-copilot`) with one-click *"Explain simply"* and *"30-second CEO pitch"* prompts.
  - **Test API Key** verification right inside the UI (`/api/test-key`) — works with either a browser-only BYOK key or a server `GEMINI_API_KEY`.
- **Simple View + Analyst SQL Toggle:** Every hypothesis shows a plain-English verdict card & visual chart by default, with a one-click toggle to reveal the PostgreSQL query and sortable output table.
- **4 Pre-Loaded Flagship Cases:**
  1. **B2B Drywall & Gypsum Profitability Turnaround** — 117-opportunity funnel & regional margin leakage
  2. **Commercial Credit Origination DMAIC Turnaround** — Cycle-time Pareto & rework loops
  3. **Tier-2 Dark Store Profitability & AOV Turnaround** — CAC vs. LTV curve & rider batching economics
  4. **Mid-Market SaaS NRR & Expansion Playbook** — Cohort retention heatmap & churn root causes
- **Interactive Financial Bridge Simulator:** Conservative / Base / Upside presets and live sliders feeding a Step-by-Step Value Bridge chart.
- **One-Page Executive Memo & Export:** Auto-synthesizes proven findings into a 2×2 matrix, 90-day action plan, Markdown export, and print-ready PDF.
- **Practice Mode ("Grill Me"):** Masks statuses and scores your prioritization choices with partner-style feedback.
- **Share Online Modal:** Deep links (`?case=...&step=...`), copyable LinkedIn post template, and GitHub/Vercel publish guide.

## Tech Stack

- **Framework:** Next.js 16 (App Router) + TypeScript
- **Styling:** Tailwind CSS v4 with Material Design 3 CSS variables
- **AI:** Google Gemini 3.5 Flash Lite via `@google/genai` (optional key — works offline via Smart Local Engine)
- **Visualizations:** Recharts + custom orthogonal MECE issue tree canvas
- **Motion:** Framer Motion + `canvas-confetti`

## Local Setup

```bash
npm install
cp .env.example .env.local # Optional: add your GEMINI_API_KEY
npm run dev
```

Open `http://localhost:3000`.

## Deploy to Vercel (Free)

1. Push this repo to your GitHub account.
2. Go to [vercel.com/new](https://vercel.com/new) and import your repository.
3. *(Optional)* Add `GEMINI_API_KEY` under **Project Settings → Environment Variables** so every visitor gets live Gemini AI out of the box (otherwise visitors can click **Connect AI** to paste their own key in their browser).
4. Click **Deploy** and share your live URL on LinkedIn!

> **Note:** Remember to update the placeholder GitHub/LinkedIn links in `src/components/Footer.tsx`, `src/components/ShareModal.tsx`, and this `README.md` with your real profile URLs.
