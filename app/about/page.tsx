import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { ArrowIcon, DownloadIcon, iconFor } from "@/components/Icons";
import {
  achievements,
  contact,
  education,
  languages,
  mailto,
  nowItems,
  profile,
  skillGroups,
  socialLinks,
  timeline,
} from "@/lib/profile";

export const metadata: Metadata = {
  title: "About",
  description:
    "About Muhammad Zaky Mubarok — Informatics student at Telkom University Purwokerto, web developer, and contributor to research and community-service teams.",
  alternates: { canonical: "/about" },
};

const toneByKind = {
  work: "tone-coral",
  research: "tone-sun",
  community: "tone-secondary",
  organization: "tone-accent",
  education: "tone-accent",
} as const;

export default function AboutPage() {
  return (
    <>
      <section className="page-intro section-pad page-shell pt-36 md:pt-44" aria-labelledby="about-title">
        <div className="grid gap-12 lg:grid-cols-[1.25fr_0.75fr] lg:items-start">
          <div>
            <p className="eyebrow">About me</p>
            <h1 id="about-title" className="mt-6 max-w-4xl text-5xl font-extrabold tracking-[-0.06em] text-white md:text-7xl">
              Curious student, practical builder.
            </h1>
            <div className="mt-10 grid max-w-2xl gap-5 text-base leading-8 text-zinc-400 md:text-lg">
              {profile.about.map((paragraph) => (
                <p key={paragraph.slice(0, 24)}>{paragraph}</p>
              ))}
            </div>
            <div className="mt-10 flex flex-wrap gap-3">
              <Link
                href="/cv"
                className="inline-flex items-center gap-2.5 rounded-full bg-lime-300 px-6 py-3.5 text-sm font-extrabold text-[#17140f] transition-all hover:-translate-y-0.5 hover:bg-lime-200"
              >
                <DownloadIcon /> View &amp; download CV
              </Link>
              <a
                href={mailto()}
                className="inline-flex items-center gap-2.5 rounded-full border border-white/12 bg-white/[0.035] px-6 py-3.5 text-sm font-bold text-white transition-all hover:border-white/30"
              >
                {iconFor("Email")} {contact.email}
              </a>
            </div>
          </div>

          <aside className="grid gap-4 lg:sticky lg:top-28">
            <div className="glass-card portrait-frame overflow-hidden p-3">
              <div className="dark-media portrait-media relative aspect-[4/5] overflow-hidden bg-[#10171c]">
                <Image
                  src={profile.photo}
                  alt={`Formal portrait of ${profile.name}`}
                  fill
                  sizes="(max-width: 1024px) 90vw, 30vw"
                  className="object-cover object-top"
                />
              </div>
            </div>
            <dl className="panel grid gap-4 p-6 text-sm">
              {[
                ["Based in", profile.location],
                ["Studying", "Informatics, Telkom University Purwokerto"],
                ["Focus", "Full-stack web development"],
                ["Status", profile.availability],
              ].map(([term, value]) => (
                <div key={term} className="grid grid-cols-[6.5rem_1fr] gap-3">
                  <dt className="font-mono text-[10px] uppercase tracking-[0.16em] text-zinc-600">{term}</dt>
                  <dd className="text-zinc-300">{value}</dd>
                </div>
              ))}
              {[
                ["Email", contact.email],
                ["Campus email", contact.campusEmail],
              ].map(([term, address]) => (
                <div key={term} className="grid grid-cols-[6.5rem_1fr] gap-3">
                  <dt className="font-mono text-[10px] uppercase tracking-[0.16em] text-zinc-600">{term}</dt>
                  <dd className="min-w-0">
                    <a href={mailto("Hello Zaky", address)} className="link-underline break-all text-zinc-300 hover:text-lime-300">
                      {address}
                    </a>
                  </dd>
                </div>
              ))}
              <div className="flex flex-wrap gap-2 border-t border-white/[0.08] pt-4">
                {socialLinks.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    target={link.href.startsWith("http") ? "_blank" : undefined}
                    rel="noreferrer"
                    aria-label={link.label}
                    className="grid h-10 w-10 place-items-center rounded-full border border-white/10 text-zinc-400 transition-colors hover:border-lime-300/50 hover:text-lime-300"
                  >
                    {iconFor(link.label)}
                  </a>
                ))}
              </div>
            </dl>
          </aside>
        </div>
      </section>

      <section className="section-wash section-pad border-y border-white/[0.07]" aria-labelledby="now-title">
        <div className="page-shell grid gap-10 lg:grid-cols-[0.75fr_1.25fr]">
          <div>
            <p className="eyebrow">Now</p>
            <h2 id="now-title" className="mt-5 text-4xl font-extrabold tracking-[-0.05em] text-white">
              What I&apos;m focused on.
            </h2>
          </div>
          <ul className="grid gap-4 sm:grid-cols-3">
            {nowItems.map((item, index) => (
              <li key={item} className={`glass-card rounded-[1.5rem] p-6 ${["tone-accent", "tone-secondary", "tone-coral"][index]}`}>
                <span className="tone-text font-mono text-xs font-bold">0{index + 1}</span>
                <p className="mt-6 text-sm leading-7 text-zinc-300">{item}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section-pad page-shell" aria-labelledby="journey-title">
        <div className="grid gap-12 lg:grid-cols-[0.75fr_1.25fr]">
          <div>
            <p className="eyebrow">Experience &amp; activities</p>
            <h2 id="journey-title" className="mt-5 text-4xl font-extrabold tracking-[-0.05em] text-white">
              The journey so far.
            </h2>
          </div>
          <ol className="timeline grid gap-10">
            {timeline.map((item) => (
              <li key={item.title} className={`relative pl-9 ${toneByKind[item.kind]}`}>
                <span className="timeline-dot" />
                <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-zinc-500">{item.period}</p>
                <h3 className="mt-2 text-lg font-bold tracking-tight text-white">{item.title}</h3>
                <p className="mt-1 text-sm font-semibold text-zinc-400">{item.org}</p>
                <p className="mt-3 max-w-2xl text-sm leading-7 text-zinc-500">{item.description}</p>
                {(item.href || item.secondaryHref) && (
                  <div className="mt-3 flex flex-wrap items-center gap-4">
                    {item.href && (
                      <a href={item.href} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 text-xs font-bold text-zinc-400 transition-colors hover:text-lime-300">
                        {item.hrefLabel ?? (item.href.startsWith("/certificates/") ? "View certificate" : "Source")} <ArrowIcon diagonal className="h-3.5 w-3.5" />
                      </a>
                    )}
                    {item.secondaryHref && (
                      <a href={item.secondaryHref} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 text-xs font-bold text-zinc-400 transition-colors hover:text-lime-300">
                        {item.secondaryLabel ?? "View certificate"} <ArrowIcon diagonal className="h-3.5 w-3.5" />
                      </a>
                    )}
                  </div>
                )}
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section-pad border-t border-white/[0.07]" aria-labelledby="education-title">
        <div className="page-shell grid gap-12 lg:grid-cols-[0.75fr_1.25fr]">
          <div>
            <p className="eyebrow">Education &amp; languages</p>
            <h2 id="education-title" className="mt-5 text-4xl font-extrabold tracking-[-0.05em] text-white">
              Where I study.
            </h2>
          </div>
          <div className="grid gap-4">
            {education.map((item) => (
              <article key={item.school} className="panel p-7">
                <div className="flex flex-wrap items-baseline justify-between gap-3">
                  <h3 className="text-xl font-bold tracking-tight text-white">{item.school}</h3>
                  <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-zinc-500">{item.period}</span>
                </div>
                <p className="mt-1 text-sm font-semibold text-lime-300">{item.degree}</p>
                <p className="mt-4 text-sm leading-7 text-zinc-500">{item.detail}</p>
              </article>
            ))}
            <article className="panel p-7">
              <h3 className="text-xl font-bold tracking-tight text-white">Languages</h3>
              <dl className="mt-4 grid gap-3 text-sm">
                {languages.map((item) => (
                  <div key={item.name} className="grid gap-1 sm:grid-cols-[7rem_1fr] sm:gap-3">
                    <dt className="font-semibold text-lime-300">{item.name}</dt>
                    <dd className="leading-7 text-zinc-500">{item.level}</dd>
                  </div>
                ))}
              </dl>
            </article>
          </div>
        </div>
      </section>

      <section className="section-pad border-t border-white/[0.07]" aria-labelledby="skills-title">
        <div className="page-shell grid gap-12 lg:grid-cols-[0.75fr_1.25fr]">
          <div>
            <p className="eyebrow">Skills</p>
            <h2 id="skills-title" className="mt-5 text-4xl font-extrabold tracking-[-0.05em] text-white">
              Toolkit.
            </h2>
            <p className="mt-4 max-w-sm text-sm leading-7 text-zinc-500">
              Every tool here is used in at least one project on this site.
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {skillGroups.map((group, index) => (
              <article key={group.title} className={`glass-card rounded-[1.6rem] p-6 ${["tone-accent", "tone-secondary", "tone-coral", "tone-sun"][index % 4]}`}>
                <div className="flex items-center gap-2.5">
                  <span className="tone-dot h-2 w-2 rounded-full" />
                  <h3 className="font-bold tracking-tight text-white">{group.title}</h3>
                </div>
                <p className="mt-2 text-sm leading-6 text-zinc-500">{group.description}</p>
                <div className="mt-5 flex flex-wrap gap-1.5">
                  {group.items.map((item) => (
                    <span key={item} className="chip">{item}</span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad border-t border-white/[0.07]" aria-labelledby="achievements-title">
        <div className="page-shell grid gap-12 lg:grid-cols-[0.75fr_1.25fr]">
          <div>
            <p className="eyebrow">Achievements</p>
            <h2 id="achievements-title" className="mt-5 text-4xl font-extrabold tracking-[-0.05em] text-white">
              Recognition &amp; certificates.
            </h2>
          </div>
          <ul className="divide-y divide-white/[0.08] border-y border-white/[0.08]">
            {achievements.map((item) => (
              <li key={item.title} className="grid gap-2 py-5 sm:grid-cols-[1fr_auto] sm:items-baseline sm:gap-6">
                <div>
                  <p className="font-bold text-zinc-200">
                    {item.href ? (
                      <a href={item.href} target="_blank" rel="noreferrer" className="link-underline hover:text-lime-300">
                        {item.title}
                      </a>
                    ) : (
                      item.title
                    )}
                  </p>
                  <p className="mt-1 text-sm text-zinc-500">{item.issuer}</p>
                </div>
                <div className="flex items-center gap-3">
                  <span className="chip">{item.type}</span>
                  <span className="font-mono text-[10px] uppercase tracking-wider text-zinc-600">{item.date}</span>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
