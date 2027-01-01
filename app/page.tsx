import Image from "next/image";
import Link from "next/link";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import Reveal from "@/components/Reveal";
import { clientProjects, experience, profile } from "@/lib/data";
import type { ClientProject } from "@/lib/data";

/* ------------------------------------------------------------------ */
/*  Noor Sultan — homepage                                             */
/*  Full-stack developer & designer. Editorial, oversized type,        */
/*  neon cyan / blue / red on deep navy, real client work up front.                          */
/* ------------------------------------------------------------------ */

const featuredRepos = [
  "plant-for-pakistan",
  "power-champions",
  "ai-ciso",
  "ubuildit-north-texas",
  "khanabadosh",
];

const ticker = [
  "React & Next.js",
  "WordPress",
  "Shopify",
  "GoHighLevel",
  "HubSpot",
  "UI Design",
  "E-commerce",
  "Website Security",
  "Cloudflare",
  "SEO",
  "Migrations",
  "Funnels",
];

const capabilities = [
  {
    n: "01",
    title: "Frontend & Interfaces",
    text: "Pixel-accurate, responsive interfaces with React, Next.js, JavaScript and modern CSS — designed to feel effortless on every screen.",
    tags: ["React", "Next.js", "JavaScript", "Three.js", "Responsive Design"],
    span: "lg:col-span-3",
  },
  {
    n: "02",
    title: "WordPress, Engineered",
    text: "Custom WordPress and WooCommerce builds with Elementor, Divi and Avada that clients can actually manage — fast, structured and SEO-ready.",
    tags: ["WordPress", "WooCommerce", "Elementor", "Divi", "Avada"],
    span: "lg:col-span-3",
  },
  {
    n: "03",
    title: "E-commerce",
    text: "Shopify stores set up end to end: themes, products, apps and checkout flows built to turn browsers into buyers.",
    tags: ["Shopify", "Checkout", "Liquid", "Apps"],
    span: "lg:col-span-2",
  },
  {
    n: "04",
    title: "Security & Recovery",
    text: "Hacked-site cleanup, malware removal, attack forensics and Cloudflare WAF hardening. I find how they got in — then close the door for good.",
    tags: ["Malware Removal", "Cloudflare WAF", "DDoS Mitigation", "Log Forensics"],
    span: "lg:col-span-2",
  },
  {
    n: "05",
    title: "Funnels & Platforms",
    text: "GoHighLevel and HubSpot builds, lead-generation funnels, and migrations between platforms that keep your rankings intact.",
    tags: ["GoHighLevel", "HubSpot", "Wix", "Migrations"],
    span: "lg:col-span-2",
  },
];

const process = [
  { n: "01", title: "Discover", text: "Goals, audience and the offer — before a single pixel." },
  { n: "02", title: "Design", text: "A look with a point of view, built around your brand." },
  { n: "03", title: "Build", text: "Clean, fast, responsive code on the right platform." },
  { n: "04", title: "Secure", text: "Hardening, backups and monitoring from day one." },
  { n: "05", title: "Scale", text: "SEO, analytics and iteration as the business grows." },
];

function SectionLabel({ index, label }: { index: string; label: string }) {
  return (
    <Reveal>
      <p className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.25em] text-neutral-500">
        <span className="text-accent">{index}</span>
        <span className="h-px w-10 bg-white/20" aria-hidden />
        {label}
      </p>
    </Reveal>
  );
}

