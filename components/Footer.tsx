import Link from "next/link";
import { profile } from "@/lib/data";

export default function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-white/10">
      <div className="pointer-events-none absolute -bottom-40 left-1/3 h-[320px] w-[560px] rounded-full bg-neonblue/25 blur-[140px]" aria-hidden />
      <div className="relative mx-auto max-w-6xl px-5 py-14 sm:px-8">
        <div className="flex flex-col justify-between gap-10 md:flex-row md:items-start">
          <div>
            <p className="text-4xl font-black tracking-tight text-white sm:text-5xl">
              NOOR <span className="outline-text">SULTAN</span><span className="text-neonred">.</span>
            </p>
            <p className="mt-3 max-w-sm text-[15px] leading-relaxed text-neutral-400">
              Full-stack developer &amp; graphic / UI designer. Fast, secure, beautiful websites — designed, built and protected end to end.
            </p>
            <p className="mt-4 inline-flex items-center gap-2 rounded-full border border-accent/40 bg-accent/10 px-4 py-1.5 text-xs font-medium text-accent">
              <span className="pulse-dot h-1.5 w-1.5 rounded-full bg-accent" /> Available for new projects
            </p>
          </div>
          <nav className="grid grid-cols-2 gap-x-16 gap-y-3 text-[15px]" aria-label="Footer">
            <Link href="/about" className="text-neutral-300 transition hover:text-accent">About</Link>
            <Link href="/projects" className="text-neutral-300 transition hover:text-accent">Projects</Link>
            <Link href="/experience" className="text-neutral-300 transition hover:text-accent">Experience</Link>
            <Link href="/contact" className="text-neutral-300 transition hover:text-accent">Contact</Link>
            <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="text-neutral-300 transition hover:text-accent">LinkedIn ↗</a>
            <a href={profile.github} target="_blank" rel="noopener noreferrer" className="text-neutral-300 transition hover:text-accent">GitHub ↗</a>
          </nav>
        </div>
        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-8 text-sm text-neutral-500 sm:flex-row">
          <p>© {new Date().getFullYear()} {profile.name} — Lahore, Pakistan</p>
          <a href="#top" className="transition-colors hover:text-white">Back to top ↑</a>
        </div>
      </div>
    </footer>
  );
}
