## Kurzfazit

Bis Jahresende 2026 laufen drei Fristen zusammen: die Pflicht zum Ausstellen von E-Rechnungen ab 1.1.2027, die Kassenmeldepflicht und die neue E-Bilanz-Taxonomie. Dazu kam im Oktober 2026 die neue Kassen-Schnittstelle DSFinV-K 3.0. Die Lücken liegen weniger im Erstellen der Daten, sondern beim Prüfen, Nachweisen, Archivieren und Übergeben zwischen den Systemen. Genau dort kann ein neutrales Add-on ansetzen, ohne mit DATEV, Addison oder den Kassenherstellern zu konkurrieren.

## E-Rechnung: Prüfbericht-Tresor

**Produktidee:** Ein Validator mit Ampel nach steuerlichen Fehlerklassen und revisionssicherer Ablage des Prüfberichts.

**Warum die Leute danach suchen:**
- Laut BMF darf man sich auf eine geeignete Validierung verlassen. Es empfiehlt ausdrücklich, den Validierungsbericht aufzubewahren. [bundesfinanzministerium](https://www.bundesfinanzministerium.de/Content/DE/Downloads/BMF_Schreiben/Steuerarten/Umsatzsteuer/Umsatzsteuer-Anwendungserlass/2025-10-15-einfuehrung-obligatorische-e-rechnung.pdf?__blob=publicationFile)
- Seit dem neuen Schreiben vom 15.10.2026 gilt: Ein Geschäftsregelfehler kostet nicht automatisch den Vorsteuerabzug. Rechnungen sollten daher nicht pauschal wegen technischer Meldungen zurückgewiesen werden. [ihk](https://www.ihk.de/koeln/hauptnavigation/recht-steuern/steuern/bmf-schreiben-zur-e-rechnung-vom-15-10-2025-6774012)
- Offen ist in der Praxis, ob man ungültige E-Rechnungen überhaupt noch automatisch zurückweisen darf. [ebnerstolz](https://www.ebnerstolz.de/pdfs/03/1/0/1/5/9/5/Ust_Newsletter_E-Rechnung_Drittes_Schreiben_2026.pdf)
- Wichtig für die Abgrenzung: Reine Validatoren gibt es schon viele, oft kostenlos. Der Mehrwert muss in der steuerlichen Einordnung und im Nachweis liegen.

**Basis + Zusatzmodule:**
- **Basis:** Überwachung eines Ordners oder Postfachs, KoSIT-Prüfung und eine Ampel in drei Stufen (Formatfehler, Geschäftsregelfehler, Inhaltsfehler mit steuerlicher Wirkung). Dazu ein Prüfbericht als PDF/A neben der Original-XML.
- **Module:**
  - Textvorlagen für Rückfragen an Lieferanten
  - Qualitätsbewertung je Lieferant
  - Dashboard für Kanzleien mit vielen Mandanten
  - Weiterleitung an den DATEV-Upload

## E-Rechnung: Prüfung von Anlagen und Schlussrechnungen

**Produktidee:** Ein „Anlagen-Inspektor“ für Handwerk und Bau.

**Warum die Leute danach suchen:**
- Für Bauleistungen gilt: Die Gewerke kommen mit Summen in den strukturierten Teil, das Leistungsverzeichnis als eingebettete Anlage. Ein separat mitgeschicktes PDF reicht nicht. [hwk-omv](https://www.hwk-omv.de/artikel/neue-erleichterungen-bei-der-elektronischen-rechnung-18,0,3167.html)
- Bis 30.06.2030 können Abschläge in der Schlussrechnung als Summe im Feld BT-113 stehen, mit Details im Feld BT-22. Für Rechnungen auf Bruttopreisbasis gibt es eine Sonderregel bis Ende 2027. [sage](https://www.sage.com/de-de/blog/e-rechnung-2026-was-bedeuten-die-neuen-bmf-klarstellungen-fuer-unternehmen/)
- Eine gestellte Abschlagsrechnung ist noch keine vereinnahmte Zahlung, abgesetzt werden darf nur, was tatsächlich eingegangen ist. [rechnex](https://rechnex.de/blog/bmf-schreiben-e-rechnung-2026)

**Basis + Zusatzmodule:**
- **Basis:** Prüft, ob die Anlage wirklich eingebettet ist, ob der strukturierte Teil auf sie verweist und ob die Gewerke-Summen zur Gesamtsumme passen.
- **Module:**
  - Abgleich der Abschläge mit den Zahlungseingängen
  - GAEB-Prüfung
  - Prüfung von Bruttopreis-Rechnungen
  - Fristenwarner für 2027 und 2030

## E-Rechnung: 800.000-€-Radar für Kanzleien

**Produktidee:** Pflicht-Einstufung für den gesamten Mandantenbestand in einem Durchgang.

**Warum die Leute danach suchen:**
- Maßgeblich ist der Gesamtumsatz 2026 nach § 19 UStG. Bei einer Organschaft zählt der ganze Organkreis. [invoice-converter](https://www.invoice-converter.com/de/resources/compliance/e-invoicing-2027-for-accountants)
- Mandanten mit etwa 700.000 bis 900.000 € Umsatz gehören in die Gruppe mit Handlungsbedarf, sonst stehen sie am Stichtag unvorbereitet da. [docunest](https://docunest.de/wissen/e-rechnungspflicht-steuerkanzlei)
- Für einzelne Unternehmen gibt es viele Selbsttests. Eine Einstufung des gesamten Bestands auf Kanzleiebene fehlt dagegen meist.

**Basis + Zusatzmodule:**
- **Basis:** Import von Summen- und Saldenliste oder Umsatzsteuer-Voranmeldungen, Einstufung je Mandant (2027, 2028 oder befreit) und Export eines Verteilers für Serienbriefe.
- **Module:**
  - Fragebogen zur Umstellungsreife des Mandanten
  - Nachweis einer geprüften Testrechnung je Mandant
  - Dokumentation des Hinweises an den Mandanten (Haftung)
  - Erfassung der Beratungsstunden für die Abrechnung

## Kassenmeldepflicht: Melde-Assistent

**Produktidee:** Ein Verzeichnis aller Kassen und TSE mit Erzeugung der XML-Datei für den ELSTER-Upload.

**Warum die Leute danach suchen:**
- Laut DIHK hat rund die Hälfte der Unternehmen ihre Kassen noch nicht gemeldet. [ihk](https://www.ihk.de/aachen/zielgruppen/unternehmen/branchen/handel/registrierkassen-neuerungen-2957570)
- Gemeldet wird je Betriebsstätte, und zwar immer mit allen Kassen dieser Betriebsstätte. [gastro-piraten](https://gastro-piraten.de/kassenmeldepflicht/)
- Für jede Anschaffung oder Außerbetriebnahme gilt eine Frist von einem Monat. [bdo](https://www.bdo.de/de-de/insights/aktuelles/tax-legal/kassensysteme-neue-schnittstelle-und-angepasste-verwaltungsregeln-ab-2029)
- Noch nicht alle Warenwirtschaftsanbieter können die XML-Datei für den Upload erzeugen. [pharmazeutische-zeitung](https://www.pharmazeutische-zeitung.de/verzoegerungen-bei-meldepflicht-fuer-kassen-153868)

**Basis + Zusatzmodule:**
- **Basis:** Verzeichnis der Kassen mit Seriennummer und TSE sowie Erzeugung der XML-Datei für den manuellen Upload in Mein ELSTER.
- **Module:**
  - Direktversand über die ERiC-Schnittstelle
  - Verwaltung mehrerer Filialen
  - Warnung vor ablaufenden TSE-Zertifikaten
  - Erinnerung bei jeder Änderung
  - Sammelmodus für Kanzleien

## Kassendaten: DSFinV-K-Check mit Vorbereitung auf Version 3.0

**Produktidee:** Laufende Prüfung der Kassenexporte, auch für Vectron.

**Warum die Leute danach suchen:**
- Ein öffentlicher Prüfdienst meldet bei 69 % der geprüften Exporte mindestens einen kritischen Befund, bei Vectron in 9 von 20 Fällen. Die Zahl der Prüfungen ist klein, aber das Signal ist deutlich. [fiskalzentrale](https://fiskalzentrale.de/)
- Die DSFinV-K 3.0 ist ab 1.1.2029 Pflicht und darf ab 2028 freiwillig genutzt werden. Eine allgemeine Übergangs- oder Nichtbeanstandungsfrist gibt es nicht. [bdo](https://www.bdo.de/de-de/insights/aktuelles/tax-legal/kassensysteme-neue-schnittstelle-und-angepasste-verwaltungsregeln-ab-2029)
- Altdaten müssen auch nach einem Kassenwechsel auswertbar bleiben (ebenfalls BDO).

**Basis + Zusatzmodule:**
- **Basis:** Lokale Prüfung (die Daten bleiben beim Kunden) auf Vollständigkeit, Lücken und Abgleich mit den Z-Bons.
- **Module:**
  - Abgleich der Kassendaten mit den DATEV-Buchungen
  - Bericht zur Umstellungsreife für 3.0
  - Notfallmappe für die Kassennachschau
  - Adapter für einzelne Kassensysteme (Vectron, Quorion, LaCash)

## GDPdU/Z3: Altdaten-Tresor für Systemwechsel

**Produktidee:** Ein schlankes Archiv nur zum Lesen, mit Export für die Betriebsprüfung (Z3 mit index.xml), für kleine Altsysteme.

**Warum die Leute danach suchen:** Nach einem Systemwechsel muss das Altsystem bis zu fünf Jahre lang auswertbar vorgehalten werden. Erst danach genügt ein Datenträger für den Z3-Zugriff. Eine reine Ansichtsfunktion reicht dafür nicht. Solche Angebote gibt es bisher vor allem für SAP-Umgebungen, kaum für Kassen oder kleine Warenwirtschaften. [pexon-consulting](https://pexon-consulting.de/blog/sap-altsystem-abschalten-archiv/)

**Basis + Zusatzmodule:**
- **Basis:** Import der Altdaten, Speicherung mit Prüfsummen und ein Z3-Export auf Knopfdruck.
- **Module:**
  - Anbindungen je Altsystem
  - Bausteine für die Verfahrensdokumentation
  - Auswertungsansicht für den Prüfer

## E-Bilanz: Vorab-Prüfung für Taxonomie 6.10

**Produktidee:** Ein Check der Kontenzuordnung vor der Übermittlung.

**Warum die Leute danach suchen:**
- Die bisherige Ausnahme für fehlende Kontennachweise entfällt. Neu ist die Grundsteuer als Pflichtfeld für alle Rechtsformen. [ecovis-kso](https://ecovis-kso.com/blog/e-bilanz-2026-taxonomie-6-10/)
- Testfälle sind ab November 2026 möglich, echte Übermittlungen erst ab Mai 2027. Dazwischen liegt ein gutes Zeitfenster für Prüfwerkzeuge. [haufe](https://www.haufe.de/steuern/finanzverwaltung/bmf-datenschema-der-e-bilanz-taxonomien-610-veroeffentlicht_164_689136.html)

**Basis + Zusatzmodule:**
- **Basis:** Upload der Summen- und Saldenliste mit Prüfbericht: Gibt es ein Grundsteuerkonto, sind die Kontennachweise vollständig, sind gelöschte Positionen noch belegt? Das Tool übermittelt nicht selbst, es prüft nur. Damit bleibt es neutral.
- **Module:**
  - Vergleich der Taxonomie-Versionen von Jahr zu Jahr
  - Prüfungen für Personengesellschaften (Rücklagenkonten)
  - Vorbereitung auf die zweite Ausbaustufe (Anhang, Lagebericht)

## Schnittstellen: Ersatz für abgekündigten DATEV-Dienst

**Produktidee:** Ein Konverter, der Daten von Shops und Plattformen in das DATEV-Importformat (EXTF) oder den Buchungsdatenservice überführt.

**Warum die Leute danach suchen:** Der DATEV Rechnungsdatenservice 2.0, typisch für Onlineshops und Mehrkanal-Handel, wird zum 31.12.2026 abgekündigt. [wissensplattform.apps.datev](https://wissensplattform.apps.datev.de/help/document/1049959)

**Basis + Zusatzmodule:**
- **Basis:** Konverter von CSV nach EXTF mit Prüfung der Steuerschlüssel.
- **Module:**
  - Anbindungen für Shopify und Amazon
  - Prüfung der OSS-Fälle
  - Abgleich der Belegverknüpfungen

Vorher sollte man die Bedingungen für eine Partnerschaft auf dem DATEV-Marktplatz klären.

## Strategisch: Vorbereitung auf das Meldesystem 2030

**Produktidee:** Ein Score für die Qualität der Stammdaten.

**Warum das wichtig wird:**
- Das BMF plant das Gesetzgebungsverfahren ab 2027, einen freiwilligen Pilotbetrieb ab Anfang 2029 und den Pflichtstart am 1.7.2030. Dabei handelt es sich um angekündigte Termine, gesetzlich ist das noch nicht festgelegt. [blog.seeburger](https://blog.seeburger.com/de/plan-zur-einfuehrung-der-e-rechnungspflicht-in-deutschland-im-b2b-bereich/)
- Für innergemeinschaftliche Umsätze entfällt die Zusammenfassende Meldung. Rechnungen sind dann binnen 10 Tagen zu stellen. Falsche Meldedaten können die Steuerbefreiung kosten. [haufe](https://www.haufe.de/steuern/gesetzgebung-politik/vida-fahrplan-bis-2035_168_704418.html)

**Basis + Zusatzmodule:**
- **Basis:** Prüfung vieler USt-IdNr. auf einmal mit Protokoll.
- **Module:**
  - Überwachung der 10-Tage-Frist
  - Probelauf der Meldedaten
  - Score für die Datenqualität je Mandant

## Empfehlung zur Architektur

Ich würde einen gemeinsamen Kern bauen: lokaler Agent, Mandantenverwaltung, ein Archiv für Prüfprotokolle und ein Export für Kanzleien. Alle Ideen oben laufen dann als Zusatzmodule darauf. Als Einstieg eignen sich die Themen mit fester Frist und viel Masse: der Prüfbericht-Tresor für die E-Rechnung, der Kassen-Melde-Assistent und der DSFinV-K-Check.

Ein Hinweis zur Quellenlage: Ich habe vor allem Veröffentlichungen von BMF, Kammern, Beratern und Anbietern gefunden, kaum offene Forenbeiträge. Die Schmerzpunkte sind also vor allem aus diesen fachlichen Quellen abgeleitet.