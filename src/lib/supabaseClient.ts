// Lazy-supabase loader — avoids hard dependency when package isn't installed.
export async function getSupabaseClient() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !key) return null;
  try {
    // dynamically import without static type-check to allow optional installation
    // eslint-disable-next-line @typescript-eslint/ban-ts-comment
    // @ts-ignore
    const mod = await new Function("return import('@supabase/supabase-js')")();
    const { createClient } = mod;
    return createClient(url, key);
  } catch (e) {
    // package not installed
    return null;
  }
}

export default getSupabaseClient;

// Public auth origin for client-side flows (mirrors `.env.local` key)
export const AUTH_JAVASCRIPT_ORIGIN =
  process.env.NEXT_PUBLIC_AUTH_JAVASCRIPT_ORIGIN || "http://localhost:3000";
