import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import ValueStrip from "@/components/ValueStrip";
import HowItWorks from "@/components/HowItWorks";
import Features from "@/components/Features";
import WhoItsFor from "@/components/WhoItsFor";
import Security from "@/components/Security";
import Onboarding from "@/components/Onboarding";
import CtaBanner from "@/components/CtaBanner";
import Faq from "@/components/Faq";
import Demo from "@/components/Demo";
import Footer from "@/components/Footer";
import LegalModal, { type LegalKind } from "@/components/LegalModal";
import { initScroll, scrollToHash } from "@/lib/scroll";

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const root = useRef<HTMLDivElement>(null);
  const [legal, setLegal] = useState<LegalKind | null>(null);

  useEffect(() => {
    const destroy = initScroll();
    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element).closest<HTMLAnchorElement>('a[href^="#"]');
      const hash = a?.getAttribute("href");
      if (!hash || hash.length < 2) return;
      e.preventDefault();
      scrollToHash(hash);
    };
    document.addEventListener("click", onClick);
    document.fonts.ready.then(() => ScrollTrigger.refresh());
    return () => {
      document.removeEventListener("click", onClick);
      destroy();
    };
  }, []);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const els = gsap.utils.toArray<HTMLElement>("[data-reveal]");
        gsap.set(els, { autoAlpha: 0, y: 24 });
        ScrollTrigger.batch(els, {
          start: "top 82%",
          onEnter: (batch) => gsap.to(batch, { autoAlpha: 1, y: 0, duration: 0.65, ease: "power3.out", stagger: 0.08, overwrite: true }),
        });
      });
    },
    { scope: root },
  );

  return (
    <div ref={root}>
      <Navbar />
      <main>
        <Hero />
        <ValueStrip />
        <HowItWorks />
        <Features />
        <WhoItsFor />
        <Security />
        <Onboarding />
        <CtaBanner />
        <Faq />
        <Demo />
      </main>
      <Footer onLegal={setLegal} />
      <LegalModal kind={legal} onClose={() => setLegal(null)} />
    </div>
  );
}
