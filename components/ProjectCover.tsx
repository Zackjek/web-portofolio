import Image from "next/image";
import type { Project } from "@/lib/projects";

/**
 * Visual cover for a project. Uses the uploaded image when one exists,
 * otherwise renders an honest typographic cover (no fake screenshots).
 */
export default function ProjectCover({
  project,
  className = "",
  priority = false,
  sizes = "(max-width: 768px) 100vw, 50vw",
  large = false,
}: {
  project: Project;
  className?: string;
  priority?: boolean;
  sizes?: string;
  large?: boolean;
}) {
  if (project.image) {
    return (
      <div className={`dark-media relative overflow-hidden bg-[#10171c] ${className}`}>
        <Image
          src={project.image}
          alt={`${project.title} preview`}
          fill
          priority={priority}
          sizes={sizes}
          className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
      </div>
    );
  }

  return (
    <div className={`project-cover dark-media tone-${project.tone} ${className}`} aria-hidden="true">
      <div className="project-cover-orb" />
      <div className="flex h-full flex-col justify-between p-6 md:p-8">
        <div className="flex items-center justify-between gap-3">
          <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-zinc-400">
            {project.category} · {project.year}
          </span>
          <span className="tone-dot h-2.5 w-2.5 rounded-full" />
        </div>
        <div>
          <p className={`project-cover-title max-w-[14ch] text-white ${large ? "md:text-5xl" : ""}`}>
            {project.title.split(" — ")[0].split(":")[0]}
          </p>
        </div>
      </div>
    </div>
  );
}
