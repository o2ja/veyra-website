import { cn } from "@/lib/cn";

export default function SectionHeader({
  eyebrow,
  title,
  sub,
  className,
}: {
  eyebrow: string;
  title: string;
  sub?: string;
  className?: string;
}) {
  return (
    <div className={cn("max-w-[720px]", className)}>
      <p data-reveal className="eyebrow">
        {eyebrow}
      </p>
      <h2 data-reveal className="mt-4 text-[clamp(1.9rem,3.6vw,3rem)] font-semibold leading-[1.1]">
        {title}
      </h2>
      {sub && (
        <p data-reveal className="mt-5 max-w-[620px] text-[17px] leading-[1.65] text-ink-2">
          {sub}
        </p>
      )}
    </div>
  );
}
