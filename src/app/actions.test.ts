import { beforeEach, describe, expect, it, vi } from "vitest";

const mocks = vi.hoisted(() => ({
  signup: vi.fn(), signIn: vi.fn(), reset: vi.fn(), updateUser: vi.fn(),
  rpc: vi.fn(), getUser: vi.fn(), revalidate: vi.fn(),
}));
vi.mock("next/navigation", () => ({ redirect: (url: string) => { throw new Error(`REDIRECT:${url}`); } }));
vi.mock("next/cache", () => ({ revalidatePath: mocks.revalidate }));
vi.mock("@/lib/supabase/config", () => ({ isSupabaseConfigured: () => true, siteUrl: () => "http://localhost:3000" }));
vi.mock("@/lib/supabase/server", () => ({
  createClient: async () => ({ auth: { signUp: mocks.signup, signInWithPassword: mocks.signIn, resetPasswordForEmail: mocks.reset, updateUser: mocks.updateUser } }),
}));
vi.mock("@/lib/auth", () => ({
  requireUser: async () => ({ supabase: { rpc: mocks.rpc }, user: { id: "user-1" } }),
}));

import { authAction } from "./auth/actions";
import { saveTenant, setServiceInterest } from "./mandanten/actions";

function form(values: Record<string, string>) {
  const result = new FormData();
  for (const [key, value] of Object.entries(values)) result.set(key, value);
  return result;
}

beforeEach(() => vi.clearAllMocks());

describe("Konten", () => {
  it("registriert mit Bestätigungslink und meldet keinen Abschluss vor Bestätigung", async () => {
    mocks.signup.mockResolvedValue({ error: null });
    const result = await authAction("signup", {}, form({ email: "test@example.org", password: "passwort123", passwordConfirm: "passwort123" }));
    expect(mocks.signup).toHaveBeenCalledWith(expect.objectContaining({ options: { emailRedirectTo: "http://localhost:3000/auth/callback" } }));
    expect(result.success).toContain("E-Mail");
  });
  it("zeigt Anmeldefehler an", async () => {
    mocks.signIn.mockResolvedValue({ error: { message: "Invalid login" } });
    expect((await authAction("login", {}, form({ email: "test@example.org", password: "passwort123" }))).error).toContain("Anmeldung");
  });
  it("verwendet für Passwort-Reset einen eigenen erlaubten Rücksprung", async () => {
    mocks.reset.mockResolvedValue({ error: null });
    await authAction("reset", {}, form({ email: "test@example.org" }));
    expect(mocks.reset).toHaveBeenCalledWith("test@example.org", { redirectTo: "http://localhost:3000/auth/callback/recovery" });
  });
});

describe("Mandantenaktionen", () => {
  it("erstellt atomar über die Datenbankfunktion und wählt den neuen Mandanten explizit", async () => {
    mocks.rpc.mockResolvedValue({ data: "tenant-1", error: null });
    const data = form({ name: "Firma", chart_of_accounts: "SKR04", street: "", house_number: "", postal_code: "", city: "", country: "", vat_id: "", economic_id: "" });
    await expect(saveTenant(null, {}, data)).rejects.toThrow("REDIRECT:/mandanten/tenant-1");
    expect(mocks.rpc).toHaveBeenCalledWith("create_tenant", expect.objectContaining({ p_name: "Firma", p_chart_of_accounts: "SKR04" }));
  });
  it("ordnet Vormerkungen dem ausdrücklich ausgewählten Mandanten zu", async () => {
    mocks.rpc.mockResolvedValue({ error: null });
    await setServiceInterest("firma-1", form({ serviceId: "vectron", interested: "true" }));
    await setServiceInterest("firma-2", form({ serviceId: "rechnung", interested: "true" }));
    expect(mocks.rpc).toHaveBeenNthCalledWith(1, "set_service_interest", { p_tenant_id: "firma-1", p_service_id: "vectron", p_interested: true });
    expect(mocks.rpc).toHaveBeenNthCalledWith(2, "set_service_interest", { p_tenant_id: "firma-2", p_service_id: "rechnung", p_interested: true });
  });
  it("meldet verweigerte Serviceänderungen sichtbar", async () => {
    mocks.rpc.mockResolvedValue({ error: { message: "Owner membership required" } });
    await expect(setServiceInterest("fremd", form({ serviceId: "vectron", interested: "true" }))).rejects.toThrow("REDIRECT:/mandanten/fremd?fehler=service");
  });
});
