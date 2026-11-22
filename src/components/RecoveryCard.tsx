import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { BadgeCheck, Quote } from "lucide-react";
import CountUp from "@/components/ui/CountUp";
import { cn } from "@/lib/cn";

const ROWS = [
  { name: "Apex Industrial · SPA #4021", amount: "$18,420.00", status: "Ready to submit", tone: "emerald" },
  { name: "Meridian Supply · Q4 Volume Tier", amount: "$9,650.00", status: "Review 2 fields", tone: "navy" },
  { name: "Vanguard Mfg · Batch #118", amount: "$1,450.00", status: "Short-pay flagged", tone: "navy" },
] as const;

export function Pill({ tone, children }: { tone: "emerald" | "navy"; children: React.ReactNode }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 py-1 text-[11.5px] font-medium",
        tone === "emerald" ? "bg-emerald/12 text-emerald" : "bg-navy/12 text-navy",
      )}
    >
      <span className={cn("size-1.5 rounded-full", tone === "emerald" ? "bg-emerald" : "bg-navy")} />
      {children}
    </span>
  );
}

export default function RecoveryCard() {
  const chip = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.to(chip.current, { y: -7, duration: 3.2, ease: "sine.inOut", repeat: -1, yoyo: true });
    });
  });

  return (
    <div className="relative">
      <div className="rounded-2xl border border-line bg-white shadow-[0_40px_80px_-36px_rgba(11,31,58,0.35)]">
        <div className="flex items-center justify-between border-b border-line px-5 py-4">
          <div className="flex items-center gap-2.5">
            <span className="relative flex size-2">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald/60 motion-reduce:hidden" />
              <span className="relative inline-flex size-2 rounded-full bg-emerald" />
            </span>
            <span className="text-sm font-medium text-ink">Your recovery book</span>
          </div>
          <span className="text-xs text-ink-2">Today</span>
        </div>

        <div className="px-5 pb-5 pt-6">
          <div className="flex items-end justify-between gap-4">
            <div>
              <div className="num text-[clamp(2.2rem,4.4vw,3rem)] font-semibold leading-none tracking-[-0.04em] text-ink">
                <CountUp to={142850} prefix="$" separator="," duration={1.6} delay={0.55} trigger="load" easing="expo" />
              </div>
              <p className="mt-2 text-sm font-medium text-emerald">Ready to claim</p>
            </div>
          </div>
          <p className="mt-4 text-[13px] text-ink-2">14 agreements tracked · 3 short-pays flagged</p>

          <ul className="mt-5 divide-y divide-line rounded-xl border border-line bg-surface">
            {ROWS.map((r) => (
              <li key={r.name} className="flex flex-col items-start gap-2 px-4 py-3.5 sm:flex-row sm:items-center sm:justify-between">
                <div className="min-w-0">
                  <p className="truncate text-[13.5px] font-medium text-ink">{r.name}</p>
                  <p className="num mt-0.5 text-[13px] text-ink-2">{r.amount}</p>
                </div>
                <Pill tone={r.tone}>{r.status}</Pill>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div
        ref={chip}
        className="relative -mt-3 ml-5 flex w-fit max-w-[270px] items-start gap-2.5 rounded-xl border border-line bg-white p-3 shadow-[0_20px_40px_-20px_rgba(11,31,58,0.3)] lg:ml-8"
      >
        <Quote size={14} className="mt-0.5 shrink-0 text-navy" />
        <div>
          <p className="text-[12px] leading-snug text-ink">“…4.5% rebate on qualified SPA purchases…”</p>
          <p className="mt-1 flex items-center gap-1 text-[11px] text-ink-2">
            <BadgeCheck size={12} className="text-emerald" /> Source quote · p.7
          </p>
        </div>
      </div>
    </div>
  );
}
