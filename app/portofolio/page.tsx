import type { Metadata } from "next";
import Link from "next/link";
import PortfolioExplorer from "@/components/PortfolioExplorer";
import { ArrowIcon } from "@/components/Icons";
import { getProjects } from "@/lib/data";
import { contact } from "@/lib/profile";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Web apps, systems projects, and research collaborations by Muhammad Zaky Mubarok — Informatics student at Telkom University Purwokerto.",
  alternates: { canonical: "/portofolio" },
};

export const revalidate = 300;

export default async function PortfolioPage() {
  const projects = await getProjects();

  return (
    <section className="page-intro section-pad page-shell pt-36 md:pt-44">
      <div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
        <div>
          <p className="eyebrow">Projects · {projects.length} case studies</p>
          <h1 className="mt-6 max-w-4xl text-5xl font-black tracking-[-0.06em] text-gradient md:text-7xl">
            Things I&apos;ve designed, built, and shipped.
          </h1>
        </div>
        <div className="max-w-sm lg:pb-2">
          <p className="text-sm leading-7 text-zinc-500">
            From production web apps to networking and data-structure projects.
            Each case study covers the problem, my role, and what I learned.
          </p>
          <a
            href={contact.github}
            target="_blank"
            rel="noreferrer"
            className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-lime-300"
          >
            All repositories on GitHub
            <ArrowIcon diagonal className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>

      <PortfolioExplorer projects={projects} />

      <div className="panel mt-16 flex flex-col items-start justify-between gap-6 p-8 md:flex-row md:items-center md:p-10">
        <div>
          <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-zinc-500">Have a project in mind?</p>
          <p className="mt-2 text-2xl font-extrabold tracking-[-0.03em] text-white">
            I&apos;m open to internships and freelance work.
          </p>
        </div>
        <Link
          href="/#contact"
          className="inline-flex items-center gap-2 rounded-full bg-lime-300 px-6 py-3.5 text-sm font-extrabold text-[#17140f] transition-transform hover:-translate-y-0.5"
        >
          Get in touch
          <ArrowIcon className="h-4 w-4" />
        </Link>
      </div>
    </section>
  );
}
