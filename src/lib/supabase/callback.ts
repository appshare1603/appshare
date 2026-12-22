import { NextResponse, type NextRequest } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { isSupabaseConfigured, siteUrl } from "@/lib/supabase/config";

export async function exchangeAuthCode(request: NextRequest, destination: "/mandanten" | "/passwort-neu") {
  const code = request.nextUrl.searchParams.get("code");
  if (code && isSupabaseConfigured()) {
    const supabase = await createClient();
    const { error } = await supabase.auth.exchangeCodeForSession(code);
    if (!error) return NextResponse.redirect(new URL(destination, siteUrl()));
  }
  return NextResponse.redirect(new URL("/anmelden?status=link-ungueltig", siteUrl()));
}
