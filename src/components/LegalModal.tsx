import { useEffect, useRef } from "react";
import { X } from "lucide-react";
import { CONTACT_EMAIL } from "@/lib/content";
import { lockScroll } from "@/lib/scroll";

export type LegalKind = "privacy" | "terms";

const DOCS: Record<LegalKind, { title: string; sections: { h: string; p: string }[] }> = {
  privacy: {
    title: "Privacy Policy",
    sections: [
      { h: "What we collect", p: "When you request a demo we collect the details you enter in the form: name, company, role, work email, ERP, agreement volume and any message. We do not collect payment information on this website." },
      { h: "How we use it", p: `We use these details only to respond to your request and to follow up about Veyra Recover. Submissions are delivered to our team by email. Questions or deletion requests: ${CONTACT_EMAIL}.` },
      { h: "Cookies and analytics", p: "This marketing website does not set advertising or analytics cookies." },
      { h: "Sharing", p: "We do not sell your information. We use an email delivery provider to transmit form submissions to us, and we may disclose information where required by law." },
      { h: "Retention and your rights", p: "We keep demo-request emails only as long as needed to handle your inquiry. You may ask us to access, correct or delete your information at any time." },
      { h: "Customer data", p: "Data processed inside the Veyra Recover application is governed by your customer agreement, not by this website policy." },
    ],
  },
  terms: {
    title: "Terms of Service",
    sections: [
      { h: "Use of this website", p: "This website provides information about Veyra Recover. You may browse it and submit a demo request for lawful business purposes only." },
      { h: "No offer or warranty", p: "Content is provided as is, for general information. Product interface illustrations, company names, SKUs and dollar figures are illustrative. Nothing here is a binding offer; commercial terms are set out in a written agreement." },
      { h: "Intellectual property", p: "The Veyra name, logo and site content are owned by Veyra Recover and may not be copied or reused without permission." },
      { h: "Limitation of liability", p: "To the extent permitted by law, Veyra Recover is not liable for losses arising from use of this website." },
      { h: "The application", p: "Use of the Veyra Recover application at app.veyrarecover.com is governed by your customer agreement." },
      { h: "Contact", p: `Questions about these terms: ${CONTACT_EMAIL}.` },
    ],
  },
};

export default function LegalModal({ kind, onClose }: { kind: LegalKind | null; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (kind && !d.open) {
      d.showModal();
      lockScroll(true);
    }
    if (!kind && d.open) d.close();
    return () => {
      if (kind) lockScroll(false);
    };
  }, [kind]);

  const doc = DOCS[kind ?? "privacy"];

  return (
    <dialog
      ref={ref}
      aria-labelledby="legal-title"
      onClose={onClose}
      onClick={(e) => e.target === ref.current && onClose()}
      className="m-auto max-h-[85vh] w-[min(640px,calc(100vw-2rem))] rounded-2xl border border-line bg-white p-0 text-ink shadow-2xl"
    >
      <div className="flex items-center justify-between border-b border-line px-6 py-4">
        <h2 id="legal-title" className="text-xl font-semibold">
          {doc.title}
        </h2>
        <button type="button" onClick={onClose} aria-label="Close" className="grid size-9 place-items-center rounded-lg text-ink-2 hover:bg-surface hover:text-ink">
          <X size={18} />
        </button>
      </div>
      <div data-lenis-prevent className="max-h-[calc(85vh-65px)] overflow-y-auto px-6 py-6">
        <p className="text-xs text-ink-2">Last updated: November 2026</p>
        {doc.sections.map((s) => (
          <section key={s.h} className="mt-6">
            <h3 className="text-[15px] font-semibold">{s.h}</h3>
            <p className="mt-1.5 text-[14.5px] leading-relaxed text-ink-2">{s.p}</p>
          </section>
        ))}
      </div>
    </dialog>
  );
}
