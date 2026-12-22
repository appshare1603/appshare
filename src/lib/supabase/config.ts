export function isSupabaseConfigured() {
  return Boolean(
    process.env.NEXT_PUBLIC_SUPABASE_URL &&
      process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY,
  );
}

export function siteUrl() {
  const value = process.env.NEXT_PUBLIC_SITE_URL;
  if (!value && process.env.NODE_ENV === "production") {
    throw new Error("NEXT_PUBLIC_SITE_URL muss in Produktion gesetzt sein.");
  }
  const url = new URL(value || "http://localhost:3000");
  if (!["http:", "https:"].includes(url.protocol) || url.username || url.password) {
    throw new Error("NEXT_PUBLIC_SITE_URL muss eine gültige HTTP(S)-URL sein.");
  }
  return url.origin;
}
