import { cache } from "react";
import {
  dedupeJournals,
  isCertificate,
  type JournalItem,
  type PortfolioItem,
} from "@/lib/content";
import { IEEE_ICITRI_URL } from "@/lib/profile";
import { mergeProjects } from "@/lib/projects";
import { isSupabaseConfigured, supabase } from "@/lib/supabase";

/** Revalidation window (seconds) for ISR pages; admin edits revalidate instantly. */
export const REVALIDATE_SECONDS = 300;

export const getPortfolioItems = cache(async (): Promise<PortfolioItem[]> => {
  if (!isSupabaseConfigured) return [];
  try {
    const { data, error } = await supabase
      .from("portofolio")
      .select("*")
      .order("created_at", { ascending: false });
    if (error) throw error;
    return (data ?? []) as PortfolioItem[];
  } catch (error) {
    console.error("Failed to load portfolio items", error);
    return [];
  }
});

export const getJournals = cache(async (): Promise<JournalItem[]> => {
  if (!isSupabaseConfigured) return [];
  try {
    const { data, error } = await supabase
      .from("jurnal")
      .select("*")
      .order("created_at", { ascending: false });
    if (error) throw error;
    return dedupeJournals((data ?? []) as JournalItem[]);
  } catch (error) {
    console.error("Failed to load journal entries", error);
    return [];
  }
});

export const getProjects = cache(async () => mergeProjects(await getPortfolioItems()));

const staticCertificates: PortfolioItem[] = [
  {
    id: "icitri-2026-presenter",
    judul: "Presenter — IEEE ICITRI 2026 International Conference",
    deskripsi:
      "Certificate of Appreciation (No. 001/7.03/UNM/IX/2026) as Presenter of “Particle Swarm Optimization-Based Hyperparameter Fine-Tuning of Pretrained U-Net for Strawberry Leaf Scorch Lesion Segmentation” (Paper ID 1571304808, Room 4 — Image Processing & Computer Vision, 10 Sep 2026), published on IEEE Xplore.",
    teknologi: "SERTIFIKAT, IEEE · Universitas Nusa Mandiri, Konferensi, 2026",
    link_proyek: IEEE_ICITRI_URL,
    gambar_url: "/certificates/icitri-2026-presenter.jpg",
    created_at: "2026-09-10T00:00:00.000Z",
  },
];

export const getCertificates = cache(async () => {
  const dynamic = (await getPortfolioItems()).filter(isCertificate);
  const hasIcitri = dynamic.some((item) => /icitri/i.test(`${item.judul} ${item.deskripsi ?? ""}`));
  return hasIcitri ? dynamic : [...staticCertificates, ...dynamic];
});

export const getPortfolioItem = cache(async (id: string) => {
  if (!isSupabaseConfigured) return null;
  if (!/^\d+$/.test(id) && !/^[0-9a-f-]{36}$/i.test(id)) return null;
  try {
    const { data } = await supabase.from("portofolio").select("*").eq("id", id).maybeSingle();
    return (data as PortfolioItem | null) ?? null;
  } catch {
    return null;
  }
});

export const getJournal = cache(async (id: string) => {
  if (!isSupabaseConfigured) return null;
  if (!/^\d+$/.test(id) && !/^[0-9a-f-]{36}$/i.test(id)) return null;
  try {
    const { data } = await supabase.from("jurnal").select("*").eq("id", id).maybeSingle();
    return (data as JournalItem | null) ?? null;
  } catch {
    return null;
  }
});
