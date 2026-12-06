import Link from "next/link";
import ProjectCover from "@/components/ProjectCover";
import { ArrowIcon } from "@/components/Icons";
import type { Project } from "@/lib/projects";

export default function ProjectCard({
  project,
  wide = false,
  priority = false,
}: {
  project: Project;
  wide?: boolean;
  priority?: boolean;
}) {
  return (
    <article
      className={`glass-card interactive-card group rounded-[1.75rem] p-2.5 tone-${project.tone} ${
        wide ? "md:col-span-2" : ""
      }`}
    >
      <Link
        href={`/portofolio/${project.id}`}
        className={`grid h-full ${wide ? "md:grid-cols-[1.2fr_0.8fr]" : ""}`}
      >
        <ProjectCover
          project={project}
          priority={priority}
          large={wide}
          sizes={wide ? "(max-width: 768px) 100vw, 60vw" : "(max-width: 768px) 100vw, 33vw"}
          className={`rounded-[1.35rem] ${wide ? "aspect-[16/10] md:aspect-auto md:min-h-[380px]" : "aspect-[16/11]"}`}
        />
        <div className="flex flex-col p-4 pb-5 pt-5 md:p-6">
          <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.16em] text-zinc-500">
            <span className="tone-dot h-1.5 w-1.5 rounded-full" />
            {project.category}
            <span className="text-zinc-700">/</span>
            {project.year}
            {project.team && (
              <>
                <span className="text-zinc-700">/</span>
                Team
              </>
            )}
          </div>
          <h3 className="mt-3 text-xl font-extrabold tracking-[-0.03em] text-white md:text-2xl">
            {project.title}
          </h3>
          <p className="mt-3 line-clamp-3 text-sm leading-7 text-zinc-400">{project.summary}</p>
          <div className="mt-auto flex items-end justify-between gap-4 pt-6">
            <div className="flex flex-wrap gap-1.5">
              {project.stack.slice(0, wide ? 5 : 3).map((tech) => (
                <span key={tech} className="chip">
                  {tech}
                </span>
              ))}
            </div>
            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-white/10 text-zinc-400 transition-all duration-300 group-hover:border-transparent group-hover:bg-lime-300 group-hover:text-[#17140f]">
              <ArrowIcon diagonal className="h-4 w-4" />
            </span>
          </div>
        </div>
      </Link>
    </article>
  );
}
