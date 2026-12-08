
import Image from "next/image";
import AnimatedSection from "./AnimatedSection";
import SectionHeading from "./SectionHeading";

export default function LoveStory({ story }) {
  if (!story?.moments?.length) return null;

  return (
    <AnimatedSection id="our-story" className="bg-(--event-background)] px-6 py-24 sm:py-32">

      <div className="mx-auto max-w-5xl">

        <SectionHeading
          eyebrow={story.subtitle}
          title={story.title}
          description={story.introduction}
        />

        <div className="space-y-20 sm:space-y-28">

          {story.moments.map((moment, index) => (
            <article key={moment.id} className="grid items-center gap-8 md:grid-cols-2 md:gap-16">

              <div className={`relative mx-auto w-full max-w-sm ${index % 2 !== 0 ? "md:order-2" : ""}`}>

                <div className="absolute inset-0 translate-x-3 translate-y-3 border border-(--event-secondary)]/60" aria-hidden="true" />

                <div className="relative aspect-4/5 overflow-hidden bg-(--event-botanical)]/20">

                  {moment.image && (
                    <Image
                      src={moment.image}
                      alt={moment.title}
                      fill
                      sizes="(max-width: 768px) 90vw, 384px"
                      className="object-cover"
                    />
                  )}

                </div>

              </div>

              <div className="px-2 text-center md:text-left">

                <p className="font-wedding text-6xl italic text-(--event-secondary)] sm:text-8xl">
                  {moment.year}
                </p>

                <h3 className="mt-5 font-wedding text-4xl font-medium leading-tight text-(--event-primary)]">
                  {moment.title}
                </h3>

                <div className="mx-auto my-6 h-px w-16 bg-(--event-secondary)] md:mx-0" aria-hidden="true" />

                <p className="font-event text-sm leading-loose text-(--event-text)]/80">
                  {moment.description}
                </p>

              </div>

            </article>
          ))}

        </div>

      </div>
    </AnimatedSection>
  );
}
