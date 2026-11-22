# Veyra Recover — Marketing Website Specification (`veyrarecover.com`)

> **Purpose:** Complete engineering, visual craft, motion, 3D/graphics, copy, and deployment blueprint for the official **Veyra Recover** B2B SaaS marketing website.  
> **Target Audience:** CFOs, VPs of Finance, Operations Leaders, and Rebate Analysts at wholesale distributors (HVAC, electrical, plumbing, industrial supply, medical/auto distribution).  
> **Deployment Target:** Vercel (Static React SPA + 1 lightweight Vercel Serverless Function for demo emails — **no database, no backend dashboard**).

---

## 1. Mandatory Agent Skill Stack & Workflow

Use the following installed skills intentionally at each phase of the build:

- **Session & Process:**
  - Start with `task-observer` and `using-agent-skills` to orient cleanly.
  - Use `superpowers:brainstorming` briefly to lock visual composition & interactive graphics before scaffolding.
  - Use `superpowers:systematic-debugging` for any build, animation, WebGL, or API issue.
  - Use `headroom` for context hygiene across long steps.
- **Design & Visual Craft:**
  - Apply `design-taste-frontend`, `impeccable`, and `ui-ux-pro-max` so typography, spacing, contrast, alignment, and hierarchy feel like Stripe / Linear / Ramp—crisp, editorial, and restrained.
- **Motion & Smoothness:**
  - Apply `gsap-react` (`useGSAP()` with proper cleanup), `gsap-scrolltrigger`, `gsap-web` (Lenis ticker sync), `micro-interaction`, `javascript-animation`, and `accessible-animation` (`prefers-reduced-motion` full compliance).
- **3D & Interactive Graphics:**
  - Apply `react-three-fiber` (`@react-three/fiber`, `@react-three/drei`, `three`) for a **tasteful, lightweight, 60fps 3D architectural backdrop** (details in Section 3).
- **High-Craft UI Components (React Bits):**
  - Pull selective components from **React Bits** (`https://reactbits.dev`) via:
    `npx shadcn@latest add https://reactbits.dev/r/<Name>-TS-TW`
  - Recommended picks (use with restraint—never clutter):
    - `SplitText` or `BlurText` (Hero H1 reveal)
    - `CountUp` (Financial KPI counters like `$142,850`)
    - `SpotlightCard` (Features & Security cards subtle cursor light)
    - `ShinyText` or `Magnet` (Primary CTA / Eyebrow micro-polish)
- **Pre-Ship Security:**
  - Run `security-audit` before finishing (validate `/api/demo-request.ts`, input sanitization, honeypot, rate/body limits, headers, and zero leaked secrets).

---

## 2. Tech Stack & Serverless Email Setup

- **Framework:** React 19 + TypeScript + Vite
- **Styling:** Tailwind CSS + `clsx` / `tailwind-merge` (shadcn-compatible setup for React Bits)
- **Motion:** `gsap` (`ScrollTrigger`, `useGSAP`), `lenis`
- **3D Graphics:** `three`, `@react-three/fiber`, `@react-three/drei` (lazy-loaded with graceful WebGL fallback)
- **Icons:** `lucide-react`
- **Form Delivery (No Backend DB / No Dashboard):**
  - Single Vercel Serverless Function at `/api/demo-request.ts` using **Resend** (`resend`) to send formatted HTML + plain-text emails straight to the founder's inbox (`DEMO_RECIPIENT_EMAIL`).
  - Include honeypot field (`company_website`), strict server-side validation, HTML escaping on all user inputs, and clean loading / success / error UI states.
  - Document required env vars in `.env.example`:
    - `RESEND_API_KEY`
    - `DEMO_RECIPIENT_EMAIL` (e.g., `founder@veyrarecover.com`)
    - `DEMO_FROM_EMAIL` (e.g., `Veyra Recover <noreply@veyrarecover.com>`)
- **Logo Integration:**
  - Inspect the company logo file placed in this project folder first. Adapt navbar contrast, sizing, and browser favicon (`index.html`) so the logo renders sharp and clean with zero clipping.

