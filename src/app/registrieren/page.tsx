import Link from "next/link";
import { AuthForm } from "@/components/auth-form";
import { isSupabaseConfigured } from "@/lib/supabase/config";

export const dynamic = "force-dynamic";

export default function Signup() {
  return <section className="wrap narrow section auth-page"><p className="eyebrow">GEMEINSAM STARTEN</p><h1>Konto <em>erstellen.</em></h1><p>Bestätigen Sie nach der Registrierung Ihre E-Mail-Adresse.</p><AuthForm kind="signup" configured={isSupabaseConfigured()} /><div className="auth-links"><Link href="/anmelden">Bereits registriert? Anmelden ↗</Link></div></section>;
}
