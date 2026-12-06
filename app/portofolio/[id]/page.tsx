import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import ProjectCover from "@/components/ProjectCover";
import ShareButton from "@/components/ShareButton";
import { ArrowIcon, GitHubIcon } from "@/components/Icons";
import { isCertificate } from "@/lib/content";
import { getPortfolioItem, getProjects } from "@/lib/data";
import { featuredProjects, getFeaturedProject, projectFromCms, type Project } from "@/lib/projects";

export const revalidate = 300;

type Params = { params: Promise<{ id: string }> };

export function generateStaticParams() {
  return featuredProjects.map((project) => ({ id: project.id }));
}

async function loadProject(id: string): Promise<Project | null> {
  const featured = getFeaturedProject(id);
  if (featured) return featured;
  const item = await getPortfolioItem(id);
  if (!item || isCertificate(item)) return null;
  return projectFromCms(item);
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { id } = await params;
  const project = await loadProject(id);
  if (!project) return { title: "Project not found", robots: { index: false } };

  return {
    title: project.title,
    description: project.summary,
    alternates: { canonical: `/portofolio/${project.id}` },
    openGraph: {
      title: `${project.title} — Muhammad Zaky Mubarok`,
      description: project.summary,
      type: "article",
      url: `/portofolio/${project.id}`,
    },
  };
}

function SectionLabel({ children }: { children: React.ReactNode }) {
  return <p className="eyebrow h-max">{children}</p>;
}

