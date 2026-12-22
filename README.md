# Mandantenwerk

Eigenständiger Next.js-Arbeitsbereich für Steuerkanzleien und Unternehmen. Er verwaltet Konten, mehrere Mandanten, Stammdaten und unverbindliche Servicevormerkungen. Es gibt keine Zahlungen, Verträge, Einladungen oder Servicefreischaltungen; alle fünf Services sind initial als noch nicht verfügbar markiert. Die Marktanalyse dient als Produktkontext, nicht als Rechtsberatung.

**Ausgangslage:** Im bereitgestellten Repository befand sich außer `marktanalyse.md` keine Landingpage und kein HomeUno-Code. Gestaltung und Inhalte einer bestehenden Seite konnten deshalb nicht übertragen werden; die enthaltene öffentliche Seite ist ein neuer Entwurf. Das Kontaktformular ist eine deaktivierte Demo ohne Versand und Speicherung.

## Voraussetzungen und lokale Entwicklung

- Node.js 22 LTS (mindestens 22.13) oder 24 LTS und npm; die ungerade Node-Version 23 wird von Teilen der Toolchain nicht unterstützt.
- Optional: Supabase CLI und laufende Docker-Engine für eine lokale Supabase-Instanz; alternativ ein separates Supabase-Testprojekt.

```sh
npm ci
cp .env.example .env.local
npm run dev
```

Die Website läuft unter <http://localhost:3000>. Ohne Supabase-URL und Publishable Key funktionieren öffentliche Seiten weiterhin; Kontoaktionen sind sichtbar deaktiviert. `NEXT_PUBLIC_SITE_URL` lokal auf `http://localhost:3000` belassen. Keine echten personenbezogenen Daten in Testsystemen verwenden.

## Supabase einrichten

1. Supabase-Projekt erstellen oder den lokalen Stack mit `npx supabase start` starten. Die lokale Konfiguration liegt in `supabase/config.jsonc`. Für ein gehostetes Projekt die CLI authentifizieren, mit `npx supabase link --project-ref <projekt-ref>` verbinden und `npx supabase db push` ausführen; lokal `npx supabase db reset`. **Achtung:** `db reset` löscht die lokale Supabase-Datenbank. Niemals auf eine fremde oder produktive Datenbank anwenden.
2. Die versionierte Migration unter `supabase/migrations/` erstellt die Tabellen, RLS-Regeln, Funktionen und fünf Katalogeinträge. Vor produktiver Nutzung Migration und Rechte in einer Testumgebung prüfen. Ein privater `service_role`-/Secret-Key ist für die Anwendung nicht erforderlich und darf weder in Clientvariablen noch im Repository stehen.
3. Projekt-URL und **Publishable Key** aus den Supabase-Projekteinstellungen in `.env.local` als `NEXT_PUBLIC_SUPABASE_URL` und `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` setzen. Der Publishable Key ist öffentlich; Schutz erfolgt durch RLS und Datenbankrechte. Nach Änderungen den Entwicklungsserver neu starten.
4. Unter **Authentication → Providers → Email** E-Mail/Passwort und E-Mail-Bestätigung aktivieren. Site URL auf die tatsächliche öffentliche Basis-URL setzen und unter **URL Configuration** explizit erlauben:
   - lokal: `http://localhost:3000/auth/callback`
   - lokal für Passwort-Reset: `http://localhost:3000/auth/callback/recovery`
   - Produktion: `https://<eigene-domain>/auth/callback`
   - Produktion für Passwort-Reset: `https://<eigene-domain>/auth/callback/recovery`
   - gegebenenfalls die jeweilige Preview-URL separat, sofern Previews Auth verwenden sollen.
   
   Die Rücksprungziele sind fest vorgegeben. `NEXT_PUBLIC_SITE_URL` muss zur erlaubten Domain passen und ist in Produktion zwingend. Für jede Umgebung eine eigene korrekte URL setzen.
