
"use client";

import AnimatedSection from "./AnimatedSection";
import SectionHeading from "./SectionHeading";
import BotanicalDecorations from "@/components/decorations/BotanicalDecorations";
import useCountdown from "@/hooks/useCountdown";

const countdownUnits = [
  { key: "days", label: "Días" },
  { key: "hours", label: "Horas" },
  { key: "minutes", label: "Minutos" },
  { key: "seconds", label: "Segundos" },
];

export default function EventCountdown({ event }) {
  const countdown = useCountdown(event.date.startsAt);

  if (!Number.isFinite(Date.parse(event.date.startsAt))) {
    return null;
  }

  return (
    <AnimatedSection id="countdown" className="eternal-paper-texture relative isolate overflow-hidden px-5 py-24 sm:px-8 sm:py-32">

      <BotanicalDecorations decorations={event.media.decorations} className="-z-10 opacity-40" />

      <div className="relative mx-auto max-w-3xl">

        <SectionHeading
          eyebrow="La espera más hermosa"
          title="Falta muy poco"
          description={event.content.countdownTitle}
        />

        {countdown?.isExpired ? (
          <p className="text-center font-wedding text-4xl italic text-(--event-primary)]">
            ¡Llegó nuestro gran día!
          </p>
        ) : (
          <div className="grid grid-cols-4 gap-2 sm:gap-5" role="timer" aria-label="Tiempo restante para el evento" aria-live="off">

            {countdownUnits.map(({ key, label }) => (
              <div key={key} className="flex min-w-0 flex-col items-center rounded-sm border border-(--event-secondary)]/40 bg-white/40 px-1 py-6 sm:px-4 sm:py-10">

                <span className="font-wedding text-4xl font-semibold tabular-nums text-(--event-primary)] sm:text-7xl">
                  {countdown ? String(countdown[key]).padStart(2, "0") : "--"}
                </span>

                <span className="mt-3 font-event text-[8px] uppercase tracking-widest text-(--event-text)] sm:text-xs">
                  {label}
                </span>

              </div>
            ))}

          </div>
        )}

        <p className="mt-9 text-center font-wedding text-2xl italic text-(--event-primary)]">
          {event.date.displayDate}
        </p>

      </div>
    </AnimatedSection>
  );
}
