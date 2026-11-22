import { Logo } from "@/components/Navbar";
import type { LegalKind } from "@/components/LegalModal";
import { CONTACT_EMAIL, NAV_LINKS, SIGN_IN_URL } from "@/lib/content";

const link = "text-sm text-ink-2 transition-colors hover:text-ink";

export default function Footer({ onLegal }: { onLegal: (k: LegalKind) => void }) {
  return (
    <footer className="border-t border-line pb-10 pt-16">
      <div className="container-x">
        <div className="flex flex-col gap-10 md:flex-row md:justify-between">
          <div className="max-w-[320px]">
            <a href="#top" aria-label="Veyra Recover — back to top">
              <Logo className="h-6" />
            </a>
            <p className="mt-5 text-sm leading-relaxed text-ink-2">AI-powered manufacturer rebate recovery for wholesale distributors.</p>
          </div>
          <nav aria-label="Footer" className="grid grid-cols-2 gap-x-14 gap-y-3 sm:grid-cols-4 md:self-start">
            {NAV_LINKS.map((l) => (
              <a key={l.href} href={l.href} className={link}>
                {l.label}
              </a>
            ))}
            <a href={SIGN_IN_URL} className={link}>
              Sign in
            </a>
            <button type="button" onClick={() => onLegal("privacy")} className={`${link} text-left`}>
              Privacy
            </button>
            <button type="button" onClick={() => onLegal("terms")} className={`${link} text-left`}>
              Terms
            </button>
            <a href={`mailto:${CONTACT_EMAIL}`} className={link}>
              Email us
            </a>
          </nav>
        </div>
        <p className="mt-14 border-t border-line pt-6 text-[13px] text-ink-2">© 2026 Veyra Recover. All rights reserved.</p>
      </div>
    </footer>
  );
}
