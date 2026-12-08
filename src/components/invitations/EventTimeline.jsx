
import { Church, Wine, Utensils, Heart, Music, Clock } from "lucide-react";
import AnimatedSection from "./AnimatedSection";
import SectionHeading from "./SectionHeading";

const scheduleIcons = {
  church: Church,
  wine: Wine,
  utensils: Utensils,
  heart: Heart,
  music: Music,
};

export default function EventTimeline({ schedule = [] }) {
  if (!schedule.length) return null;

  return (
    <AnimatedSection id="timeline" className="eternal-paper-texture px-6 py-24 sm:py-32">

      <div className="mx-auto max-w-2xl">

        <SectionHeading
          eyebrow="Una noche inolvidable"
          title="Nuestro itinerario"
        />

        <ol className="relative mx-auto max-w-lg space-y-10">

          <div className="absolute bottom-6 left-6 top-6 w-px bg-(--event-secondary)/50" aria-hidden="true" />

          {schedule.map((item) => {
            const ScheduleIcon = scheduleIcons[item.icon] || Clock;

            return (
              <li key={item.id} className="relative flex items-start gap-6">

                <div className="relative z-10 flex size-12 shrink-0 items-center justify-center rounded-full border border-[var(--event-secondary)] bg-[var(--event-background)]">
                  <ScheduleIcon size={23} strokeWidth={1.1} className="text-(--event-primary)" aria-hidden="true" />
                </div>

                <div className="flex-1 pb-2">

                  <p className="font-event text-[11px] font-medium uppercase tracking-wider text-(--event-primary)">
                    {item.time}1
                  </p>

                  <h3 className="mt-2 font-wedding text-3xl font-medium text-(--event-primary)">
                    {item.title}
                  </h3>

                  <p className="mt-2 font-event text-xs leading-relaxed opacity-75">
                    {item.description}
                  </p>

                </div>

              </li>
            );
          })}

        </ol>

      </div>
    </AnimatedSection>
  );
}
