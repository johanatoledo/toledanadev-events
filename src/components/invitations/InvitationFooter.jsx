
import Image from "next/image";
import { Heart } from "lucide-react";
import BotanicalDecorations from "@/components/decorations/BotanicalDecorations";

export default function InvitationFooter({ event }) {
  return (
    <footer className="relative isolate overflow-hidden bg-(--event-primary) px-6 pb-12 pt-24 text-center text-[var(--event-background)]">

      <BotanicalDecorations decorations={event.media.decorations} className="-z-10 opacity-20" />

      {event.media.decorations?.goldOrnament && (
        <div className="relative mx-auto mb-10 h-16 w-36">
          <Image
            src={event.media.decorations.goldOrnament}
            alt=""
            fill
            sizes="144px"
            className="object-contain"
          />
        </div>
      )}

      <Heart size={26} strokeWidth={1} className="mx-auto mb-8 text-(--event-secondary)" aria-hidden="true" />

      <p className="mx-auto max-w-lg font-wedding text-4xl italic leading-tight sm:text-6xl">
        {event.content.closingMessage}
      </p>

      <p className="mt-10 font-event text-[10px] uppercase tracking-[0.3em]">
        {event.content.farewell}
      </p>

      <p className="mt-5 font-wedding text-5xl italic text-(--event-secondary)">
        {event.couple.firstName} & {event.couple.secondName}
      </p>

      <div className="mx-auto my-12 h-px w-24 bg-(--event-secondary)/60" aria-hidden="true" />

      <a
        href="https://www.toledanadev.com"
        target="_blank"
        rel="noopener noreferrer"
        className="inline-block font-event text-[9px] uppercase tracking-[0.2em] text-white/80 transition-colors hover:text-white"
      >
        Una experiencia creada por ToledanaDev Events
      </a>

    </footer>
  );
}
