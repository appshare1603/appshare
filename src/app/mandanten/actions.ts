"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { requireUser } from "@/lib/auth";
import { parseTenant, type FormState } from "@/lib/validation";

export async function saveTenant(id: string | null, _state: FormState, form: FormData): Promise<FormState> {
  const { supabase } = await requireUser();
  const parsed = parseTenant(form);
  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message || "Bitte prüfen Sie Ihre Angaben.", values: Object.fromEntries([...form.entries()].filter((entry): entry is [string, string] => typeof entry[1] === "string")) };
  }
  if (id) {
    const { data, error } = await supabase.from("tenants").update(parsed.data).eq("id", id).select("id").maybeSingle();
    if (error || !data) return { error: "Speichern nicht möglich. Prüfen Sie Ihre Berechtigung und versuchen Sie es erneut.", values: Object.fromEntries(Object.entries(parsed.data).map(([key, value]) => [key, value ?? ""])) };
    revalidatePath(`/mandanten/${id}`);
    return { success: "Stammdaten gespeichert." };
  }
  const d = parsed.data;
  const { data, error } = await supabase.rpc("create_tenant", {
    p_name: d.name, p_chart_of_accounts: d.chart_of_accounts, p_street: d.street,
    p_house_number: d.house_number, p_postal_code: d.postal_code, p_city: d.city,
    p_country: d.country, p_vat_id: d.vat_id, p_economic_id: d.economic_id,
  });
  if (error || !data) return { error: "Der Mandant konnte nicht angelegt werden. Bitte versuchen Sie es erneut.", values: Object.fromEntries(Object.entries(d).map(([key, value]) => [key, value ?? ""])) };
  revalidatePath("/mandanten");
  redirect(`/mandanten/${data}`);
}

export async function setServiceInterest(id: string, form: FormData) {
  const { supabase } = await requireUser();
  const serviceId = form.get("serviceId");
  const interested = form.get("interested");
  if (typeof serviceId !== "string" || (interested !== "true" && interested !== "false")) {
    redirect(`/mandanten/${id}?fehler=service`);
  }
  const { error } = await supabase.rpc("set_service_interest", {
    p_tenant_id: id, p_service_id: serviceId, p_interested: interested === "true",
  });
  if (error) redirect(`/mandanten/${id}?fehler=service`);
  revalidatePath(`/mandanten/${id}`);
}
