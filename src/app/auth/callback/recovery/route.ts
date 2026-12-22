import type { NextRequest } from "next/server";
import { exchangeAuthCode } from "@/lib/supabase/callback";

export async function GET(request: NextRequest) {
  return exchangeAuthCode(request, "/passwort-neu");
}
