import Link from "next/link";
import { AuthForm } from "@/components/auth-form";
import { requireUser } from "@/lib/auth";

export const dynamic = "force-dynamic";

export default async function NewPassword() {
  await requireUser();
  return <section className="wrap narrow section auth-page"><p className="eyebrow">KONTOZUGANG</p><h1>Neues Passwort <em>setzen.</em></h1><AuthForm kind="password" configured /><div className="auth-links"><Link href="/mandanten">Zum Arbeitsbereich</Link></div></section>;
}