---

## 3. Visual Direction, Graphics & 3D Art Direction

**Aesthetic Goal:** Ultra-clean, smooth, executive-grade B2B fintech. Every graphic and animation must **explain the product or elevate clarity**—zero noisy templates, zero neon purple AI slop, zero stock photos.

### Color System (Match Logo Contrast — Default Obsidian Enterprise)
- **Canvas:** `#090B10` (deep obsidian)
- **Elevated Surface / Cards:** `#11141C` with hairline `1px solid rgba(255,255,255,0.08)` borders
- **Typography:** `#F5F7FA` primary ink, `#94A0B4` secondary ink, `#5E697D` muted labels
- **Accents:**
  - Warm Amber / Copper `#E8923F` (brand highlight, active extraction citations, flagged items)
  - Emerald `#22C55E` (verified claims, recovered cash, approved status)
  - Crisp White CTA `#F5F7FA` with `#090B10` text

### Typography
- **Display / Headings:** `Plus Jakarta Sans` or `Inter Tight` (tight tracking `-0.03em`)
- **Body:** `Inter` (`16px` base, `1.6` line-height)
- **Numbers / Dollars / SKUs:** `JetBrains Mono` with `font-variant-numeric: tabular-nums`

### Signature Graphics & 3D Elements
1. **Hero 3D Ambient Canvas (`react-three-fiber` — Lazy-Loaded):**
   - A subtle, precision-engineered **3D isometric glass/wireframe ledger grid & floating translucent data planes** in the Hero background (slow mouse-reactive parallax + gentle drift, muted obsidian/copper/emerald reflections).
   - Must stay strictly under 30% visual weight so typography remains razor-sharp, capped at `dpr={[1, 1.5]}`, paused when off-screen, and replaced by a crisp static radial/grid fallback on mobile or `prefers-reduced-motion`.
2. **Interactive Product Graphics (Real React/SVG UI Mockups):**
   - **Hero Recovery Book Card:** Live-animated recovery dashboard card showing `$142,850` ready to claim (animated via `CountUp`), active agreements, and status pills.
   - **How It Works Visual Flow:** Custom crisp animated SVG/HTML mini-diagrams inside each of the 3 steps:
     - Step 01: PDF contract snippet with animated amber highlight beam extracting `4.5% SPA Rebate` + citation badge.
     - Step 02: Human-in-the-loop review checklist flipping from `Needs decision` → `Approved`.
     - Step 03: Claim batch summary + remittance reconciliation bar flagging a `$150.00` short-pay cleanly.
   - **Who It's For Split Mockups:** Two high-craft mini UI panels (Executive KPI bar vs. Analyst Contract Review workspace).
   - **Security Visual Accent:** Subtle animated SVG isolation/shield grid illustrating Row-Level Security tenant isolation + sealed audit chain.

---

## 4. Page Architecture & Exact Copy

### 4.1 Sticky Navigation Bar
- **Left:** Veyra Recover Logo (`#top`)
- **Center (Desktop):** `How it works` (`#how-it-works`), `Features` (`#features`), `Security` (`#security`), `FAQ` (`#faq`)
- **Right:**
  - `Sign in` → `https://app.veyrarecover.com`
  - Primary CTA: `Book a demo` (smooth-scrolls to `#demo`)
- **Behavior:** Transparent at top; transitions smoothly on scroll (`> 24px`) to frosted obsidian glass (`backdrop-blur-md`) with bottom hairline border. Clean animated mobile drawer.

---

### 4.2 Hero Section (`#top`)
- **Eyebrow Badge:** `AI-POWERED REBATE RECOVERY FOR WHOLESALE DISTRIBUTORS`
- **Headline (H1):**  
  `Stop leaving rebates on the table.`  
  `Start recovering.`
- **Subheadline:**  
  `Veyra Recover reads your manufacturer SPA and volume rebate agreements with AI, matches them against your sales and purchasing data, and builds audit-ready claims—so your team recovers every earned dollar without living in spreadsheets.`
