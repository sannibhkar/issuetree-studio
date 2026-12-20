# IssueTree Studio

**An AI-powered structured problem-solving & MECE consulting workbench** — built with **Next.js 16**, **Google Material Design 3**, and **Gemini 3.5 Flash Lite**.

> Turn messy business problems into structured issue trees, data-backed answers, financial impact bridges, and crisp one-page executive memos — **even when practicing solo.**

[![Next.js](https://img.shields.io/badge/Next.js-16-000000?logo=nextdotjs&logoColor=white)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Gemini AI](https://img.shields.io/badge/Gemini-3.5%20Flash%20Lite-0B57D0?logo=googlegemini&logoColor=white)](https://ai.google.dev/)
[![Material Design 3](https://img.shields.io/badge/UI-Material%20Design%203-146C2E)](https://m3.material.io/)
[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/sannibhkar/issuetree-studio)

---

## Why I Built This (The MBA Story)

### The Problem I Was Facing
Preparing for consulting interviews during an MBA (MBB, Big 4, boutique strategy, and business analytics roles) comes with three huge frustrations:

1. **Static PDF casebooks don't teach you *how* to think.** Reading someone else's finished tree makes every case look obvious — until you face an unfamiliar prompt in a live interview and freeze.
2. **Solo practice lacks partner feedback.** You can't always find a case buddy at midnight to challenge your prioritization, push back on your logic, or tell you whether a branch is actually high-yield.
3. **Disconnected quant and storytelling.** Traditional prep separates *frameworks* (scribbled on paper), *data analysis* (SQL/Excel), *math* (back-of-the-envelope estimates), and *synthesis* (the final 60-second recommendation). Real consulting — and partner-round interviews — require connecting all four seamlessly.

### How I Came Up With This Idea
I kept wishing there was **one interactive studio** where an MBA student could practice the exact muscle real engagement teams use: start with a messy business headline, frame it cleanly using **SCQA**, map a **MECE** tree without overlap, validate each hypothesis with real data (**and explain it simply** to a non-technical stakeholder), stress-test the financial impact with sliders, and walk out with a boardroom-ready **Minto Pyramid** memo.

By combining Google's **Material Design 3** (for calm, clutter-free visual clarity) with **Gemini 3.5 Flash Lite** (to invent unlimited fresh problems across industries and coach you like a partner), **IssueTree Studio** turns static case prep into an interactive, endlessly repeatable workbench.

### What Issues This Solves for MBA Students & Aspiring Consultants

| Interview / Prep Challenge | How IssueTree Studio Solves It |
| :--- | :--- |
| Running out of fresh practice cases | One-click **New AI Problem** generator invents fresh, quantified scenarios across Aviation, Healthcare, EVs, FinTech, Retail, SaaS & more — saved locally in **Your AI-Generated Problems**. |
| Rigid, memorized frameworks | Interactive branching **MECE Issue Tree** with switchable templates (*Profitability, Market Entry, M&A, Pricing, Operations/DMAIC*) where you add, edit, expand, and color-code branches. |
| Not knowing what to prioritize first | **Practice Mode ("Grill Me")** hides the answers and scores your chosen branch (`Partner-Grade`, `Solid`, `Low-Yield`) with instant hint & partner-style feedback. |
| Getting lost in technical data / SQL | **Evidence Lab** pairs a **Simple View** (plain-English verdict card + visual chart) with a one-click toggle to **Analyst SQL** (CTEs, window functions, sortable results). |
| Weak math / hand-waved recommendations | **Impact Simulator** lets you drag value levers across *Conservative / Base / Upside* scenarios and watch a live **Value Bridge Waterfall** + payback period recalculate. |
| Struggling to synthesize under pressure | **AI Partner Copilot** drafts 30-second CEO pitches, simplifies jargon, and challenges blind spots; **1-Page Memo** exports clean PDF & Markdown summaries. |

---

## Pre-Loaded Flagship Case Studies

Explore immediately with zero setup or API key required:

1. **B2B Drywall & Gypsum Profitability Turnaround** — *EBITDA dropped 4.2% despite 11.8% YoY revenue growth.* (117-opportunity funnel, regional rebate leakage, SKU mix)
2. **Commercial Credit Origination DMAIC Turnaround** — *Loan turnaround time spiked from 4.2 to 9.6 days.* (Cycle-time Pareto, rework loops, SLA breaches)
3. **Tier-2 Dark Store Profitability & AOV Turnaround** — *Dark stores running at -₹34 contribution margin/order.* (CAC vs. LTV curve, rider batching density, AOV sensitivity)
4. **Mid-Market SaaS NRR & Expansion Playbook** — *Net revenue retention fell from 114% to 92% in 3 quarters.* (Cohort retention heatmap, churn attribution, hybrid usage pricing)

---

## The 5-Step Workbench

1. **Overview (SCQA Canvas):** Edit Situation, Complication, Question & Day-1 Answer alongside baseline KPI cards and diagnostic charts with *"In short:"* plain-English takeaways.
2. **Issue Tree (MECE Canvas):** Interactive left-to-right recursive tree with orthogonal connectors, zoom, status filters, slide-out inspector drawer, and **Practice Mode**.
3. **Evidence Lab:** Toggle seamlessly between **Simple View** (executive-ready verdict & chart) and **Analyst SQL** (PostgreSQL query simulator & sortable result table).
4. **Impact Simulator:** Interactive sliders + *Conservative / Base / Upside* presets powering a dynamic Step-by-Step Value Bridge chart, payback period, and Year-1 ROI.
5. **1-Page Memo:** Auto-synthesizes only *Proven* hypotheses into a Governing Thought, 3 Supporting Pillars, 2×2 Impact vs. Effort Matrix, 90-Day Plan, Markdown copy, and print-ready PDF.

---

## Tech Stack

- **Framework:** Next.js 16 (App Router) + React 19 + TypeScript
- **Styling:** Tailwind CSS v4 + Google Material Design 3 tonal palette (Light & Dark themes)
- **Typography:** `Plus Jakarta Sans`, `Inter`, and `JetBrains Mono`
- **Gen AI:** Google **Gemini 3.5 Flash Lite** via `@google/genai` (with automatic retry & graceful Smart Local Engine fallback)
- **Visualizations:** Recharts + custom CSS/SVG orthogonal issue tree engine
- **Motion & Polish:** Framer Motion + `canvas-confetti`

### API Routes
- `POST /api/generate-tree` — Structures any custom business problem into KPIs, SCQA, MECE branches, and SQL checks
- `POST /api/random-problem` — Invents fresh, non-repeating consulting scenarios across industries
- `POST /api/ai-copilot` — Powers the floating **Ask AI Copilot** coach & *"Explain Simply"* actions
- `POST /api/test-key` — Verifies user-provided BYOK or server `GEMINI_API_KEY` live

---

## Run Locally

```bash
git clone https://github.com/sannibhkar/issuetree-studio.git
cd issuetree-studio
npm install
cp .env.example .env.local   # Optional: add GEMINI_API_KEY for server-side live AI
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

> **Zero-key friendly:** Even without a `GEMINI_API_KEY`, the app runs seamlessly on its built-in Smart Local Engine, and visitors can click **Connect AI** to paste their own free key from [Google AI Studio](https://aistudio.google.com/apikey) (stored only in their browser's `localStorage`).

## Deploy to Vercel (Free)

1. Click **Deploy with Vercel** above or import this repo at [vercel.com/new](https://vercel.com/new).
2. *(Optional)* Add `GEMINI_API_KEY` under **Settings → Environment Variables** so every visitor gets live Gemini 3.5 Flash Lite AI automatically.
3. Click **Deploy** and share your live URL!

## Frameworks Referenced
MECE Principle · Minto Pyramid Principle · SCQA Executive Storytelling · Six Sigma DMAIC · Hypothesis-Driven Problem Solving

## License
MIT — feel free to fork, customize, and share!
