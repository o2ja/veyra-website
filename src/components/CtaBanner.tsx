import { ArrowRight } from "lucide-react";
import { btnPrimary } from "@/lib/ui";

export default function CtaBanner() {
  return (
    <section aria-label="Book a demo" className="py-10">
      <div className="container-x">
        <div
          data-reveal
          className="relative overflow-hidden rounded-3xl border border-line bg-navy px-7 py-14 text-center md:px-16 md:py-20"
          style={{ backgroundImage: "radial-gradient(60% 90% at 50% 0%, rgb(255 255 255 / 0.1), transparent 70%)" }}
        >
          <h2 className="text-white text-[clamp(2rem,4vw,3.25rem)] font-semibold leading-[1.08]">More margin recovered. Same team.</h2>
          <p className="mx-auto mt-5 max-w-[520px] text-[17px] leading-relaxed text-slate-300">
            Book a 20-minute live demo and see Veyra Recover run on a real manufacturer SPA.
          </p>
          <a href="#demo" className={`${btnPrimary} mt-9 !bg-white !text-navy hover:!bg-slate-100 focus-visible:!outline-white`}>
            Book a demo <ArrowRight size={16} className="transition-transform group-hover:translate-x-0.5" />
          </a>
        </div>
      </div>
    </section>
  );
}
