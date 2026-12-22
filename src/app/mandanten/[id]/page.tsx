import Link from "next/link";
import { notFound } from "next/navigation";
import { requireUser } from "@/lib/auth";
import { TenantForm } from "@/components/tenant-form";
import { setServiceInterest } from "../actions";
import { tenantSchema } from "@/lib/validation";

export default async function Tenant({ params, searchParams }: { params: Promise<{ id: string }>; searchParams: Promise<{ fehler?: string }> }) {
  const { id } = await params;
  if (!/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(id)) notFound();
  const { supabase, user } = await requireUser();
  const [tenantResult, membershipResult, servicesResult, selectedResult] = await Promise.all([
    supabase.from("tenants").select("*").eq("id", id).maybeSingle(),
    supabase.from("tenant_memberships").select("role").eq("tenant_id", id).eq("user_id", user.id).maybeSingle(),
    supabase.from("services").select("id, name, description, available").order("sort_order"),
    supabase.from("tenant_services").select("service_id").eq("tenant_id", id),
  ]);
  if (tenantResult.error || membershipResult.error || servicesResult.error || selectedResult.error) {
    return <section className="wrap section"><p className="error" role="alert">Die Mandantendaten konnten nicht geladen werden. Bitte versuchen Sie es erneut.</p><Link href="/mandanten">Zur Mandantenübersicht</Link></section>;
  }
  if (!tenantResult.data || !membershipResult.data) notFound();
  const parsed = tenantSchema.safeParse(
    Object.fromEntries(Object.entries(tenantResult.data).map(([key, value]) => [key, value ?? ""])),
  );
  if (!parsed.success) return <section className="wrap section"><p className="error" role="alert">Die gespeicherten Mandantendaten sind ungültig und können nicht angezeigt werden.</p><Link href="/mandanten">Zur Mandantenübersicht</Link></section>;
  const owner = membershipResult.data.role === "owner";
  const selected = new Set((selectedResult.data || []).map((item) => item.service_id));
  const { fehler } = await searchParams;
  return <section className="wrap section"><Link href="/mandanten" className="back">← Mandant wechseln</Link><div className="dashboard-top"><div><p className="eyebrow">AUSGEWÄHLTER MANDANT</p><h1>{tenantResult.data.name}</h1><p>Rolle: {owner ? "Eigentümer" : membershipResult.data.role}</p></div><Link className="button outline" href="/mandanten">Mandant wechseln ↗</Link></div>
    <div className="detail-grid"><div><h2>Stammdaten</h2><p>Die Angaben gelten nur für diesen Mandanten.</p><div className="panel"><TenantForm id={id} initial={parsed.data} readOnly={!owner} />{!owner && <p className="hint">Nur Eigentümer können Stammdaten ändern.</p>}</div></div>
      <div><h2>Services</h2><p>Eine Vormerkung ist unverbindlich und keine Freischaltung, Buchung oder Bestellung.</p>
        {fehler === "service" && <p className="error" role="alert">Die Vormerkung konnte nicht geändert werden. Bitte versuchen Sie es erneut.</p>}
        <div className="catalog">{servicesResult.data?.map((service) => <article className="catalog-card" key={service.id}><div className="catalog-top"><span className="pill">{service.available ? "VERFÜGBAR" : "NOCH NICHT VERFÜGBAR"}</span><span className="catalog-status">{selected.has(service.id) ? "Vorgemerkt" : "Nicht vorgemerkt"}</span></div><h3>{service.name}</h3><p>{service.description}</p>{owner && <form action={setServiceInterest.bind(null, id)}><input type="hidden" name="serviceId" value={service.id} /><input type="hidden" name="interested" value={selected.has(service.id) ? "false" : "true"} /><button className="link-button">{selected.has(service.id) ? "Vormerkung entfernen" : "Unverbindlich vormerken"} ↗</button></form>}</article>)}</div>
      </div></div>
  </section>;
}
