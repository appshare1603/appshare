import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: "Mandantenwerk | Gemeinsam besser vorbereitet",
  description: "Ein unabhängiger Arbeitsbereich für Kanzleien und Unternehmen.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="de">
      <body>
        <header className="header"><div className="wrap nav">
          <Link href="/" className="logo"><span className="logo-mark">m</span> mandantenwerk<span className="logo-dot">.</span></Link>
          <nav aria-label="Hauptnavigation">
            <Link href="/#leistungen">Leistungen</Link>
            <Link href="/#kontakt">Kontakt</Link>
            <Link href="/anmelden" className="nav-login">Anmelden <span aria-hidden="true">↗</span></Link>
          </nav>
        </div></header>
        <main>{children}</main>
        <footer><div className="wrap footer-inner"><span>mandantenwerk. <span className="muted">Ein Projekt im Aufbau.</span></span><Link href="/datenschutz">Datenschutz</Link></div></footer>
      </body>
    </html>
  );
}
