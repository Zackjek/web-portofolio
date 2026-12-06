import Image from "next/image";
import type { Metadata } from "next";
import Link from "next/link";
import PrintButton from "@/components/PrintButton";
import { featuredProjects } from "@/lib/projects";
import {
  achievements,
  contact,
  education,
  languages,
  profile,
  publications,
  SITE_URL,
  skillGroups,
  timeline,
} from "@/lib/profile";

export const metadata: Metadata = {
  title: "CV",
  description:
    "Curriculum vitae of Muhammad Zaky Mubarok — Informatics student at Telkom University Purwokerto and full-stack web developer.",
  alternates: { canonical: "/cv" },
};

const ink = "text-[#1b1a17]";
const soft = "text-[#57524a]";
const faint = "text-[#8a847a]";

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="break-inside-avoid border-t border-[#e6e0d4] pt-5">
      <h2>{title}</h2>
      <div className="mt-4">{children}</div>
    </section>
  );
}

const strip = (url: string) => url.replace(/^https?:\/\/(www\.)?/, "");

export default function CvPage() {
  const experience = timeline.filter((item) => item.kind !== "education");
  const projects = featuredProjects.filter((project) => project.repo).slice(0, 4);
  const certifications = achievements.filter((item) => item.type === "Certification");
  const recognition = achievements.filter((item) => item.type !== "Certification");

  const contacts = [
    { label: contact.email, href: `mailto:${contact.email}` },
    { label: contact.campusEmail, href: `mailto:${contact.campusEmail}` },
    { label: strip(SITE_URL), href: SITE_URL },
    { label: strip(contact.github), href: contact.github },
    ...(contact.linkedin ? [{ label: strip(contact.linkedin), href: contact.linkedin }] : []),
    { label: profile.location.split(" — ")[0], href: undefined },
  ];

  return (
    <div className="cv-wrap page-shell pb-24 pt-32 md:pt-40">
      <div className="no-print mx-auto mb-8 flex max-w-[860px] flex-wrap items-center justify-between gap-4">
        <div>
          <p className="eyebrow">Curriculum vitae</p>
          <p className="mt-3 text-sm text-zinc-500">
            Use “Download PDF”, then choose “Save as PDF” in the print dialog.
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Link
            href="/about"
            className="inline-flex items-center rounded-full border border-white/12 bg-white/[0.035] px-6 py-3.5 text-sm font-bold text-white hover:border-white/30"
          >
            About me
          </Link>
          <PrintButton />
        </div>
      </div>

      <article className={`cv-sheet mx-auto max-w-[860px] p-8 sm:p-12 ${ink}`}>
        <header className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div className="flex items-center gap-5">
            <Image
              src={profile.photo}
              alt={`Portrait of ${profile.name}`}
              width={88}
              height={110}
              className="h-[110px] w-[88px] shrink-0 rounded-lg object-cover"
              priority
            />
            <div>
            <h1 className="text-3xl font-extrabold tracking-[-0.04em] sm:text-4xl">{profile.name}</h1>
            <p className="mt-2 text-base font-semibold text-[#b34d12]">
              Full-stack Web Developer · Informatics Student
            </p>
            </div>
          </div>
          <ul className={`grid gap-1 text-[13px] sm:text-right ${soft}`}>
            {contacts.map((item) => (
              <li key={item.label}>
                {item.href ? (
                  <a href={item.href} className="hover:underline">
                    {item.label}
                  </a>
                ) : (
                  item.label
                )}
              </li>
            ))}
          </ul>
        </header>

        <p className={`mt-7 text-[14px] leading-7 ${soft}`}>
          Informatics undergraduate at Telkom University Purwokerto who builds full-stack web
          applications with Next.js, TypeScript, and Supabase/PostgreSQL. Experienced in shipping
          production apps with row-level security, automated tests, and CI, and in co-authoring &amp;
          presenting IEEE-published computer-vision research at ICITRI 2026. Seeking an internship in
          web or software engineering.
        </p>

        <div className="mt-8 grid gap-7">
          <Section title="Education">
            {education.map((item) => (
              <div key={item.school}>
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="text-[15px] font-bold">{item.school}</h3>
                  <span className={`font-mono text-[12px] ${faint}`}>{item.period}</span>
                </div>
                <p className="text-[14px] font-medium">{item.degree}</p>
                <p className={`mt-1 text-[13px] leading-6 ${soft}`}>{item.detail}</p>
              </div>
            ))}
          </Section>

          <Section title="Publications">
            <div className="grid gap-4">
              {publications.map((pub) => (
                <div key={pub.title} className="break-inside-avoid">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="text-[14px] font-bold leading-snug">
                      <a href={pub.href} target="_blank" rel="noreferrer" className="hover:underline">
                        “{pub.title}”
                      </a>
                    </h3>
                    <span className={`font-mono text-[12px] ${faint}`}>{pub.date}</span>
                  </div>
                  <p className={`mt-1 text-[13px] leading-6 ${soft}`}>
                    {pub.authorsBefore}
                    <strong className={ink}>{pub.authorSelf}</strong>
                    {pub.authorsAfter}. <em>{pub.venue}</em>.
                  </p>
                  <p className={`mt-0.5 text-[12px] font-medium ${faint}`}>{pub.note}</p>
                </div>
              ))}
            </div>
          </Section>

          <Section title="Experience">
            <div className="grid gap-5">
              {experience.map((item) => (
                <div key={item.title} className="break-inside-avoid">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="text-[15px] font-bold">{item.title}</h3>
                    <span className={`font-mono text-[12px] ${faint}`}>{item.period}</span>
                  </div>
                  <p className={`text-[13px] font-medium ${faint}`}>{item.org}</p>
                  <p className={`mt-1 text-[13px] leading-6 ${soft}`}>{item.description}</p>
                </div>
              ))}
            </div>
          </Section>

          <Section title="Selected projects">
            <div className="grid gap-4 sm:grid-cols-2">
              {projects.map((project) => (
                <div key={project.id} className="break-inside-avoid">
                  <h3 className="text-[14px] font-bold">{project.title}</h3>
                  <p className={`mt-1 text-[13px] leading-6 ${soft}`}>{project.summary}</p>
                  <p className={`mt-1 font-mono text-[11px] ${faint}`}>
                    {project.stack.slice(0, 5).join(" · ")}
                  </p>
                  {project.repo && (
                    <a href={project.repo} className={`font-mono text-[11px] ${faint} hover:underline`}>
                      {strip(project.repo)}
                    </a>
                  )}
                </div>
              ))}
            </div>
          </Section>

          <Section title="Skills">
            <dl className="grid gap-2">
              {skillGroups.map((group) => (
                <div key={group.title} className="grid gap-1 sm:grid-cols-[170px_1fr]">
                  <dt className="text-[13px] font-bold">{group.title}</dt>
                  <dd className={`text-[13px] ${soft}`}>{group.items.join(", ")}</dd>
                </div>
              ))}
              <div className="grid gap-1 sm:grid-cols-[170px_1fr]">
                <dt className="text-[13px] font-bold">Languages</dt>
                <dd className={`text-[13px] ${soft}`}>
                  {languages.map((item) => `${item.name} (${item.level})`).join("; ")}
                </dd>
              </div>
            </dl>
          </Section>

          <div className="grid gap-7 sm:grid-cols-2">
            <Section title="Recognition">
              <ul className="grid gap-3">
                {recognition.map((item) => (
                  <li key={item.title}>
                    <p className="text-[13px] font-bold">{item.title}</p>
                    <p className={`text-[12px] ${faint}`}>
                      {item.issuer} · {item.date}
                    </p>
                  </li>
                ))}
              </ul>
            </Section>
            <Section title="Certifications">
              <ul className="grid gap-3">
                {certifications.map((item) => (
                  <li key={item.title}>
                    <p className="text-[13px] font-bold">{item.title}</p>
                    <p className={`text-[12px] ${faint}`}>
                      {item.issuer} · {item.date}
                    </p>
                  </li>
                ))}
              </ul>
            </Section>
          </div>
        </div>
      </article>
    </div>
  );
}
