import { useEffect, useState } from "react";
import { motion as Motion } from "motion/react";
import { profile, about, stats, experience, projects, skills } from "./data";
import {
  PixelCrestIcon,
  GitHubIcon,
  LinkedInIcon,
  MailIcon,
  ArrowUpRightIcon,
  BriefcaseIcon,
  CapIcon,
  LockIcon,
} from "./components/Icons";

const NAV = [
  { label: "Dossier", href: "#about" },
  { label: "Sequence", href: "#experience" },
  { label: "Missions", href: "#projects" },
  { label: "Loadout", href: "#skills" },
  { label: "Continue", href: "#contact" },
];

const fadeUp = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-60px" },
  transition: { duration: 0.45, ease: "easeOut" },
};

function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [syncPct, setSyncPct] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 16);
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const pct = max > 0 ? Math.min(100, Math.max(0, Math.round((window.scrollY / max) * 100))) : 100;
      setSyncPct(pct);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const filledBlocks = Math.max(1, Math.round((syncPct / 100) * 8));

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-200 ${
        scrolled
          ? "border-b-2 border-cyan-400/50 bg-[#090614]/95 backdrop-blur-md"
          : "border-b-2 border-white/10 bg-[#090614]/70 backdrop-blur-sm"
      }`}
    >
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
        <a href="#top" className="group flex items-center gap-3">
          <PixelCrestIcon className="h-8 w-8 transition-transform group-hover:scale-110" />
          <div className="leading-none">
            <span className="block font-arcade text-[11px] tracking-wider text-amber-300">
              1UP
            </span>
            <span className="mt-1 block font-arcade text-[10px] tracking-widest text-white">
              MORSHED
            </span>
          </div>
        </a>

        <ul className="hidden items-center gap-6 font-arcade text-[10px] uppercase tracking-wider text-slate-300 lg:flex">
          {NAV.map((n) => (
            <li key={n.label}>
              <a
                href={n.href}
                className="transition-colors hover:text-cyan-300"
              >
                {n.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-4">
          {/* Segmented pixel SYNC bar */}
          <div className="hidden items-center gap-2 sm:flex" title={`Animus Sync: ${syncPct}%`}>
            <span className="font-arcade text-[9px] text-cyan-300">SYNC</span>
            <div className="flex gap-0.5 border border-cyan-400/40 bg-black/60 p-1">
              {Array.from({ length: 8 }).map((_, idx) => (
                <span
                  key={idx}
                  className={`h-2.5 w-2 ${
                    idx < filledBlocks
                      ? idx >= 6
                        ? "bg-rose-500"
                        : "bg-cyan-400"
                      : "bg-white/10"
                  }`}
                />
              ))}
            </div>
            <span className="font-mono text-xs font-bold text-amber-300">
              {String(syncPct).padStart(3, "0")}%
            </span>
          </div>

          <a
            href={`mailto:${profile.email}`}
            className="border-2 border-rose-500 bg-rose-500/15 px-3 py-1.5 font-arcade text-[9px] uppercase text-rose-200 transition hover:bg-rose-500 hover:text-white"
          >
            CO-OP
          </a>
        </div>
      </nav>
    </header>
  );
}

function StageHeading({ stage, eyebrow, title }) {
  return (
    <Motion.div {...fadeUp} className="mb-10">
      <div className="mb-3 inline-flex items-center gap-2.5 border-2 border-cyan-400/40 bg-cyan-400/10 px-3 py-1 font-arcade text-[10px] uppercase tracking-wider text-cyan-300">
        <span className="text-amber-300">★</span>
        <span>
          {stage} · {eyebrow}
        </span>
      </div>
      <h2 className="font-arcade text-xl leading-snug tracking-wide text-white sm:text-2xl md:text-3xl">
        {title}
      </h2>
    </Motion.div>
  );
}

function Hero() {
  return (
    <section id="top" className="relative flex min-h-screen items-center overflow-hidden pt-20 pb-16">
      {/* Arcade grid + neon cabinet glow */}
      <div className="pointer-events-none absolute inset-0 bg-arcade-grid [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_80%)]" />
      <div className="pointer-events-none absolute -top-24 left-1/2 h-[28rem] w-[28rem] -translate-x-1/2 rounded-full bg-cyan-500/20 blur-[120px]" />
      <div className="pointer-events-none absolute bottom-0 right-0 h-[24rem] w-[24rem] rounded-full bg-rose-600/20 blur-[120px]" />

      <div className="relative mx-auto grid w-full max-w-6xl items-center gap-12 px-5 lg:grid-cols-12">
        <Motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="lg:col-span-8"
        >
          <div className="mb-6 inline-flex flex-wrap items-center gap-3 border-2 border-amber-400/60 bg-amber-400/10 px-3.5 py-2 font-arcade text-[10px] uppercase tracking-wider text-amber-300">
            <span className="animate-blink text-rose-400">▶</span>
            <span>INSERT COIN · ANIMUS ARCADE</span>
          </div>

          <h1 className="arcade-title-shadow font-arcade text-3xl leading-[1.35] text-white sm:text-4xl md:text-5xl">
            MORSHED
            <br />
            <span className="text-cyan-300">AHMED</span>
          </h1>

          <p className="mt-6 font-mono text-sm font-bold uppercase tracking-[0.2em] text-rose-400 sm:text-base">
            // {profile.role}
          </p>

          <p className="mt-4 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg">
            {profile.tagline}
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <a
              href="#projects"
              className="arcade-btn-cyan inline-flex items-center gap-2.5 border-2 border-cyan-300 bg-cyan-400 px-6 py-3.5 font-arcade text-[11px] uppercase text-[#090614]"
            >
              <span>▶</span>
              Start Mission
            </a>
            <a
              href={`mailto:${profile.email}`}
              className="arcade-btn-crimson inline-flex items-center gap-2.5 border-2 border-rose-500 bg-[#140d26] px-6 py-3.5 font-arcade text-[11px] uppercase text-white"
            >
              <MailIcon className="h-4 w-4 text-rose-400" />
              Send Signal
            </a>
          </div>

          <div className="mt-8 flex items-center gap-3">
            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="border-2 border-white/15 bg-[#120d24] p-2.5 text-slate-300 transition hover:border-cyan-400 hover:text-cyan-300"
            >
              <GitHubIcon className="h-5 w-5" />
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="border-2 border-white/15 bg-[#120d24] p-2.5 text-slate-300 transition hover:border-cyan-400 hover:text-cyan-300"
            >
              <LinkedInIcon className="h-5 w-5" />
            </a>
            <span className="ml-2 font-mono text-xs uppercase tracking-widest text-slate-400">
              HI-SCORE · <span className="text-amber-300">2026</span>
            </span>
          </div>
        </Motion.div>

        {/* Right-side Pixel Assassin Emblem Cabinet Panel */}
        <Motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.65, delay: 0.1 }}
          className="hidden lg:col-span-4 lg:block"
        >
          <div className="arcade-card border-2 border-cyan-400/50 bg-[#120d24]/90 p-6 text-center">
            <div className="mb-4 flex items-center justify-between border-b-2 border-white/10 pb-3 font-arcade text-[9px] text-cyan-300">
              <span>SUBJECT 01</span>
              <span className="text-rose-400">ACTIVE</span>
            </div>
            <div className="mx-auto my-6 flex h-44 w-44 items-center justify-center border-2 border-white/10 bg-[#090614] p-5">
              <PixelCrestIcon className="h-32 w-32 drop-shadow-[0_0_16px_rgba(0,245,255,0.45)]" />
            </div>
            <p className="font-arcade text-[9px] leading-relaxed text-amber-300">
              CLASS: CODE ASSASSIN
            </p>
            <p className="mt-2 font-mono text-xs text-slate-400">
              "Nothing is impossible; everything is engineered."
            </p>
          </div>
        </Motion.div>
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="about" className="mx-auto max-w-6xl scroll-mt-20 px-5 py-20">
      <StageHeading stage="STAGE 01" eyebrow="Character Select" title="Player Dossier" />
      <div className="grid gap-8 md:grid-cols-5">
        <Motion.div
          {...fadeUp}
          className="arcade-card space-y-5 border-2 border-white/15 bg-[#120d24]/90 p-7 text-base leading-relaxed text-slate-300 md:col-span-3"
        >
          {about.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </Motion.div>

        <Motion.div
          {...fadeUp}
          className="arcade-card space-y-5 border-2 border-cyan-400/40 bg-[#120d24]/90 p-6 md:col-span-2"
        >
          <p className="border-b-2 border-white/10 pb-3 font-arcade text-[10px] uppercase text-amber-300">
            ◆ Player Stats
          </p>
          {stats.map((s) => (
            <div key={s.label}>
              <div className="flex items-center justify-between font-mono text-xs font-bold">
                <span className="text-cyan-300">{s.label}</span>
                <span className="text-amber-300">{s.pct}%</span>
              </div>
              <p className="mt-0.5 text-sm font-medium text-white">{s.value}</p>
              <div className="mt-2 h-2.5 w-full border border-white/20 bg-[#090614] p-0.5">
                <div className={`h-full ${s.color}`} style={{ width: `${s.pct}%` }} />
              </div>
            </div>
          ))}
        </Motion.div>
      </div>
    </section>
  );
}

function Experience() {
  return (
    <section id="experience" className="mx-auto max-w-6xl scroll-mt-20 px-5 py-20">
      <StageHeading stage="STAGE 02" eyebrow="DNA Memory Sequence" title="Experience & Education" />
      <ol className="relative ml-4 border-l-2 border-cyan-400/40">
        {experience.map((e) => {
          const Icon = e.kind === "work" ? BriefcaseIcon : CapIcon;
          return (
            <Motion.li {...fadeUp} key={e.title + e.org} className="relative mb-10 pl-10 last:mb-0">
              {/* Pixel square / diamond node */}
              <span className="absolute -left-[17px] top-1 flex h-8 w-8 items-center justify-center border-2 border-cyan-400 bg-[#090614] text-amber-300 shadow-[3px_3px_0_#ff2a5f]">
                <Icon className="h-4 w-4" />
              </span>

              <div className="arcade-card border-2 border-white/15 bg-[#120d24]/90 p-5">
                <div className="mb-2 flex flex-wrap items-center gap-2.5 font-mono text-xs font-bold uppercase">
                  <span className="bg-rose-500 px-2 py-0.5 font-arcade text-[9px] text-white">
                    {e.seq}
                  </span>
                  <span className="text-cyan-300">{e.period}</span>
                </div>

                <h3 className="text-lg font-bold text-white sm:text-xl">
                  {e.title} <span className="text-amber-300">@ {e.org}</span>
                </h3>

                {e.bullets?.length > 0 && (
                  <ul className="mt-3 space-y-2 text-sm leading-relaxed text-slate-300 sm:text-base">
                    {e.bullets.map((b) => (
                      <li key={b} className="flex gap-2.5">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 bg-cyan-400" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </Motion.li>
          );
        })}
      </ol>
    </section>
  );
}

function ProjectCard({ p, i }) {
  return (
    <Motion.article
      {...fadeUp}
      transition={{ ...fadeUp.transition, delay: (i % 3) * 0.07 }}
      className={`arcade-card group relative flex flex-col border-2 bg-[#120d24]/95 p-6 ${
        p.featured
          ? "border-cyan-400/70 md:col-span-2"
          : "border-white/15 hover:border-cyan-400/70"
      }`}
    >
      {/* Top pixel accent strip */}
      <div className={`absolute inset-x-0 top-0 h-1.5 ${p.accent}`} />

      <div className="mb-4 flex items-center justify-between gap-3 pt-1">
        <div className="flex flex-wrap items-center gap-2">
          <span className="font-arcade text-[9px] text-cyan-300">{p.code}</span>
          {p.featured && (
            <span className="border border-amber-400 bg-amber-400/20 px-2 py-0.5 font-arcade text-[8px] text-amber-300">
              ★ MAIN QUEST
            </span>
          )}
        </div>

        {p.source ? (
          <a
            href={p.source}
            target="_blank"
            rel="noreferrer"
            aria-label={`${p.title} source code`}
            className="shrink-0 border-2 border-white/15 bg-[#090614] p-2 text-slate-300 transition hover:border-cyan-400 hover:text-cyan-300"
          >
            <GitHubIcon className="h-4 w-4" />
          </a>
        ) : (
          <span title="Locked / Private repo" className="shrink-0 border-2 border-white/10 bg-[#090614] p-2 text-slate-500">
            <LockIcon className="h-4 w-4" />
          </span>
        )}
      </div>

      <h3 className="font-arcade text-sm leading-relaxed text-white sm:text-base">{p.title}</h3>
      <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-300 sm:text-base">{p.description}</p>

      <ul className="mt-5 flex flex-wrap gap-2">
        {p.stack.map((s) => (
          <li
            key={s}
            className="border border-white/15 bg-[#090614] px-2.5 py-1 font-mono text-xs text-cyan-200"
          >
            {s}
          </li>
        ))}
      </ul>

      {p.source && (
        <a
          href={p.source}
          target="_blank"
          rel="noreferrer"
          className="mt-5 inline-flex items-center gap-1.5 font-arcade text-[10px] uppercase text-amber-300 transition hover:text-cyan-300"
        >
          ▶ Inspect Code
          <ArrowUpRightIcon className="h-4 w-4 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </a>
      )}
    </Motion.article>
  );
}

function Projects() {
  return (
    <section id="projects" className="mx-auto max-w-6xl scroll-mt-20 px-5 py-20">
      <StageHeading stage="STAGE 03" eyebrow="Select Memory" title="Synchronized Missions" />
      <div className="grid gap-6 md:grid-cols-3">
        {projects.map((p, i) => (
          <ProjectCard key={p.title} p={p} i={i} />
        ))}
      </div>
    </section>
  );
}

function Skills() {
  return (
    <section id="skills" className="mx-auto max-w-6xl scroll-mt-20 px-5 py-20">
      <StageHeading stage="STAGE 04" eyebrow="Equipment Wheel" title="Assassin Loadout" />
      <div className="grid gap-6 sm:grid-cols-2">
        {skills.map((g) => (
          <Motion.div
            {...fadeUp}
            key={g.group}
            className="arcade-card border-2 border-white/15 bg-[#120d24]/90 p-6 hover:border-cyan-400/60"
          >
            <div className="mb-4 flex items-center justify-between border-b-2 border-white/10 pb-3">
              <h3 className="font-arcade text-xs uppercase text-white">{g.group}</h3>
              <span className="font-mono text-xs font-bold text-rose-400">{g.code}</span>
            </div>
            <ul className="flex flex-wrap gap-2">
              {g.items.map((s) => (
                <li
                  key={s}
                  className="border-2 border-white/15 bg-[#090614] px-3 py-1.5 font-mono text-xs font-semibold text-slate-200 transition hover:border-amber-400 hover:text-amber-300"
                >
                  {s}
                </li>
              ))}
            </ul>
          </Motion.div>
        ))}
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className="mx-auto max-w-6xl scroll-mt-20 px-5 py-20">
      <Motion.div
        {...fadeUp}
        className="arcade-card relative overflow-hidden border-2 border-cyan-400/60 bg-gradient-to-br from-[#160f2e] via-[#0e0920] to-[#1f0a1b] px-6 py-14 text-center sm:px-10"
      >
        <p className="mb-4 font-arcade text-[10px] uppercase tracking-widest text-amber-300">
          ★ STAGE CLEAR · CONTINUE? <span className="animate-blink">_</span>
        </p>
        <h2 className="arcade-title-shadow font-arcade text-xl leading-relaxed text-white sm:text-2xl md:text-3xl">
          READY PLAYER 2?
        </h2>
        <p className="mx-auto mt-5 max-w-xl text-base text-slate-300 sm:text-lg">
          Open to software engineering roles, collaborations, or talking tech and Assassin's Creed. Drop a coin in my inbox anytime.
        </p>
        <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
          <a
            href={`mailto:${profile.email}?subject=Hello%20Morshed`}
            className="arcade-btn-cyan inline-flex items-center gap-2.5 border-2 border-cyan-300 bg-cyan-400 px-6 py-3.5 font-arcade text-[11px] uppercase text-[#090614]"
          >
            <MailIcon className="h-4 w-4" />
            Send Email
          </a>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noreferrer"
            className="arcade-btn-crimson inline-flex items-center gap-2.5 border-2 border-rose-500 bg-[#140d26] px-6 py-3.5 font-arcade text-[11px] uppercase text-white"
          >
            <LinkedInIcon className="h-4 w-4 text-cyan-300" />
            LinkedIn
          </a>
        </div>
      </Motion.div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t-2 border-white/10 bg-[#070410]">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-5 py-8 font-mono text-xs text-slate-400 sm:flex-row">
        <div className="flex items-center gap-3">
          <PixelCrestIcon className="h-6 w-6" />
          <p>© {new Date().getFullYear()} {profile.name} · CREDIT 01 · ANIMUS ARCADE</p>
        </div>
        <div className="flex items-center gap-4">
          <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub" className="hover:text-cyan-300">
            <GitHubIcon className="h-5 w-5" />
          </a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="hover:text-cyan-300">
            <LinkedInIcon className="h-5 w-5" />
          </a>
          <a href={`mailto:${profile.email}`} aria-label="Email" className="hover:text-cyan-300">
            <MailIcon className="h-5 w-5" />
          </a>
        </div>
      </div>
    </footer>
  );
}

export default function App() {
  return (
    <div className="relative min-h-screen bg-[#090614] text-slate-200 antialiased selection:bg-cyan-400 selection:text-[#090614]">
      {/* Subtle CRT scanline texture */}
      <div className="crt-scanlines pointer-events-none fixed inset-0 z-40 opacity-35" />
      <Nav />
      <main>
        <Hero />
        <About />
        <Experience />
        <Projects />
        <Skills />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
