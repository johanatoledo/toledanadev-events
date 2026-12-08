
"use client";

import { useState } from "react";
import { Gift, Copy, Check, ExternalLink } from "lucide-react";
import AnimatedSection from "./AnimatedSection";
import SectionHeading from "./SectionHeading";

export default function GiftRegistry({ gifts }) {
  const [copiedId, setCopiedId] = useState(null);
  const [copyError, setCopyError] = useState(false);

  async function copyAccount(account) {
    setCopyError(false);

    try {
      await navigator.clipboard.writeText(account.number);
      setCopiedId(account.id);
    } catch {
      setCopyError(true);
    }
  }

  if (!gifts) return null;

  return (
    <AnimatedSection id="gifts" className="bg-(--event-background) px-6 py-24 sm:py-32">

      <div className="mx-auto max-w-xl text-center">

        <Gift size={45} strokeWidth={1} className="mx-auto mb-8 text-(--event-secondary)" aria-hidden="true" />

        <SectionHeading
          eyebrow="Con mucho cariño"
          title={gifts.title}
          description={gifts.description}
        />

        <div className="space-y-4">

          {gifts.links?.map((link) => (
            <a
              key={link.id}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex min-h-12 items-center justify-center gap-3 rounded-full border border-(--event-secondary) px-5 py-3 font-event text-xs"
            >
              {link.label}
              <ExternalLink size={16} aria-hidden="true" />
            </a>
          ))}

          {gifts.accounts?.map((account) => (
            <article key={account.id} className="border border-(--event-secondary)/40 bg-white/40 p-6">

              <h3 className="font-event text-sm font-semibold">
                {account.bank}
              </h3>

              <p className="mt-3 font-event text-xs">
                {account.holder}
              </p>

              <p className="mt-4 break-all font-event text-sm tracking-widest">
                {account.number}
              </p>

              <button
                type="button"
                onClick={() => copyAccount(account)}
                className="mx-auto mt-5 flex items-center gap-2 rounded-full bg-(--event-primary) px-5 py-3 font-event text-xs text-white"
              >
                {copiedId === account.id ? <Check size={15} /> : <Copy size={15} />}
                {copiedId === account.id ? "Copiado" : "Copiar número"}
              </button>

            </article>
          ))}

        </div>

        <p role="status" className="mt-3 font-event text-xs">
          {copyError ? "No se pudo copiar. Puedes seleccionar el número manualmente." : ""}
        </p>

      </div>

    </AnimatedSection>
  );
}
