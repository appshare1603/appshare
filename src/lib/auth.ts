import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/supabase/config";

export async function requireUser() {
  if (!isSupabaseConfigured()) redirect("/anmelden?status=nicht-eingerichtet");
  const supabase = await createClient();
  const { data: { user }, error } = await supabase.auth.getUser();
  if (error || !user) redirect("/anmelden");
  return { supabase, user };
}