- **CTAs:**
  - Primary: `Book a demo` (scrolls to `#demo`)
  - Secondary: `See how it works` (scrolls to `#how-it-works`)
- **Credibility Line:**  
  `Built specifically for wholesale distributors managing complex manufacturer SPAs, tiered volume rebates, and short-pay reconciliation.`
- **Hero Visual Card ("Your recovery book — Today"):**
  - Primary KPI: `$142,850` — `Ready to claim`
  - Secondary KPI: `14 agreements tracked · 3 short-pays flagged`
  - Rows:
    1. `Apex Industrial · SPA #4021` — `$18,420.00` — `Ready to submit` (emerald)
    2. `Meridian Supply · Q4 Volume Tier` — `$9,650.00` — `Review 2 fields` (amber)
    3. `Vanguard Mfg · Batch #118` — `$1,450.00` — `Short-pay flagged` (amber)
- **3 Value Micro-Pillars below Hero:**
  1. **Every earned dollar, found.** Complex SPAs, exclusions, and tier thresholds calculated automatically.
  2. **AI reads the PDF. You stay in control.** Every extracted clause links back to the exact quote—nothing approves itself.
  3. **Nothing slips. Nothing expires.** Claims, batches, remittances, and short-pays tracked in one audit trail.

---

### 4.3 How It Works (`#how-it-works`)
- **Eyebrow:** `HOW IT WORKS`
- **Headline:** `Three steps. From PDF contract to cash recovered.`
- **Subtext:** `Veyra Recover turns messy manufacturer agreements and ERP exports into verified, ready-to-submit rebate claims.`
- **3 Numbered Step Cards (with custom animated mini-graphics):**
  - **`01` — Upload contracts & data.**  
    Drop in manufacturer SPA or volume rebate PDFs alongside your CSV/XLSX sales and item data. AI extracts rates, dates, tiers, and exclusions in seconds—with source quotes for every field.
  - **`02` — Review & approve rules.**  
    Your team reviews only what needs a decision, verifies matched SKUs and customers, and routes the agreement for formal approval. Every calculation runs on approved, versioned rules.
  - **`03` — Claim, reconcile, recover.**  
    Generate manufacturer-ready claim batches, upload remittances when payments arrive, and immediately surface short-pays and write-offs with full audit history.

---

### 4.4 Features Grid (`#features`)
- **Eyebrow:** `FEATURES`
- **Headline:** `Built to turn contract complexity into recovered margin.`
- **6 Spotlight Cards (3×2 desktop grid):**
  1. **AI Contract Extraction with Citations** — Extracts SPA and volume rebate terms from PDFs and links every value to the exact source quote.
  2. **Human-in-the-Loop Contract Review** — Only flags fields that need a human decision. Approve agreements with full version history before a single dollar is calculated.
  3. **SPA & Tiered Volume Calculations** — Handles per-SKU special pricing, product scopes, exclusions, date bases, and multi-tier thresholds accurately.
  4. **Spreadsheet-Ready Imports** — Import sales, master data, and pricing schedules via CSV or XLSX with built-in validation and SKU matching.
  5. **Claim Batches & Manufacturer Exports** — Group verified claims into clean, auditable submission batches ready to send to manufacturers.
  6. **Remittance & Short-Pay Reconciliation** — Match incoming manufacturer payments line-by-line, catch underpayments instantly, and track write-off approvals.

---

### 4.5 Who It's For (`#who-its-for`)
- **Eyebrow:** `WHO IT'S FOR`
- **Headline:** `One workspace. Built for the whole finance & ops team.`
- **Card 1 — For Finance & Ops Leaders (Admin / Approver):**
  - Copy: *See total recoverable dollars, pending contract approvals, submitted batches, and unresolved short-pays in one view—with full approval controls.*
  - Mini UI Mockup: KPI bar (`$142.8K Claimable`, `$89.4K Submitted`, `$4.2K Short-Pay Gap`, `3 Pending Approvals`).
