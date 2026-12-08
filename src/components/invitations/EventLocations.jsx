
import { Church, MapPin, Clock, Wine } from "lucide-react";
import AnimatedSection from "./AnimatedSection";
import SectionHeading from "./SectionHeading";

const locationIcons = {
  ceremony: Church,
  reception: Wine,
};

export default function EventLocations({ locations = [] }) {
  if (!locations.length) return null;

  return (
    <AnimatedSection id="locations" className="bg-(--event-background) px-6 py-24 sm:py-32">

      <div className="mx-auto max-w-4xl">

        <SectionHeading
          eyebrow="Acompáñanos"
          title="Nuestra celebración"
          description="Estos son los lugares donde compartiremos nuestro día especial."
        />

        <div className="grid gap-6 md:grid-cols-2">

          {locations.map((location) => {
            const LocationIcon = locationIcons[location.type] || MapPin;

            return (
              <article key={location.id} className="flex flex-col items-center border border-(--event-secondary)/40 bg-white/30 px-7 py-12 text-center">

                <LocationIcon size={48} strokeWidth={0.9} className="mb-7 text-(--event-secondary)" aria-hidden="true" />

                <h3 className="font-wedding text-4xl text-(--event-primary)">
                  {location.title}
                </h3>

                <p className="mt-5 font-event text-sm font-semibold">
                  {location.venue}
                </p>

                <p className="mt-3 font-event text-xs leading-relaxed opacity-75">
                  {location.address}
                </p>

                <p className="mt-6 flex items-center gap-2 font-event text-sm">
                  <Clock size={16} aria-hidden="true" />
                  {location.time}
                </p>

                {location.mapUrl && (
                  <a
                    href={location.mapUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-8 inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[var(--event-primary)] px-6 py-3 font-event text-xs text-white transition-opacity hover:opacity-85"
                  >
                    <MapPin size={16} aria-hidden="true" />
                    Cómo llegar
                  </a>
                )}

              </article>
            );
          })}

        </div>

      </div>
    </AnimatedSection>
  );
}