5. Für den Produktivbetrieb einen geeigneten SMTP-Anbieter unter **Authentication → SMTP Settings** einrichten und Zustellbarkeit, Absenderdomain, Limits sowie Vorlagen für Bestätigung und Passwort-Reset prüfen. Der Standardversand ist eingeschränkt und nicht für den allgemeinen Produktivbetrieb gedacht. Lokal E-Mails über das von `supabase status` angezeigte Mail-Testwerkzeug abrufen. Den Link im selben Browser öffnen, in dem die Registrierung bzw. der Reset angefordert wurde (PKCE).
6. Registrierung mit Bestätigungs-E-Mail, Anmeldung, Abmeldung und Passwort-Reset mit Testkonten und echten Zustellwegen prüfen. Eine Anmeldung nach Registrierung setzt die aktivierte E-Mail-Bestätigung in Supabase voraus.

## Daten- und Berechtigungsmodell

`tenants` enthält Stammdaten; `tenant_memberships` referenziert `auth.users.id` und bereitet `owner`, `admin` und `member` vor. Nur Eigentümer dürfen Stammdaten und Vormerkungen ändern. Andere Mitgliedsrollen haben ausschließlich Lesezugriff; eine Einladungs- oder Rollenverwaltung existiert noch nicht. Die Funktion `create_tenant` legt Firma und Eigentümermitgliedschaft innerhalb einer Datenbanktransaktion an. Es gibt keine automatische erste Firma.

Alle Mandantenabfragen unterliegen RLS; die Auswahl in der URL ist keine Berechtigung. `tenant_services` enthält ausschließlich eine Interessen-Vormerkung, keine Aktivierung. Katalog und Rollen sind für normale Benutzer nicht schreibbar. Kennungen werden syntaktisch plausibilisiert, aber nicht amtlich geprüft. Vor produktiver Verarbeitung sind Datenschutztext, Löschkonzept, Auftragsverarbeitung, Speicherort, SMTP, Berechtigungsmodell und Sicherheitskonfiguration fachlich und rechtlich zu prüfen.

## Prüfungen

```sh
npm run lint
npm run typecheck
npm test
npm run build
```

Die Unit-Tests prüfen Validierung, Registrierung und Zuordnung der Aktionen; sie ersetzen keine echte Auth- oder RLS-Prüfung. Bei laufendem lokalem Supabase-Stack:

```sh
npx supabase db reset
npx supabase test db
```

Der SQL-Test in `supabase/tests/tenant_security.sql` erstellt transaktional Testnutzer und prüft unter anderem Isolation, Eigentümerrechte, direkte Manipulation und unterschiedliche Vormerkungen. Er wird zurückgerollt. Zusätzlich manuell mit zwei unabhängig registrierten Konten prüfen: Bestätigung und Reset, mehrere Firmen anlegen, bewusst wechseln, unterschiedliche Stammdaten/Vormerkungen speichern, fremde Mandanten-URLs und Änderungsversuche abweisen. Diese E-Mail-/Browser-Integrationstests benötigen einen funktionierenden Auth- und SMTP- bzw. lokalen Maildienst.

**Prüfstand dieser Erstellung:** Ohne laufenden Docker-Daemon und ohne Supabase-/SMTP-/Vercel-Zugang konnten die SQL-RLS-Tests, echte Registrierung und E-Mail-Zustellung, vollständige Mehrbenutzer-Integration sowie Deployment nicht durchgeführt werden. Sie müssen nach Einrichtung nachgeholt werden.

## Deployment auf Vercel

Repository importieren, Next.js-Standardbuild verwenden und je Umgebung `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` und `NEXT_PUBLIC_SITE_URL` setzen. Für Preview und Production jeweils passende Supabase-Projekte bzw. explizit erlaubte Redirect-URLs und Basis-URLs konfigurieren; keine privilegierten Schlüssel als `NEXT_PUBLIC_*` hinterlegen. Migrationen kontrolliert **vor** Freigabe deployen. DNS, HTTPS, SMTP, Auth-Redirects und den vollständigen Zwei-Konten-Test auf der tatsächlich bereitgestellten Domain prüfen. Die Datenschutzseite ist ausdrücklich ein Entwurf und muss vor Veröffentlichung vervollständigt und rechtlich geprüft werden.
