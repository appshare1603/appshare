"use server";

import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { isSupabaseConfigured, siteUrl } from "@/lib/supabase/config";
import type { FormState } from "@/lib/validation";

type AuthAction = "login" | "signup" | "reset" | "password";

export async function authAction(kind: AuthAction, _state: FormState, form: FormData): Promise<FormState> {
  if (!isSupabaseConfigured()) return { error: "Kontofunktionen sind noch nicht eingerichtet." };
  const email = String(form.get("email") || "").trim();
  const password = String(form.get("password") || "");
  if (kind !== "password" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return { error: "Bitte eine gültige E-Mail-Adresse eingeben." };
  }
  if (kind !== "reset" && password.length < 8) {
    return { error: "Das Passwort muss mindestens 8 Zeichen lang sein." };
  }
  if ((kind === "signup" || kind === "password") && password !== form.get("passwordConfirm")) {
    return { error: "Die Passwörter stimmen nicht überein." };
  }

  const supabase = await createClient();
  if (kind === "login") {
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) return { error: "Anmeldung nicht möglich. Bitte Zugangsdaten und E-Mail-Bestätigung prüfen." };
    redirect("/mandanten");
  }
  if (kind === "signup") {
    const { error } = await supabase.auth.signUp({
      email, password,
      options: { emailRedirectTo: `${siteUrl()}/auth/callback` },
    });
    if (error) return { error: "Registrierung nicht möglich. Bitte prüfen Sie Ihre Angaben und versuchen Sie es erneut." };
    return { success: "Falls die Adresse registriert werden kann, erhalten Sie eine E-Mail zur Bestätigung. Bitte prüfen Sie auch Ihren Spam-Ordner." };
  }
  if (kind === "reset") {
    const { error } = await supabase.auth.resetPasswordForEmail(email, {
      redirectTo: `${siteUrl()}/auth/callback/recovery`,
    });
    if (error) return { error: "Die Anfrage konnte nicht verarbeitet werden. Bitte versuchen Sie es später erneut." };
    return { success: "Falls ein Konto für diese Adresse existiert, erhalten Sie eine E-Mail zum Zurücksetzen." };
  }
  const { error } = await supabase.auth.updateUser({ password });
  if (error) return { error: "Das Passwort konnte nicht geändert werden. Bitte fordern Sie gegebenenfalls einen neuen Link an." };
  return { success: "Ihr Passwort wurde geändert. Sie können zum Arbeitsbereich wechseln." };
}

export async function signOut() {
  if (!isSupabaseConfigured()) redirect("/anmelden?status=nicht-eingerichtet");
  const supabase = await createClient();
  const { error } = await supabase.auth.signOut();
  if (error) redirect("/mandanten?fehler=abmeldung");
  redirect("/anmelden?status=abgemeldet");
}
