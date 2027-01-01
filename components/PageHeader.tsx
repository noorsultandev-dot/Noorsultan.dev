import Link from "next/link";
import type { ReactNode } from "react";
import Reveal from "./Reveal";

/** Top of every inner page: neon grid hero, back link, label pill, big title, intro. */
export default function PageHeader({ label, intro, children }: { label: string; intro: string; children: ReactNode }) {
  return (
    <section className="relative overflow-hidden">
      <div className="grid-bg pointer-events-none absolute inset-0" aria-hidden />
      <div className="pointer-events-none absolute -top-32 right-[-8%] h-[420px] w-[520px] rounded-full bg-neonblue/40 blur-[140px]" aria-hidden />
      <div className="pointer-events-none absolute left-[-10%] top-40 h-[340px] w-[420px] rounded-full bg-neonred/30 blur-[150px]" aria-hidden />
      <div className="relative mx-auto max-w-6xl px-5 pb-14 pt-36 sm:px-8 sm:pb-20 sm:pt-44">
        <Reveal>
          <Link href="/" className="block w-fit text-sm text-neutral-400 transition-colors hover:text-accent">
            ← Back to home
          </Link>
          <p className="mt-10 flex w-fit items-center gap-2 rounded-full border border-accent/40 bg-accent/10 px-4 py-1.5 font-mono text-xs uppercase tracking-[0.2em] text-accent">
            <span className="pulse-dot h-1.5 w-1.5 rounded-full bg-accent" /> {label}
          </p>
          <h1 className="mt-6 max-w-4xl text-5xl font-semibold leading-[0.98] tracking-[-0.03em] text-white [text-shadow:0_0_34px_rgba(41,121,255,0.45)] sm:text-7xl">
            {children}
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-neutral-300">{intro}</p>
        </Reveal>
      </div>
    </section>
  );
}
