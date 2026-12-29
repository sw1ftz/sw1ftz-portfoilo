import type { Metadata } from "next";
import Link from "next/link";
import AsciiField from "@/components/AsciiField";
import ContactCard from "@/components/ContactCard";
import ScrollReveal from "@/components/ScrollReveal";
import { siGithub, siInstagram } from "simple-icons";

export const metadata: Metadata = {
  title: "sw1ft_z",
  description: "Projects, skills and contact details of sw1ft_z, founder and developer at ByteFronts.",
};

// Projects without a URL are displayed as non-interactive cards.
const projects = [
  { name: "ByteFronts website", about: "The studio site, with a dashboard and server listings.", href: "https://github.com/ByteFronts/bytefronts-web" },
  { name: "MineFriend", about: "Minecraft matching built around how you play, right inside Discord." },
  { name: "Film studio website", about: "A website for a film studio, currently in development." },
];
const stack = [
  { group: "frontend", tools: ["TypeScript", "React", "Next.js", "Tailwind CSS"] },
  { group: "backend", tools: ["Supabase", "Resend", "Zod"] },
  { group: "hosting", tools: ["Vercel", "Cloudflare"] },
  { group: "tools", tools: ["GitHub"] },
];
const links = [
  { label: "github", href: "https://github.com/sw1ftz", icon: siGithub },
  { label: "instagram", href: "https://www.instagram.com/sw1ft_zyyy/", icon: siInstagram },
];

const focus = "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand";
const link = `text-muted underline-offset-4 hover:text-brand hover:underline ${focus}`;
const wrap = "mx-auto w-full max-w-6xl px-6";
const h2 = "font-display text-4xl font-bold tracking-tight sm:text-6xl";