export default async function PortfolioDetailPage({ params }: Params) {
  const { id } = await params;
  const project = await loadProject(id);
  if (!project) notFound();

  const all = await getProjects();
  const index = all.findIndex((item) => item.id === project.id);
  const prev = index > 0 ? all[index - 1] : all[all.length - 1];
  const next = index >= 0 && index < all.length - 1 ? all[index + 1] : all[0];

  const facts = [
    { label: "Role", value: project.role },
    { label: "Context", value: project.team },
    { label: "Year", value: project.year },
    { label: "Category", value: project.category },
  ].filter((fact): fact is { label: string; value: string } => Boolean(fact.value));

  const links = [
    project.live && { label: "Visit live site", href: project.live, primary: true },
    project.repo && { label: "View source code", href: project.repo, primary: !project.live, github: true },
    project.reference && { label: project.reference.label, href: project.reference.href, primary: !project.live && !project.repo },
    project.document && { label: "Open document", href: project.document, primary: false },
  ].filter(Boolean) as { label: string; href: string; primary: boolean; github?: boolean }[];

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: project.title,
    description: project.summary,
    dateCreated: project.createdAt,
    keywords: project.stack.join(", "),
    author: { "@type": "Person", name: "Muhammad Zaky Mubarok" },
    ...(project.repo ? { codeRepository: project.repo } : {}),
    ...(project.live ? { url: project.live } : {}),
  };

  return (
    <article className={`section-pad page-shell pt-32 md:pt-40 tone-${project.tone}`}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />

      <div className="flex flex-wrap items-center justify-between gap-4">
        <Link
          href="/portofolio"
          className="group inline-flex items-center gap-2 text-xs font-bold text-zinc-500 transition-colors hover:text-white"
        >
          <span className="transition-transform group-hover:-translate-x-1">←</span> All projects
        </Link>
        <ShareButton path={`/portofolio/${project.id}`} title={project.title} />
      </div>

      <header className="grid gap-10 py-12 lg:grid-cols-[1fr_0.55fr] lg:items-end">
        <div>
          <p className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-zinc-500">
            <span className="tone-dot h-2 w-2 rounded-full" />
            {project.category} · {project.year}
          </p>
          <h1 className="mt-6 max-w-4xl text-4xl font-black leading-[1] tracking-[-0.055em] text-gradient sm:text-5xl md:text-7xl">
            {project.title}
          </h1>
          <p className="mt-7 max-w-2xl text-lg leading-8 text-zinc-400">{project.summary}</p>
        </div>

        {links.length > 0 && (
          <div className="flex flex-wrap gap-3 lg:justify-end">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                target="_blank"
                rel="noreferrer"
                className={`inline-flex items-center gap-2.5 rounded-full px-5 py-3 text-sm font-bold transition-all hover:-translate-y-0.5 ${
                  link.primary
                    ? "bg-lime-300 text-[#17140f]"
                    : "border border-white/12 bg-white/[0.035] text-white hover:border-white/30"
                }`}
              >
                {link.github && <GitHubIcon className="h-4 w-4" />}
                {link.label}
                <ArrowIcon diagonal className="h-3.5 w-3.5" />
              </a>
            ))}
          </div>
        )}
      </header>

      {project.image && (
        <ProjectCover
          project={project}
          priority
          large
          sizes="(max-width: 1280px) 100vw, 1200px"
          className="mb-8 aspect-[16/10] rounded-[1.75rem] border border-white/[0.08] md:aspect-[21/9]"
        />
      )}

      <dl
        className={`grid grid-cols-1 gap-px overflow-hidden rounded-[1.5rem] border border-white/[0.08] bg-white/[0.06] sm:grid-cols-2 ${
          { 1: "md:grid-cols-1", 2: "md:grid-cols-2", 3: "md:grid-cols-3", 4: "md:grid-cols-4" }[facts.length] ?? "md:grid-cols-4"
        }`}
      >
        {facts.map((fact) => (
          <div key={fact.label} className={`bg-[var(--background)] p-5 md:p-6 ${facts.length === 3 && fact === facts[2] ? "sm:col-span-2 md:col-span-1" : ""}`}>
            <dt className="font-mono text-[10px] uppercase tracking-[0.16em] text-zinc-600">{fact.label}</dt>
            <dd className="mt-2 text-sm font-semibold leading-6 text-zinc-200">{fact.value}</dd>
          </div>
        ))}
      </dl>

      <div className="divide-y divide-white/[0.08]">
        {(project.problem || project.solution) && (
          <section className="grid gap-8 py-14 lg:grid-cols-[0.4fr_1fr]">
            <SectionLabel>The challenge</SectionLabel>
            <div className="grid gap-8 md:grid-cols-2">
              {project.problem && (
                <div>
                  <h2 className="text-sm font-bold uppercase tracking-[0.12em] text-zinc-500">Problem</h2>
                  <p className="mt-3 text-lg leading-8 text-zinc-300">{project.problem}</p>
                </div>
              )}
              {project.solution && (
                <div>
                  <h2 className="text-sm font-bold uppercase tracking-[0.12em] text-zinc-500">Approach</h2>
                  <p className="mt-3 text-lg leading-8 text-zinc-300">{project.solution}</p>
                </div>
              )}
            </div>
          </section>
        )}

        {project.body && project.body.trim() !== project.summary && (
          <section className="grid gap-8 py-14 lg:grid-cols-[0.4fr_1fr]">
            <SectionLabel>About the project</SectionLabel>
            <p className="whitespace-pre-wrap text-lg leading-9 text-zinc-400">{project.body}</p>
          </section>
        )}

        {project.highlights && project.highlights.length > 0 && (
          <section className="grid gap-8 py-14 lg:grid-cols-[0.4fr_1fr]">
            <SectionLabel>Key features</SectionLabel>
            <ul className="grid gap-4 md:grid-cols-2">
              {project.highlights.map((highlight, i) => (
                <li key={highlight} className="panel flex gap-4 p-5">
                  <span className="tone-text font-mono text-xs font-bold">{String(i + 1).padStart(2, "0")}</span>
                  <span className="text-sm leading-7 text-zinc-300">{highlight}</span>
                </li>
              ))}
            </ul>
          </section>
        )}

        {project.stack.length > 0 && (
          <section className="grid gap-8 py-14 lg:grid-cols-[0.4fr_1fr]">
            <SectionLabel>Tech stack</SectionLabel>
            <div className="flex flex-wrap gap-2">
              {project.stack.map((tech) => (
                <span key={tech} className="chip !text-[0.7rem]">
                  {tech}
                </span>
              ))}
            </div>
          </section>
        )}

        {project.learned && (
          <section className="grid gap-8 py-14 lg:grid-cols-[0.4fr_1fr]">
            <SectionLabel>What I learned</SectionLabel>
            <blockquote className="border-l-2 border-[var(--tone)] pl-6 text-2xl font-semibold leading-10 tracking-[-0.02em] text-white">
              {project.learned}
            </blockquote>
          </section>
        )}
      </div>

      {all.length > 1 && prev && next && (
        <nav className="mt-6 grid gap-4 md:grid-cols-2" aria-label="More projects">
          {[
            { label: "Previous", project: prev },
            { label: "Next", project: next },
          ].map(({ label, project: item }) => (
            <Link
              key={label}
              href={`/portofolio/${item.id}`}
              className={`panel interactive-card group flex flex-col gap-2 p-6 ${label === "Next" ? "md:items-end md:text-right" : ""}`}
            >
              <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-zinc-600">{label} project</span>
              <span className="text-lg font-extrabold tracking-[-0.02em] text-white transition-colors group-hover:text-lime-300">
                {item.title}
              </span>
            </Link>
          ))}
        </nav>
      )}
    </article>
  );
}
