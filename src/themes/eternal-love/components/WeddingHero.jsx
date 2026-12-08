
"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import { ChevronDown, Heart } from "lucide-react";

export default function WeddingHero({ event }) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section className="relative isolate flex min-h-dvh flex-col items-center justify-end overflow-hidden bg-[var(--event-primary)] px-6 pb-24 pt-28 text-center">

      {event.media.heroImage && (
        <motion.div
          initial={{ scale: shouldReduceMotion ? 1 : 1.06 }}
          animate={{ scale: 1 }}
          transition={{ duration: shouldReduceMotion ? 0 : 2.5 }}
          className="absolute inset-0 -z-20"
        >
          <Image
            src={event.media.heroImage}
            alt={event.media.heroAlt}
            fill
            loading="eager"
            sizes="100vw"
            className="object-cover"
            style={{ objectPosition: event.media.heroPosition }}
          />
        </motion.div>
      )}

      <div className="absolute inset-0 -z-10 bg-linear-to-b from-black/15 via-black/20 to-black/85" aria-hidden="true" />

      <motion.div
        initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 25 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: shouldReduceMotion ? 0 : 1.2 }}
        className="mx-auto w-full max-w-4xl"
      >
        <Heart size={24} strokeWidth={1} className="mx-auto mb-7 text-[#E5C994]" aria-hidden="true" />

        <p className="mb-6 font-event text-[11px] font-medium uppercase tracking-[0.4em] text-white/90">
          {event.content.heroLabel}
        </p>

        <h1 className="font-wedding text-6xl font-medium leading-[0.9] text-white sm:text-8xl lg:text-9xl">
          {event.couple.firstName}

          <span className="my-3 block text-4xl italic text-[#E5C994] sm:text-6xl">
            &
          </span>

          {event.couple.secondName}
        </h1>

        <div className="mx-auto my-8 h-px w-24 bg-[#E5C994]" aria-hidden="true" />

        <p className="font-event text-xs font-medium uppercase tracking-[0.2em] text-white">
          {event.date.displayDate}
        </p>

        <p className="mx-auto mt-7 max-w-md font-wedding text-xl italic leading-relaxed text-white/90 sm:text-3xl">
          {event.content.heroMessage}
        </p>
      </motion.div>

      {event.features.countdown && (
        <a href="#countdown" aria-label="Ver cuenta regresiva" className="absolute bottom-8 left-1/2 -translate-x-1/2 rounded-full p-3 text-white">
          <motion.span
            animate={shouldReduceMotion ? {} : { y: [0, 7, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="block"
          >
            <ChevronDown size={28} strokeWidth={1.2} />
          </motion.span>
        </a>
      )}

    </section>
  );
}
