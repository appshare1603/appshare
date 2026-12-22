import { z } from "zod";

const optional = (max: number) => z.string().trim().max(max).transform((v) => v || null);
const identifier = (max: number) =>
  z.string().trim().max(max).refine(
    (value) => !value || /^[A-Za-z0-9 .\-/]+$/.test(value),
    "Bitte nur Buchstaben, Ziffern und übliche Trennzeichen verwenden.",
  ).transform((v) => v || null);

export const tenantSchema = z.object({
  name: z.string().trim().min(1, "Bitte einen Namen eingeben.").max(150),
  street: optional(150),
  house_number: optional(20),
  postal_code: optional(20),
  city: optional(100),
  country: optional(100),
  vat_id: identifier(32),
  economic_id: identifier(32),
  chart_of_accounts: z.enum(["SKR03", "SKR04"], { error: "Bitte einen Kontenrahmen auswählen." }),
});

export type TenantInput = z.output<typeof tenantSchema>;
export type FormState = { error?: string; success?: string; values?: Record<string, string> };

export function parseTenant(form: FormData) {
  return tenantSchema.safeParse(Object.fromEntries(form.entries()));
}

