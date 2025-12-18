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
