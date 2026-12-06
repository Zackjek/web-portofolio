import { cache } from "react";
import {
  dedupeJournals,
  isCertificate,
  type JournalItem,
  type PortfolioItem,
} from "@/lib/content";
import { mergeProjects } from "@/lib/projects";
import { supabase } from "@/lib/supabase";

/** Revalidation window (seconds) for ISR pages; admin edits revalidate instantly. */
export const REVALIDATE_SECONDS = 300;

export const getPortfolioItems = cache(async (): Promise<PortfolioItem[]> => {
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

export const getCertificates = cache(async () =>
  (await getPortfolioItems()).filter(isCertificate),
);

export const getPortfolioItem = cache(async (id: string) => {
  if (!/^\d+$/.test(id) && !/^[0-9a-f-]{36}$/i.test(id)) return null;
  try {
    const { data } = await supabase.from("portofolio").select("*").eq("id", id).maybeSingle();
    return (data as PortfolioItem | null) ?? null;
  } catch {
    return null;
  }
});

export const getJournal = cache(async (id: string) => {
  if (!/^\d+$/.test(id) && !/^[0-9a-f-]{36}$/i.test(id)) return null;
  try {
    const { data } = await supabase.from("jurnal").select("*").eq("id", id).maybeSingle();
    return (data as JournalItem | null) ?? null;
  } catch {
    return null;
  }
});
