import { useState } from "react";
import { Plus } from "lucide-react";
import SectionHeader from "@/components/SectionHeader";
import { cn } from "@/lib/cn";
import { FAQ } from "@/lib/content";

export default function Faq() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="section">
      <div className="container-x grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <SectionHeader eyebrow="FAQ" title="Questions, answered." />
        <div data-reveal className="divide-y divide-line border-y border-line">
          {FAQ.map((f, i) => {
            const isOpen = open === i;
            return (
              <div key={f.q}>
                <h3>
                  <button
                    type="button"
                    id={`faq-q-${i}`}
                    aria-expanded={isOpen}
                    aria-controls={`faq-a-${i}`}
                    onClick={() => setOpen(isOpen ? null : i)}
                    className="flex w-full items-center justify-between gap-6 py-6 text-left font-sans text-[17px] font-medium tracking-normal text-ink transition-colors hover:text-navy"
                  >
                    {f.q}
                    <Plus
                      size={20}
                      className={cn("shrink-0 text-navy transition-transform duration-300", isOpen && "rotate-45")}
                    />
                  </button>
                </h3>
                <div
                  id={`faq-a-${i}`}
                  role="region"
                  aria-labelledby={`faq-q-${i}`}
                  className={cn("grid transition-[grid-template-rows] duration-300 ease-out", isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]")}
                >
                  <div className="overflow-hidden">
                    <p className="max-w-[620px] pb-6 text-[15.5px] leading-relaxed text-ink-2">{f.a}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
