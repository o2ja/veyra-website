import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { Check, Flag, Quote } from "lucide-react";
import { cn } from "@/lib/cn";

gsap.registerPlugin(ScrollTrigger);

const frame = "relative min-h-[216px] overflow-hidden rounded-xl border border-line bg-surface p-4";

function useOnView(build: (tl: gsap.core.Timeline) => void) {
  const root = useRef<HTMLDivElement>(null);
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const tl = gsap.timeline({
          scrollTrigger: { trigger: root.current, start: "top 82%", once: true },
          defaults: { ease: "power3.out" },
        });
        build(tl);
      });
    },
    { scope: root },
  );
  return root;
}

export function ContractDiagram() {
  const root = useOnView((tl) => {
    tl.set("[data-hl]", { scaleX: 0, transformOrigin: "left center" })
      .set("[data-chip]", { autoAlpha: 0, y: 10 })
      .fromTo("[data-beam]", { xPercent: -120 }, { xPercent: 800, duration: 1.3, ease: "power2.inOut" })
      .to("[data-hl]", { scaleX: 1, duration: 0.5 }, 0.55)
      .to("[data-chip]", { autoAlpha: 1, y: 0, duration: 0.45, stagger: 0.12 }, 1);
  });
  const bar = "h-1.5 rounded-full bg-slate-200";
  return (
    <div ref={root} className={frame} role="img" aria-label="A PDF contract with the 4.5% SPA rebate clause highlighted and cited">
      <div className="space-y-2">
        <div className={cn(bar, "w-2/5 bg-slate-300")} />
        <div className={cn(bar, "w-full")} />
        <div className={cn(bar, "w-[88%]")} />
        <div className="relative my-3 rounded px-2 py-1.5">
          <span data-hl className="absolute inset-0 rounded bg-navy/10 ring-1 ring-navy/40" />
          <p className="relative font-mono text-[10.5px] leading-snug text-ink">…rebate of 4.5% on net qualified SPA purchases…</p>
        </div>
        <div className={cn(bar, "w-[94%]")} />
        <div className={cn(bar, "w-3/4")} />
      </div>
      <span
        data-beam
        className="pointer-events-none absolute inset-y-0 left-0 w-14 bg-gradient-to-r from-transparent via-navy/15 to-transparent"
      />
      <div className="absolute inset-x-4 bottom-4 flex flex-wrap gap-2">
        <span data-chip className="num inline-flex items-center gap-1.5 rounded-full bg-navy px-2.5 py-1 text-[11px] font-semibold text-white">
          4.5% SPA Rebate
        </span>
        <span data-chip className="inline-flex items-center gap-1.5 rounded-full border border-line bg-white px-2.5 py-1 text-[11px] text-ink-2">
          <Quote size={10} className="text-navy" /> p.7 · ¶3 cited
        </span>
      </div>
    </div>
  );
}

const CHECKS = ["Rate · 4.5%", "SKUs · 3 matched", "Dates · Jan–Dec"];

export function ReviewDiagram() {
  const root = useOnView((tl) => {
    tl.set("[data-ok]", { autoAlpha: 0, rotateX: -80 })
      .set("[data-needs]", { autoAlpha: 1, rotateX: 0 })
      .set("[data-final]", { autoAlpha: 0, y: 8 });
    CHECKS.forEach((_, i) => {
      tl.to(`[data-needs="${i}"]`, { autoAlpha: 0, rotateX: 80, duration: 0.3, ease: "power2.in" }, 0.7 + i * 0.65).to(
        `[data-ok="${i}"]`,
        { autoAlpha: 1, rotateX: 0, duration: 0.4 },
        ">",
      );
    });
    tl.to("[data-final]", { autoAlpha: 1, y: 0, duration: 0.4 }, ">0.1");
  });
  return (
    <div ref={root} className={cn(frame, "flex flex-col justify-between")} role="img" aria-label="A review checklist moving from Needs decision to Approved">
      <ul className="space-y-2.5">
        {CHECKS.map((c, i) => (
          <li key={c} className="flex items-center justify-between gap-3 rounded-lg border border-line bg-white px-3 py-2.5 [perspective:400px]">
            <span className="text-[12px] text-ink">{c}</span>
            <span className="relative h-6 w-[112px] shrink-0">
              <span data-needs={i} className="absolute inset-0 inline-flex items-center justify-center rounded-full bg-navy/12 opacity-0 text-[11px] font-medium text-navy">
                Needs decision
              </span>
              <span data-ok={i} className="absolute inset-0 inline-flex items-center justify-center gap-1 rounded-full bg-emerald/12 text-[11px] font-medium text-emerald">
                <Check size={11} strokeWidth={3} /> Approved
              </span>
            </span>
          </li>
        ))}
      </ul>
      <p data-final className="flex items-center gap-1.5 text-[11.5px] text-ink-2">
        <Check size={13} className="text-emerald" /> Agreement approved · rules v2 locked
      </p>
    </div>
  );
}

export function ClaimDiagram() {
  const root = useOnView((tl) => {
    tl.set("[data-fill]", { scaleX: 0, transformOrigin: "left center" })
      .set("[data-gap]", { scaleX: 0, transformOrigin: "left center" })
      .set("[data-flag]", { autoAlpha: 0, y: 10 })
      .to("[data-fill]", { scaleX: 1, duration: 0.9, ease: "power2.out" }, 0.2)
      .to("[data-gap]", { scaleX: 1, duration: 0.35 }, 1.05)
      .to("[data-flag]", { autoAlpha: 1, y: 0, duration: 0.45 }, 1.25);
  });
  return (
    <div ref={root} className={cn(frame, "flex flex-col justify-between")} role="img" aria-label="A claim batch reconciled against a remittance with a $150.00 short-pay flagged">
      <div>
        <div className="flex items-center justify-between text-[12px]">
          <span className="font-medium text-ink">Batch #118 · Vanguard Mfg</span>
          <span className="text-ink-2">Remittance</span>
        </div>
        <div className="num mt-3 flex justify-between text-[12px]">
          <span className="text-ink-2">
            Claimed <span className="text-ink">$1,600.00</span>
          </span>
          <span className="text-ink-2">
            Paid <span className="text-emerald">$1,450.00</span>
          </span>
        </div>
        <div className="mt-2.5 flex h-2.5 overflow-hidden rounded-full bg-slate-200">
          <span data-fill className="h-full w-[90.6%] bg-emerald" />
          <span data-gap className="h-full flex-1 bg-navy" />
        </div>
      </div>
      <div data-flag className="flex items-center justify-between gap-3 rounded-lg border border-navy/40 bg-navy/10 px-3 py-2.5">
        <span className="flex items-center gap-2 text-[12px] font-medium text-navy">
          <Flag size={13} /> Short-pay flagged
        </span>
        <span className="num text-[13px] font-semibold text-navy">$150.00</span>
      </div>
    </div>
  );
}
