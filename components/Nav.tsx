"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const links = [
  { href: "/about", label: "About" },
  { href: "/projects", label: "Projects" },
  { href: "/experience", label: "Experience" },
  { href: "/contact", label: "Contact" },
];

export default function Nav() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        scrolled || open ? "border-b border-white/10 bg-bg/80 backdrop-blur-xl" : "border-b border-transparent"
      }`}
    >
      <nav className="mx-auto flex h-[72px] max-w-6xl items-center justify-between px-5 sm:px-8">
        <Link href="/" className="flex items-center gap-3 text-lg font-bold tracking-tight text-white">
          <span className="grid h-10 w-10 place-items-center rounded-xl bg-[linear-gradient(135deg,#00e5ff,#2979ff_55%,#ff2e4d)] text-sm font-black text-white shadow-[0_0_24px_rgba(41,121,255,0.75)]">N</span>
          <span>NOOR<span className="neon-text"> SULTAN</span></span>
        </Link>
        <ul className="hidden items-center gap-9 md:flex">
          {links.map((l) => {
            const active = pathname === l.href;
            return (
              <li key={l.href}>
                <Link
                  href={l.href}
                  aria-current={active ? "page" : undefined}
                  className={`relative text-sm transition-colors hover:text-white ${active ? "text-white" : "text-neutral-400"}`}
                >
                  {l.label}
                  {active && <span className="absolute -bottom-2 left-0 h-[2px] w-full rounded bg-[linear-gradient(90deg,#00e5ff,#ff2e4d)] shadow-[0_0_12px_rgba(0,229,255,0.9)]" />}
                </Link>
              </li>
            );
          })}
        </ul>
        <Link
          href="/contact"
          className="btn-neon hidden rounded-full px-5 py-2.5 text-sm font-semibold transition hover:-translate-y-0.5 md:inline-block"
        >
          Let&apos;s talk
        </Link>
        <button
          type="button"
          className="rounded-full border border-white/15 p-2.5 text-white md:hidden"
          aria-label="Toggle menu"
          aria-expanded={open}
          onClick={() => setOpen((o) => !o)}
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
            {open ? <path d="M6 6l12 12M18 6 6 18" /> : <path d="M4 8h16M4 16h16" />}
          </svg>
        </button>
      </nav>
      {open && (
        <ul className="px-5 pb-6 md:hidden">
          {links.map((l) => (
            <li key={l.href}>
              <Link
                href={l.href}
                onClick={() => setOpen(false)}
                className={`block border-b border-white/10 py-4 text-2xl font-medium ${
                  pathname === l.href ? "text-accent" : "text-white"
                }`}
              >
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </header>
  );
}
