import { Check } from "lucide-react";
import SectionHeader from "@/components/SectionHeader";
import { cn } from "@/lib/cn";

const KPIS = [
  { v: "$142.8K", l: "Claimable", tone: "text-emerald" },
  { v: "$89.4K", l: "Submitted", tone: "text-ink" },
  { v: "$4.2K", l: "Short-Pay Gap", tone: "text-navy" },
  { v: "3", l: "Pending Approvals", tone: "text-ink" },
] as const;

function ExecMock() {
  return (
    <div aria-hidden="true" className="rounded-xl border border-line bg-surface p-4">
      <div className="mb-3 flex items-center justify-between">
        <span className="text-[12px] font-medium text-ink">Recovery overview</span>
        <span className="text-[11px] text-ink-2">This quarter</span>
      </div>
      <div className="grid grid-cols-2 gap-2.5">
        {KPIS.map((k) => (
          <div key={k.l} className="rounded-lg border border-line bg-white px-3.5 py-3">
            <p className={cn("num text-[22px] font-semibold leading-none tracking-tight", k.tone)}>{k.v}</p>
            <p className="mt-2 text-[11.5px] text-ink-2">{k.l}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

function AnalystMock() {
  return (
    <div aria-hidden="true" className="rounded-xl border border-line bg-surface p-4">
      <div className="mb-3 flex items-center justify-between">
        <span className="text-[12px] font-medium text-ink">Contract Review</span>
        <span className="text-[11px] text-ink-2">Apex Industrial · SPA #4021</span>
      </div>
      <dl className="divide-y divide-line rounded-lg border border-line bg-white text-[12px]">
        <div className="flex items-center justify-between px-3.5 py-2.5">
          <dt className="text-ink-2">Agreement Type</dt>
          <dd className="inline-flex items-center gap-1.5 font-medium text-emerald">
            <Check size={12} strokeWidth={3} /> SPA (Verified)
          </dd>
        </div>
        <div className="flex items-center justify-between px-3.5 py-2.5">
          <dt className="text-ink-2">Matched items</dt>
          <dd className="num font-medium text-ink">3/3 SKUs matched</dd>
        </div>
        <div className="px-3.5 py-2.5">
          <dt className="text-ink-2">Source quote</dt>
          <dd className="mt-1 rounded bg-navy/10 px-2 py-1 font-mono text-[10.5px] text-ink ring-1 ring-navy/30">…4.5% on net qualified SPA purchases…</dd>
        </div>
      </dl>
      <div className="mt-3 flex justify-end">
        <span className="rounded-md bg-navy px-3.5 py-2 text-[12px] font-semibold text-white">Submit for approval</span>
      </div>
    </div>
  );
}

const CARDS = [
  {
    title: "For Finance & Ops Leaders",
    role: "Admin / Approver",
    body: "See total recoverable dollars, pending contract approvals, submitted batches, and unresolved short-pays in one view—with full approval controls.",
    Mock: ExecMock,
  },
  {
    title: "For Rebate Analysts",
    role: "Analyst",
    body: "Stop copying rates out of 40-page PDFs into fragile spreadsheets. Confirm flagged fields, run imports, and generate clean claim batches in minutes.",
    Mock: AnalystMock,
  },
] as const;

export default function WhoItsFor() {
  return (
    <section id="who-its-for" className="section bg-surface">
      <div className="container-x">
        <SectionHeader eyebrow="Who it's for" title="One workspace. Built for the whole finance & ops team." />
        <div className="mt-14 grid gap-5 lg:grid-cols-2">
          {CARDS.map(({ title, role, body, Mock }) => (
            <article key={title} data-reveal className="flex flex-col rounded-2xl border border-line bg-white p-6 md:p-7">
              <Mock />
              <p className="mt-8 text-xs font-medium text-ink-2">{role}</p>
              <h3 className="mt-1.5 text-2xl font-semibold">{title}</h3>
              <p className="mt-3 text-[15px] leading-relaxed text-ink-2">{body}</p>
            </article>
          ))}
        </div>
        <p data-reveal className="mt-6 text-[13px] text-ink-2">
          Product interface illustrations. All company names, SKUs, and dollar figures shown are illustrative.
        </p>
      </div>
    </section>
  );
}
