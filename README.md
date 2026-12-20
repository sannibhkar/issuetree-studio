<div align="center">

# 🌳 IssueTree Studio

**An AI-powered structured problem-solving & MECE consulting workbench**  
Built with **Next.js 16** · **React 19** · **TypeScript** · **Google Material Design 3** · **Gemini 3.5 Flash Lite**

### 🚀 Live Public App: **[issuetree-studio.vercel.app](https://issuetree-studio.vercel.app)**

[![Live Demo](https://img.shields.io/badge/Live%20Demo-issuetree--studio.vercel.app-0B57D0?style=for-the-badge&logo=vercel&logoColor=white)](https://issuetree-studio.vercel.app)
[![GitHub Repo](https://img.shields.io/badge/Source-GitHub-181717?style=for-the-badge&logo=github&logoColor=white)](https://github.com/sannibhkar/issuetree-studio)
[![Gemini AI](https://img.shields.io/badge/AI-Gemini%203.5%20Flash%20Lite-1A73E8?style=for-the-badge&logo=googlegemini&logoColor=white)](https://ai.google.dev/)
[![Material Design 3](https://img.shields.io/badge/UI-Material%20Design%203-146C2E?style=for-the-badge)](https://m3.material.io/)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue?style=for-the-badge)](./LICENSE)

<br/>

![IssueTree Studio — Landing Hero & AI Problem Gallery](docs/screenshots/01-landing-hero.png)

</div>

---

## 🧭 Table of Contents
1. [🎓 Why I Built This (The MBA Story)](#-why-i-built-this-the-mba-story)
2. [🖼️ Live App Walkthrough (Screenshots)](#️-live-app-walkthrough-screenshots)
3. [🔘 What Every Button Does (Quick Guide)](#-what-every-button-does-quick-guide)
4. [📦 Pre-Loaded Flagship Case Studies](#-pre-loaded-flagship-case-studies)
5. [🛠️ Issues Faced & How I Fixed Them](#️-issues-faced--how-i-fixed-them)
6. [📁 Complete File Structure (Everything Needed to Run)](#-complete-file-structure-everything-needed-to-run)
7. [🧱 How to Build This From Scratch](#-how-to-build-this-from-scratch)
8. [💻 Run on Your Computer (Mac / Windows / Linux)](#-run-on-your-computer-mac--windows--linux)
9. [☁️ Deploy Your Own Copy to Vercel (Free)](#️-deploy-your-own-copy-to-vercel-free)
10. [📄 License & Consulting Frameworks](#-license--consulting-frameworks)

---

## 🎓 Why I Built This (The MBA Story)

### 😓 The Problem I Was Facing
While preparing for consulting interviews during my MBA (MBB, Big 4, boutique strategy, and business analytics roles), I kept running into the same three walls:

1. **Static PDF casebooks don't teach *how* to think.** Reading someone else's finished tree makes every case look obvious — until you face an unfamiliar prompt in a live interview and freeze.
2. **Solo practice has zero partner pushback.** At midnight, you don't have a partner asking *"Why are you checking plant costs before rebates?"* or *"Explain that chart to me in one sentence."*
3. **Quant and storytelling live in separate silos.** Prep usually splits *frameworks* (rough paper trees), *data* (SQL/Excel), *math* (back-of-the-envelope guesses), and *synthesis* (the final recommendation) — whereas real interviews expect all four connected seamlessly.

### 💡 How I Came Up With This Idea
I wished there was **one calm, visual, interactive studio** where any MBA student (or non-technical stakeholder!) could take a messy business problem from **headline → SCQA → MECE tree → data verdict → financial bridge → 1-page executive memo** — with **Gemini AI** acting as both a case generator and an on-demand consulting partner.

### ✅ What Issues This Solves

| Consulting Prep Pain Point | How IssueTree Studio Fixes It |
| :--- | :--- |
| Running out of fresh practice cases | **🔀 New AI Problem** invents unlimited, quantified scenarios across Aviation, Healthcare, EVs, FinTech, Renewables, Retail & SaaS — saved in **Your AI-Generated Problems**. |
| Rigid memorized frameworks | Interactive branching **MECE Issue Tree** with 5 switchable templates (*Profitability, Market Entry, M&A, Pricing, Ops/DMAIC*). |
| Guessing which branch matters most | **🔥 Practice Mode** masks answers and scores your prioritization (`Partner-Grade`, `Solid`, `Low-Yield`) with instant hints. |
| Getting intimidated by SQL & raw tables | **Evidence Lab** defaults to **Simple View** (plain-English verdict card + chart) with a one-click toggle to **Analyst SQL**. |
| Hand-waved numbers in recommendations | **Impact Sim** sliders & *Conservative / Base / Upside* presets update a live **Value Bridge Waterfall**, payback time, and ROI. |
| Struggling to summarize under pressure | **✨ Ask AI Copilot** simplifies jargon and writes 30-second CEO pitches; **1-Page Memo** exports PDF & Markdown. |

---

## 🖼️ Live App Walkthrough (Screenshots)

### 1️⃣ Overview — SCQA Storyline & Visual Fact Base
*Four plain-English boxes (Situation, Complication, Question, Day-1 Answer), KPI cards, and charts with **"In short:"** takeaways.*

![Step 1 Overview — SCQA Canvas and KPIs](docs/screenshots/02-step1-scqa.png)

### 2️⃣ Issue Tree — Interactive MECE Problem Map
*Branching left-to-right tree with orthogonal lines, zoom, template switching, status filters, slide-out inspector drawer, and **Practice Mode**.*

![Step 2 Issue Tree — Interactive MECE Canvas](docs/screenshots/03-step2-issue-tree.png)

### 3️⃣ Evidence Lab — Simple View + Analyst SQL Toggle
*Instant plain-English verdict banner & visual chart for non-technical readers — flip to **Analyst SQL** anytime for PostgreSQL CTEs & sortable tables.*

![Step 3 Evidence Lab — Simple View Verdict and Chart](docs/screenshots/04-step3-evidence-lab.png)

### 4️⃣ Impact Simulator — Live Sensitivity & Value Bridge
*Conservative / Base / Upside presets and expressive sliders recalculate projected end state, payback time, Year-1 ROI, and the waterfall bridge live.*

![Step 4 Impact Simulator — Value Bridge Waterfall](docs/screenshots/05-step4-impact-sim.png)

### 5️⃣ 1-Page Executive Memo — Ready to Print or Share
*Auto-synthesizes only **Proven** findings into a Main Recommendation, 3 Key Moves, 2×2 Impact vs. Effort Matrix, 90-Day Plan, Markdown copy & PDF export.*

![Step 5 Executive Memo — 2x2 Matrix and 90-Day Plan](docs/screenshots/06-step5-exec-memo.png)

---

## 🔘 What Every Button Does (Quick Guide)

| Button / Icon | Where | What It Does |
| :--- | :--- | :--- |
| **🔀 New AI Problem / New Problem** | Hero & Top Bar | Calls **Gemini 3.5 Flash Lite** (`/api/random-problem`) to invent a brand-new, realistic business problem across industries and auto-builds its entire 5-step studio. |
| **➤ Build Tree** | Hero / Swap Problem | Takes *any* problem statement you type + your chosen framework chip and builds a custom SCQA, MECE tree, KPIs, and SQL checks. |
| **Profitability / Market Entry / M&A / Pricing / Ops** | Prompt bar & Step 2 | Switches the MECE decomposition template instantly. |
| **🔥 Practice** | Top Bar | Turns on **Grill Me** interview mode — hides statuses & scores whichever branch you pitch investigating first with partner feedback. |
| **👁 Simple View / `</>` Analyst SQL** | Step 3 Header | Switches between plain-English verdicts + charts (*Simple*) and full copyable PostgreSQL queries + sortable output tables (*Analyst*). |
| **Conservative / Base / Upside** | Step 4 Header | Jumps all financial sensitivity sliders to realistic scenario presets and updates the Value Bridge chart instantly. |
| **✨ Ask AI Copilot** | Bottom-Right FAB | Opens your floating AI Partner chat drawer to explain jargon simply, draft a 30-second CEO pitch, or challenge blind spots. |
| **✨ Connect AI** | Top Bar | Lets visitors test the active server key or paste their own free Gemini key (stored strictly in browser `localStorage`) with a live **Test** button. |
| **🔗 Share** | Top Bar | Generates deep links (`?case=...&step=...`), copyable GitHub commands, and a ready-to-post LinkedIn caption. |
| **🌓 Sun / Moon** | Top Bar | Toggles smoothly between Google Material Design 3 **Light** and **Dark** themes. |
| **📋 Copy Markdown / 🖨 Export PDF** | Step 5 Header | Copies the executive memo as clean Markdown or triggers print-styled A4 PDF export (`@media print`). |
| **◎ Readiness Ring** | Top Bar | Tracks how many testable hypotheses you've resolved (`0–100%`) and fires a confetti celebration at `100%`! |

---

## 📦 Pre-Loaded Flagship Case Studies

1. **🏭 B2B Drywall & Gypsum Profitability Turnaround** *(ApexBuild Interiors)* — *EBITDA dropped 4.2% despite 11.8% YoY revenue growth.* (117-opportunity funnel, distributor rebate leakage, SKU mix)
2. **🏦 Commercial Credit Origination DMAIC Turnaround** *(Meridian Commercial Bank)* — *Loan turnaround spiked from 4.2 to 9.6 days.* (Cycle-time Pareto, rework loops %, SLA breaches)
3. **🛵 Tier-2 Dark Store Profitability & AOV Turnaround** *(SwiftCart Express)* — *Dark stores running at -₹34 CM/order.* (CAC vs. cumulative LTV curve, delivery batching density, AOV sliders)
4. **☁️ Mid-Market SaaS NRR & Expansion Playbook** *(PulseStack Cloud)* — *Net revenue retention fell from 114% to 92% in 3 quarters.* (Cohort retention heatmap, churn attribution, hybrid usage pricing)

---

## 🛠️ Issues Faced & How I Fixed Them

Real engineering challenges encountered while building, integrating Gemini AI, and deploying to Vercel — documented transparently:

| # | Issue Faced | Root Cause | How It Was Fixed |
| :-: | :--- | :--- | :--- |
| **1** | **Next.js 16 build error** on `/api/generate-tree` | `export const runtime = "nodejs"` conflicted with Next.js 16's default `cacheComponents` flag. | Removed the legacy segment config export — API routes run on Node.js by default. |
| **2** | **`lucide-react` missing `Github` / `Linkedin` exports** | `lucide-react` v1.94 removed brand icons from its static exports. | Swapped to semantic `Terminal` and `Globe` icons for zero-error compilation. |
| **3** | **Gemini API returned `404` on `gemini-2.5-flash`** | Google deprecated `gemini-2.5-flash` for newly issued API keys. | Upgraded all 3 AI routes (`/api/generate-tree`, `/api/random-problem`, `/api/ai-copilot`) and `/api/test-key` to **`gemini-3.5-flash-lite`**, verified live. |
| **4** | **Intermittent Gemini `503 UNAVAILABLE` spikes** | Temporary high-demand spikes caused occasional single-attempt failures. | Added an automatic 1-retry guard (700–900ms backoff) **plus** graceful fallback to the deterministic Smart Local Engine so the UI never breaks. |
| **5** | **Design felt too "generic AI dashboard"** | Initial dark-navy + glowing teal aesthetic looked overused and intimidating to non-technical readers. | Rebuilt the entire design system on **Google Material Design 3** tonal surfaces, `Plus Jakarta Sans` display typography, plain-English *"In short:"* chart captions, and **Simple View / Analyst SQL** toggle. |
| **6** | **Translucent modal backgrounds & overlapping code Copy button** | QA browser testing caught bleed-through behind the Share modal and `.git` text colliding with the Copy pill. | Applied explicit opaque surface backgrounds (`bg-white dark:bg-[#191D24]`), added right padding (`pr-20`) to the command box, stripped Markdown `**` from the LinkedIn caption, and widened the KPI card grid. |
| **7** | **Git push password prompt without a remembered password** | macOS Keychain had no GitHub PAT saved for HTTPS pushes. | Used the official GitHub CLI passwordless OAuth device flow (`gh auth login --web`) directly with the signed-in browser session. |
| **8** | **Vercel UI changed "Add New" & didn't expose env var before Redeploy** | Vercel's updated dashboard labels the button **Add Environment Variable** (Secret type), and new env vars only apply to fresh builds. | Added `GEMINI_API_KEY` as a **Secret** for Production, triggered a **Redeploy**, and verified `{"ok":true,"mode":"env","model":"gemini-3.5-flash-lite"}` live on `https://issuetree-studio.vercel.app/api/test-key`. |
| **9** | **Keeping API keys off GitHub** | `.env*` in `.gitignore` initially hid `.env.example` too. | Updated `.gitignore` with `!.env.example` so the empty template is tracked while `.env.local` remains strictly ignored and private. |

---

## 📁 Complete File Structure (Everything Needed to Run)

```text
issuetree-studio/
├── package.json                        # Scripts & dependencies (next, react, @google/genai, recharts, framer-motion)
├── package-lock.json                   # Locked versions for reproducible installs
├── next.config.ts                      # Next.js 16 configuration
├── tsconfig.json                       # TypeScript config + "@/*" path alias
├── eslint.config.mjs                   # ESLint rules
├── .gitignore                          # Ignores node_modules, .next, .env.local (keeps .env.example)
├── .env.example                        # Safe template showing GEMINI_API_KEY=
├── LICENSE                             # MIT License
├── README.md                           # Full documentation + screenshots (this file)
├── docs/
│   └── screenshots/                    # 6 live production screenshots embedded above
│       ├── 01-landing-hero.png
│       ├── 02-step1-scqa.png
│       ├── 03-step2-issue-tree.png
│       ├── 04-step3-evidence-lab.png
│       ├── 05-step4-impact-sim.png
│       └── 06-step5-exec-memo.png
└── src/
    ├── app/
    │   ├── layout.tsx                  # Google Fonts (Plus Jakarta Sans, Inter, JetBrains Mono) + OpenGraph metadata
    │   ├── globals.css                 # Material Design 3 light/dark tokens, sliders & @media print PDF styles
    │   ├── page.tsx                    # Entry point mounting IssueTreeStudioApp
    │   └── api/
    │       ├── generate-tree/route.ts  # Custom case & MECE tree builder (Gemini 3.5 Flash Lite + retry + fallback)
    │       ├── random-problem/route.ts # Random complex industry problem inventor (+ 10-case fallback bank)
    │       ├── ai-copilot/route.ts     # Floating AI Partner Copilot & "Explain Simply" assistant
    │       └── test-key/route.ts       # Live Gemini API key health check
    ├── types/
    │   └── case.ts                     # TypeScript schema for CaseStudy, TreeNode, SqlEvidence, Levers, Roadmap
    ├── data/
    │   ├── cases.ts                    # 4 richly populated flagship cases with realistic SQL datasets & charts
    │   └── templates.ts                # 5 switchable MECE framework templates
    ├── lib/
    │   ├── treeUtils.ts                # Tree CRUD, Readiness Score calculator & M3 status badge metadata
    │   └── localGenerator.ts           # Deterministic offline case generator (zero-key fallback)
    └── components/
        ├── IssueTreeStudioApp.tsx      # Main state controller (cases, saved history, deep links, theme, modals)
        ├── StudioHeader.tsx            # M3 app bar, Readiness Ring, New Problem, Practice, Share, Connect AI
        ├── LandingLibrary.tsx          # Hero, prompt bar, New AI Problem, saved cases & 4 flagship cards
        ├── Step1Framing.tsx            # Editable SCQA canvas, KPI cards, diagnostic charts & Swap Problem bar
        ├── Step2TreeBuilder.tsx        # Left-to-right recursive MECE issue tree with orthogonal lines & zoom
        ├── NodeInspectorDrawer.tsx     # Slide-out M3 inspector (edit, status, confidence, inline SQL, add child)
        ├── Step3SqlValidator.tsx       # Evidence Lab with Simple View / Analyst SQL segmented toggle & sortable table
        ├── Step4FinancialSim.tsx       # Conservative/Base/Upside presets, sliders & Recharts Value Bridge waterfall
        ├── Step5ExecutiveMemo.tsx      # 1-page Minto Pyramid memo, 2×2 matrix, 90-day plan, Markdown & PDF export
        ├── CaseDiagnosticChart.tsx     # Funnel, Pareto, CAC/LTV & Cohort Heatmap + plain-English strips
        ├── GrillMeBanner.tsx           # Practice Mode challenge prompt, hints & partner-style scored feedback
        ├── AiCopilotDrawer.tsx         # Extended FAB + floating AI Partner Copilot chat drawer
        ├── SettingsModal.tsx           # BYOK Gemini API Key manager with live Test button
        ├── ShareModal.tsx              # Deep links, GitHub commands & plain-text LinkedIn caption
        └── Footer.tsx                  # Framework credits & GitHub/LinkedIn links
```

---

## 🧱 How to Build This From Scratch

1. **Scaffold Next.js 16 + TypeScript + Tailwind v4:**
   ```bash
   npx create-next-app@latest issuetree-studio --typescript --tailwind --app --src-dir
   cd issuetree-studio
   npm install lucide-react framer-motion recharts @google/genai canvas-confetti
   npm install -D @types/canvas-confetti
   ```
2. **Define a single `CaseStudy` schema** (`src/types/case.ts`) connecting SCQA, KPIs, recursive tree nodes, SQL evidence, sensitivity levers, action matrix, roadmap, and Grill Me feedback.
3. **Seed 4 complete cases** (`src/data/cases.ts`) + **5 MECE templates** (`src/data/templates.ts`) so visitors get rich value on first load.
4. **Style with Material Design 3 CSS variables** (`src/app/globals.css`) for crisp Light/Dark tonal parity and `@media print` PDF export.
5. **Create 4 Next.js API routes** (`generate-tree`, `random-problem`, `ai-copilot`, `test-key`) calling **`gemini-3.5-flash-lite`** via `@google/genai` with retry + deterministic local fallback.
6. **Verify production build (`npm run build`)**, keep secrets in `.env.local`, push to GitHub, and deploy to Vercel.

---

## 💻 Run on Your Computer (Mac / Windows / Linux)

**Prerequisites:** [Node.js](https://nodejs.org/) v18.18+ (v20/22 recommended) and Git.

```bash
# 1. Clone the repo
git clone https://github.com/sannibhkar/issuetree-studio.git
cd issuetree-studio

# 2. Install packages
npm install

# 3. (Optional) Add your free Gemini API key from https://aistudio.google.com/apikey
cp .env.example .env.local
# Edit .env.local -> GEMINI_API_KEY=your_key_here

# 4. Run locally
npm run dev
```
Open **[http://localhost:3000](http://localhost:3000)**. *(Works even without a key via the Smart Local Engine!)*

---

## ☁️ Deploy Your Own Copy to Vercel (Free)

1. Click **[Deploy with Vercel](https://vercel.com/new/clone?repository-url=https://github.com/sannibhkar/issuetree-studio)** (or import your fork at [vercel.com/new](https://vercel.com/new)).
2. Under **Environment Variables**, click **Add Environment Variable**:
   - **Type:** `Secret`
   - **Key:** `GEMINI_API_KEY`
   - **Value:** Your Gemini API key from [Google AI Studio](https://aistudio.google.com/apikey)
   - **Environments:** `Production` (plus Preview/Development if desired)
3. Click **Deploy** — live in ~60 seconds!
4. Every future `git push` automatically rebuilds your live site.

> 🔒 **Security Tip:** Never commit `.env.local` to GitHub. If a key is ever pasted publicly, rotate it in [Google AI Studio](https://aistudio.google.com/apikey) and update Vercel → **Settings → Environment Variables → Redeploy**.

---

## 📄 License & Consulting Frameworks

- **License:** [MIT](./LICENSE) — Copyright (c) 2026 **Sannibh Kar**. Feel free to fork, learn from, and adapt for your own interview prep!
- **Methodologies Used:** MECE Principle · Minto Pyramid Principle · SCQA Storytelling · Six Sigma DMAIC · Hypothesis-Driven Problem Solving
