
import { Shirt } from "lucide-react";
import AnimatedSection from "./AnimatedSection";
import SectionHeading from "./SectionHeading";

export default function DressCode({ dressCode }) {
  if (!dressCode) return null;

  return (
    <AnimatedSection id="dress-code" className="bg-(--event-primary) px-6 py-24 text-(--event-background) sm:py-32">

      <div className="mx-auto max-w-2xl text-center">

        <Shirt size={45} strokeWidth={1} className="mx-auto mb-8 text-(--event-secondary)" aria-hidden="true" />

        <div className="[--event-primary:#F7F2E8] [--event-text:#F7F2E8]">
          <SectionHeading
            eyebrow="Detalles especiales"
            title={dressCode.title}
            description={dressCode.description}
          />
        </div>

        <div className="flex flex-wrap justify-center gap-5 sm:gap-8">

          {dressCode.colors?.map((color) => (
            <div key={color.hex} className="flex flex-col items-center gap-3">

              <span
                className="size-14 rounded-full border-2 border-white/40 sm:size-20"
                style={{ backgroundColor: color.hex }}
                aria-hidden="true"
              />

              <span className="font-event text-[10px] text-white/85">
                {color.name}
              </span>

            </div>
          ))}

        </div>

        {dressCode.note && (
          <p className="mx-auto mt-10 max-w-sm font-wedding text-xl italic leading-relaxed text-white/85">
            {dressCode.note}
          </p>
        )}

      </div>

    </AnimatedSection>
  );
}
