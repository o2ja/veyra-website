export const SIGN_IN_URL = "https://app.veyrarecover.com";
export const CONTACT_EMAIL = "hello@veyrarecover.com";

export const NAV_LINKS = [
  { label: "How it works", href: "#how-it-works" },
  { label: "Features", href: "#features" },
  { label: "Security", href: "#security" },
  { label: "FAQ", href: "#faq" },
] as const;

export const PILLARS = [
  {
    title: "Every earned dollar, found.",
    body: "Complex SPAs, exclusions, and tier thresholds calculated automatically.",
  },
  {
    title: "AI reads the PDF. You stay in control.",
    body: "Every extracted clause links back to the exact quote—nothing approves itself.",
  },
  {
    title: "Nothing slips. Nothing expires.",
    body: "Claims, batches, remittances, and short-pays tracked in one audit trail.",
  },
] as const;

export const STEPS = [
  {
    n: "01",
    title: "Upload contracts & data.",
    body: "Drop in manufacturer SPA or volume rebate PDFs alongside your CSV/XLSX sales and item data. AI extracts rates, dates, tiers, and exclusions in seconds—with source quotes for every field.",
  },
  {
    n: "02",
    title: "Review & approve rules.",
    body: "Your team reviews only what needs a decision, verifies matched SKUs and customers, and routes the agreement for formal approval. Every calculation runs on approved, versioned rules.",
  },
  {
    n: "03",
    title: "Claim, reconcile, recover.",
    body: "Generate manufacturer-ready claim batches, upload remittances when payments arrive, and immediately surface short-pays and write-offs with full audit history.",
  },
] as const;

export const FEATURES = [
  {
    icon: "quote",
    title: "AI Contract Extraction with Citations",
    body: "Extracts SPA and volume rebate terms from PDFs and links every value to the exact source quote.",
  },
  {
    icon: "check",
    title: "Human-in-the-Loop Contract Review",
    body: "Only flags fields that need a human decision. Approve agreements with full version history before a single dollar is calculated.",
  },
  {
    icon: "calc",
    title: "SPA & Tiered Volume Calculations",
    body: "Handles per-SKU special pricing, product scopes, exclusions, date bases, and multi-tier thresholds accurately.",
  },
  {
    icon: "sheet",
    title: "Spreadsheet-Ready Imports",
    body: "Import sales, master data, and pricing schedules via CSV or XLSX with built-in validation and SKU matching.",
  },
  {
    icon: "batch",
    title: "Claim Batches & Manufacturer Exports",
    body: "Group verified claims into clean, auditable submission batches ready to send to manufacturers.",
  },
  {
    icon: "scale",
    title: "Remittance & Short-Pay Reconciliation",
    body: "Match incoming manufacturer payments line-by-line, catch underpayments instantly, and track write-off approvals.",
  },
] as const;

export const SECURITY = [
  {
    title: "Strict Tenant Isolation",
    body: "Database-level Row-Level Security (RLS) ensures your agreements, sales data, and claims are strictly isolated from every other organization.",
  },
  {
    title: "Role-Based Access & Approvals",
    body: "Dedicated roles for Admin, Approver, Analyst, and Viewer. Analysts prepare drafts and claims; only Approvers and Admins can approve contracts and write-offs.",
  },
  {
    title: "2FA & Protected Sessions",
    body: "Built-in two-factor authentication (TOTP + recovery codes), trusted device controls, and step-up verification for sensitive admin actions.",
  },
  {
    title: "Sealed Audit Trail & Encrypted Storage",
    body: "Every agreement approval, claim action, and write-off is logged in a tamper-evident audit trail, with encryption in transit (HTTPS/HSTS) and controlled per-tenant AI settings.",
  },
] as const;

export const ONBOARDING = [
  {
    when: "Day 1",
    title: "Map your agreements",
    body: "One 45-minute working session with your ops or finance lead to load your master data and top manufacturer contracts.",
  },
  {
    when: "Week 1",
    title: "Run in parallel",
    body: "Veyra Recover processes your real SPAs and sales exports alongside your current spreadsheets until every dollar matches.",
  },
  {
    when: "Go-Live",
    title: "Full team recovery",
    body: "Invite your analysts and approvers, retire fragile spreadsheets, and start submitting audit-ready claim batches.",
  },
] as const;

export const FAQ = [
  {
    q: "What does Veyra Recover actually do?",
    a: "Veyra Recover automates the end-to-end manufacturer rebate lifecycle: AI reads your SPA and volume rebate PDFs, matches them against your sales data, calculates claimable dollars, generates claim batches, and reconciles remittances and short-pays.",
  },
  {
    q: "Do we need a complex ERP integration to start?",
    a: "No. You can start immediately using standard CSV or XLSX exports from any ERP (Eclipse, Prophet 21, NetSuite, SAP, Infor, etc.) with built-in validation and SKU matching.",
  },
  {
    q: "Does the AI automatically approve contracts or submit claims?",
    a: "Never. AI extracts terms and cites the exact quote from the PDF, but every contract must be reviewed and formally approved by an authorized Approver or Admin before calculations or claims are finalized.",
  },
  {
    q: "How do you protect our confidential manufacturer pricing?",
    a: "Every workspace is strictly isolated using database Row-Level Security, encrypted over HTTPS, protected by 2FA and role-based permissions, and backed by an immutable audit trail. AI extraction is also gated by a per-tenant switch.",
  },
  {
    q: "How long does it take to go live?",
    a: "Most distributors upload their first agreements and see verified claim calculations within their first week—no multi-month IT project required.",
  },
  {
    q: "How is pricing structured?",
    a: "Simple annual SaaS pricing based on your organization's agreement volume and team size. We'll walk through exact numbers on your demo call.",
  },
] as const;

export const AGREEMENT_OPTIONS = ["Under 10", "10 – 50", "50 – 200", "200+"] as const;
