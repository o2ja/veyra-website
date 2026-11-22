import SectionHeader from "@/components/SectionHeader";
import { ClaimDiagram, ContractDiagram, ReviewDiagram } from "@/components/diagrams";
import { STEPS } from "@/lib/content";

const DIAGRAMS = [ContractDiagram, ReviewDiagram, ClaimDiagram];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="section bg-surface">
      <div className="container-x">
        <SectionHeader
          eyebrow="How it works"
          title="Three steps. From PDF contract to cash recovered."
          sub="Veyra Recover turns messy manufacturer agreements and ERP exports into verified, ready-to-submit rebate claims."
        />
        <div className="mt-14 grid gap-5 lg:grid-cols-3">
          {STEPS.map((s, i) => {
            const Diagram = DIAGRAMS[i];
            return (
              <article key={s.n} data-reveal className="flex flex-col rounded-2xl border border-line bg-white p-5">
                <Diagram />
                <div className="flex items-baseline gap-3 px-1.5 pb-2 pt-7">
                  <span className="num text-sm text-navy">{s.n}</span>
                  <h3 className="text-xl font-semibold leading-snug">{s.title}</h3>
                </div>
                <p className="px-1.5 pb-2 text-[15px] leading-relaxed text-ink-2">{s.body}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
