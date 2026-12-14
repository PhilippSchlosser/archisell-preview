"use client";

import Image from "next/image";
import { useState } from "react";

const B = process.env.NEXT_PUBLIC_BASE_PATH || "";

function Nav() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 h-[76px] flex items-center justify-between px-6 sm:px-10 bg-[#1a2e45]/90 backdrop-blur-lg border-b border-white/5">
      <span className="text-white text-xl font-semibold tracking-tight flex items-center gap-2.5">
        <span className="text-[#e8a838] text-2xl leading-none">▲</span>
        ArchiSell
      </span>
      <div className="hidden lg:flex items-center gap-7 text-[13px] text-white/70 font-medium">
        <a href="#leistungen" className="hover:text-white transition-colors">Energieberatung</a>
        <a href="#prozess" className="hover:text-white transition-colors">So funktioniert's</a>
        <a href="#team" className="hover:text-white transition-colors">Über uns</a>
        <a href="#faq" className="hover:text-white transition-colors">FAQ</a>
        <a href="#cta" className="ml-2 bg-[#e8a838] text-[#1a2e45] font-semibold rounded-lg px-5 py-2.5 hover:bg-[#d4972f] transition-colors">
          Erstgespräch buchen
        </a>
      </div>
    </nav>
  );
}

function Hero() {
  return (
    <section className="relative min-h-[100vh] flex items-center justify-center text-white overflow-hidden">
      <Image src={`${B}/images/hero-poster.jpg`} alt="Sanierung mit ArchiSell" fill className="object-cover" priority />
      <div className="absolute inset-0 bg-gradient-to-b from-[#1a2e45]/80 via-[#1a2e45]/60 to-[#1a2e45]/80" />
      <div className="relative z-10 max-w-[720px] mx-auto px-6 text-center pt-[76px]">
        <p className="text-[11px] font-semibold tracking-[2.5px] uppercase text-[#e8a838] mb-8">
          Energieberatung · Förderung · Umsetzung
        </p>
        <h1 className="font-[family-name:var(--font-display)] text-[clamp(32px,5.5vw,58px)] leading-[1.05] mb-8">
          Ihre Sanierung. Geplant, gefördert und koordiniert&nbsp;— bis zur Abnahme.
        </h1>
        <p className="text-white/75 text-[17px] leading-[1.7] max-w-[560px] mx-auto mb-12">
          Wir nehmen Ihr Gebäude auf, erstellen den Sanierungsfahrplan, stellen die Förderanträge
          mit Vollmacht und koordinieren die Fachbetriebe. Sie haben einen Ansprechpartner statt sieben Baustellen.
        </p>
        <div className="flex flex-wrap justify-center gap-4 mb-14">
          <a href="#cta" className="bg-[#e8a838] text-[#1a2e45] font-semibold rounded-lg px-7 py-3.5 text-[15px] hover:bg-[#d4972f] transition-colors shadow-lg shadow-[#e8a838]/20">
            Erstgespräch vereinbaren →
          </a>
          <a href="#" className="bg-[#25d366] text-white font-semibold rounded-lg px-7 py-3.5 text-[15px] hover:bg-[#1fb855] transition-colors shadow-lg shadow-[#25d366]/20 inline-flex items-center gap-2.5">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
            WhatsApp
          </a>
        </div>
        <div className="flex flex-wrap justify-center items-center gap-x-6 gap-y-2 text-[13px] text-white/60">
          <span className="inline-flex items-center gap-1.5">
            <span className="text-[#e8a838] text-sm">★★★★★</span>
            <strong className="text-white/90">5.0</strong>
            <span>· 68 Google-Bewertungen</span>
          </span>
          <span className="hidden sm:inline text-white/30">|</span>
          <span>Partner von Haus & Grund Schleswig-Holstein</span>
        </div>
        <p className="text-white/35 text-[11px] mt-4 tracking-wide">
          Eingetragen in der Energieeffizienz-Expertenliste der dena
        </p>
      </div>
    </section>
  );
}

