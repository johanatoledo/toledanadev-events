
import { Heart } from "lucide-react";

export default function SectionHeading({
  eyebrow,
  title,
  description,
  className = "",
}) {
  return (
    <header className={`mx-auto mb-12 max-w-2xl text-center ${className}`}>

      <div className="mb-6 flex items-center justify-center gap-4 text-(--event-secondary)]" aria-hidden="true">
        <span className="h-px w-12 bg-current opacity-60" />
        <Heart size={17} strokeWidth={1} />
        <span className="h-px w-12 bg-current opacity-60" />
      </div>

      {eyebrow && (
        <p className="mb-4 font-event text-[10px] font-medium uppercase tracking-[0.35em] text-(--event-primary)]">
          {eyebrow}
        </p>
      )}

      <h2 className="font-wedding text-4xl font-medium leading-tight text-(--event-primary)] sm:text-6xl">
        {title}
      </h2>

      {description && (
        <p className="mx-auto mt-5 max-w-lg font-event text-sm leading-loose text-(--event-text)]/80">
          {description}
        </p>
      )}

    </header>
  );
}
