import Link from "next/link";
import { AuthForm } from "@/components/auth-form";
import { isSupabaseConfigured } from "@/lib/supabase/config";

export const dynamic = "force-dynamic";

export default function ForgotPassword() {
  return <section className="wrap narrow section auth-page"><p className="eyebrow">KONTOZUGANG</p><h1>Passwort <em>vergessen?</em></h1><p>Wir senden Ihnen gegebenenfalls einen Link zum Zurücksetzen.</p><AuthForm kind="reset" configured={isSupabaseConfigured()} /><div className="auth-links"><Link href="/anmelden">Zurück zur Anmeldung</Link></div></section>;
}
