import { ImageResponse } from "next/og";
import { isCertificate } from "@/lib/content";
import { getPortfolioItem } from "@/lib/data";
import { featuredProjects, getFeaturedProject, projectFromCms } from "@/lib/projects";

export const alt = "Project case study by Muhammad Zaky Mubarok";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const revalidate = 300;

export function generateStaticParams() {
  return featuredProjects.map((project) => ({ id: project.id }));
}

const toneColor = {
  accent: "255,159,90",
  secondary: "125,211,184",
  coral: "255,138,120",
  sun: "241,207,107",
} as const;

export default async function ProjectOgImage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  let project = getFeaturedProject(id);
  if (!project) {
    const item = await getPortfolioItem(id);
    if (item && !isCertificate(item)) project = projectFromCms(item);
  }

  const title = project?.title ?? "Project";
  const rgb = toneColor[project?.tone ?? "accent"];

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
          backgroundColor: "#121315",
          backgroundImage: `radial-gradient(circle at 85% 15%, rgba(${rgb},0.4), transparent 45%)`,
          color: "#f4f1ea",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", fontSize: 24, color: "#a8a39a", letterSpacing: 4, textTransform: "uppercase" }}>
          {project ? `${project.category} · ${project.year}` : "Case study"}
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: title.length > 40 ? 64 : 80, fontWeight: 800, letterSpacing: -3, lineHeight: 1.02 }}>
            {title}
          </div>
          {project && (
            <div style={{ display: "flex", gap: 12, marginTop: 32 }}>
              {project.stack.slice(0, 4).map((tech) => (
                <div
                  key={tech}
                  style={{
                    border: "1px solid rgba(255,255,255,0.2)",
                    borderRadius: 999,
                    padding: "8px 20px",
                    fontSize: 22,
                    color: "#d8d3ca",
                  }}
                >
                  {tech}
                </div>
              ))}
            </div>
          )}
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 26, color: "#a8a39a" }}>
          <div>Muhammad Zaky Mubarok</div>
          <div style={{ color: `rgb(${rgb})` }}>Telkom University Purwokerto</div>
        </div>
      </div>
    ),
    size,
  );
}