function WorkCard({ p, index, large = false }: { p: ClientProject; index: number; large?: boolean }) {
  return (
    <Reveal delay={(index % 2) * 0.08} className={large ? "md:col-span-2" : ""}>
      <a
        href={p.url || "/contact"}
        target={p.url ? "_blank" : undefined}
        rel={p.url ? "noopener noreferrer" : undefined}
        className="group block"
      >
        <div className="relative overflow-hidden rounded-[28px] border border-white/10 bg-card">
          <div className={`relative w-full overflow-hidden ${large ? "aspect-[16/8]" : "aspect-[16/10]"}`}>
            {p.image ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={p.image}
                alt={`${p.client} website screenshot`}
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover object-top transition duration-[1200ms] ease-out group-hover:scale-[1.04]"
              />
            ) : (
              <div
                className="absolute inset-0"
                style={{ background: `linear-gradient(120deg, ${p.brand.dark}, ${p.brand.primary})` }}
              />
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent opacity-80 transition group-hover:opacity-100" aria-hidden />
          </div>
          <span className="absolute left-5 top-5 rounded-full bg-black/55 px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.18em] text-white backdrop-blur">
            {p.platform}
          </span>
          <span
            className="absolute right-5 top-5 grid h-12 w-12 place-items-center rounded-full bg-[linear-gradient(135deg,#00e5ff,#ff2e4d)] text-xl text-white opacity-0 transition duration-500 group-hover:opacity-100"
            aria-hidden
          >
            ↗
          </span>
          <span className="absolute bottom-5 left-5 font-mono text-xs text-white/70" aria-hidden>
            /{String(index + 1).padStart(2, "0")}
          </span>
        </div>
        <div className="mt-6 flex items-start justify-between gap-6 px-1">
          <div>
            <h3
              className={`font-medium tracking-tight text-white transition-colors group-hover:text-accent ${
                large ? "text-4xl sm:text-5xl" : "text-3xl"
              }`}
            >
              {p.client}
            </h3>
            <p className="mt-2 font-mono text-xs uppercase tracking-[0.18em] text-neutral-500">
              {p.industry} · {p.location}
            </p>
          </div>
          <p className={`hidden max-w-sm text-[15px] leading-relaxed text-neutral-400 ${large ? "lg:block" : "xl:block"}`}>
            {p.description}
          </p>
        </div>
      </a>
    </Reveal>
  );
}

export default function Home() {
  const featured = featuredRepos
    .map((repo) => clientProjects.find((p) => p.repo === repo))
    .filter((p): p is ClientProject => Boolean(p));

  const stats = [
    { k: `${clientProjects.length}`, l: "Client projects shipped" },
    { k: "6+", l: "Platforms mastered" },
    { k: "2.7", l: "Years building & securing" },
    { k: "3", l: "Companies & agencies" },
  ];

  return (
    <>
      <Nav />
      <main id="top" className="overflow-hidden">
        {/* ------------------------------------------------ HERO */}
        <section className="relative">
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              backgroundImage:
                "linear-gradient(rgba(0,229,255,0.07) 1px, transparent 1px), linear-gradient(90deg, rgba(41,121,255,0.07) 1px, transparent 1px)",
              backgroundSize: "72px 72px",
              maskImage: "radial-gradient(ellipse 90% 70% at 50% 0%, #000 55%, transparent 100%)",
              WebkitMaskImage: "radial-gradient(ellipse 90% 70% at 50% 0%, #000 55%, transparent 100%)",
            }}
            aria-hidden
          />
          <div
            className="pointer-events-none absolute -top-40 right-[-10%] h-[560px] w-[560px] rounded-full bg-neonblue/50 blur-[130px]"
            aria-hidden
          />
          <div
            className="pointer-events-none absolute left-[-12%] top-64 h-[440px] w-[440px] rounded-full bg-neonred/45 blur-[140px]"
            aria-hidden
          />
          <div
            className="pointer-events-none absolute bottom-0 left-1/3 h-[380px] w-[520px] rounded-full bg-accent/35 blur-[140px]"
            aria-hidden
          />

          <div className="relative mx-auto max-w-7xl px-5 pb-16 pt-32 sm:px-8 lg:pt-40">
            <Reveal>
              <div className="flex flex-wrap items-center justify-between gap-4 font-mono text-xs uppercase tracking-[0.22em] text-neutral-400">
                <span className="inline-flex items-center gap-2.5 rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 normal-case tracking-normal">
                  <span className="relative flex h-2 w-2">
                    <span className="absolute h-full w-full animate-ping rounded-full bg-accent opacity-60" />
                    <span className="relative h-2 w-2 rounded-full bg-accent" />
                  </span>
                  Available for new projects
                </span>
                <span className="hidden sm:block">Lahore, Pakistan — working worldwide</span>
                <span className="hidden lg:block">Portfolio © {new Date().getFullYear()}</span>
              </div>
            </Reveal>

            <div className="mt-12 grid items-end gap-12 lg:grid-cols-[1fr_360px] lg:gap-16">
              <div>
                <Reveal delay={0.05}>
                  <h1 className="font-medium uppercase leading-[0.88] tracking-[-0.035em] text-white">
                    <span className="block text-[clamp(4rem,13vw,11.5rem)] [text-shadow:0_0_26px_rgba(0,229,255,0.55),0_0_80px_rgba(41,121,255,0.5)]">Noor</span>
                    <span className="block text-[clamp(4rem,13vw,11.5rem)]">
                      <span className="outline-text">Sultan</span>
                      <span className="text-neonred [text-shadow:0_0_22px_rgba(255,46,77,0.95),0_0_60px_rgba(255,46,77,0.7)]">.</span>
                    </span>
                  </h1>
                </Reveal>
                <Reveal delay={0.12}>
                  <p className="mt-8 font-serif text-3xl italic leading-tight text-neutral-200 sm:text-4xl">
                    Full-stack developer <span className="text-neonred">&amp;</span> designer
                  </p>
                  <p className="mt-6 max-w-xl text-lg leading-relaxed text-neutral-400">
                    I design and build websites that are fast, secure and built to convert — WordPress, Shopify,
                    GoHighLevel and custom React builds for agencies and brands, plus rescue missions for the sites
                    that get hacked.
                  </p>
                </Reveal>
                <Reveal delay={0.18}>
                  <div className="mt-10 flex flex-wrap items-center gap-4">
                    <a
                      href="#work"
                      className="group inline-flex items-center gap-2 rounded-full bg-[linear-gradient(90deg,#00e5ff,#2979ff_55%,#ff2e4d)] px-8 py-4 text-[15px] font-semibold text-white shadow-[0_0_28px_rgba(0,229,255,0.75),0_0_64px_rgba(255,46,77,0.55)] transition hover:-translate-y-0.5"
                    >
                      Explore my work
                      <span className="transition-transform group-hover:translate-y-0.5" aria-hidden>
                        ↓
                      </span>
                    </a>
                    <Link
                      href="/contact"
                      className="inline-flex items-center gap-2 rounded-full border border-white/20 px-8 py-4 text-[15px] font-medium text-white transition hover:border-accent hover:text-accent"
                    >
                      Start a project ↗
                    </Link>
                  </div>
                </Reveal>
              </div>

              <Reveal delay={0.15} className="relative mx-auto w-full max-w-[360px]">
                <div className="absolute -inset-3 rounded-t-[999px] rounded-b-[32px] border border-accent/60 shadow-[0_0_34px_rgba(0,229,255,0.65),0_0_84px_rgba(41,121,255,0.5)]" aria-hidden />
                <div className="group relative aspect-[4/5] overflow-hidden rounded-t-[999px] rounded-b-[24px] bg-neutral-800">
                  <Image
                    src="/portrait.png"
                    alt="Portrait of Noor Sultan"
                    fill
                    priority
                    sizes="360px"
                    className="object-cover object-top grayscale transition duration-700 group-hover:scale-[1.03] group-hover:grayscale-0"
                  />
                  <div className="absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t from-black/80 to-transparent" aria-hidden />
                  <div className="absolute inset-x-5 bottom-5">
                    <p className="text-lg font-semibold leading-tight text-white">Noor Sultan</p>
                    <p className="text-sm text-neutral-300">Developer · Designer · Security</p>
                  </div>
                </div>
                <div
                  className="spin-slow absolute -left-8 -top-8 hidden h-28 w-28 place-items-center rounded-full bg-[linear-gradient(135deg,#00e5ff,#2979ff_55%,#ff2e4d)] text-center font-mono text-[10px] font-bold uppercase leading-relaxed tracking-[0.18em] text-white shadow-[0_0_30px_rgba(255,46,77,0.85),0_0_70px_rgba(41,121,255,0.6)] sm:grid"
                  aria-hidden
                >
                  Build · Secure ·<br />
                  Design · Scale ·
                </div>
              </Reveal>
            </div>

            <Reveal delay={0.1}>
              <dl className="mt-20 grid grid-cols-2 border-y border-white/10 lg:grid-cols-4">
                {stats.map((s, i) => (
                  <div
                    key={s.l}
                    className={`px-2 py-8 sm:px-6 ${i > 0 ? "border-l border-white/10" : ""} ${
                      i >= 2 ? "border-t border-white/10 lg:border-t-0" : ""
                    } ${i === 2 ? "border-l-0 lg:border-l" : ""}`}
                  >
                    <dd className="text-5xl font-medium tracking-tight text-white sm:text-6xl">
                      {s.k}
                      <span className="text-accent">.</span>
                    </dd>
                    <dt className="mt-2 text-sm text-neutral-500">{s.l}</dt>
                  </div>
                ))}
              </dl>
            </Reveal>
          </div>
        </section>

        {/* ------------------------------------------------ TICKER */}
        <div className="relative -rotate-1 border-y border-white/20 bg-[linear-gradient(90deg,#00e5ff,#2979ff_45%,#ff2e4d)] py-3.5 shadow-[0_0_34px_rgba(0,229,255,0.65),0_0_80px_rgba(255,46,77,0.55)]" aria-hidden>
          <div className="marquee-track">
            {[0, 1].map((copy) => (
              <div key={copy} className="flex shrink-0 items-center">
                {ticker.map((t) => (
                  <span
                    key={`${copy}-${t}`}
                    className="flex items-center gap-6 pr-6 text-sm font-bold uppercase tracking-[0.14em] text-white"
                  >
                    {t} <span aria-hidden>✦</span>
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>

        {/* ------------------------------------------------ WORK */}
        <section id="work" className="mx-auto max-w-7xl px-5 py-28 sm:px-8 sm:py-36">
          <SectionLabel index="01" label="Selected work" />
          <Reveal delay={0.05}>
            <h2 className="mt-8 max-w-4xl text-5xl font-medium leading-[1.02] tracking-[-0.03em] text-white sm:text-7xl">
              Work that brings in{" "}
              <span className="font-serif font-normal italic text-accent">leads</span>, not just likes.
            </h2>
          </Reveal>

          <div className="mt-16 grid gap-x-8 gap-y-16 md:grid-cols-2">
            {featured.map((p, i) => (
              <WorkCard key={p.repo} p={p} index={i} large={i === 0} />
            ))}
            <Reveal delay={0.08}>
              <Link
                href="/projects"
                className="group flex h-full min-h-[280px] flex-col justify-between rounded-[28px] border border-accent/40 bg-[linear-gradient(150deg,rgba(0,229,255,0.1),rgba(41,121,255,0.08)_45%,rgba(255,46,77,0.12))] p-8 transition hover:border-neonred/70 hover:shadow-[0_0_38px_rgba(255,46,77,0.65),0_0_84px_rgba(41,121,255,0.5)] sm:p-10"
              >
                <span className="font-mono text-xs uppercase tracking-[0.22em] text-accent transition group-hover:text-white">
                  The full archive
                </span>
                <span>
                  <span className="block text-6xl font-medium tracking-tight text-white transition group-hover:text-white sm:text-7xl">
                    {clientProjects.length}+
                  </span>
                  <span className="mt-3 block max-w-xs text-lg text-neutral-400 transition group-hover:text-white/70">
                    projects across WordPress, Shopify, HubSpot, GoHighLevel and custom builds.
                  </span>
                  <span className="mt-8 inline-flex items-center gap-2 text-[15px] font-semibold text-white transition group-hover:text-white">
                    View all projects
                    <span className="transition-transform group-hover:translate-x-1" aria-hidden>
                      →
                    </span>
                  </span>
                </span>
              </Link>
            </Reveal>
          </div>
        </section>

        {/* ------------------------------------------------ CAPABILITIES */}
        <section className="border-y border-white/10 bg-white/[0.015]">
          <div className="mx-auto max-w-7xl px-5 py-28 sm:px-8 sm:py-36">
            <SectionLabel index="02" label="Capabilities" />
            <div className="mt-8 flex flex-wrap items-end justify-between gap-8">
              <Reveal delay={0.05}>
                <h2 className="max-w-3xl text-5xl font-medium leading-[1.02] tracking-[-0.03em] text-white sm:text-7xl">
                  One developer.
                  <br />
                  <span className="font-serif font-normal italic text-neonred">Every layer</span> of the stack.
                </h2>
              </Reveal>
              <Reveal delay={0.1}>
                <p className="max-w-sm text-lg leading-relaxed text-neutral-400">
                  Design, build, commerce, security and infrastructure — handled end to end, so nothing falls between
                  freelancers.
                </p>
              </Reveal>
            </div>

            <div className="mt-16 grid gap-5 md:grid-cols-2 lg:grid-cols-6">
              {capabilities.map((c, i) => (
                <Reveal key={c.n} delay={i * 0.05} className={c.span}>
                  <article className="group flex h-full flex-col rounded-[28px] border border-white/10 bg-bg p-8 transition duration-500 hover:-translate-y-1 hover:border-neonred/60 hover:shadow-[0_0_34px_rgba(255,46,77,0.6),0_0_76px_rgba(0,229,255,0.45)] sm:p-10">
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-sm text-accent">{c.n}</span>
                      <span
                        className="grid h-10 w-10 place-items-center rounded-full border border-white/15 text-white transition group-hover:border-accent group-hover:bg-accent group-hover:text-white"
                        aria-hidden
                      >
                        ↗
                      </span>
                    </div>
                    <h3 className="mt-14 text-3xl font-medium tracking-tight text-white">{c.title}</h3>
                    <p className="mt-4 flex-1 text-[15px] leading-relaxed text-neutral-400">{c.text}</p>
                    <ul className="mt-8 flex flex-wrap gap-2">
                      {c.tags.map((t) => (
                        <li
                          key={t}
                          className="rounded-full border border-white/10 px-3 py-1 text-xs text-neutral-300 transition group-hover:border-white/25"
                        >
                          {t}
                        </li>
                      ))}
                    </ul>
                  </article>
                </Reveal>
              ))}
              <Reveal delay={0.25} className="lg:col-span-6">
                <div className="flex flex-wrap items-center justify-between gap-6 rounded-[28px] bg-[linear-gradient(92deg,#00b8d9,#2979ff_48%,#ff2e4d)] p-8 text-white shadow-[0_0_40px_rgba(41,121,255,0.75),0_0_90px_rgba(255,46,77,0.55)] sm:p-10">
                  <p className="max-w-2xl text-3xl font-medium leading-tight tracking-tight sm:text-4xl">
                    Site hacked, slow, or simply not converting?
                  </p>
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-2 rounded-full bg-black px-7 py-3.5 text-[15px] font-semibold text-white transition hover:-translate-y-0.5"
                  >
                    Get it fixed →
                  </Link>
                </div>
              </Reveal>
            </div>
          </div>
        </section>


        {/* ------------------------------------------------ DESIGN */}
        <section className="relative overflow-hidden">
          <div className="pointer-events-none absolute right-[-10%] top-0 h-[420px] w-[520px] rounded-full bg-neonred/25 blur-[150px]" aria-hidden />
          <div className="pointer-events-none absolute left-[-8%] bottom-0 h-[380px] w-[480px] rounded-full bg-accent/20 blur-[150px]" aria-hidden />
          <div className="relative mx-auto max-w-7xl px-5 py-28 sm:px-8 sm:py-36">
            <SectionLabel index="03" label="Graphic & UI Design" />
            <Reveal delay={0.05}>
              <h2 className="mt-8 max-w-4xl text-5xl font-semibold leading-[1.02] tracking-[-0.03em] text-white sm:text-7xl">
                Designed like a <span className="neon-text font-serif font-normal italic">brand</span>.
                <br />
                Built like a product.
              </h2>
              <p className="mt-6 max-w-2xl text-lg leading-relaxed text-neutral-400">
                I don&apos;t just code layouts — I design the visual identity around them: interfaces, graphics and
                brand assets that make a business look premium before a single word is read.
              </p>
            </Reveal>
            <div className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {[
                { n: "01", t: "UI / UX Design", d: "Clean, conversion-focused interfaces with clear hierarchy, spacing and motion.", tags: ["Web UI", "Landing Pages", "Design Systems"] },
                { n: "02", t: "Graphic Design", d: "Social posts, banners, thumbnails and marketing graphics with a consistent brand look.", tags: ["Social Media", "Banners", "Ads Creative"] },
                { n: "03", t: "Brand Identity", d: "Color, typography and visual direction that make your business instantly recognizable.", tags: ["Logo Direction", "Color & Type", "Brand Kits"] },
                { n: "04", t: "Motion & Animation", d: "Micro-interactions and Lottie animations that bring interfaces to life.", tags: ["Lottie", "Micro-interactions", "Hero Motion"] },
              ].map((c, i) => (
                <Reveal key={c.n} delay={i * 0.06}>
                  <article className="glass-card group h-full rounded-[28px] p-8 transition duration-500 hover:-translate-y-1.5 hover:border-neonred/60 hover:shadow-[0_0_40px_rgba(255,46,77,0.5),0_0_90px_rgba(0,229,255,0.35)]">
                    <p className="neon-text font-mono text-sm font-bold">{c.n}</p>
                    <h3 className="mt-12 text-2xl font-semibold tracking-tight text-white">{c.t}</h3>
                    <p className="mt-3 text-[15px] leading-relaxed text-neutral-400">{c.d}</p>
                    <ul className="mt-6 flex flex-wrap gap-2">
                      {c.tags.map((t) => (
                        <li key={t} className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-xs text-neutral-300">{t}</li>
                      ))}
                    </ul>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* ------------------------------------------------ MANIFESTO + PROCESS */}
        <section className="mx-auto max-w-7xl px-5 py-28 sm:px-8 sm:py-36">
          <SectionLabel index="04" label="How I work" />
          <Reveal delay={0.05}>
            <p className="mt-10 max-w-5xl text-4xl font-medium leading-[1.15] tracking-[-0.02em] text-white sm:text-6xl">
              Most developers build websites. I build them,{" "}
              <span className="font-serif font-normal italic text-neonred">design</span> them, secure them — and keep
              them standing when it matters most.
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-8 max-w-2xl text-lg leading-relaxed text-neutral-400">
              For 2 years and 7 months I&apos;ve shipped and maintained websites for agencies and their clients across
              six platforms. The part most developers avoid — cleaning hacked sites and tracing how attackers got in —
              is the part I like.
            </p>
          </Reveal>

          <div className="mt-20 grid gap-px overflow-hidden rounded-[28px] border border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-5">
            {process.map((s, i) => (
              <Reveal key={s.n} delay={i * 0.05} className="bg-bg p-8 transition-colors hover:bg-card">
                <p className="font-mono text-sm text-accent">{s.n}</p>
                <h3 className="mt-16 text-2xl font-medium tracking-tight text-white">{s.title}</h3>
                <p className="mt-3 text-[15px] leading-relaxed text-neutral-400">{s.text}</p>
              </Reveal>
            ))}
          </div>
        </section>

        {/* ------------------------------------------------ EXPERIENCE */}
        <section className="border-t border-white/10">
          <div className="mx-auto max-w-7xl px-5 py-28 sm:px-8 sm:py-36">
            <SectionLabel index="05" label="Experience" />
            <Reveal delay={0.05}>
              <h2 className="mt-8 text-5xl font-medium tracking-[-0.03em] text-white sm:text-7xl">
                Where I&apos;ve <span className="font-serif font-normal italic text-accent">worked</span>.
              </h2>
            </Reveal>
            <div className="mt-16 border-t border-white/10">
              {experience.map((e, i) => (
                <Reveal key={e.hash} delay={i * 0.05}>
                  <div className="group grid items-center gap-3 border-b border-white/10 py-9 transition-colors hover:bg-white/[0.02] md:grid-cols-[240px_1fr_auto] md:gap-10 md:px-4">
                    <p className="font-mono text-sm text-neutral-500">{e.period}</p>
                    <div>
                      <h3 className="text-3xl font-medium tracking-tight text-white transition group-hover:text-accent sm:text-4xl">
                        {e.role}
                      </h3>
                      <p className="mt-1.5 text-neutral-400">{e.company}</p>
                    </div>
                    {e.current ? (
                      <span className="inline-flex w-fit items-center gap-2 rounded-full bg-[linear-gradient(90deg,#00e5ff,#ff2e4d)] px-4 py-1.5 text-xs font-bold uppercase tracking-[0.14em] text-white">
                        <span className="h-1.5 w-1.5 rounded-full bg-white" /> Current
                      </span>
                    ) : (
                      <span className="hidden font-mono text-sm text-neutral-600 md:block" aria-hidden>
                        /{String(i + 1).padStart(2, "0")}
                      </span>
                    )}
                  </div>
                </Reveal>
              ))}
            </div>
            <Reveal className="mt-12 flex flex-wrap gap-4">
              <Link
                href="/experience"
                className="group inline-flex items-center gap-2 rounded-full border border-white/15 px-7 py-3.5 text-[15px] font-medium text-white transition hover:border-accent hover:text-accent"
              >
                Full experience
                <span className="transition-transform group-hover:translate-x-1" aria-hidden>
                  →
                </span>
              </Link>
              <Link
                href="/about"
                className="group inline-flex items-center gap-2 rounded-full border border-white/15 px-7 py-3.5 text-[15px] font-medium text-white transition hover:border-accent hover:text-accent"
              >
                More about me
                <span className="transition-transform group-hover:translate-x-1" aria-hidden>
                  →
                </span>
              </Link>
            </Reveal>
          </div>
        </section>

        {/* ------------------------------------------------ CTA */}
        <section className="relative overflow-hidden border-t border-white/10">
          <div
            className="pointer-events-none absolute left-1/2 top-0 h-[420px] w-[720px] -translate-x-1/2 rounded-full bg-neonblue/50 blur-[130px]"
            aria-hidden
          />
          <div className="relative mx-auto max-w-7xl px-5 py-28 text-center sm:px-8 sm:py-40">
            <SectionLabel index="05" label="Next project" />
            <Reveal delay={0.05}>
              <h2 className="mt-10 font-medium uppercase leading-[0.9] tracking-[-0.035em] text-white">
                <span className="block text-[clamp(3.5rem,11vw,10rem)]">Let&apos;s build</span>
                <span className="block text-[clamp(3.5rem,11vw,10rem)]">
                  <span className="neon-text font-serif font-normal normal-case italic">something</span>{" "}
                  <span className="outline-text">great</span>
                </span>
              </h2>
            </Reveal>
            <Reveal delay={0.12}>
              <p className="mx-auto mt-8 max-w-xl text-lg leading-relaxed text-neutral-400">
                A new site, a store, a funnel — or a rescue mission. Tell me where you want to go and I&apos;ll handle
                every layer between here and there.
              </p>
              <div className="mt-12 flex flex-wrap items-center justify-center gap-4">
                <a
                  href={`mailto:${profile.email}`}
                  className="inline-flex items-center gap-2 rounded-full bg-[linear-gradient(90deg,#00e5ff,#2979ff_55%,#ff2e4d)] px-9 py-4 text-[15px] font-semibold text-white shadow-[0_0_32px_rgba(0,229,255,0.75),0_0_76px_rgba(255,46,77,0.7)] transition hover:-translate-y-0.5"
                >
                  {profile.email} ↗
                </a>
                <Link
                  href="/contact"
                  className="inline-flex items-center rounded-full border border-white/20 px-9 py-4 text-[15px] font-medium text-white transition hover:border-accent hover:text-accent"
                >
                  Contact page
                </Link>
              </div>
              <div className="mt-14 flex flex-wrap items-center justify-center gap-x-10 gap-y-3 font-mono text-xs uppercase tracking-[0.22em] text-neutral-500">
                <a href={profile.github} target="_blank" rel="noopener noreferrer" className="transition hover:text-accent">
                  GitHub ↗
                </a>
                <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="transition hover:text-accent">
                  LinkedIn ↗
                </a>
                <a
                  href="https://www.instagram.com/noorsultan.dev"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition hover:text-accent"
                >
                  Instagram ↗
                </a>
                <span>Lahore, PK</span>
              </div>
            </Reveal>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
