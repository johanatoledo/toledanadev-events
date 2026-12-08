
import { Suspense } from "react";
import { notFound } from "next/navigation";

import events, { getEventBySlug } from "@/data/events";
import InvitationRenderer from "@/components/invitations/InvitationRenderer";


export function generateStaticParams() {
  return events
    .filter((event) => event.status === "published")
    .map((event) => ({
      slug: event.slug,
    }));
}


export async function generateMetadata({ params }) {
  const { slug } = await params;
  const event = getEventBySlug(slug);

  if (!event) {
    return {
      title: "Invitación no encontrada",
      robots: {
        index: false,
        follow: false,
      },
    };
  }

  const title = `${event.couple.firstName} & ${event.couple.secondName}`;

  return {
    title,
    description: event.content.heroMessage,

    robots: {
      index: false,
      follow: false,
    },

    openGraph: {
      title: `${title} | Nuestra boda`,
      description: event.content.openingMessage,
      type: "website",
      locale: event.locale.replace("-", "_"),
    },
  };
}


function EventLoading() {
  return (
    <div className="flex min-h-dvh flex-col items-center justify-center bg-[#263C32] px-6 text-center" role="status">

      <div className="relative mb-8 flex size-20 items-center justify-center">

        <div className="absolute inset-0 rounded-full border border-[#B99B62]/20" />

        <div className="absolute inset-0 animate-spin rounded-full border border-transparent border-t-[#B99B62] motion-reduce:animate-none" />

        <span className="font-wedding text-4xl italic text-[#B99B62]">
          E
        </span>

      </div>

      <p className="font-wedding text-3xl italic text-[#F7F2E8]">
        Preparando tu invitación
      </p>

      <p className="mt-4 font-event text-[10px] uppercase tracking-[0.3em] text-[#B99B62]">
        ToledanaDev Events
      </p>

    </div>
  );
}


async function EventContent({ params }) {
  const { slug } = await params;
  const event = getEventBySlug(slug);

  if (!event) {
    notFound();
  }

  return <InvitationRenderer event={event} />;
}


export default function EventPage({ params }) {
  return (
    <Suspense fallback={<EventLoading />}>
      <EventContent params={params} />
    </Suspense>
  );
}
