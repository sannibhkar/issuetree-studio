# IssueTree Studio

**An AI-powered structured problem-solving & MECE consulting workbench** — built with **Next.js 16**, **React 19**, **TypeScript**, **Google Material Design 3**, and **Gemini 3.5 Flash Lite**.

> Turn messy business problems into visual issue trees, data-backed answers, financial impact bridges, and crisp one-page executive memos — **even when practicing solo.**

### Live Demo: [https://issuetree-studio.vercel.app](https://issuetree-studio.vercel.app)

[![Live Demo](https://img.shields.io/badge/Live%20Demo-issuetree--studio.vercel.app-0B57D0?style=for-the-badge&logo=vercel&logoColor=white)](https://issuetree-studio.vercel.app)

[![Next.js](https://img.shields.io/badge/Next.js-16-000000?logo=nextdotjs&logoColor=white)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Gemini AI](https://img.shields.io/badge/Gemini-3.5%20Flash%20Lite-0B57D0?logo=googlegemini&logoColor=white)](https://ai.google.dev/)
[![Material Design 3](https://img.shields.io/badge/UI-Material%20Design%203-146C2E)](https://m3.material.io/)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](./LICENSE)
[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/sannibhkar/issuetree-studio)

---

## Table of Contents
1. [Why I Built This (The MBA Story)](#why-i-built-this-the-mba-story)
2. [Everything IssueTree Studio Can Do](#everything-issuetree-studio-can-do)
3. [Pre-Loaded Flagship Cases](#pre-loaded-flagship-cases)
4. [Complete File Structure (What You Need to Run It)](#complete-file-structure-what-you-need-to-run-it)
5. [How to Build Something Like This From Scratch](#how-to-build-something-like-this-from-scratch)
6. [How to Run It on Your Computer (Mac / Windows / Linux)](#how-to-run-it-on-your-computer-mac--windows--linux)
7. [Step-by-Step Guide: Deploy to Vercel (Free)](#step-by-step-guide-deploy-to-vercel-free)
8. [Troubleshooting & Security Tips](#troubleshooting--security-tips)
9. [License & Frameworks Referenced](#license--frameworks-referenced)

---

## Why I Built This (The MBA Story)

### The Problem I Was Facing
Preparing for consulting interviews during an MBA (MBB, Big 4, boutique strategy, and product/analytics roles) comes with three stubborn frustrations:

1. **Static PDF casebooks don't teach you *how* to think.** Reading someone else's finished tree makes every case look obvious — until you face an unfamiliar prompt in a live interview and freeze.
2. **Solo practice lacks partner feedback.** You can't always find a case buddy at midnight to challenge your prioritization, push back on your logic, or tell you whether a branch is actually high-yield.
3. **Disconnected quant and storytelling.** Traditional prep splits *frameworks* (scribbled on paper), *data analysis* (SQL/Excel), *math* (rough mental estimates), and *synthesis* (the final 60-second recommendation). Real consulting — and partner-round interviews — demand connecting all four smoothly.

### How I Came Up With This Idea
I wanted **one interactive studio** where an MBA student can train the exact muscle real engagement teams use: take a messy business headline, frame it cleanly using **SCQA**, map a **MECE** tree without overlap, validate each hypothesis with real data (**and explain it simply** to a non-technical stakeholder), stress-test the financial impact with sliders, and walk out with a boardroom-ready **Minto Pyramid** memo.

Pairing **Google Material Design 3** (calm, clutter-free visual clarity) with **Gemini 3.5 Flash Lite** (unlimited fresh industry scenarios + always-on AI partner coaching) turns static case prep into an interactive, repeatable workbench.

### What Issues This Solves for MBA Students & Aspiring Consultants

| Interview / Prep Challenge | How IssueTree Studio Solves It |
| :--- | :--- |
| Running out of fresh practice cases | One-click **New AI Problem** button invents fresh, quantified scenarios across Aviation, Healthcare, EVs, FinTech, Renewables, Retail, SaaS & more — saved in **Your AI-Generated Problems**. |
| Rigid, memorized frameworks | Interactive branching **MECE Issue Tree** with switchable templates (*Profitability, Market Entry, M&A, Pricing, Operations/DMAIC*) where you add, edit, expand, collapse, and color-code branches. |
| Not knowing what to prioritize first | **Practice Mode ("Grill Me")** hides statuses/answers and scores your chosen branch (`Partner-Grade`, `Solid`, `Low-Yield`) with instant hints & partner-style feedback. |
| Getting lost in technical data / SQL | **Evidence Lab** defaults to **Simple View** (plain-English verdict card + visual chart) with a one-click toggle to **Analyst SQL** (CTEs, window functions, copyable queries, sortable output table). |
| Weak math / hand-waved recommendations | **Impact Simulator** lets you drag sliders across *Conservative / Base / Upside* presets and watch a live **Step-by-Step Value Bridge**, payback time, and Year-1 ROI recalculate. |
| Struggling to synthesize under pressure | **AI Partner Copilot** drafts 30-second CEO pitches, simplifies jargon, and challenges blind spots; **1-Page Memo** exports print-ready PDF & Markdown. |

---

## Everything IssueTree Studio Can Do

### The 5-Step Consulting Workflow
1. **Overview (SCQA Canvas)**
   - Edit **Situation**, **Complication**, **Question**, and **Day-1 Answer** live.
   - Review baseline KPI cards and domain-specific diagnostic charts — each with an *"In short:"* plain-English takeaway strip.
   - One-click **Explain Simply** and **Turn into 30s pitch** buttons powered by Gemini.
2. **Issue Tree (Interactive MECE Canvas)**
   - Left-to-right recursive tree with orthogonal connector lines (`Main Problem → Category → Driver → Testable Idea`).
   - Zoom (`55%–120%`), expand/collapse branches, filter by status (`Priority`, `Testing`, `Proven`, `Ruled Out`, `To Check`), switch between 5 consulting templates, and click any node to open the **Slide-Out Inspector Drawer**.
   - **Practice Mode ("Grill Me")** masks labels/statuses and evaluates your prioritization like a McKinsey partner.
3. **Evidence Lab (Dual-Audience Data Validation)**
   - **Simple View (Default):** Prominent green/amber/red verdict card, quantified impact badge, and Recharts visual immediately visible — zero SQL knowledge needed.
   - **Analyst SQL:** PostgreSQL query viewer (CTEs, aggregations, window functions), Copy SQL button, animated query runner, and sortable data table.
   - Updating all hypotheses triggers a **100% Case Readiness Score** ring and celebratory confetti pulse.
4. **Impact Simulator (Live Sensitivity & Bridge)**
   - Dynamic sliders + **Conservative / Base / Upside** presets.
   - Real-time recalculated **Estimated Upside**, **New Projected Level**, **Payback Time**, **Year-1 Return**, and **Step-by-Step Value Bridge** waterfall chart.
5. **1-Page Executive Memo & Export**
   - Automatically synthesizes *Proven* hypotheses into a **Main Recommendation**, **3 Key Moves**, **Proven Findings Ledger**, **2×2 Impact vs. Effort Matrix**, and **90-Day Action Plan**.
   - One-click **Copy Markdown** and print-styled **Export PDF** (`@media print`).

### AI & Sharing Features
- **New AI Problem Generator (`POST /api/random-problem`):** Invents a brand-new, realistic, quantified business problem with one click — and automatically generates the entire interactive workbench for it!
- **Custom Problem Builder (`POST /api/generate-tree`):** Type *any* problem statement and choose a framework template to build a full custom case.
- **Ask AI Copilot (`POST /api/ai-copilot`):** Floating Material 3 extended FAB drawer for simplifying jargon, stress-testing blind spots, improving SQL queries, and drafting 30-second executive pitches.
- **Live Key Tester (`POST /api/test-key`):** Click **Connect AI** in the header to paste and verify your own Gemini API key (stored strictly in browser `localStorage`).
- **Smart Local Fallback:** Works smoothly even with zero API key configured — never crashes or blocks visitors.
- **Share & Publish Modal:** Copies deep-linked URLs (`?case=...&step=...`), GitHub push commands, and a ready-to-post LinkedIn caption.
- **Saved Problem History:** Stores your AI-generated cases locally in browser `localStorage` so you can revisit or delete them anytime.
- **Light & Dark Material 3 Themes:** Crisp tonal surface palette with full theme switcher.

---

## Pre-Loaded Flagship Cases

Explore immediately with zero setup or API key required:

1. **B2B Drywall & Gypsum Profitability Turnaround** *(ApexBuild Interiors)* — *EBITDA dropped 4.2% despite 11.8% YoY revenue growth across South & West India.* Includes 117-opportunity funnel, regional margin vs. rebate leakage chart, raw material variance, and SKU mix diagnostics.
2. **Commercial Credit Origination DMAIC Turnaround** *(Meridian Commercial Bank)* — *Commercial loan turnaround spiked from 4.2 days to 9.6 days, causing 18% drop-off.* Includes cycle-time Pareto, rework loops %, SLA breach breakdown, and straight-through processing roadmap.
3. **Tier-2 Dark Store Profitability & AOV Turnaround** *(SwiftCart Express)* — *Tier-2 dark stores running at -₹34 contribution margin per order.* Includes CAC vs. cumulative LTV curve, delivery batching cost chart, and AOV sensitivity sliders.
4. **Mid-Market SaaS NRR & Expansion Playbook** *(PulseStack Cloud)* — *Net revenue retention fell from 114% to 92% in 3 quarters.* Includes cohort retention heatmap table, churn attribution, and hybrid usage-pricing expansion.

---

## Complete File Structure (What You Need to Run It)

Every file required to run **IssueTree Studio** is already inside this repository (the only file you optionally create yourself is `.env.local` for your private Gemini API key):

```text
issuetree-studio/
├── package.json                        # Project scripts & dependencies
├── package-lock.json                   # Locked dependency versions
├── next.config.ts                      # Next.js 16 configuration
├── tsconfig.json                       # TypeScript settings & "@/*" alias
├── eslint.config.mjs                   # ESLint configuration
├── .gitignore                          # Protects node_modules, .next, and .env.local
├── .env.example                        # Safe template showing GEMINI_API_KEY=
├── LICENSE                             # MIT License
├── README.md                           # Full documentation (this file)
└── src/
    ├── app/
    │   ├── layout.tsx                  # Google Fonts (Plus Jakarta Sans, Inter, JetBrains Mono) + metadata
    │   ├── globals.css                 # Google Material Design 3 light/dark tokens, sliders & @media print PDF styles
    │   ├── page.tsx                    # Entry page mounting IssueTreeStudioApp
    │   └── api/
    │       ├── generate-tree/route.ts  # Gemini 3.5 Flash Lite custom case & issue tree generator (+ retry & fallback)
    │       ├── random-problem/route.ts # Gemini 3.5 Flash Lite random industry problem inventor (+ 10-case fallback)
    │       ├── ai-copilot/route.ts     # Floating AI Partner Copilot & "Explain Simply" endpoint
    │       └── test-key/route.ts       # Live Gemini API key connection verifier
    ├── types/
    │   └── case.ts                     # TypeScript interfaces for CaseStudy, TreeNode, SqlEvidence, Levers, etc.
    ├── data/
    │   ├── cases.ts                    # All 4 richly populated flagship consulting case studies & SQL datasets
    │   └── templates.ts                # 5 MECE templates (Profitability, Market Entry, M&A, Pricing, Ops/DMAIC)
    ├── lib/
    │   ├── treeUtils.ts                # Tree traversal, add/edit/delete, Readiness Score, M3 status pills
    │   └── localGenerator.ts           # Deterministic offline case generator (runs smoothly with zero API key)
    └── components/
        ├── IssueTreeStudioApp.tsx      # Main state controller (cases, saved history, deep links, theme, modals)
        ├── StudioHeader.tsx            # M3 top app bar, Readiness Ring, New Problem, Practice, Share, Connect AI
        ├── LandingLibrary.tsx          # Hero, Gemini-style prompt bar, New AI Problem, saved cases & 4 flagship cards
        ├── Step1Framing.tsx            # Editable SCQA canvas, KPI cards, diagnostic charts & Swap Problem bar
        ├── Step2TreeBuilder.tsx        # Recursive left-to-right MECE issue tree with orthogonal lines & zoom
        ├── NodeInspectorDrawer.tsx     # Slide-out M3 inspector (edit text, status, confidence, inline SQL, add child)
        ├── Step3SqlValidator.tsx       # Evidence Lab with Simple View / Analyst SQL segmented toggle & sortable table
        ├── Step4FinancialSim.tsx       # Conservative/Base/Upside presets, sliders & Recharts Value Bridge waterfall
        ├── Step5ExecutiveMemo.tsx      # 1-page Minto Pyramid memo, 2×2 matrix, 90-day plan, Markdown & PDF export
        ├── CaseDiagnosticChart.tsx     # Domain charts (Funnel, Pareto, CAC/LTV, Cohort Heatmap) + plain-English strips
        ├── GrillMeBanner.tsx           # Practice Mode challenge prompt, hints, and partner-style scored feedback
        ├── AiCopilotDrawer.tsx         # Extended FAB + floating AI Partner Copilot chat sheet
        ├── SettingsModal.tsx           # BYOK Gemini API Key manager with Test Connection & localStorage privacy note
        ├── ShareModal.tsx              # Deep link copy, GitHub commands & plain-text LinkedIn post template
        └── Footer.tsx                  # Framework credits & GitHub/LinkedIn links
```

### Core Dependencies (installed automatically via `npm install`)
- `next`, `react`, `react-dom` — App Router framework & UI runtime
- `@google/genai` — Official Google Gemini SDK
- `recharts` — Interactive charts, Pareto, lines & waterfall bridges
- `framer-motion` — Smooth spring transitions & pill indicators
- `lucide-react` — Clean Google-style vector icons
- `canvas-confetti` — Celebration burst at 100% Case Readiness
- `tailwindcss` v4 + `typescript` — Styling & type safety

---

## How to Build Something Like This From Scratch

If you want to learn from or rebuild a similar AI consulting app:

1. **Scaffold Next.js with TypeScript & Tailwind:**
   ```bash
   npx create-next-app@latest issuetree-studio --typescript --tailwind --app --src-dir
   cd issuetree-studio
   npm install lucide-react framer-motion recharts @google/genai canvas-confetti
   npm install -D @types/canvas-confetti
   ```
2. **Design your data schema first (`src/types/case.ts`):** Define one clean `CaseStudy` contract containing `scqa`, `kpis`, recursive `rootNode: TreeNode`, `sqlEvidence`, `sensitivityLevers`, `actionMatrix`, `roadmap`, `diagnostic`, and `grillChallenge`.
3. **Create rich seed cases (`src/data/cases.ts`) + templates (`src/data/templates.ts`):** That way visitors can click and explore meaningful data immediately without waiting for an AI call or configuring keys.
4. **Build Material Design 3 tokens (`src/app/globals.css`):** Define light & dark tonal variables (`--md-surface`, `--md-primary`, `--md-primary-container`, `--md-success-container`, etc.) and print-only CSS rules (`@media print`).
5. **Add serverless AI endpoints (`src/app/api/*/route.ts`):**
   - Always accept an optional user-provided key (`body.apiKey`) **or** server env var (`process.env.GEMINI_API_KEY`).
   - Request structured JSON (`responseMimeType: "application/json"`) from `gemini-3.5-flash-lite` with a 1-retry guard for transient `503` spikes.
   - Always fall back gracefully to a deterministic local generator (`src/lib/localGenerator.ts`) so the app **never** breaks if a key is missing or rate-limited.
6. **Build the 5 interactive views + Practice Mode + AI Copilot Drawer:** Keep state clean in one client orchestrator (`IssueTreeStudioApp.tsx`), persist user-generated cases and BYOK key in `localStorage`, and sync `?case=...&step=...` to the URL for shareable deep links.
7. **Verify with `npm run build`**, commit without `.env.local`, push to GitHub, and deploy to Vercel.

---

## How to Run It on Your Computer (Mac / Windows / Linux)

### Prerequisites
- **[Node.js](https://nodejs.org/) v18.18 or newer** (v20+ or v22+ recommended) — verify with `node -v`
- **Git** — verify with `git --version`
- *(Optional)* A free **Gemini API key** from [Google AI Studio](https://aistudio.google.com/apikey)

### Steps
```bash
# 1. Clone the repository
git clone https://github.com/sannibhkar/issuetree-studio.git
cd issuetree-studio

# 2. Install all dependencies
npm install

# 3. (Optional) Enable server-side Gemini 3.5 Flash Lite AI
cp .env.example .env.local
# Open .env.local and set: GEMINI_API_KEY=your_real_key_here

# 4. Start the local dev server
npm run dev
```

Now open **[http://localhost:3000](http://localhost:3000)** in your browser.

*(Optional: to test a production build locally, run `npm run build` followed by `npm start`.)*

---

## Step-by-Step Guide: Deploy to Vercel (Free)

Follow these exact steps so anyone on the internet can open and use your live **IssueTree Studio**:

### Step 1 — Push Your Code to GitHub (if not pushed yet)
On your computer, open **Terminal** (Mac/Linux) or **PowerShell** (Windows):
```bash
cd /path/to/issuetree-studio
git push -u origin main
```
- **Username:** `sannibhkar`
- **Password:** A **GitHub Personal Access Token** with `repo` permission (create one at [github.com/settings/tokens](https://github.com/settings/tokens)).
- Verify your files appear at **[https://github.com/sannibhkar/issuetree-studio](https://github.com/sannibhkar/issuetree-studio)** — and confirm `.env.local` is **NOT** listed there!

### Step 2 — Sign In & Import into Vercel
1. Go to **[vercel.com/new](https://vercel.com/new)** and click **Continue with GitHub**.
2. Grant Vercel access to **`sannibhkar/issuetree-studio`** (if prompted).
3. Click **Import** next to **`issuetree-studio`**.

### Step 3 — Configure Build Settings & Environment Variable
1. Leave **Framework Preset** as `Next.js` (auto-detected), **Root Directory** as `./`, and **Build Command** as default (`next build`).
2. Expand **Environment Variables** and add:
   - **Key:** `GEMINI_API_KEY`
   - **Value:** *(paste your Gemini API key from [Google AI Studio](https://aistudio.google.com/apikey))*
   - **Environments:** keep **Production**, **Preview**, and **Development** checked.
   - Click **Add**.
   *(Skipping this step still works — visitors just use the Smart Local Engine unless they click **Connect AI** to paste their own key.)*

### Step 4 — Deploy!
1. Click **Deploy** and wait ~60 seconds.
2. Vercel prints your public URL (for example: `https://issuetree-studio.vercel.app`).
3. Click **Visit** to test:
   - Click **New AI Problem** to verify live Gemini problem generation.
   - Open **Ask AI Copilot** → click **Explain this case simply**.
   - Click **Share** → copy your live URL + ready-to-post LinkedIn caption!

### Step 5 — Updating Your Live Site Later
Whenever you change code and run:
```bash
git add -A
git commit -m "Describe your update"
git push
```
Vercel automatically rebuilds and updates your live URL within ~1 minute — zero manual redeploys!

---

## Troubleshooting & Security Tips

- **Never commit `.env.local`:** It is already excluded by `.gitignore`. Only `.env.example` (empty placeholder) belongs on GitHub.
- **If a Gemini key is ever shared publicly or in chat:** Regenerate/rotate it in [Google AI Studio](https://aistudio.google.com/apikey), then update `.env.local` locally and **Vercel → Project Settings → Environment Variables → Redeploy**.
- **If `gemini-2.5-flash` returns 404 on newer API keys:** This project already uses **`gemini-3.5-flash-lite`** across all routes.
- **Temporary `503 UNAVAILABLE` from Gemini:** All generative routes automatically retry once and fall back cleanly to the Smart Local Engine so the UI never crashes.
- **Personalize your links:** Before sharing widely, update `your-profile` (LinkedIn URL) inside `src/components/Footer.tsx`.
- **Clean local reset:** If `npm install` ever hits a cached issue, delete `node_modules` and `.next`, then re-run `npm install && npm run dev`.

---

## Frameworks Referenced
MECE Principle · Minto Pyramid Principle · SCQA Executive Storytelling · Six Sigma DMAIC · Hypothesis-Driven Problem Solving

## License
[MIT](./LICENSE) — Copyright (c) 2026 Sannibh Kar. Feel free to fork, learn from, customize, and share!
