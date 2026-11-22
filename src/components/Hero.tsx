import { Component, lazy, Suspense, useRef, useState, useEffect, type ReactNode } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ArrowRight } from "lucide-react";
import BlurText from "@/components/ui/BlurText";
import RecoveryCard from "@/components/RecoveryCard";
import { btnPrimary, btnSecondary } from "@/lib/ui";
import { cn } from "@/lib/cn";

const HeroScene = lazy(() => import("@/components/HeroScene"));

class SceneBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    return this.state.failed ? null : this.props.children;
  }
}

function hasWebGL() {
  try {
    const c = document.createElement("canvas");
    return !!(c.getContext("webgl2") || c.getContext("webgl"));
  } catch {
    return false;
  }
}

function useCan3D() {
  const [ok, setOk] = useState(false);
  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 768px)");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setOk(desktop.matches && !reduced.matches && hasWebGL());
    update();
    desktop.addEventListener("change", update);
    reduced.addEventListener("change", update);
    return () => {
      desktop.removeEventListener("change", update);
      reduced.removeEventListener("change", update);
    };
  }, []);
  return ok;
}

export default function Hero() {
  const root = useRef<HTMLElement>(null);
  const can3D = useCan3D();

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from("[data-hero]", { y: 24, autoAlpha: 0, duration: 0.65, ease: "power3.out", stagger: 0.08 });
        gsap.from("[data-hero-card]", { y: 32, autoAlpha: 0, duration: 0.8, ease: "power3.out", delay: 0.2 });
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} id="top" className="relative isolate overflow-hidden pb-8 pt-32 lg:pt-40">
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-20"
        style={{
          backgroundImage:
            "radial-gradient(60% 50% at 78% 18%, rgb(11 31 58 / 0.07), transparent 70%), linear-gradient(rgb(11 31 58 / 0.045) 1px, transparent 1px), linear-gradient(90deg, rgb(11 31 58 / 0.045) 1px, transparent 1px)",
          backgroundSize: "auto, 56px 56px, 56px 56px",
          maskImage: "linear-gradient(to bottom, #000 55%, transparent 100%)",
        }}
      />
      {can3D && (
        <div
          className="absolute inset-0 -z-10 opacity-70 [mask-image:radial-gradient(75%_75%_at_72%_35%,#000_30%,transparent_100%)]"
          aria-hidden="true"
        >
          <SceneBoundary>
            <Suspense fallback={null}>
              <HeroScene />
            </Suspense>
          </SceneBoundary>
        </div>
      )}

      <div className="container-x grid items-center gap-16 lg:grid-cols-[1.08fr_0.92fr] lg:gap-12">
        <div>
          <p data-hero className="inline-flex max-w-full items-center gap-2.5 rounded-full border border-line bg-surface px-3.5 py-1.5">
            <span className="size-1.5 shrink-0 rounded-full bg-navy" />
            <span className="eyebrow !text-[11px] leading-tight">AI-powered rebate recovery for wholesale distributors</span>
          </p>

          <div role="heading" aria-level={1} className="mt-7 font-display text-[clamp(2.4rem,4.7vw,3.9rem)] font-semibold leading-[1.03] tracking-[-0.035em]">
            <BlurText text="Stop leaving rebates on the table." trigger="load" delay={55} stepDuration={0.3} blur={8} distance={22} direction="bottom" />
            <BlurText text="Start recovering." className="text-slate-500" trigger="load" delay={55} stepDuration={0.3} blur={8} distance={22} direction="bottom" />
          </div>

          <p data-hero className="mt-7 max-w-[560px] text-[17px] leading-[1.65] text-ink-2">
            Veyra Recover reads your manufacturer SPA and volume rebate agreements with AI, matches them against your sales and purchasing data, and builds audit-ready claims—so your team recovers every earned dollar without living in spreadsheets.
          </p>

          <div data-hero className="mt-9 flex flex-wrap gap-3">
            <a href="#demo" className={btnPrimary}>
              Book a demo <ArrowRight size={16} className="transition-transform group-hover:translate-x-0.5" />
            </a>
            <a href="#how-it-works" className={btnSecondary}>
              See how it works
            </a>
          </div>

          <p data-hero className={cn("mt-10 max-w-[540px] border-t border-line pt-6 text-sm leading-relaxed text-ink-2")}>
            Built specifically for wholesale distributors managing complex manufacturer SPAs, tiered volume rebates, and short-pay reconciliation.
          </p>
        </div>

        <div data-hero-card className="lg:pl-4">
          <RecoveryCard />
        </div>
      </div>
    </section>
  );
}
