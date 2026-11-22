import { useEffect, useState } from "react";
import { ArrowRight, Menu, X } from "lucide-react";
import { cn } from "@/lib/cn";
import { NAV_LINKS, SIGN_IN_URL } from "@/lib/content";
import { btnPrimary } from "@/lib/ui";

export function Logo({ className }: { className?: string }) {
  return <img src="/logo-white.png" alt="Veyra Recover" width={900} height={159} className={cn("h-[22px] w-auto brightness-0", className)} />;
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const close = () => setOpen(false);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 border-b transition-[background-color,border-color,backdrop-filter] duration-300",
        scrolled || open ? "border-line bg-white/80 backdrop-blur-md" : "border-transparent bg-transparent",
      )}
    >
      <div className="container-x flex h-16 items-center justify-between">
        <a href="#top" onClick={close} aria-label="Veyra Recover — back to top" className="shrink-0">
          <Logo />
        </a>

        <nav aria-label="Primary" className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-9 lg:flex">
          {NAV_LINKS.map((l) => (
            <a key={l.href} href={l.href} className="text-sm font-medium text-ink-2 transition-colors hover:text-ink">
              {l.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-5 lg:flex">
          <a href={SIGN_IN_URL} className="text-sm font-medium text-ink-2 transition-colors hover:text-ink">
            Sign in
          </a>
          <a href="#demo" className={cn(btnPrimary, "h-10 px-4 text-sm")}>
            Book a demo
          </a>
        </div>

        <button
          type="button"
          className="-mr-2 grid size-10 place-items-center rounded-lg text-ink lg:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      <div
        id="mobile-menu"
        className={cn(
          "grid transition-[grid-template-rows] duration-300 ease-out lg:hidden",
          open ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
        )}
        inert={!open}
      >
        <div className="overflow-hidden">
          <div className="container-x flex flex-col gap-1 pb-6 pt-2">
            {NAV_LINKS.map((l) => (
              <a key={l.href} href={l.href} onClick={close} className="border-b border-line py-3.5 text-lg font-medium text-ink">
                {l.label}
              </a>
            ))}
            <a href={SIGN_IN_URL} className="border-b border-line py-3.5 text-lg font-medium text-ink-2">
              Sign in
            </a>
            <a href="#demo" onClick={close} className={cn(btnPrimary, "mt-4")}>
              Book a demo <ArrowRight size={16} />
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}
