import type { Metadata } from "next";
import CertificateGallery from "@/components/CertificateGallery";
import { ArrowIcon } from "@/components/Icons";
import { getCertificates } from "@/lib/data";
import { achievements } from "@/lib/profile";

export const metadata: Metadata = {
  title: "Credentials & Recognition",
  description:
    "Certificates, an international conference presentation, a registered software copyright, and community-service recognition earned by Muhammad Zaky Mubarok.",
  alternates: { canonical: "/sertifikat" },
};

export const revalidate = 300;

const toneByType = {
  Conference: "tone-coral",
  Copyright: "tone-sun",
  Community: "tone-secondary",
  Certification: "tone-accent",
} as const;

export default async function CertificatePage() {
  const certificates = await getCertificates();
  const recognitions = achievements.filter((item) => item.type !== "Certification");

  return (
    <section className="page-intro section-pad page-shell pt-36 md:pt-44">
      <div className="grid gap-10 lg:grid-cols-[1fr_0.62fr] lg:items-end">
        <div>
          <p className="eyebrow">Credentials &amp; recognition</p>
          <h1 className="mt-6 max-w-4xl text-5xl font-black tracking-[-0.06em] text-gradient md:text-7xl">
            Proof of meaningful, continuous learning.
          </h1>
        </div>
        <div className="summary-panel border border-white/[0.08] p-5">
          <div className="flex items-center justify-between">
            <span className="font-mono text-[9px] uppercase tracking-[0.18em] text-zinc-600">Verified archive</span>
            <span className="flex items-center gap-2 text-xs font-bold text-lime-300">
              <span className="h-1.5 w-1.5 rounded-full bg-lime-300 pulse-dot" />
              {certificates.length + recognitions.filter((item) => !item.href?.startsWith("/certificates/")).length} items
            </span>
          </div>
          <p className="mt-5 text-sm leading-7 text-zinc-500">
            Recognition links to its public source. Select any certificate to view
            the full image or PDF without leaving the page.
          </p>
        </div>
      </div>

      {recognitions.length > 0 && (
        <div className="mt-14">
          <h2 className="font-mono text-[11px] uppercase tracking-[0.18em] text-zinc-500">Recognition</h2>
          <div className="mt-5 grid gap-5 md:grid-cols-2">
            {recognitions.map((item) => (
              <a
                key={item.title}
                href={item.href}
                target="_blank"
                rel="noreferrer"
                className={`panel interactive-card group flex flex-col p-6 md:p-7 ${toneByType[item.type]}`}
              >
                <div className="flex items-center justify-between gap-3">
                  <span className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.16em] text-zinc-500">
                    <span className="tone-dot h-1.5 w-1.5 rounded-full" />
                    {item.type} · {item.date}
                  </span>
                  <ArrowIcon diagonal className="h-4 w-4 text-zinc-500 transition-colors group-hover:text-lime-300" />
                </div>
                <h3 className="mt-5 text-xl font-extrabold tracking-[-0.03em] text-white">{item.title}</h3>
                <p className="mt-2 text-sm leading-7 text-zinc-400">{item.description}</p>
                <p className="mt-auto pt-5 text-xs font-semibold text-zinc-500">{item.issuer}</p>
              </a>
            ))}
          </div>
        </div>
      )}

      <h2 className="mt-16 font-mono text-[11px] uppercase tracking-[0.18em] text-zinc-500">Certificates</h2>
      <CertificateGallery items={certificates} />
    </section>
  );
}
