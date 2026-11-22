import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import SectionHeader from "@/components/SectionHeader";
import SpotlightCard from "@/components/ui/SpotlightCard";
import { SECURITY } from "@/lib/content";

gsap.registerPlugin(ScrollTrigger);

const TILE = 96;
const GAP = 22;
const X0 = 54;
const Y0 = 14;
const CHAIN = [0, 1, 2, 3, 4];
const HASHES = ["a3f9", "7c21", "e08d", "41b6", "9d5a"];

function IsolationVisual() {
  const root = useRef<SVGSVGElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const tl = gsap.timeline({ scrollTrigger: { trigger: root.current, start: "top 80%", once: true }, defaults: { ease: "power3.out" } });
        tl.from("[data-tile]", { scale: 0.7, autoAlpha: 0, duration: 0.5, stagger: { each: 0.05, from: "center" } })
          .from("[data-ring]", { autoAlpha: 0, duration: 0.4 }, 0.5)
          .from("[data-block]", { autoAlpha: 0, y: 8, duration: 0.4, stagger: 0.1 }, 0.7)
          .from("[data-link]", { autoAlpha: 0, duration: 0.3, stagger: 0.1 }, 0.8);
        gsap.fromTo("[data-seal]", { x: 0 }, { x: 4 * 82, duration: 2.4, ease: "power1.inOut", repeat: -1, repeatDelay: 1.2 });
        gsap.to("[data-ring]", { strokeDashoffset: -20, duration: 2.4, ease: "none", repeat: -1 });
      });
    },
    { scope: root },
  );

  return (
    <svg
      ref={root}
      viewBox="0 0 440 470"
      className="h-auto w-full"
      role="img"
      aria-label="Tenant isolation grid: each organization sits in its own sealed tile, with a linked audit chain beneath"
    >
      {Array.from({ length: 9 }, (_, i) => {
        const x = X0 + (i % 3) * (TILE + GAP);
        const y = Y0 + Math.floor(i / 3) * (TILE + GAP);
        const mine = i === 4;
        return (
          <g key={i} data-tile className="[transform-box:fill-box] origin-center">
            <rect x={x} y={y} width={TILE} height={TILE} rx={14} className={mine ? "fill-navy/10 stroke-navy" : "fill-white stroke-slate-200"} strokeWidth={mine ? 1.5 : 1} />
            {[0, 1, 2].map((r) => (
              <rect key={r} x={x + 16} y={y + 22 + r * 14} width={mine ? 64 - r * 12 : 48 - r * 8} height={4} rx={2} className={mine ? "fill-navy/40" : "fill-slate-200"} />
            ))}
            {mine ? (
              <text x={x + 16} y={y + TILE - 14} className="fill-navy font-sans text-[10px] font-semibold">
                Your tenant
              </text>
            ) : (
              <circle cx={x + TILE - 16} cy={y + 16} r={3} className="fill-muted/60" />
            )}
          </g>
        );
      })}
      <rect
        data-ring
        x={X0 + TILE + GAP - 7}
        y={Y0 + TILE + GAP - 7}
        width={TILE + 14}
        height={TILE + 14}
        rx={20}
        fill="none"
        strokeDasharray="4 6"
        className="stroke-navy/60"
      />
      <text x={220} y={Y0 + 3 * TILE + 2 * GAP + 30} textAnchor="middle" className="fill-ink-2 font-sans text-[11px]">
        Row-Level Security · one tenant boundary per organization
      </text>

      <g transform="translate(0 395)">
        {CHAIN.slice(0, 4).map((i) => (
          <line key={i} data-link x1={58 + i * 82 + 52} y1={17} x2={58 + (i + 1) * 82} y2={17} className="stroke-slate-300" strokeWidth={1.5} />
        ))}
        {CHAIN.map((i) => (
          <g key={i} data-block>
            <rect x={58 + i * 82} y={0} width={52} height={34} rx={8} className="fill-white stroke-slate-200" />
            <text x={58 + i * 82 + 26} y={21} textAnchor="middle" className="fill-ink-2 font-mono text-[10px]">
              {HASHES[i]}
            </text>
          </g>
        ))}
        <circle data-seal cx={58 + 26} cy={-9} r={4} className="fill-emerald" />
        <text x={220} y={62} textAnchor="middle" className="fill-ink-2 font-sans text-[11px]">
          Sealed, tamper-evident audit chain
        </text>
      </g>
    </svg>
  );
}

export default function Security() {
  return (
    <section id="security" className="section">
      <div className="container-x grid gap-14 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-16">
        <div>
          <SectionHeader eyebrow="Security & governance" title="Your pricing and contracts stay strictly yours." />
          <div className="mt-12 grid gap-4 sm:grid-cols-2">
            {SECURITY.map((s) => (
              <div key={s.title} data-reveal>
                <SpotlightCard
                  className="!h-full !rounded-2xl !p-6"
                  style={{ "--spotlight-card-surface": "#f8fafc", "--spotlight-card-border": "#e2e8f0", "--spotlight-card-shadow": "none" } as React.CSSProperties}
                  theme="light" spotlightColor="#0b1f3a"
                  intensity={0.5}
                  spotlightSize={220}
                >
                  <h3 className="text-[17px] font-semibold leading-snug">{s.title}</h3>
                  <p className="mt-2.5 text-[14.5px] leading-relaxed text-ink-2">{s.body}</p>
                </SpotlightCard>
              </div>
            ))}
          </div>
        </div>
        <div data-reveal className="rounded-2xl border border-line bg-surface p-4 sm:p-8">
          <IsolationVisual />
        </div>
      </div>
    </section>
  );
}
