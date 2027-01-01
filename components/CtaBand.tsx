import Link from "next/link";
import type { ReactNode } from "react";
import Reveal from "./Reveal";

/** Closing gradient panel that sends people to the contact page. */
export default function CtaBand({ children }: { children: ReactNode }) {
  return (
    <section className="mx-auto max-w-6xl px-5 pb-24 sm:px-8">
      <Reveal className="cta-band relative overflow-hidden rounded-[32px] bg-[linear-gradient(92deg,#00b8d9,#2979ff_48%,#ff2e4d)] p-8 shadow-[0_0_50px_rgba(41,121,255,0.65),0_0_110px_rgba(255,46,77,0.45)] sm:p-14">
        <div className="grid-bg pointer-events-none absolute inset-0 opacity-60" aria-hidden />
        <div className="relative flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
          <h2 className="max-w-2xl text-4xl font-semibold leading-tight tracking-tight text-white sm:text-6xl">{children}</h2>
          <Link
            href="/contact"
            className="shrink-0 rounded-full bg-[#020617] px-8 py-4 text-[15px] font-semibold text-white shadow-[0_0_34px_rgba(2,6,23,0.65)] transition hover:-translate-y-0.5"
          >
            Get in touch →
          </Link>
        </div>
      </Reveal>
    </section>
  );
}
