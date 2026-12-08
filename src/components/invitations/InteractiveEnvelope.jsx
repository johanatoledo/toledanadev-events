
"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { MailOpen } from "lucide-react";
import WaxSeal from "@/components/decorations/WaxSeal";

export default function InteractiveEnvelope({ event, onOpen, onOpening, }) {
  const [phase, setPhase] = useState("closed");
  const shouldReduceMotion = useReducedMotion();

  const isOpening = phase === "opening";
  const isOpened = phase !== "closed";

  function handleOpen() {
  if (phase !== "closed") return;

  onOpening?.();

  if (shouldReduceMotion) {
    setPhase("opened");
    onOpen?.();
    return;
  }

  setPhase("opening");
}
  function handleAnimationComplete() {
    if (phase !== "opening") return;

    setPhase("opened");
    onOpen?.();
  }

  return (
    <section className="relative isolate flex min-h-dvh flex-col items-center justify-center overflow-hidden px-6 py-12 text-center">

      <div className="eternal-cover-background absolute inset-0 -z-10" aria-hidden="true" />

      <motion.div
        initial={{ opacity: shouldReduceMotion ? 1 : 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: shouldReduceMotion ? 0 : 0.8 }}
        className="relative mx-auto flex w-full max-w-md flex-col items-center"
      >
        <p className="mb-10 font-event text-[10px] uppercase tracking-[0.35em] text-[var(--event-secondary)]">
          {event.content.invitationLabel}
        </p>

        <div className="envelope-stage relative mb-12 aspect-[5/4] w-full max-w-[360px]" aria-hidden="true">

          {/* Envelope back */}
          <div className="envelope-back absolute inset-x-0 bottom-0 h-[68%] rounded-sm" />

          {/* Envelope flap */}
          <motion.div
            initial={false}
            animate={{ rotateX: isOpened ? 180 : 0 }}
            transition={{ duration: 0.8, ease: "easeInOut", delay: isOpened ? 0.25 : 0 }}
            className="envelope-flap absolute inset-x-0 top-[32%] h-[43%]"
            style={{ zIndex: isOpened ? 1 : 5 }}
          />

          {/* Invitation letter */}
          <motion.div
            initial={false}
            animate={{ y: isOpened ? "-48%" : 0 }}
            transition={{ duration: 1, delay: isOpened ? 0.95 : 0, ease: "easeInOut" }}
            onAnimationComplete={handleAnimationComplete}
            className="envelope-letter absolute inset-x-[7%] bottom-[5%] z-[2] flex h-[62%] flex-col items-center justify-center border border-[#c6b08b] px-4 py-5"
          >
            <p className="font-event text-[9px] uppercase tracking-[0.3em] text-[#806037]">
              Nos casamos
            </p>

            <h2 className="mt-2 font-wedding text-4xl leading-none text-[#263C32]">
              {event.couple.firstName}
              <span className="mx-2 block text-xl text-[#B99B62]">&</span>
              {event.couple.secondName}
            </h2>

            <p className="mt-4 font-event text-[9px] tracking-widest text-[#806037]">
              {event.date.displayDate}
            </p>
          </motion.div>

          {/* Envelope front */}
          <div className="envelope-left absolute inset-x-0 bottom-0 z-[3] h-[68%]" />
          <div className="envelope-right absolute inset-x-0 bottom-0 z-[3] h-[68%]" />
          <div className="envelope-front absolute inset-x-0 bottom-0 z-[4] h-[68%]" />

          {/* Wax seal */}
          <motion.div
            initial={false}
            animate={{
              opacity: isOpened ? 0 : 1,
              scale: isOpened ? 0.6 : 1,
              y: isOpened ? 16 : 0,
            }}
            transition={{ duration: 0.3 }}
            className="absolute left-1/2 top-[67%] z-10 w-[88px] -translate-x-1/2"
          >
            <WaxSeal initials={event.couple.initials} className="w-full" />
          </motion.div>

        </div>

        <h1 className="font-wedding text-4xl font-medium italic leading-tight text-[var(--event-background)] sm:text-5xl">
          {event.content.openingMessage}
        </h1>

        <p className="mt-5 font-wedding text-2xl text-[var(--event-secondary)]">
          {event.couple.firstName} & {event.couple.secondName}
        </p>

        <button
          type="button"
          onClick={handleOpen}
          disabled={isOpened}
          className="mt-10 inline-flex min-h-12 items-center justify-center gap-3 rounded-full border border-[var(--event-secondary)] px-7 py-3 font-event text-xs font-medium uppercase tracking-widest text-[var(--event-background)] transition-colors hover:bg-[var(--event-secondary)] hover:text-[#263C32] disabled:cursor-wait disabled:opacity-60"
        >
          <MailOpen size={17} aria-hidden="true" />
          {isOpening ? "Abriendo invitación..." : event.content.openingButton}
        </button>

      </motion.div>
    </section>
  );
}
