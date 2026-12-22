import Link from "next/link";

const services = [
  ["01", "Vectron-Konvertierung", "Kassendaten für die weitere Verarbeitung vorbereiten."],
  ["02", "Kassenmeldepflicht", "Meldungen und Änderungen besser im Blick behalten."],
  ["03", "Kassen-Schnittstelle DSFinV-K", "Kassenexporte nachvollziehbar vorbereiten."],
  ["04", "E-Rechnung: Prüfbericht-Tresor", "Prüfung und Nachweise zusammen denken."],
  ["05", "Online-Rechnungsschreibung", "Rechnungsprozesse einfacher organisieren."],
];

export default function Home() {
  return <>
    <section className="hero"><div className="wrap hero-grid">
      <div><p className="eyebrow"><span className="signal" /> FÜR KANZLEIEN &amp; UNTERNEHMEN</p>
        <h1>Weniger Suchen.<br /><em>Mehr Überblick.</em></h1>
        <p className="lead">Ein gemeinsamer Ausgangspunkt für Mandanten, Kassendaten und E-Rechnungen. Klar strukturiert – für die Zusammenarbeit von morgen.</p>
        <div className="button-row"><Link className="button primary" href="/registrieren">Konto erstellen <span>↗</span></Link><a className="button text-button" href="#leistungen">Leistungen entdecken <span>↓</span></a></div>
        <p className="hero-note">Das Projekt befindet sich im Aufbau. Services sind noch nicht verfügbar.</p>
      </div>
      <div className="hero-art" aria-label="Illustration einer strukturierten Mandantenübersicht">
        <div className="art-top"><span className="art-icon">✳</span><span>ARBEITSBEREICH</span><span className="art-dots">•••</span></div>
        <div className="art-heading">Alles an einem Ort<span>↗</span></div>
        <div className="art-card"><div className="art-card-icon">▦</div><div><strong>Mandanten</strong><small>Strukturiert im Überblick</small></div><b>↗</b></div>
        <div className="art-card"><div className="art-card-icon peach">≋</div><div><strong>Kassendaten</strong><small>Für klare Prozesse</small></div><b>↗</b></div>
        <div className="art-card"><div className="art-card-icon lilac">▤</div><div><strong>E-Rechnungen</strong><small>Nachweise im Blick</small></div><b>↗</b></div>
        <div className="art-bottom"><span>●</span> GEMEINSAM BESSER VORBEREITET</div>
      </div>
    </div></section>
    <div className="ticker"><div className="wrap ticker-inner"><span>WENIGER MEDIENBRÜCHE</span><i>✳</i><span>MEHR ZUSAMMENARBEIT</span><i>✳</i><span>KLARE STRUKTUREN</span></div></div>
    <section id="leistungen" className="section wrap"><div className="section-heading"><div><p className="eyebrow">WAS WIR VORHABEN</p><h2>Für die Arbeit,<br /><em>die dazwischen liegt.</em></h2></div><p>Von der Kasse bis zur E-Rechnung: Wir denken an die Übergänge, Nachweise und Abläufe, die im Alltag oft zu kurz kommen.</p></div>
      <div className="service-grid">{services.map(([number, title, description]) => <article className="service-card" key={number}><div className="service-meta"><span>{number} / SERVICE</span><span>IN PLANUNG</span></div><h3>{title}</h3><p>{description}</p><span className="card-arrow">↗</span></article>)}</div>
      <p className="disclaimer">Alle genannten Services sind geplant und derzeit nicht verfügbar. Es finden keine Buchung, Zahlung oder Freischaltung statt.</p>
    </section>
    <section className="band"><div className="wrap band-grid"><div><p className="eyebrow">GEMEINSAM STATT NEBENEINANDER</p><h2>Eine gute Basis.<br /><em>Viele Möglichkeiten.</em></h2></div><div><p>Verwalten Sie mehrere Firmen in einem Konto und behalten Sie deren Stammdaten und vorgemerkte Services getrennt im Blick.</p><Link className="button light" href="/mandanten">Zum Arbeitsbereich <span>↗</span></Link></div></div></section>
    <section id="kontakt" className="section wrap contact"><div><p className="eyebrow">IM GESPRÄCH BLEIBEN</p><h2>Ihre Perspektive<br /><em>zählt.</em></h2><p>Welche Abläufe kosten Sie und Ihr Team heute am meisten Zeit? Das Kontaktformular zeigt einen möglichen künftigen Ablauf.</p></div><div className="contact-box"><span className="pill">DEMO · KEIN VERSAND</span><h3>Kontaktformular in Vorbereitung</h3><p>Diese Vorschau versendet und speichert keine Nachrichten. Bitte geben Sie hier keine persönlichen Daten ein.</p><label htmlFor="demo-message">Ihre Nachricht (Demo)</label><textarea id="demo-message" disabled placeholder="Nachrichtenversand ist noch nicht eingerichtet." /><button className="button primary" disabled>Versand nicht verfügbar</button></div></section>
  </>;
}
