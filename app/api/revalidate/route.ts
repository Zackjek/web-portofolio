import { revalidatePath } from "next/cache";
import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";

/**
 * On-demand ISR: the admin studio calls this after publishing, editing, or
 * deleting content so public pages refresh immediately instead of waiting
 * for the periodic revalidation window.
 *
 * Only the configured owner (verified through their Supabase session token)
 * can trigger it.
 */
export async function POST(request: Request) {
  const token = request.headers.get("authorization")?.replace(/^Bearer\s+/i, "");
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  const adminEmail = process.env.NEXT_PUBLIC_ADMIN_EMAIL?.toLowerCase();

  if (!token || !url || !key || !adminEmail) {
    return NextResponse.json({ revalidated: false }, { status: 401 });
  }

  const supabase = createClient(url, key, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
  const { data, error } = await supabase.auth.getUser(token);

  if (error || data.user?.email?.toLowerCase() !== adminEmail) {
    return NextResponse.json({ revalidated: false }, { status: 403 });
  }

  revalidatePath("/", "layout");
  return NextResponse.json({ revalidated: true, at: Date.now() });
}
