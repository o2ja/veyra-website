import { PILLARS } from "@/lib/content";

export default function ValueStrip() {
  return (
    <section aria-label="Why Veyra Recover" className="pb-4 pt-20 md:pt-24">
      <div className="container-x">
        <div className="grid gap-px overflow-hidden rounded-2xl border border-line bg-line md:grid-cols-3">
          {PILLARS.map((p, i) => (
            <div key={p.title} data-reveal className="bg-canvas p-7 md:p-8">
              <span className="num text-xs text-navy">0{i + 1}</span>
              <h3 className="mt-4 text-[19px] font-semibold leading-snug">{p.title}</h3>
              <p className="mt-2.5 text-[15px] leading-relaxed text-ink-2">{p.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
