import Link from "next/link";
import { requireUser } from "@/lib/auth";
import { TenantForm } from "@/components/tenant-form";

export const dynamic = "force-dynamic";

export default async function NewTenant() {
  await requireUser();
  return <section className="wrap narrow-wide section"><Link href="/mandanten" className="back">← Alle Mandanten</Link><p className="eyebrow">NEUER MANDANT</p><h1>Firma <em>anlegen.</em></h1><p>Sie werden als Eigentümer dieses Mandanten eingetragen.</p><div className="panel"><TenantForm id={null} /></div></section>;
}
