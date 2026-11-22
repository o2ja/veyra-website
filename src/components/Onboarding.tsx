import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import SectionHeader from "@/components/SectionHeader";
import { ONBOARDING } from "@/lib/content";

gsap.registerPlugin(ScrollTrigger);

export default function Onboarding() {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(
        { wide: "(min-width: 768px) and (prefers-reduced-motion: no-preference)", narrow: "(max-width: 767px) and (prefers-reduced-motion: no-preference)" },
        (ctx) => {
          const wide = !!ctx.conditions?.wide;
          const line = wide ? "[data-line-x]" : "[data-line-y]";
          const tl = gsap.timeline({
            defaults: { ease: "none" },
            scrollTrigger: { trigger: "[data-steps]", start: "top 72%", end: "bottom 60%", scrub: 0.4 },
          });
          gsap.set(line, wide ? { scaleX: 0 } : { scaleY: 0 });
          gsap.set("[data-dot]", { backgroundColor: "#ffffff", borderColor: "#cbd5e1" });
          tl.to(line, wide ? { scaleX: 1, duration: 1 } : { scaleY: 1, duration: 1 }, 0);
          gsap.utils.toArray<HTMLElement>("[data-dot]").forEach((dot, i) => {
            tl.to(dot, { backgroundColor: "#0b1f3a", borderColor: "#0b1f3a", duration: 0.08 }, 0.02 + i * 0.46);
          });
        },
      );
    },
    { scope: root },
  );

  return (
    <section id="onboarding" className="section bg-surface">
      <div ref={root} className="container-x">
        <SectionHeader eyebrow="Onboarding" title="Map it. Validate it. Recover." />
        <div data-steps className="relative mt-16 grid gap-12 md:grid-cols-3 md:gap-10">
          <div aria-hidden="true" className="absolute left-0 right-0 top-3 hidden h-px bg-line md:block">
            <div data-line-x className="h-full origin-left bg-navy" />
          </div>
          <div aria-hidden="true" className="absolute bottom-3 left-3 top-3 w-px bg-line md:hidden">
            <div data-line-y className="h-full origin-top bg-navy" />
          </div>
          {ONBOARDING.map((o, i) => (
            <div key={o.when} data-reveal className="relative pl-12 md:pl-0 md:pt-14">
              <span data-dot className="absolute left-0 top-0 size-6 rounded-full border-2 border-navy bg-navy" />
              <p className="num text-sm text-navy">
                {o.when}
                <span className="sr-only"> — step {i + 1}</span>
              </p>
              <h3 className="mt-2 text-2xl font-semibold">{o.title}</h3>
              <p className="mt-3 max-w-[340px] text-[15px] leading-relaxed text-ink-2">{o.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