// Terminal-inspired portfolio with an interactive ASCII hero.
export default function Portfolio() {
  return (
    <div id="top" className="portfolio flex w-full flex-1 flex-col font-mono">
      <ScrollReveal />
      <header className={`${wrap} portfolio-header flex items-center justify-between gap-4 py-6 text-sm`}>
        <a href="#top" className={`${link} portfolio-wordmark`}><span aria-hidden="true">&gt;_</span> sw1ft_z<span aria-hidden="true">.</span></a>
        <nav aria-label="Main" className="flex flex-wrap justify-end gap-x-4 gap-y-2 sm:gap-x-5">
          <a href="#projects" className={link}>projects</a>
          <a href="#founder" className={link}>founder</a>
          <a href="#stack" className={link}>stack</a>
          <a href="#contact" className={link}>contact</a>
        </nav>
      </header>

      <main className="flex-1">
        {/* move the pointer to light the field up, click to send a wave */}
        <section className="portfolio-hero relative flex min-h-[calc(100svh-4.5rem)] items-center overflow-hidden border-y border-line">
          <AsciiField rgb="28, 76, 255" />
          <div className={`${wrap} relative py-20`}>
            <p data-ascii-quiet className="hero-eyebrow anim-hero w-fit text-sm">founder &amp; developer</p>
            <h1
              data-ascii-quiet
              className="hero-title anim-hero mt-4 w-fit font-sans text-[clamp(4rem,15vw,11rem)] font-bold leading-[0.9] tracking-[-0.01em]"
              style={{ animationDelay: "0.08s" }}
            >
              sw1ft_z
              <span aria-hidden className="animate-pulse text-brand motion-reduce:animate-none">.</span>
            </h1>
            <p
              data-ascii-quiet
              className="anim-hero mt-8 w-fit max-w-lg text-balance font-sans text-xl leading-snug text-muted sm:text-3xl"
              style={{ animationDelay: "0.16s" }}
            >
              Don&apos;t be afraid to make a difference.
            </p>
            <div data-ascii-quiet className="anim-hero mt-10 flex w-fit flex-wrap gap-3 text-sm" style={{ animationDelay: "0.24s" }}>
              <a href="#contact" className={`portfolio-button portfolio-button-primary px-6 py-3.5 font-semibold ${focus}`}>
                contact me
              </a>
              <a href="#projects" className={`portfolio-button portfolio-button-secondary border px-6 py-3.5 ${focus}`}>
                view projects ↓
              </a>
            </div>
          </div>
        </section>

        <section id="projects" className={`${wrap} py-20 md:py-28`}>
          <p className="section-label">01 / selected work</p>
          <h2 className={`${h2} mt-4`}>Projects<span className="text-brand">.</span></h2>
          <p className="section-intro">A selection of ideas, experiments, and things I’ve helped bring to life.</p>
          <ol className="mt-12 grid gap-px border border-line bg-line md:grid-cols-3">
            {projects.map((p, i) => {
              const Card = p.href ? Link : "div";
              return (
                <li key={p.name} className="project-tile bg-bg">
                  <Card
                    href={p.href as string}
                    className={`flex h-full min-h-72 flex-col justify-between gap-10 p-8 ${p.href ? `group hover:bg-surface ${focus}` : ""}`}
                  >
                    <span className="flex items-start justify-between">
                      <span aria-hidden className="font-display text-7xl font-bold leading-none text-line group-hover:text-brand">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      {p.href ? (
                        <span aria-hidden className="text-2xl text-muted transition-transform group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-brand">
                          ↗
                        </span>
                      ) : (
                        <span className="border border-brand px-2 py-1 text-xs text-brand">{p.name === "Film studio website" ? "in development" : "project"}</span>
                      )}
                    </span>
                    <span>
                      <span className="block text-balance font-display text-3xl font-bold leading-tight tracking-tight">{p.name}</span>
                      <span className="mt-3 block max-w-sm text-pretty font-sans text-base leading-relaxed text-muted">{p.about}</span>
                    </span>
                  </Card>
                </li>
              );
            })}
          </ol>
        </section>

        <section id="founder" className={`${wrap} pb-20 md:pb-28`}>
          <p className="section-label">02 / founded by me</p>
          <h2 className={`${h2} mt-4`}>Building beyond code<span className="text-brand">.</span></h2>
          <p className="section-intro">The teams and ideas I’m building as a founder.</p>
          <div className="mt-12 grid gap-px border border-line bg-line md:grid-cols-2">
            <article className="founder-card bg-bg p-8 sm:p-10">
              <p className="section-label">01 / founder</p>
              <h3 className="mt-8 font-display text-3xl font-bold tracking-tight sm:text-4xl">ByteFronts</h3>
              <p className="mt-4 max-w-sm font-sans leading-relaxed text-muted">A tech studio building ideas for the gaming community.</p>
            </article>
            <article className="founder-card bg-bg p-8 sm:p-10">
              <p className="section-label">02 / founder</p>
              <h3 className="mt-8 font-display text-3xl font-bold tracking-tight sm:text-4xl">Aftershot Film</h3>
              <p className="mt-4 max-w-sm font-sans leading-relaxed text-muted">A film studio bringing creative ideas to life.</p>
            </article>
          </div>
        </section>

        <section id="stack" className={`${wrap} py-12`}>
          <p className="section-label">03 / the toolkit</p>
          <h2 className={`${h2} mt-4`}>Tech stack<span className="text-brand">.</span></h2>
          <p className="section-intro">The tools I use to turn ideas into experiences.</p>
          <ul className="mt-10 border-t border-line">
            {stack.map(({ group, tools }) => (
              <li key={group} className="stack-row grid gap-4 border-b border-line py-7 md:grid-cols-[12rem_1fr] md:items-baseline">
                <span className="section-label">{group}</span>
                <ul className="stack-tools flex flex-wrap gap-2 font-display">
                  {tools.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
        </section>

        <section id="contact" className={`${wrap} py-20 md:py-28`}>
          <ContactCard />
        </section>
      </main>

      <footer className={`${wrap} flex flex-wrap justify-between gap-4 border-t border-line py-6 text-xs`}>
        <span className="text-muted">© 2026 sw1ft_z</span>
        <div className="flex gap-5">
          {links.map((l) => (
            <a key={l.label} href={l.href} className={`${link} inline-flex items-center gap-2`}><svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d={l.icon.path} /></svg>{l.label}</a>
          ))}
        </div>
      </footer>
    </div>
  );
}
