import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import ShareButton from "@/components/ShareButton";
import {
  formatDate,
  formatJournalHtml,
  getJournalExcerpt,
  localizeJournalTitle,
} from "@/lib/content";
import { getJournal, getJournals } from "@/lib/data";

export const revalidate = 300;

type Params = { params: Promise<{ id: string }> };

export async function generateStaticParams() {
  const journals = await getJournals();
  return journals.map((journal) => ({ id: String(journal.id) }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { id } = await params;
  const journal = await getJournal(id);
  if (!journal) return { title: "Entry not found", robots: { index: false } };
  const title = localizeJournalTitle(journal.judul);
  const description = getJournalExcerpt(journal.konten, 160) || "Weekly learning log.";
  return {
    title,
    description,
    alternates: { canonical: `/jurnal/${journal.id}` },
    openGraph: {
      title: `${title} — Muhammad Zaky Mubarok`,
      description,
      type: "article",
      publishedTime: journal.created_at,
      url: `/jurnal/${journal.id}`,
    },
  };
}

export default async function JournalDetailPage({ params }: Params) {
  const { id } = await params;
  const journal = await getJournal(id);

  if (!journal) notFound();

  return (
    <section className="section-pad page-shell pt-32 md:pt-40">
      <div className="mx-auto max-w-4xl">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <Link href="/jurnal" className="group inline-flex items-center gap-2 text-xs font-bold text-zinc-500 transition-colors hover:text-white">
            <span className="transition-transform group-hover:-translate-x-1">←</span> All journal entries
          </Link>
          <ShareButton path={`/jurnal/${journal.id}`} title={localizeJournalTitle(journal.judul)} />
        </div>

        <header className="pb-12 pt-14 text-center">
          <div className="flex flex-wrap items-center justify-center gap-3">
            <span className="rounded-full border border-lime-300/20 bg-lime-300/[0.07] px-3 py-1.5 font-mono text-[9px] uppercase tracking-[0.18em] text-lime-300">
              Learning log
            </span>
            <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-zinc-600">
              {formatDate(journal.created_at, { weekday: "long" })}
            </span>
          </div>
          <h1 className="mx-auto mt-7 max-w-4xl text-4xl font-black leading-[1.03] tracking-[-0.055em] text-gradient md:text-6xl">
            {localizeJournalTitle(journal.judul)}
          </h1>
          <div className="mx-auto mt-9 flex w-max items-center gap-3">
            <span className="grid h-10 w-10 place-items-center rounded-full bg-lime-300 font-mono text-[10px] font-black text-[#202127]">ZM</span>
            <span className="text-left">
              <span className="block text-xs font-bold text-white">Muhammad Zaky Mubarok</span>
              <span className="block text-[10px] text-zinc-600">Informatics Student</span>
            </span>
          </div>
        </header>

        <article className="glass-card rounded-[1.7rem] p-6 md:p-12">
          <div
            className="prose prose-invert prose-lg max-w-none overflow-x-auto prose-headings:tracking-tight prose-headings:text-white prose-p:leading-8 prose-p:text-zinc-400 prose-a:text-lime-300 prose-strong:text-white"
            dangerouslySetInnerHTML={{
              __html:
                formatJournalHtml(journal.konten) ||
                "<p class='italic text-zinc-600'>This journal entry does not have any content yet.</p>",
            }}
          />
        </article>

        <div className="mt-8 flex flex-col items-center justify-between gap-5 rounded-2xl border border-white/[0.08] bg-white/[0.025] p-6 text-center sm:flex-row sm:text-left">
          <div>
            <p className="text-sm font-bold text-white">Found something interesting?</p>
            <p className="mt-1 text-xs text-zinc-600">Share this note with someone who might enjoy it.</p>
          </div>
          <ShareButton path={`/jurnal/${journal.id}`} title={localizeJournalTitle(journal.judul)} />
        </div>
      </div>
    </section>
  );
}
