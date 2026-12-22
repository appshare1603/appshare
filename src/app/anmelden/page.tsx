import Link from "next/link";
import { AuthForm } from "@/components/auth-form";
import { isSupabaseConfigured } from "@/lib/supabase/config";

export const dynamic = "force-dynamic";

export default async function Login({ searchParams }: { searchParams: Promise<{ status?: string }> }) {
  const { status } = await searchParams;
  return <section className="wrap narrow section auth-page"><p className="eyebrow">SCHÖN, DASS SIE DA SIND</p><h1>Willkommen <em>zurück.</em></h1><p>Melden Sie sich für Ihren Arbeitsbereich an.</p>
    {status === "abgemeldet" && <p className="success">Sie wurden abgemeldet.</p>}
    {status === "link-ungueltig" && <p className="error">Der Link ist ungültig oder abgelaufen. Bitte fordern Sie einen neuen an.</p>}
    <AuthForm kind="login" configured={isSupabaseConfigured()} />
    <div className="auth-links"><Link href="/passwort-vergessen">Passwort vergessen?</Link><Link href="/registrieren">Noch kein Konto? Registrieren ↗</Link></div>
  </section>;
}