function VideoBenefits() {
  const benefits = [
    { icon: "🎯", title: "Sinnvolle Maßnahmen", text: "Wir prüfen, welche Sanierungsschritte für Ihr Gebäude den größten Effekt haben — energetisch und finanziell." },
    { icon: "💰", title: "Optimale Förderstrategie", text: "Wir kombinieren KfW- und BAFA-Programme so, dass Sie die maximale Fördersumme erhalten." },
    { icon: "🤝", title: "Ganzheitliche Betreuung", text: "Von der Erstbegehung über die Antragsstellung bis zur Bauabnahme — alles aus einer Hand." },
    { icon: "✅", title: "Lizenzierte Experten", text: "Unsere Energieberater sind dena-gelistet und nach DIN 18599 zertifiziert." },
  ];
  return (
    <section className="py-24 sm:py-32 lg:py-40 px-6 sm:px-10">
      <div className="max-w-[1120px] mx-auto grid lg:grid-cols-[1fr_1fr] gap-16 items-start">
        <div className="relative aspect-video bg-[#1a2e45] rounded-2xl overflow-hidden flex items-center justify-center cursor-pointer group shadow-2xl shadow-[#1a2e45]/20">
          <div className="absolute inset-0 bg-gradient-to-br from-[#1a2e45] to-[#0f1d2e]" />
          <div className="relative w-20 h-20 rounded-full bg-white/10 flex items-center justify-center group-hover:bg-white/20 group-hover:scale-105 transition-all duration-300 ring-2 ring-white/10">
            <svg width="28" height="28" viewBox="0 0 24 24" fill="white" className="ml-1.5"><polygon points="5,3 19,12 5,21" /></svg>
          </div>
          <p className="absolute bottom-5 left-0 right-0 text-center text-white/40 text-[13px]">Video abspielen</p>
        </div>
        <div className="grid sm:grid-cols-2 gap-5">
          {benefits.map(b => (
            <div key={b.title} className="p-6 rounded-2xl bg-white border border-[#1a2e45]/8 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-200">
              <span className="text-2xl mb-3 block">{b.icon}</span>
              <h3 className="font-[family-name:var(--font-display)] text-xl text-[#1a2e45] mb-2">{b.title}</h3>
              <p className="text-[14px] text-[#1a2e45]/60 leading-[1.65]">{b.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function GebaeudeCheck() {
  const steps = [
    { n: "01", title: "Gebäudeaufnahme", text: "Wir erfassen den Ist-Zustand Ihres Gebäudes vor Ort." },
    { n: "02", title: "Energetische Bewertung", text: "Berechnung des aktuellen Energieverbrauchs nach DIN 18599." },
    { n: "03", title: "Maßnahmenplanung", text: "Individuelle Sanierungsschritte mit Kosten-Nutzen-Analyse." },
    { n: "04", title: "Fördermittelcheck", text: "Prüfung aller verfügbaren Förderprogramme für Ihr Vorhaben." },
    { n: "05", title: "Sanierungsfahrplan", text: "Ihr persönlicher iSFP mit klarer Reihenfolge und Zeitplan." },
  ];
  return (
    <section id="prozess" className="py-24 sm:py-32 lg:py-40 px-6 sm:px-10 bg-[#1a2e45]">
      <div className="max-w-[1120px] mx-auto grid lg:grid-cols-2 gap-16 items-center">
        <div className="relative max-w-[420px] mx-auto lg:mx-0">
          <div className="absolute -inset-8 bg-[#e8a838]/5 rounded-3xl blur-2xl" />
          <Image src={`${B}/images/house-cutaway.png`} alt="Gebäude-Querschnitt" width={450} height={500} className="relative w-full h-auto drop-shadow-2xl" />
        </div>
        <div>
          <p className="text-[11px] font-semibold tracking-[2.5px] uppercase text-[#e8a838] mb-5">So funktioniert's</p>
          <h2 className="font-[family-name:var(--font-display)] text-[clamp(28px,4vw,46px)] leading-[1.1] text-white mb-12">
            Ihr Gebäude-Check in 5&nbsp;Schritten
          </h2>
          <div className="space-y-8">
            {steps.map(s => (
              <div key={s.n} className="flex gap-5 items-start">
                <span className="text-[#e8a838] font-bold text-[15px] mt-0.5 shrink-0 w-8 h-8 rounded-full bg-[#e8a838]/10 flex items-center justify-center">{s.n}</span>
                <div>
                  <h3 className="text-white font-semibold text-[16px] mb-1">{s.title}</h3>
                  <p className="text-white/50 text-[14px] leading-[1.6]">{s.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Massnahmen() {
  const cards = [
    { title: "Dachdämmung & Geschossdecke", desc: "Bis zu 30 % weniger Wärmeverlust über das Dach." },
    { title: "Fenstertausch", desc: "Moderne Verglasung für besseren Schall- und Wärmeschutz." },
    { title: "Fassadendämmung & Kellerdecke", desc: "Die Gebäudehülle ganzheitlich optimieren." },
    { title: "Heizungstausch", desc: "Wärmepumpe, Pellets oder Hybrid — wir finden die beste Lösung." },
    { title: "Energieberatung & iSFP", desc: "Ihr individueller Sanierungsfahrplan als Grundlage." },
    { title: "Komplettsanierung", desc: "Alle Maßnahmen in einem koordinierten Ablauf." },
  ];
  return (
    <section id="leistungen" className="py-24 sm:py-32 lg:py-40 px-6 sm:px-10">
      <div className="max-w-[1120px] mx-auto">
        <p className="text-[11px] font-semibold tracking-[2.5px] uppercase text-[#e8a838] mb-5">Leistungen</p>
        <h2 className="font-[family-name:var(--font-display)] text-[clamp(28px,4vw,46px)] leading-[1.1] text-[#1a2e45] mb-14">
          Maßnahmen, die Ihr Gebäude braucht
        </h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {cards.map(c => (
            <div key={c.title} className="group relative rounded-2xl bg-[#1a2e45] p-8 min-h-[240px] flex flex-col justify-end overflow-hidden cursor-pointer hover:-translate-y-1 transition-all duration-300 shadow-lg shadow-[#1a2e45]/15">
              <div className="absolute top-0 right-0 w-32 h-32 bg-[#e8a838]/5 rounded-full -translate-y-1/2 translate-x-1/2" />
              <div className="absolute bottom-0 left-0 w-20 h-20 bg-white/[0.03] rounded-full translate-y-1/2 -translate-x-1/2" />
              <h3 className="relative font-[family-name:var(--font-display)] text-[22px] text-white mb-2.5 leading-tight">{c.title}</h3>
              <p className="relative text-white/50 text-[14px] leading-[1.6] mb-4">{c.desc}</p>
              <span className="relative text-[#e8a838] text-[13px] font-semibold group-hover:translate-x-1 transition-transform duration-200">
                Mehr erfahren →
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Testimonials() {
  const reviews = [
    { text: "Herr Sell hat uns von Anfang an super beraten. Die Förderanträge liefen reibungslos und wir haben deutlich mehr bekommen als erwartet.", name: "Familie Petersen", loc: "Preetz" },
    { text: "Endlich jemand, der sich wirklich auskennt! Die Baubegleitung war professionell und wir fühlten uns immer gut informiert.", name: "Thomas M.", loc: "Pforzheim" },
    { text: "Kompetent, zuverlässig und immer erreichbar. So stellt man sich eine Energieberatung vor.", name: "Andrea K.", loc: "Kiel" },
  ];
  return (
    <section className="py-24 sm:py-32 lg:py-40 px-6 sm:px-10 bg-[#f0ede8]">
      <div className="max-w-[1120px] mx-auto">
        <p className="text-[11px] font-semibold tracking-[2.5px] uppercase text-[#e8a838] mb-5">Kundenstimmen</p>
        <h2 className="font-[family-name:var(--font-display)] text-[clamp(28px,4vw,46px)] leading-[1.1] text-[#1a2e45] mb-14">
          Was unsere Kunden sagen
        </h2>
        <div className="grid sm:grid-cols-2 gap-6 mb-10">
          {["Ehepaar Müller, Preetz", "Jens R., Pforzheim"].map(name => (
            <div key={name} className="group cursor-pointer">
              <div className="relative aspect-video rounded-2xl overflow-hidden bg-gradient-to-br from-[#1a2e45] to-[#0f1d2e] flex items-center justify-center shadow-xl">
                <div className="w-16 h-16 rounded-full bg-white/10 flex items-center justify-center group-hover:bg-[#e8a838]/80 group-hover:scale-110 transition-all duration-300">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="white" className="ml-1"><polygon points="5,3 19,12 5,21" /></svg>
                </div>
              </div>
              <p className="text-[13px] text-[#1a2e45]/50 mt-3 font-medium">{name}</p>
            </div>
          ))}
        </div>
        <div className="grid sm:grid-cols-3 gap-5">
          {reviews.map(r => (
            <div key={r.name} className="bg-white rounded-2xl p-7 shadow-sm border border-[#1a2e45]/5">
              <div className="flex items-center gap-3 mb-5">
                <span className="text-[#e8a838] text-sm tracking-wider">★★★★★</span>
                <svg className="ml-auto" width="20" height="20" viewBox="0 0 48 48"><path fill="#4285F4" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"/><path fill="#34A853" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"/><path fill="#FBBC05" d="M10.53 28.59A14.5 14.5 0 019.5 24c0-1.59.28-3.14.76-4.59l-7.98-6.19A23.998 23.998 0 000 24c0 3.77.9 7.35 2.56 10.59l7.97-6z"/><path fill="#EA4335" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6C6.51 42.62 14.62 48 24 48z"/></svg>
              </div>
              <p className="text-[14px] text-[#1a2e45]/75 leading-[1.7] mb-5">„{r.text}"</p>
              <div>
                <p className="text-[14px] font-semibold text-[#1a2e45]">{r.name}</p>
                <p className="text-[12px] text-[#1a2e45]/40">{r.loc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function FAQ() {
  const faqs = [
    { q: "Was kostet eine Energieberatung?", a: "Die Kosten hängen vom Gebäudetyp ab. Für Ein- und Zweifamilienhäuser werden bis zu 80 % der Beratungskosten durch die BAFA gefördert — Ihr Eigenanteil liegt oft unter 400 €." },
    { q: "Wie lange dauert ein Sanierungsfahrplan?", a: "In der Regel 4–6 Wochen von der Erstbegehung bis zum fertigen iSFP." },
    { q: "Welche Förderungen gibt es?", a: "KfW-Kredite, BAFA-Zuschüsse und steuerliche Absetzbarkeit. Wir prüfen alle Programme und kombinieren sie optimal für Ihr Vorhaben." },
    { q: "Muss ich alles auf einmal sanieren?", a: "Nein. Der iSFP zeigt eine sinnvolle Reihenfolge, die Sie Schritt für Schritt umsetzen können — mit einem Bonus von 5 % auf die Förderung." },
    { q: "Was ist ein individueller Sanierungsfahrplan (iSFP)?", a: "Ein iSFP ist ein Dokument, das den energetischen Zustand Ihres Gebäudes analysiert und einen Maßnahmenplan mit Kosten, Einsparungen und Fördermöglichkeiten enthält." },
    { q: "Betreuen Sie auch die Umsetzung?", a: "Ja. Über unsere Baubegleitung koordinieren wir die Fachbetriebe, prüfen die Ausführung und sichern Ihnen den Förderbonus." },
  ];
  const [open, setOpen] = useState(0);
  return (
    <section id="faq" className="py-24 sm:py-32 lg:py-40 px-6 sm:px-10">
      <div className="max-w-[720px] mx-auto">
        <p className="text-[11px] font-semibold tracking-[2.5px] uppercase text-[#e8a838] mb-5 text-center">Schon gewusst?</p>
        <h2 className="font-[family-name:var(--font-display)] text-[clamp(28px,4vw,46px)] leading-[1.1] text-[#1a2e45] mb-14 text-center">
          Häufig gestellte Fragen
        </h2>
        <div className="space-y-3">
          {faqs.map((f, i) => (
            <div key={i} className="rounded-2xl overflow-hidden bg-white border border-[#1a2e45]/6 shadow-sm">
              <button
                className="w-full text-left px-7 py-5 flex justify-between items-center gap-6 cursor-pointer"
                onClick={() => setOpen(open === i ? -1 : i)}
              >
                <span className="font-semibold text-[15px] text-[#1a2e45]">{f.q}</span>
                <span className={`shrink-0 w-7 h-7 rounded-full flex items-center justify-center text-sm transition-all duration-200 ${open === i ? "bg-[#e8a838] text-[#1a2e45] rotate-45" : "bg-[#1a2e45]/5 text-[#1a2e45]/40"}`}>+</span>
              </button>
              <div className={`grid transition-all duration-300 ${open === i ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
                <div className="overflow-hidden">
                  <div className="px-7 pb-6 text-[14px] text-[#1a2e45]/60 leading-[1.7]">{f.a}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function About() {
  const team = [
    { name: "Kevin Sell", role: "Geschäftsführung", img: `${B}/images/team/kevin.png` },
    { name: "Jan-Malte Gräfendorf", role: "Regionalleiter Nord", img: `${B}/images/team/janmalte.png` },
    { name: "Marouen Ben Salem", role: "Gebietsleiter Nord", img: `${B}/images/team/marouen.png` },
    { name: "Philipp Schneider", role: "Bauphysiker", img: `${B}/images/team/philipp.png` },
    { name: "William Priester", role: "Förderanträge", img: `${B}/images/team/william.png` },
    { name: "Valeria Müller Tofiño", role: "Planung", img: `${B}/images/team/valeria.png` },
  ];
  return (
    <section id="team" className="py-24 sm:py-32 lg:py-40 px-6 sm:px-10 bg-[#f0ede8]">
      <div className="max-w-[1120px] mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-center mb-24">
          <div className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl shadow-[#1a2e45]/15">
            <Image src={`${B}/images/kevin-baustelle.jpg`} alt="Kevin Sell auf der Baustelle" fill className="object-cover" />
          </div>
          <div>
            <p className="text-[11px] font-semibold tracking-[2.5px] uppercase text-[#e8a838] mb-5">Über uns</p>
            <h2 className="font-[family-name:var(--font-display)] text-[clamp(28px,4vw,42px)] leading-[1.1] text-[#1a2e45] mb-7">
              Weil ich früher auf der anderen Seite stand.
            </h2>
            <p className="text-[16px] text-[#1a2e45]/65 leading-[1.75] mb-5">
              Als gelernter Dachdecker weiß ich, wie Baustellen wirklich laufen.
              ArchiSell verbindet Handwerkserfahrung mit Ingenieurwissen — damit
              Ihre Sanierung nicht nur auf dem Papier funktioniert.
            </p>
            <p className="text-[14px] text-[#1a2e45]/40 font-medium">— Kevin Sell, Geschäftsführer</p>
          </div>
        </div>
        <div className="grid grid-cols-3 sm:grid-cols-6 gap-8 mb-20">
          {team.map(t => (
            <div key={t.name} className="text-center">
              <div className="relative w-[88px] h-[88px] mx-auto rounded-full overflow-hidden mb-3 ring-3 ring-[#1a2e45]/8 ring-offset-2 ring-offset-[#f0ede8]">
                <Image src={t.img} alt={t.name} fill className="object-cover" />
              </div>
              <p className="text-[13px] font-semibold text-[#1a2e45] leading-tight">{t.name}</p>
              <p className="text-[11px] text-[#1a2e45]/40 mt-0.5">{t.role}</p>
            </div>
          ))}
        </div>
        <div className="grid sm:grid-cols-2 gap-6">
          {[
            { src: `${B}/images/standorte/preetz.png`, label: "Standort Preetz" },
            { src: `${B}/images/standorte/pforzheim.png`, label: "Standort Pforzheim" },
          ].map(o => (
            <div key={o.label}>
              <div className="relative aspect-[16/9] rounded-2xl overflow-hidden shadow-lg"><Image src={o.src} alt={o.label} fill className="object-cover" /></div>
              <p className="text-[13px] text-[#1a2e45]/45 mt-3 font-medium">{o.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ZweiWege() {
  return (
    <section id="wege" className="py-24 sm:py-32 lg:py-40 px-6 sm:px-10">
      <div className="max-w-[1120px] mx-auto">
        <p className="text-[11px] font-semibold tracking-[2.5px] uppercase text-[#e8a838] mb-5">Ihr Weg</p>
        <h2 className="font-[family-name:var(--font-display)] text-[clamp(28px,4vw,46px)] leading-[1.1] text-[#1a2e45] mb-14">
          Zwei Wege zum Ziel
        </h2>
        <div className="grid sm:grid-cols-2 gap-6">
          {[
            { badge: "5 % zusätzliche Förderung", title: "Baubegleitung", text: "Wir begleiten Ihre Sanierung fachlich, prüfen die Ausführung und sichern den KfW-Bonus.", cta: "Baubegleitung anfragen" },
            { badge: "Bis zu 10 % sparen", title: "Handwerkerkompass", text: "Sie sanieren selbst? Wir empfehlen geprüfte Fachbetriebe aus der Region und verhandeln Konditionen.", cta: "Handwerker finden" },
          ].map(c => (
            <div key={c.title} className="bg-white rounded-2xl p-9 border border-[#1a2e45]/6 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300 flex flex-col">
              <span className="text-[#e8a838] text-[12px] font-bold tracking-wide uppercase mb-4">{c.badge}</span>
              <h3 className="font-[family-name:var(--font-display)] text-[28px] text-[#1a2e45] mb-4 leading-tight">{c.title}</h3>
              <p className="text-[15px] text-[#1a2e45]/60 leading-[1.7] mb-8 grow">{c.text}</p>
              <a href="#cta" className="bg-[#e8a838] text-[#1a2e45] font-semibold rounded-lg px-6 py-3 text-[14px] hover:bg-[#d4972f] transition-colors self-start shadow-sm">
                {c.cta}
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Sanierungsfahrplan() {
  return (
    <section className="py-24 sm:py-32 lg:py-40 px-6 sm:px-10 bg-[#f0ede8]">
      <div className="max-w-[1120px] mx-auto">
        <div className="text-center mb-14">
          <p className="text-[11px] font-semibold tracking-[2.5px] uppercase text-[#e8a838] mb-5">Vorher / Nachher</p>
          <h2 className="font-[family-name:var(--font-display)] text-[clamp(28px,4vw,46px)] leading-[1.1] text-[#1a2e45]">
            So verändert ein Sanierungsfahrplan Ihr Gebäude
          </h2>
        </div>
        <div className="grid sm:grid-cols-2 gap-6 mb-12">
          <div className="rounded-2xl overflow-hidden shadow-lg">
            <div className="bg-gradient-to-r from-red-700 to-red-600 text-white px-7 py-4 font-semibold text-[15px] text-center">Vorher — Energieklasse F</div>
            <div className="bg-white p-7 space-y-3 text-[14px] text-[#1a2e45]/70 leading-[1.6]">
              <p className="flex items-start gap-3"><span className="text-red-500 mt-0.5">✕</span> Hohe Heizkosten (über 3.500 €/Jahr)</p>
              <p className="flex items-start gap-3"><span className="text-red-500 mt-0.5">✕</span> Alte Ölheizung, Baujahr 1992</p>
              <p className="flex items-start gap-3"><span className="text-red-500 mt-0.5">✕</span> Undichte Fenster, keine Dämmung</p>
              <p className="flex items-start gap-3"><span className="text-red-500 mt-0.5">✕</span> Schimmelrisiko in Ecken und Laibungen</p>
              <p className="flex items-start gap-3"><span className="text-red-500 mt-0.5">✕</span> CO₂-Ausstoß: 8,2 t/Jahr</p>
            </div>
          </div>
          <div className="rounded-2xl overflow-hidden shadow-lg">
            <div className="bg-gradient-to-r from-emerald-600 to-emerald-500 text-white px-7 py-4 font-semibold text-[15px] text-center">Nachher — Energieklasse A</div>
            <div className="bg-white p-7 space-y-3 text-[14px] text-[#1a2e45]/70 leading-[1.6]">
              <p className="flex items-start gap-3"><span className="text-emerald-500 mt-0.5">✓</span> Heizkosten unter 1.200 €/Jahr</p>
              <p className="flex items-start gap-3"><span className="text-emerald-500 mt-0.5">✓</span> Wärmepumpe mit Photovoltaik</p>
              <p className="flex items-start gap-3"><span className="text-emerald-500 mt-0.5">✓</span> 3-fach-Verglasung, Fassadendämmung</p>
              <p className="flex items-start gap-3"><span className="text-emerald-500 mt-0.5">✓</span> Behagliches Raumklima ganzjährig</p>
              <p className="flex items-start gap-3"><span className="text-emerald-500 mt-0.5">✓</span> CO₂-Ausstoß: 1,1 t/Jahr</p>
            </div>
          </div>
        </div>
        <div className="text-center">
          <a href="#cta" className="bg-[#e8a838] text-[#1a2e45] font-semibold rounded-lg px-8 py-3.5 text-[15px] hover:bg-[#d4972f] transition-colors shadow-lg shadow-[#e8a838]/20 inline-block">
            Ihren Fahrplan erstellen lassen →
          </a>
        </div>
      </div>
    </section>
  );
}

function ClosingCTA() {
  return (
    <section id="cta" className="py-24 sm:py-32 lg:py-40 px-6 sm:px-10 bg-[#1a2e45] text-white">
      <div className="max-w-[640px] mx-auto text-center">
        <h2 className="font-[family-name:var(--font-display)] text-[clamp(30px,5vw,52px)] leading-[1.05] mb-7">
          Wenn Sie anrufen, gehe ich ran.
        </h2>
        <p className="text-white/55 text-[17px] leading-[1.7] mb-12">
          Kein Callcenter, kein Kontaktformular. Sie sprechen direkt mit uns.
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          <a href="#" className="bg-[#e8a838] text-[#1a2e45] font-semibold rounded-lg px-8 py-3.5 text-[15px] hover:bg-[#d4972f] transition-colors shadow-lg shadow-[#e8a838]/20">
            Erstgespräch vereinbaren
          </a>
          <a href="#" className="bg-[#25d366] text-white font-semibold rounded-lg px-8 py-3.5 text-[15px] hover:bg-[#1fb855] transition-colors shadow-lg shadow-[#25d366]/20 inline-flex items-center gap-2.5">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
            WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-[#141f2e] text-white/30 text-[11px] text-center py-5">
      © 2024 ArchiSell GmbH — Entwurf / Preview
    </footer>
  );
}

export default function Home() {
  return (
    <>
      <Nav />
      <Hero />
      <VideoBenefits />
      <GebaeudeCheck />
      <Massnahmen />
      <Testimonials />
      <FAQ />
      <About />
      <ZweiWege />
      <Sanierungsfahrplan />
      <ClosingCTA />
      <Footer />
    </>
  );
}
