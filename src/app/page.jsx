
import Link from "next/link";
import { ArrowUpRight, Sparkles } from "lucide-react";

export default function HomePage() {
  return (
    <main className="flex min-h-dvh flex-col items-center justify-center bg-toledana-black px-6 py-16 text-toledana-white">

      <div className="mx-auto w-full max-w-3xl text-center">

        <div className="mb-10 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-4 py-2 text-xs font-medium text-primary">
          <Sparkles size={14} aria-hidden="true" />
          Experiencias digitales
        </div>

        <h1 className="font-title text-4xl font-bold tracking-tight sm:text-6xl">
          ToledanaDev <span className="text-primary">Events.</span>
        </h1>

        <p className="mx-auto mt-6 max-w-xl font-body text-base leading-relaxed text-white/60 sm:text-lg">
          Diseño que emociona. Tecnología que conecta.
          Descubre una nueva forma de celebrar tus momentos especiales.
        </p>

        <div className="mt-14 overflow-hidden rounded-2xl border border-white/10">

          <div className="bg-[#263C32] px-6 py-12">

            <p className="font-event text-[10px] uppercase tracking-[0.4em] text-[#B99B62]">
              Signature Weddings
            </p>

            <h2 className="mt-5 font-wedding text-6xl italic text-[#F7F2E8]">
              Eternal Love
            </h2>

            <p className="mt-4 font-wedding text-xl text-[#D6C2A5]">
              Hay momentos que merecen ser eternos.
            </p>

          </div>

          <div className="flex items-center justify-between gap-4 p-6 text-left">

            <div>
              <h3 className="font-title text-lg font-semibold">
                Eternal Love
              </h3>

              <p className="mt-1 text-sm text-white/50">
                Colección de bodas
              </p>
            </div>

            <Link
              href="/e/eternal-love"
              className="inline-flex items-center gap-2 rounded-lg border border-primary/40 px-4 py-3 text-sm font-medium text-primary transition-colors hover:bg-primary hover:text-toledana-black"
            >
              Ver demo
              <ArrowUpRight size={16} aria-hidden="true" />
            </Link>

          </div>

        </div>

      </div>

      <footer className="mt-16 text-center text-xs text-white/40">
        ToledanaDev Events — Signature Weddings
      </footer>

    </main>
  );
}
