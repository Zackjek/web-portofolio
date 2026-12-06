import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import CopyEmailButton from "@/components/CopyEmailButton";
import ProjectCard from "@/components/ProjectCard";
import { ArrowIcon, DownloadIcon, iconFor } from "@/components/Icons";
import {
  formatDate,
  getJournalExcerpt,
  localizeJournalTitle,
} from "@/lib/content";
import { getCertificates, getJournals, getProjects } from "@/lib/data";
import {
  achievements,
  contact,
  mailto,
  profile,
  skillGroups,
  socialLinks,
  timeline,
} from "@/lib/profile";

export const revalidate = 300;

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

const stack = ["NEXT.JS", "REACT", "TYPESCRIPT", "SUPABASE", "POSTGRESQL", "TAILWIND CSS", "GO", "C++", "PYTHON"];

const toneByKind = {
  work: "tone-coral",
  research: "tone-sun",
  community: "tone-secondary",
  organization: "tone-accent",
  education: "tone-accent",
} as const;

export default async function Home() {
  const [projects, certificates, journals] = await Promise.all([
    getProjects(),
    getCertificates(),
    getJournals(),
  ]);

  const featured = projects.filter((project) => project.featured).slice(0, 3);
  const recognitionTone = {
    Conference: "tone-coral",
    Copyright: "tone-sun",
    Community: "tone-secondary",
    Certification: "tone-accent",
  } as const;
  const recognitions = achievements.filter((item) => item.type !== "Certification");
  const credentialCount = Math.max(
    certificates.length,
    achievements.filter((item) => item.type === "Certification").length,
  );

  const stats = [
    { value: projects.length, label: "Projects" },
    { value: credentialCount, label: "Certificates" },
    { value: recognitions.length, label: "Recognitions" },
  ].filter((stat) => stat.value > 0);

  return (
    <>
      {/* Hero ------------------------------------------------------------ */}
      <section className="hero-section relative overflow-hidden pt-32 md:pt-40" aria-labelledby="hero-title">
        <div className="page-shell grid items-center gap-14 pb-20 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
          <div className="relative z-10">
            <p className="eyebrow reveal-up">Informatics student · Telkom University Purwokerto</p>
            <h1
              id="hero-title"
              className="display-title mt-7 text-white reveal-up delay-1"
            >
              I build web apps that solve <span className="headline-mark">real problems.</span>
            </h1>
            <p className="mt-8 max-w-xl text-base leading-8 text-zinc-400 reveal-up delay-2 md:text-lg">
              Hi, I&apos;m <strong className="font-semibold text-zinc-100">{profile.name}</strong>.{" "}
              {profile.intro.replace(/^Informatics student at Telkom University Purwokerto, /, "I'm ")}
            </p>

            <div className="mt-10 flex flex-wrap items-center gap-3 reveal-up delay-3">
              <Link
                href="/portofolio"
                className="group inline-flex items-center gap-3 rounded-full bg-lime-300 px-6 py-3.5 text-sm font-extrabold text-[#17140f] transition-all hover:-translate-y-0.5 hover:bg-lime-200"
              >
                View my work
                <ArrowIcon className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
              <Link
                href="/cv"
                className="inline-flex items-center gap-2.5 rounded-full border border-white/12 bg-white/[0.035] px-6 py-3.5 text-sm font-bold text-white transition-all hover:border-white/30 hover:bg-white/[0.07]"
              >
                <DownloadIcon className="h-4 w-4" />
                Download CV
              </Link>
            </div>

            <div className="mt-12 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-white/[0.08] pt-7 text-xs font-semibold text-zinc-500 reveal-up delay-3">
              {socialLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target={link.href.startsWith("http") ? "_blank" : undefined}
                  rel="noreferrer"
                  className="flex items-center gap-2 transition-colors hover:text-white"
                >
                  {iconFor(link.label)}
                  {link.label}
                </a>
              ))}
              <span className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-300" />
                {profile.location.split(" — ")[0]}
              </span>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-md lg:max-w-none">
            <div className="hero-portrait-glow pointer-events-none absolute -inset-12 rounded-full" aria-hidden="true" />
            <div className="glass-card portrait-frame relative mx-auto aspect-[4/5] max-w-[420px] overflow-hidden p-3">
              <div className="dark-media portrait-media relative h-full overflow-hidden bg-[#10171c]">
                <Image
                  src={profile.photo}
                  alt={`Portrait of ${profile.name}`}
                  fill
                  priority
                  sizes="(max-width: 1024px) 420px, 38vw"
                  className="object-cover object-top transition-transform duration-500 hover:scale-[1.03]"
                />
                <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_36%,transparent_52%,rgba(18,16,14,0.16)_100%)]" />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0d0d0e] via-[#0d0d0e]/50 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-6 pb-14 sm:pb-12">
                  <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-lime-300">Currently</p>
                  <p className="mt-2 text-lg font-bold leading-snug tracking-tight text-white">
                    Building full-stack apps with Next.js &amp; Supabase.
                  </p>
                </div>
              </div>
            </div>

            <div className="glass-card floating-chip float-slow absolute -left-2 top-[14%] px-4 py-3 shadow-xl sm:-left-10">
              <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-zinc-400">Status</p>
              <p className="mt-1 flex items-center gap-2 text-xs font-bold text-white">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-300" />
                Open to internships
              </p>
            </div>

            {stats.length > 0 && (
              <div
                className="glass-card floating-stats absolute -bottom-5 right-0 grid divide-x divide-white/10 overflow-hidden sm:-right-6"
                style={{ gridTemplateColumns: `repeat(${stats.length}, minmax(0, 1fr))` }}
              >
                {stats.map((stat) => (
                  <div key={stat.label} className="px-4 py-3 text-center sm:px-5">
                    <p className="text-lg font-extrabold text-white">{stat.value}</p>
                    <p className="font-mono text-[8px] uppercase tracking-wider text-zinc-500">{stat.label}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        <div className="marquee-surface border-y border-white/[0.08] py-5" aria-hidden="true">
          <div className="overflow-hidden">
            <div className="marquee-track flex items-center">
              {[...stack, ...stack].map((item, index) => (
                <div key={`${item}-${index}`} className="flex items-center">
                  <span className="px-7 font-mono text-[11px] font-bold tracking-[0.18em] text-zinc-500">{item}</span>
                  <span className="text-lime-300/60">✦</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Selected work -------------------------------------------------- */}
      <section className="section-pad page-shell" aria-labelledby="work-title">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="eyebrow">Selected work</p>
            <h2 id="work-title" className="mt-5 text-4xl font-extrabold tracking-[-0.05em] text-white md:text-5xl">
              Things I&apos;ve built.
            </h2>
            <p className="mt-4 max-w-xl text-sm leading-7 text-zinc-500">
              Real products and team projects — each with the problem, my role, and what I learned.
            </p>
          </div>
          <Link href="/portofolio" className="group inline-flex items-center gap-2 text-sm font-bold text-zinc-300 transition-colors hover:text-lime-300">
            All {projects.length} projects
            <ArrowIcon className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>

        <div className="mt-12 grid gap-5 md:grid-cols-2">
          {featured.map((project, index) => (
            <ProjectCard key={project.id} project={project} wide={index === 0} priority={index === 0} />
          ))}
        </div>
      </section>

      {/* Recognition --------------------------------------------------- */}
      <section className="section-wash section-pad border-y border-white/[0.07]" aria-labelledby="recognition-title">
        <div className="page-shell">
          <div className="grid gap-10 lg:grid-cols-[0.75fr_1.25fr]">
            <div>
              <p className="eyebrow">Recognition</p>
              <h2 id="recognition-title" className="mt-5 text-4xl font-extrabold tracking-[-0.05em] text-white">
                Beyond the classroom.
              </h2>
              <p className="mt-4 max-w-sm text-sm leading-7 text-zinc-500">
                An international conference presentation, research, community service, and certifications — each backed by a certificate or public source.
              </p>
              <Link
                href="/sertifikat"
                className="mt-8 inline-flex items-center gap-2 rounded-full border border-lime-300/30 bg-lime-300/[0.08] px-5 py-3 text-sm font-bold text-lime-200 transition-all hover:bg-lime-300/15"
              >
                See all credentials <ArrowIcon diagonal className="h-4 w-4" />
              </Link>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              {recognitions.map((item, index) => (
                <a
                  key={item.title}
                  href={item.href}
                  target="_blank"
                  rel="noreferrer"
                  className={`glass-card interactive-card group flex flex-col rounded-[1.6rem] p-6 ${recognitionTone[item.type]} ${index === 0 && recognitions.length % 2 === 1 ? "sm:col-span-2" : ""}`}
                >
                  <div className="flex items-center justify-between">
                    <span className="chip">
                      <span className="tone-dot h-1.5 w-1.5 rounded-full" />
                      {item.type}
                    </span>
                    <span className="font-mono text-[10px] uppercase tracking-wider text-zinc-600">{item.date}</span>
                  </div>
                  <h3 className="mt-8 text-lg font-bold leading-snug tracking-tight text-white">{item.title}</h3>
                  <p className="mt-3 text-sm leading-6 text-zinc-500">{item.description}</p>
                  <p className="mt-auto flex items-center gap-1.5 pt-6 text-xs font-bold text-zinc-400 transition-colors group-hover:text-lime-300">
                    {item.issuer.split(" · ")[0]} <ArrowIcon diagonal className="h-3.5 w-3.5" />
                  </p>
                </a>
              ))}

              <Link
                href="/sertifikat"
                className="glass-card interactive-card group flex flex-col justify-between gap-6 rounded-[1.6rem] p-6 tone-accent sm:col-span-2 sm:flex-row sm:items-center"
              >
                <div className="flex items-center gap-5">
                  <span className="stat-number text-white">{credentialCount}</span>
                  <div>
                    <p className="font-bold text-white">Verified certificates</p>
                    <p className="mt-1 text-sm text-zinc-500">IEEE / ICITRI · Google (Coursera) · Huawei ICT Academy</p>
                  </div>
                </div>
                <span className="inline-flex items-center gap-2 text-xs font-bold text-zinc-400 transition-colors group-hover:text-lime-300">
                  View certificates <ArrowIcon className="h-3.5 w-3.5" />
                </span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Skills --------------------------------------------------------- */}
      <section className="section-pad page-shell" aria-labelledby="skills-title">
        <div className="grid gap-12 lg:grid-cols-[0.75fr_1.25fr]">
          <div>
            <p className="eyebrow">Toolkit</p>
            <h2 id="skills-title" className="mt-5 text-4xl font-extrabold tracking-[-0.05em] text-white">
              What I work with.
            </h2>
            <p className="mt-4 max-w-sm text-sm leading-7 text-zinc-500">
              A product-minded stack for the web, backed by solid computer-science fundamentals.
            </p>
            <Link href="/about" className="group mt-8 inline-flex items-center gap-2 text-sm font-bold text-zinc-300 transition-colors hover:text-lime-300">
              More about me <ArrowIcon className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {skillGroups.map((group, index) => (
              <article
                key={group.title}
                className={`glass-card rounded-[1.6rem] p-6 ${["tone-accent", "tone-secondary", "tone-coral", "tone-sun"][index % 4]}`}
              >
                <div className="flex items-center gap-2.5">
                  <span className="tone-dot h-2 w-2 rounded-full" />
                  <h3 className="font-bold tracking-tight text-white">{group.title}</h3>
                </div>
                <p className="mt-2 text-sm leading-6 text-zinc-500">{group.description}</p>
                <div className="mt-5 flex flex-wrap gap-1.5">
                  {group.items.map((item) => (
                    <span key={item} className="chip">
                      {item}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Experience ------------------------------------------------------ */}
      <section className="section-pad border-t border-white/[0.07]" aria-labelledby="experience-title">
        <div className="page-shell grid gap-12 lg:grid-cols-[0.75fr_1.25fr]">
          <div>
            <p className="eyebrow">Experience</p>
            <h2 id="experience-title" className="mt-5 text-4xl font-extrabold tracking-[-0.05em] text-white">
              Recent journey.
            </h2>
            <p className="mt-4 max-w-sm text-sm leading-7 text-zinc-500">
              Projects, research teams, and organisation work alongside my studies.
            </p>
          </div>
          <ol className="timeline grid gap-9">
            {timeline.slice(0, 4).map((item) => (
              <li key={item.title} className={`relative pl-9 ${toneByKind[item.kind]}`}>
                <span className="timeline-dot" />
                <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-zinc-500">{item.period}</p>
                <h3 className="mt-2 text-lg font-bold tracking-tight text-white">{item.title}</h3>
                <p className="mt-1 text-sm font-semibold text-zinc-400">{item.org}</p>
                <p className="mt-3 max-w-2xl text-sm leading-7 text-zinc-500">{item.description}</p>
                {item.href && (
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-3 inline-flex items-center gap-1.5 text-xs font-bold text-zinc-400 transition-colors hover:text-lime-300"
                  >
                    Source <ArrowIcon diagonal className="h-3.5 w-3.5" />
                  </a>
                )}
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Journal --------------------------------------------------------- */}
      {journals.length > 0 && (
        <section className="section-pad border-t border-white/[0.07]" aria-labelledby="journal-title">
          <div className="page-shell grid gap-10 lg:grid-cols-[0.75fr_1.25fr]">
            <div>
              <p className="eyebrow">Learning log</p>
              <h2 id="journal-title" className="mt-5 text-4xl font-extrabold tracking-[-0.05em] text-white">
                Notes from the process.
              </h2>
              <p className="mt-4 max-w-sm text-sm leading-7 text-zinc-500">
                Weekly reflections on what I learned, shipped, and want to improve.
              </p>
              <Link href="/jurnal" className="group mt-8 inline-flex items-center gap-2 text-sm font-bold text-zinc-300 transition-colors hover:text-lime-300">
                Read the journal <ArrowIcon className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
            <div className="divide-y divide-white/[0.08] border-y border-white/[0.08]">
              {journals.slice(0, 3).map((journal) => (
                <Link
                  key={journal.id}
                  href={`/jurnal/${journal.id}`}
                  className="journal-row group grid gap-3 py-6 sm:grid-cols-[1fr_auto] sm:items-center sm:gap-8"
                >
                  <div>
                    <h3 className="font-bold text-zinc-200 transition-colors group-hover:text-lime-300">
                      {localizeJournalTitle(journal.judul)}
                    </h3>
                    <p className="mt-2 line-clamp-2 text-sm leading-6 text-zinc-500">{getJournalExcerpt(journal.konten)}</p>
                  </div>
                  <div className="flex items-center gap-4">
                    <time dateTime={journal.created_at} className="font-mono text-[10px] uppercase tracking-wider text-zinc-600">
                      {formatDate(journal.created_at, { month: "short" })}
                    </time>
                    <ArrowIcon className="h-4 w-4 text-zinc-600 transition-transform group-hover:translate-x-1 group-hover:text-lime-300" />
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Contact --------------------------------------------------------- */}
      <section id="contact" className="page-shell scroll-mt-28 pb-24 pt-8" aria-labelledby="contact-title">
        <div className="cta-panel relative overflow-hidden border px-7 py-12 md:px-12 md:py-16">
          <div className="absolute -right-6 -top-20 text-[15rem] font-black leading-none text-black/[0.05]" aria-hidden="true">
            {profile.initials[1]}
          </div>
          <div className="relative grid gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
            <div>
              <p className="font-mono text-[10px] font-extrabold uppercase tracking-[0.2em]">Have a project or internship?</p>
              <h2 id="contact-title" className="mt-5 max-w-3xl text-4xl font-extrabold tracking-[-0.055em] md:text-6xl">
                Let&apos;s build something useful together.
              </h2>
              <p className="mt-5 max-w-xl text-base leading-7 opacity-80">
                {profile.availability}.
              </p>
              <p className="mt-4 flex flex-wrap gap-x-4 gap-y-1 text-sm font-semibold opacity-80">
                <a href={mailto("Let's work together")} className="link-underline break-all">
                  {contact.email}
                </a>
                <a href={mailto("Let's work together", contact.campusEmail)} className="link-underline break-all">
                  {contact.campusEmail}
                </a>
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap lg:justify-end">
              <a
                href={mailto("Let's work together")}
                className="inline-flex items-center justify-center gap-2.5 rounded-full btn-ink px-6 py-3.5 text-sm font-bold transition-transform hover:-translate-y-0.5"
              >
                {iconFor("Email")} Email me
              </a>
              <CopyEmailButton
                email={contact.email}
                className="inline-flex items-center justify-center rounded-full border border-black/20 px-6 py-3.5 text-sm font-bold transition-colors hover:bg-black/[0.06]"
              />
              <a
                href={contact.whatsapp}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2.5 rounded-full border border-black/20 px-6 py-3.5 text-sm font-bold transition-colors hover:bg-black/[0.06]"
              >
                {iconFor("WhatsApp")} WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
