import Link from "next/link";
import { requireUser } from "@/lib/auth";
import { signOut } from "@/app/auth/actions";

export const dynamic = "force-dynamic";

export default async function Tenants({ searchParams }: { searchParams: Promise<{ fehler?: string }> }) {
  const { supabase, user } = await requireUser();
  const { data: tenants, error } = await supabase.from("tenants").select("id, name, chart_of_accounts").order("name");
  const { fehler } = await searchParams;
  return <section className="wrap section dashboard"><div className="dashboard-top"><div><p className="eyebrow">IHR ARBEITSBEREICH</p><h1>Ihre <em>Mandanten.</em></h1><p>Angemeldet als {user.email}</p></div><form action={signOut}><button className="button outline">Abmelden ↗</button></form></div>
    {fehler === "abmeldung" && <p className="error" role="alert">Die Abmeldung ist fehlgeschlagen. Bitte versuchen Sie es erneut.</p>}
    <div className="dashboard-heading"><div><h2>Mandant auswählen</h2><p>Wählen Sie bewusst eine Firma aus oder legen Sie eine neue an.</p></div><Link className="button primary" href="/mandanten/neu">Mandant anlegen <span>＋</span></Link></div>
    {error ? <p className="error" role="alert">Mandanten konnten nicht geladen werden. Bitte laden Sie die Seite erneut.</p> : tenants?.length ? <div className="tenant-list">{tenants.map((tenant) => <Link className="tenant-row" key={tenant.id} href={`/mandanten/${tenant.id}`}><span className="tenant-icon">▦</span><span><strong>{tenant.name}</strong><small>{tenant.chart_of_accounts}</small></span><b>↗</b></Link>)}</div> : <div className="empty"><h3>Noch keine Mandanten</h3><p>Legen Sie Ihre erste Firma an, um loszulegen.</p></div>}
  </section>;
}