- **Card 2 — For Rebate Analysts:**
  - Copy: *Stop copying rates out of 40-page PDFs into fragile spreadsheets. Confirm flagged fields, run imports, and generate clean claim batches in minutes.*
  - Mini UI Mockup: Contract Review panel showing `Agreement Type: SPA (Verified)`, `3/3 SKUs matched`, `Submit for approval`.
- **Footnote:** *Product interface illustrations. All company names, SKUs, and dollar figures shown are illustrative.*

---

### 4.6 Security & Governance (`#security`)
> **ACCURACY RULE:** Only state controls genuinely implemented in Veyra Recover today. Do **NOT** claim Microsoft/Okta SSO or live ERP write-back.

- **Eyebrow:** `SECURITY & GOVERNANCE`
- **Headline:** `Your pricing and contracts stay strictly yours.`
- **4 Security Pillars:**
  1. **Strict Tenant Isolation** — Database-level Row-Level Security (RLS) ensures your agreements, sales data, and claims are strictly isolated from every other organization.
  2. **Role-Based Access & Approvals** — Dedicated roles for `Admin`, `Approver`, `Analyst`, and `Viewer`. Analysts prepare drafts and claims; only Approvers and Admins can approve contracts and write-offs.
  3. **2FA & Protected Sessions** — Built-in two-factor authentication (TOTP + recovery codes), trusted device controls, and step-up verification for sensitive admin actions.
  4. **Sealed Audit Trail & Encrypted Storage** — Every agreement approval, claim action, and write-off is logged in a tamper-evident audit trail, with encryption in transit (HTTPS/HSTS) and controlled per-tenant AI settings.

---

### 4.7 Onboarding Timeline (`#onboarding`)
- **Eyebrow:** `ONBOARDING`
- **Headline:** `Map it. Validate it. Recover.`
- **3 Animated Progress Steps (connected by a GSAP ScrollTrigger drawing line):**
  - **Day 1 — Map your agreements:** One 45-minute working session with your ops or finance lead to load your master data and top manufacturer contracts.
  - **Week 1 — Run in parallel:** Veyra Recover processes your real SPAs and sales exports alongside your current spreadsheets until every dollar matches.
  - **Go-Live — Full team recovery:** Invite your analysts and approvers, retire fragile spreadsheets, and start submitting audit-ready claim batches.

---

### 4.8 Mid-Page CTA Banner
- **Headline:** `More margin recovered. Same team.`
- **Subtext:** `Book a 20-minute live demo and see Veyra Recover run on a real manufacturer SPA.`
- **Button:** `Book a demo` (`#demo`)

---

### 4.9 FAQ Accordion (`#faq`)
Smooth height-animated accordion with `+` / `×` rotation:
1. **What does Veyra Recover actually do?**  
   Veyra Recover automates the end-to-end manufacturer rebate lifecycle: AI reads your SPA and volume rebate PDFs, matches them against your sales data, calculates claimable dollars, generates claim batches, and reconciles remittances and short-pays.
2. **Do we need a complex ERP integration to start?**  
   No. You can start immediately using standard CSV or XLSX exports from any ERP (Eclipse, Prophet 21, NetSuite, SAP, Infor, etc.) with built-in validation and SKU matching.
3. **Does the AI automatically approve contracts or submit claims?**  
   Never. AI extracts terms and cites the exact quote from the PDF, but every contract must be reviewed and formally approved by an authorized Approver or Admin before calculations or claims are finalized.
4. **How do you protect our confidential manufacturer pricing?**  
   Every workspace is strictly isolated using database Row-Level Security, encrypted over HTTPS, protected by 2FA and role-based permissions, and backed by an immutable audit trail. AI extraction is also gated by a per-tenant switch.
5. **How long does it take to go live?**  
   Most distributors upload their first agreements and see verified claim calculations within their first week—no multi-month IT project required.
6. **How is pricing structured?**  
   Simple annual SaaS pricing based on your organization's agreement volume and team size. We'll walk through exact numbers on your demo call.

