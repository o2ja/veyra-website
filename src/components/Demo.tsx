import { useState, type FormEvent } from "react";
import { ArrowRight, CheckCircle2, Loader2 } from "lucide-react";
import { cn } from "@/lib/cn";
import { AGREEMENT_OPTIONS, CONTACT_EMAIL } from "@/lib/content";
import { btnPrimary } from "@/lib/ui";

type Status = "idle" | "submitting" | "success" | "error";
type Errors = Partial<Record<"firstName" | "company" | "role" | "email", string>>;

const EMAIL_RE = /^[^\s@,;<>()"]+@[^\s@,;<>()"]+\.[^\s@,;<>()"]+$/;

const input =
  "h-11 w-full rounded-lg border border-slate-300 bg-white px-3.5 text-[15px] text-ink placeholder:text-muted transition-colors hover:border-slate-400 focus:border-navy focus:outline-none focus:ring-2 focus:ring-navy/15 aria-[invalid=true]:border-red-500";

function Field({ label, error, children, htmlFor }: { label: string; error?: string; children: React.ReactNode; htmlFor: string }) {
  return (
    <div>
      <label htmlFor={htmlFor} className="mb-1.5 block text-[13px] font-medium text-ink">
        {label}
      </label>
      {children}
      {error && (
        <p id={`${htmlFor}-err`} role="alert" className="mt-1.5 text-[12.5px] text-red-600">
          {error}
        </p>
      )}
    </div>
  );
}

export default function Demo() {
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<Errors>({});

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form)) as Record<string, string>;
    const next: Errors = {};
    if (!data.firstName?.trim()) next.firstName = "Please enter your first name.";
    if (!data.company?.trim()) next.company = "Please enter your company.";
    if (!data.role?.trim()) next.role = "Please enter your role.";
    if (!EMAIL_RE.test(data.email?.trim() ?? "")) next.email = "Please enter a valid work email.";
    setErrors(next);
    if (Object.keys(next).length) {
      form.querySelector<HTMLElement>("[aria-invalid=true]")?.focus();
      return;
    }
    setStatus("submitting");
    try {
      const res = await fetch("/api/demo-request", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      setStatus(res.ok ? "success" : "error");
    } catch {
      setStatus("error");
    }
  }

  const a11y = (k: keyof Errors) => ({ "aria-invalid": !!errors[k], "aria-describedby": errors[k] ? `${k}-err` : undefined });

  return (
    <section id="demo" className="section bg-surface">
      <div className="container-x grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
        <div data-reveal className="lg:pt-4">
          <p className="eyebrow">Book a demo</p>
          <h2 className="mt-4 text-[clamp(1.9rem,3.6vw,3rem)] font-semibold leading-[1.1]">Ready to see what you're leaving on the table?</h2>
          <p className="mt-5 max-w-[460px] text-[17px] leading-[1.65] text-ink-2">
            Book a live demo. We'll walk through contract extraction, claim generation, and short-pay reconciliation.
          </p>
          <p className="mt-10 text-[15px] text-ink-2">
            Rather email directly?{" "}
            <a href={`mailto:${CONTACT_EMAIL}`} className="font-medium text-ink underline decoration-navy decoration-2 underline-offset-4 hover:text-navy">
              {CONTACT_EMAIL}
            </a>
          </p>
        </div>

        <div data-reveal className="rounded-2xl border border-line bg-white p-6 shadow-[0_24px_48px_-28px_rgba(11,31,58,0.18)] md:p-8">
          {status === "success" ? (
            <div className="fade-up flex min-h-[420px] flex-col items-center justify-center text-center" role="status">
              <CheckCircle2 size={44} className="text-emerald" strokeWidth={1.5} />
              <h3 className="mt-6 text-2xl font-semibold">Request received</h3>
              <p className="mt-3 max-w-[340px] text-ink-2">We'll reply within one business day.</p>
            </div>
          ) : (
            <form onSubmit={onSubmit} noValidate className="grid gap-5">
              <div className="grid gap-5 sm:grid-cols-2">
                <Field label="First name" htmlFor="firstName" error={errors.firstName}>
                  <input id="firstName" name="firstName" autoComplete="given-name" maxLength={60} required className={input} {...a11y("firstName")} />
                </Field>
                <Field label="Last name (optional)" htmlFor="lastName">
                  <input id="lastName" name="lastName" autoComplete="family-name" maxLength={60} className={input} />
                </Field>
              </div>
              <div className="grid gap-5 sm:grid-cols-2">
                <Field label="Company" htmlFor="company" error={errors.company}>
                  <input id="company" name="company" autoComplete="organization" maxLength={120} required className={input} {...a11y("company")} />
                </Field>
                <Field label="Role" htmlFor="role" error={errors.role}>
                  <input id="role" name="role" autoComplete="organization-title" maxLength={80} placeholder="CFO, VP Ops, Rebate Manager..." required className={input} {...a11y("role")} />
                </Field>
              </div>
              <Field label="Work email" htmlFor="email" error={errors.email}>
                <input id="email" name="email" type="email" autoComplete="email" maxLength={254} required className={input} {...a11y("email")} />
              </Field>
              <div className="grid gap-5">
                <Field label="Current ERP (optional)" htmlFor="erp">
                  <input id="erp" name="erp" maxLength={80} placeholder="Prophet 21, Eclipse, NetSuite, Excel..." className={input} />
                </Field>
                <Field label="Approximate active manufacturer agreements" htmlFor="agreements">
                  <select id="agreements" name="agreements" defaultValue="" className={cn(input, "appearance-none bg-[length:16px] bg-[right_0.9rem_center] bg-no-repeat pr-10 [&:invalid]:text-muted")} style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' fill='none' stroke='%2394a0b4' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m4 6 4 4 4-4'/%3E%3C/svg%3E\")" }}>
                    <option value="">Select…</option>
                    {AGREEMENT_OPTIONS.map((o) => (
                      <option key={o} value={o}>
                        {o}
                      </option>
                    ))}
                  </select>
                </Field>
              </div>
              <Field label="Message (optional)" htmlFor="message">
                <textarea id="message" name="message" rows={3} maxLength={2000} placeholder="What would you like to see first?" className={cn(input, "h-auto resize-y py-3")} />
              </Field>

              <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
                <label>
                  Company website
                  <input type="text" name="company_website" tabIndex={-1} autoComplete="off" />
                </label>
              </div>

              <button type="submit" disabled={status === "submitting"} className={cn(btnPrimary, "mt-1 h-12 w-full")}>
                {status === "submitting" ? (
                  <>
                    <Loader2 size={16} className="animate-spin" /> Sending…
                  </>
                ) : (
                  <>
                    Book my demo <ArrowRight size={16} className="transition-transform group-hover:translate-x-0.5" />
                  </>
                )}
              </button>
              <p aria-live="polite" className={cn("min-h-5 text-center text-[13px] text-red-600", status !== "error" && "hidden")}>
                Something went wrong sending your request. Please try again or email {CONTACT_EMAIL}.
              </p>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
