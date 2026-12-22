import { describe, expect, it } from "vitest";
import { tenantSchema } from "./validation";

const tenant = {
  name: "  Beispiel GmbH  ", street: "", house_number: "", postal_code: "",
  city: "", country: "", vat_id: "", economic_id: "", chart_of_accounts: "SKR03",
};

describe("Mandantenstammdaten", () => {
  it("bereinigt Eingaben und erlaubt optionale Kennungen", () => {
    expect(tenantSchema.parse(tenant)).toMatchObject({ name: "Beispiel GmbH", vat_id: null, economic_id: null });
  });
  it("verlangt Name und gültigen Kontenrahmen", () => {
    expect(tenantSchema.safeParse({ ...tenant, name: "  " }).success).toBe(false);
    expect(tenantSchema.safeParse({ ...tenant, chart_of_accounts: "SKR49" }).success).toBe(false);
  });
  it("plausibilisiert Kennungen ohne amtliche Prüfung", () => {
    expect(tenantSchema.safeParse({ ...tenant, vat_id: "DE 123456789" }).success).toBe(true);
    expect(tenantSchema.safeParse({ ...tenant, vat_id: "<script>" }).success).toBe(false);
  });
});

