import { Calculator, ClipboardCheck, FileSearch, FileSpreadsheet, PackageCheck, Scale, type LucideIcon } from "lucide-react";
import SectionHeader from "@/components/SectionHeader";
import SpotlightCard from "@/components/ui/SpotlightCard";
import { FEATURES } from "@/lib/content";

const ICONS: Record<(typeof FEATURES)[number]["icon"], LucideIcon> = {
  quote: FileSearch,
  check: ClipboardCheck,
  calc: Calculator,
  sheet: FileSpreadsheet,
  batch: PackageCheck,
  scale: Scale,
};

export default function Features() {
  return (
    <section id="features" className="section">
      <div className="container-x">
        <SectionHeader eyebrow="Features" title="Built to turn contract complexity into recovered margin." />
        <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((f) => {
            const Icon = ICONS[f.icon];
            return (
              <div key={f.title} data-reveal>
                <SpotlightCard
                  className="!h-full !rounded-2xl !p-7"
                  style={{ "--spotlight-card-surface": "#f8fafc", "--spotlight-card-border": "#e2e8f0", "--spotlight-card-shadow": "none" } as React.CSSProperties}
                  theme="light" spotlightColor="#0b1f3a"
                  intensity={0.5}
                  spotlightSize={260}
                >
                  <Icon size={22} strokeWidth={1.75} className="text-navy" />
                  <h3 className="mt-6 text-[19px] font-semibold leading-snug">{f.title}</h3>
                  <p className="mt-3 text-[15px] leading-relaxed text-ink-2">{f.body}</p>
                </SpotlightCard>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
