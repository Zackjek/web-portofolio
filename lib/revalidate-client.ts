import { supabase } from "@/lib/supabase";

/** Ask the server to refresh cached public pages after content changes. */
export async function requestSiteRevalidation() {
  try {
    const { data } = await supabase.auth.getSession();
    const token = data.session?.access_token;
    if (!token) return;
    await fetch("/api/revalidate", {
      method: "POST",
      headers: { Authorization: `Bearer ${token}` },
    });
  } catch {
    // Non-blocking: pages still refresh on the periodic revalidation window.
  }
}
