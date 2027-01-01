import type { ReactNode } from "react";
import Reveal from "./Reveal";

export default function SectionHead({ index, label, children }: { index: string; label: string; children: ReactNode }) {
  return (
    <Reveal className="mb-12 sm:mb-16">
      <p className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-4 py-1.5 font-mono text-xs uppercase tracking-[0.2em] text-neutral-400">
        <span className="neon-text font-bold">{index}</span> — {label}
      </p>
      <h2 className="mt-5 max-w-3xl text-4xl font-semibold leading-[1.02] tracking-tight text-white sm:text-6xl">
        {children}
      </h2>
    </Reveal>
  );
}
