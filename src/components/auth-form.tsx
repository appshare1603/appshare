"use client";

import { useActionState } from "react";
import { authAction } from "@/app/auth/actions";
import type { FormState } from "@/lib/validation";

const initialState: FormState = {};
type Kind = "login" | "signup" | "reset" | "password";

export function AuthForm({ kind, configured }: { kind: Kind; configured: boolean }) {
  const [state, action, pending] = useActionState(authAction.bind(null, kind), initialState);
  return <form action={action} className="form-stack">
    {!configured && <p className="notice" role="status">Die Kontofunktionen sind noch nicht eingerichtet. Die öffentliche Website bleibt verfügbar.</p>}
    {state.error && <p className="error" role="alert">{state.error}</p>}
    {state.success && <p className="success" role="status">{state.success}</p>}
    {kind !== "password" && <label>E-Mail-Adresse<input name="email" type="email" autoComplete="email" required disabled={!configured || pending} /></label>}
    {kind !== "reset" && <label>{kind === "password" ? "Neues Passwort" : "Passwort"}<input name="password" type="password" minLength={8} autoComplete={kind === "login" ? "current-password" : "new-password"} required disabled={!configured || pending} /></label>}
    {(kind === "signup" || kind === "password") && <label>Passwort wiederholen<input name="passwordConfirm" type="password" minLength={8} autoComplete="new-password" required disabled={!configured || pending} /></label>}
    <button className="button primary" disabled={!configured || pending}>{pending ? "Bitte warten …" : ({ login: "Anmelden", signup: "Konto erstellen", reset: "Link anfordern", password: "Passwort speichern" })[kind]} <span>↗</span></button>
  </form>;
}
