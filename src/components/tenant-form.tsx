"use client";

import { useActionState } from "react";
import { saveTenant } from "@/app/mandanten/actions";
import type { FormState, TenantInput } from "@/lib/validation";

const fields = [
  ["name", "Name", true, 150],
  ["street", "Straße", false, 150],
  ["house_number", "Hausnummer", false, 20],
  ["postal_code", "Postleitzahl", false, 20],
  ["city", "Ort", false, 100],
  ["country", "Land", false, 100],
  ["vat_id", "Umsatzsteuer-Identifikationsnummer", false, 32],
  ["economic_id", "Wirtschafts-Identifikationsnummer", false, 32],
] as const;

export function TenantForm({ id, initial, readOnly = false }: { id: string | null; initial?: TenantInput; readOnly?: boolean }) {
  const [state, action, pending] = useActionState(saveTenant.bind(null, id), {} as FormState);
  return <form action={action} className="form-stack">
    {state.error && <p className="error" role="alert">{state.error}</p>}
    {state.success && <p className="success" role="status">{state.success}</p>}
    <div className="form-grid">
      {fields.map(([name, label, required, max]) => <label key={name}>{label}{required && " *"}<input name={name} defaultValue={state.values?.[name] ?? initial?.[name] ?? ""} maxLength={max} required={required} disabled={readOnly || pending} /></label>)}
      <label>Kontenrahmen *<select name="chart_of_accounts" defaultValue={state.values?.chart_of_accounts ?? initial?.chart_of_accounts ?? ""} required disabled={readOnly || pending}><option value="">Bitte auswählen</option><option>SKR03</option><option>SKR04</option></select></label>
    </div>
    <p className="hint">* Pflichtfeld. Kennungen werden nur auf plausible Schreibweise geprüft, nicht amtlich verifiziert.</p>
    {!readOnly && <button className="button primary" disabled={pending}>{pending ? "Wird gespeichert …" : id ? "Stammdaten speichern" : "Mandant anlegen"} <span>↗</span></button>}
  </form>;
}
