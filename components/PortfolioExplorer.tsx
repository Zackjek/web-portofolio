"use client";

import { useMemo, useState } from "react";
import ProjectCard from "@/components/ProjectCard";
import type { Project } from "@/lib/projects";

const categoryOrder = ["Web App", "Systems", "Algorithms", "Research", "Experiment"];

export default function PortfolioExplorer({ projects }: { projects: Project[] }) {
  const [query, setQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");

  const categories = useMemo(() => {
    const present = new Set(projects.map((project) => project.category));
    return ["All", ...categoryOrder.filter((category) => present.has(category as Project["category"]))];
  }, [projects]);

  const filtered = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    return projects.filter((project) => {
      const searchable = [
        project.title,
        project.summary,
        project.category,
        project.role ?? "",
        ...project.stack,
      ]
        .join(" ")
        .toLowerCase();
      const matchesQuery = !normalized || searchable.includes(normalized);
      const matchesCategory = activeCategory === "All" || project.category === activeCategory;
      return matchesQuery && matchesCategory;
    });
  }, [activeCategory, projects, query]);

  const countFor = (category: string) =>
    category === "All"
      ? projects.length
      : projects.filter((project) => project.category === category).length;

  return (
    <div>
      <div className="filter-shell mt-12 flex flex-col gap-4 border border-white/[0.08] p-3 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex gap-2 overflow-x-auto p-1" role="tablist" aria-label="Filter by category">
          {categories.map((category) => {
            const active = activeCategory === category;
            return (
              <button
                type="button"
                role="tab"
                aria-selected={active}
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`flex shrink-0 items-center gap-2 rounded-full px-4 py-2 text-xs font-bold transition-all ${
                  active
                    ? "btn-ink"
                    : "border border-white/[0.08] bg-white/[0.025] text-zinc-500 hover:border-white/20 hover:text-white"
                }`}
              >
                {category}
                <span className={`font-mono text-[10px] ${active ? "opacity-70" : "text-zinc-600"}`}>
                  {countFor(category)}
                </span>
              </button>
            );
          })}
        </div>

        <label className="flex min-w-0 items-center gap-3 rounded-full border border-white/[0.08] bg-white/[0.025] px-4 py-2.5 lg:w-80">
          <svg className="h-4 w-4 shrink-0 text-zinc-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <circle cx="11" cy="11" r="7" />
            <path d="m20 20-4-4" />
          </svg>
          <span className="sr-only">Search projects</span>
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search by name or technology…"
            className="w-full bg-transparent text-sm text-white placeholder:text-zinc-700 focus:outline-none"
          />
        </label>
      </div>

      <p className="mt-6 font-mono text-[10px] uppercase tracking-[0.16em] text-zinc-600" aria-live="polite">
        Showing {filtered.length} of {projects.length} projects
      </p>

      {filtered.length > 0 ? (
        <div className="mt-5 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {filtered.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              priority={index < 2}
              wide={index === 0 && filtered.length > 2 && activeCategory === "All" && !query}
            />
          ))}
        </div>
      ) : (
        <div className="mt-6 rounded-[1.75rem] border border-dashed border-white/10 py-20 text-center">
          <p className="font-mono text-xs uppercase tracking-wider text-zinc-600">No matching projects</p>
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setActiveCategory("All");
            }}
            className="mt-4 text-sm font-bold text-lime-300"
          >
            Reset filters
          </button>
        </div>
      )}
    </div>
  );
}