---

### 4.10 Book a Demo Section (`#demo`)
- **Left Column:**
  - Headline: `Ready to see what you're leaving on the table?`
  - Subtext: `Book a live demo. We'll walk through contract extraction, claim generation, and short-pay reconciliation.`
  - Direct fallback: `Rather email directly?` → `hello@veyrarecover.com`
- **Right Column (Demo Form → `POST /api/demo-request`):**
  - `First name` (required)
  - `Last name` (optional)
  - `Company` (required)
  - `Role` (required — placeholder: `CFO, VP Ops, Rebate Manager...`)
  - `Work email` (required, email validation)
  - `Current ERP` (optional — placeholder: `Prophet 21, Eclipse, NetSuite, Excel...`)
  - `Approximate active manufacturer agreements` (Select: `Under 10`, `10 – 50`, `50 – 200`, `200+`)
  - `Message (optional)` — `What would you like to see first?`
  - Hidden honeypot field (`company_website`)
  - Submit button: `Book my demo`
  - **Success State:** Smoothly transitions to a confirmation card (*"Request received — we'll reply within one business day."*).

---

### 4.11 Footer & Legal Modals
- **Left:** Veyra Recover logo + tagline (`AI-powered manufacturer rebate recovery for wholesale distributors.`)
- **Right Links:** `How it works`, `Features`, `Security`, `FAQ`, `Sign in`, `Privacy`, `Terms`, `Email us`
- **Bottom Line:** `© 2026 Veyra Recover. All rights reserved.`
- Include clean modal views for `Privacy Policy` and `Terms of Service` so there are zero dead `#` links.

---

## 5. Motion Choreography (GSAP + Lenis)

1. **Lenis + GSAP Sync (`gsap-web`):**
   - Initialize Lenis globally (`lerp: 0.08`, `smoothWheel: true`), sync with `gsap.ticker.add` and `ScrollTrigger.update`, and disable lag smoothing (`gsap.ticker.lagSmoothing(0)`).
   - Route all anchor links (`#how-it-works`, `#demo`, etc.) through `lenis.scrollTo()`.
2. **Hero Entrance (~0.85s total):**
   - Eyebrow → H1 (`SplitText`/`BlurText`) → Subheadline → CTAs stagger upward (`power3.out`, `stagger: 0.08`).
   - Hero Recovery Card lifts in (`delay: 0.2s`) and triggers `$142,850` `CountUp`.
3. **ScrollTrigger Choreography:**
   - Section headers and card grids reveal once (`once: true`, `start: "top 82%"`, `y: 24 -> 0`, `opacity: 0 -> 1`, `duration: 0.65`).
   - Onboarding timeline draws a smooth horizontal connecting line via ScrollTrigger `scrub`.
   - Step 01–03 mini-diagrams play a clean micro-animation when scrolled into view.
4. **Performance & Accessibility (`accessible-animation`):**
   - Use `useGSAP()` with automatic context cleanup so React StrictMode never duplicates timelines.
   - Respect `prefers-reduced-motion: reduce` (disable Lenis smooth wheel, WebGL motion, and scroll reveals cleanly).

---

## 6. SEO, LinkedIn Preview & Verification Checklist

- **Meta & OpenGraph (`index.html`):** Crisp `<title>`, `<meta name="description">`, `og:title`, `og:description`, `og:url` (`https://veyrarecover.com`), `og:image`, and Twitter Card tags for sharp **LinkedIn** link previews.
- **Before Shipping:**
  1. `npx tsc --noEmit` and `npm run build` pass with zero errors.
  2. Run `security-audit` across the codebase and `/api/demo-request.ts`.
  3. Verify `vercel.json` / serverless route structure works cleanly on Vercel.
  4. Visually inspect desktop (`1440px`), tablet (`768px`), and mobile (`375px`) — zero horizontal overflow, crisp logo, silky 60fps scroll, and working FAQ / Legal modals / Demo form states.