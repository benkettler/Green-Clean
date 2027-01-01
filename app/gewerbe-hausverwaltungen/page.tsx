import type { Metadata } from 'next'
import { CheckCircle, Check, Phone, Star, Sprout, Scissors, Flower2, Leaf, Snowflake, CalendarCheck, Building2, Factory, Store, HeartHandshake, User, ClipboardCheck, ShieldCheck, FileText, MapPin, ChevronDown } from 'lucide-react'
import Button from '@/components/ui/Button'
import GewerbeAnfrageForm from '@/components/sections/GewerbeAnfrageForm'
import { SITE } from '@/lib/constants'

const FAQS = [
  {
    q: 'Wie erfolgt die Abrechnung der Pflegeleistungen?',
    a: 'Je nach Objekt und Leistungsumfang erfolgt die Abrechnung auf Grundlage individuell vereinbarter Festpreise, regelmäßiger Pflegepauschalen oder nach tatsächlichem Aufwand.',
  },
  {
    q: 'Können mehrere Liegenschaften gleichzeitig betreut werden?',
    a: 'Ja. Die Betreuung mehrerer Liegenschaften innerhalb unseres Einsatzgebietes ist nach individueller Abstimmung möglich.',
  },
  {
    q: 'Arbeiten Sie auf Grundlage bestehender Leistungsverzeichnisse?',
    a: 'Ja. Gerne erstellen wir ein Angebot auf Grundlage Ihres bestehenden Leistungsverzeichnisses oder erarbeiten gemeinsam mit Ihnen einen individuellen Leistungsumfang.',
  },
  {
    q: 'Werden die durchgeführten Pflegearbeiten dokumentiert?',
    a: 'Auf Wunsch dokumentieren wir die durchgeführten Arbeiten, um eine transparente und nachvollziehbare Leistungserbringung sicherzustellen.',
  },
  {
    q: 'Können zusätzliche Pflegearbeiten kurzfristig beauftragt werden?',
    a: 'Zusätzliche Leistungen außerhalb des vereinbarten Pflegeumfangs können nach individueller Abstimmung und verfügbarer Kapazität beauftragt werden.',
  },
  {
    q: 'Übernehmen Sie auch einmalige Pflegeaufträge?',
    a: 'Neben langfristigen Pflegeverträgen übernehmen wir auch einmalige und saisonale Pflegearbeiten für gewerbliche und verwaltete Immobilien.',
  },
  {
    q: 'Können bestehende Pflegepläne übernommen werden?',
    a: 'Bestehende Pflegepläne und vereinbarte Pflegeintervalle können als Grundlage für die Zusammenarbeit übernommen und bei Bedarf gemeinsam optimiert werden.',
  },
  {
    q: 'Können Pflegeleistungen während der Vertragslaufzeit angepasst werden?',
    a: 'Der vereinbarte Leistungsumfang kann bei verändertem Pflegebedarf oder zusätzlichen Anforderungen nach gemeinsamer Abstimmung angepasst werden.',
  },
  {
    q: 'Verfügen Sie über eine Betriebshaftpflichtversicherung?',
    a: 'Ja. Ein entsprechender Versicherungsnachweis kann Auftraggebern auf Anfrage zur Verfügung gestellt werden.',
  },
]

const ZIELGRUPPEN = [
  {
    icon: Building2,
    title: 'Hausverwaltungen & WEG',
    text: 'Regelmäßige Pflege von Grün- und Außenflächen an Mehrfamilienhäusern, Wohnanlagen und gemeinschaftlich genutzten Grundstücken.',
  },
  {
    icon: Factory,
    title: 'Gewerbe & Industrie',
    text: 'Professionelle Außenanlagenpflege für Bürogebäude, Produktionsstandorte, Gewerbeparks und Logistikimmobilien.',
  },
  {
    icon: Store,
    title: 'Einzelhandel',
    text: 'Pflege der Außenflächen von Supermärkten, Einkaufszentren und weiteren Einzelhandelsstandorten.',
  },
  {
    icon: HeartHandshake,
    title: 'Soziale Einrichtungen',
    text: 'Zuverlässige Grünflächenpflege für Seniorenheime, Pflegeeinrichtungen und weitere soziale Einrichtungen.',
  },
]

const VORTEILE = [
  'Individuell abgestimmter Leistungsumfang',
  'Bedarfsgerechte Pflegeintervalle',
  'Planbare Kosten über das gesamte Jahr',
  'Keine wiederholte Beauftragung einzelner Arbeiten',
  'Fester Ansprechpartner für Ihre Objekte',
  'Optional kombinierbar mit unserem Winterdienst',
]

const WARUM = [
  { icon: User, title: 'Fester Ansprechpartner', text: 'Persönliche Betreuung und kurze Kommunikationswege für Ihre Immobilien.' },
  { icon: CalendarCheck, title: 'Zuverlässige Ausführung', text: 'Strukturierte Einsatzplanung und individuell vereinbarte Pflegeintervalle.' },
  { icon: ClipboardCheck, title: 'Leistungsdokumentation', text: 'Nachvollziehbare Dokumentation der durchgeführten Arbeiten nach Vereinbarung.' },
  { icon: ShieldCheck, title: 'Versicherungsschutz', text: 'Betriebshaftpflichtversicherung für unsere ausgeführten Tätigkeiten.' },
  { icon: FileText, title: 'Transparente Angebote', text: 'Klar definierte Leistungen und nachvollziehbare Kosten.' },
  { icon: MapPin, title: 'Regionaler Dienstleister', text: 'Persönliche Betreuung und kurze Anfahrtswege in unserem regionalen Einsatzgebiet.' },
]

const LEISTUNGEN = [
  {
    icon: Sprout,
    title: 'Rasen- und Grünflächenpflege',
    bullets: ['Regelmäßiges Rasenmähen', 'Rasenkantenpflege', 'Düngung und Vertikutieren', 'Pflege größerer Grünflächen'],
  },
  {
    icon: Scissors,
    title: 'Hecken- und Gehölzpflege',
    bullets: ['Hecken- und Strauchschnitt', 'Saisonale Rückschnittarbeiten', 'Bodendeckerpflege', 'Entfernung von Wildwuchs'],
  },
  {
    icon: Flower2,
    title: 'Beet- und Anlagenpflege',
    bullets: ['Unkrautentfernung', 'Pflege von Pflanzflächen', 'Erneuerung von Rindenmulch', 'Neu- und Ersatzbepflanzungen'],
  },
  {
    icon: Leaf,
    title: 'Reinigung von Außenanlagen',
    bullets: ['Laubentfernung', 'Reinigung von Wegen und Hofflächen', 'Hochdruckreinigung', 'Saisonale Reinigungsarbeiten'],
  },
  {
    icon: Snowflake,
    title: 'Winterdienst',
    bullets: ['Schneeräumung', 'Streudienst', 'Individuelle Einsatzplanung', 'Einsatzdokumentation'],
  },
  {
    icon: CalendarCheck,
    title: 'Ganzjährige Objektpflege',
    bullets: ['Individuelle Pflegekonzepte', 'Regelmäßige Pflegeintervalle', 'Jahrespflegeverträge', 'Planbare Pflegekosten'],
  },
]

export const metadata: Metadata = {
  title: 'Gartenpflege für Gewerbe & Hausverwaltungen Mainz',
  description:
    'Professionelle Grünflächenpflege, Außenanlagenpflege und Winterdienst für Gewerbe und Hausverwaltungen in Mainz und Rheinhessen. Jetzt Angebot anfragen.',
  keywords: [
    'Gartenpflege Gewerbe Mainz',
    'Außenanlagenpflege Hausverwaltung',
    'Grünflächenpflege Gewerbeimmobilien',
    'Hausverwaltung Gartenpflege Rheinhessen',
    'Jahrespflegevertrag Außenanlagen',
  ],
  alternates: { canonical: 'https://www.greenundclean.com/gewerbe-hausverwaltungen/' },
  openGraph: {
    title: 'Gartenpflege für Gewerbe & Hausverwaltungen | Green & Clean',
    description:
      'Professionelle Grünflächenpflege, Außenanlagenpflege und Winterdienst für Gewerbe und Hausverwaltungen in Mainz und Rheinhessen. Jetzt Angebot anfragen.',
    url: '/gewerbe-hausverwaltungen',
    images: [{ url: '/images/gartenpflege.webp', width: 1200, height: 800, alt: 'Gartenpflege für Gewerbe und Hausverwaltungen – Green & Clean' }],
  },
}

const serviceSchema = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  name: 'Gartenpflege für Gewerbe und Hausverwaltungen',
  provider: { '@type': 'LocalBusiness', name: 'Green & Clean', url: 'https://www.greenundclean.com' },
  areaServed: [
    { '@type': 'City', name: 'Mainz' },
    { '@type': 'City', name: 'Alzey' },
    { '@type': 'City', name: 'Bad Kreuznach' },
    { '@type': 'City', name: 'Nieder-Olm' },
    { '@type': 'City', name: 'Ingelheim' },
  ],
  description: 'Professionelle Grünflächen- und Außenanlagenpflege für Wohnanlagen, Gewerbe- und Industrieimmobilien in Mainz und Rheinhessen.',
  url: 'https://www.greenundclean.com/gewerbe-hausverwaltungen',
}

export default function GewerbeHausverwaltungenPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />

      {/* Hero */}
      <section className="bg-green-50 py-8 sm:py-14">
        <div className="container-max px-4 sm:px-6 lg:px-8 max-w-2xl sm:text-center sm:mx-auto">
          <h1 className="text-h1 font-heading font-bold text-charcoal mb-3">
            Grünflächenpflege für Gewerbe und Hausverwaltungen
          </h1>
          <p className="text-body text-muted mb-3">
            Green & Clean ist Ihr regionaler Partner für professionelle Grünflächenpflege, Außenanlagenpflege und zuverlässigen Winterdienst in Mainz und Rheinhessen.
          </p>
          <p className="text-body text-muted mb-5">
            Wir betreuen Wohnanlagen, Gewerbe- und Industrieimmobilien mit individuell abgestimmten Pflegekonzepten, regelmäßig, saisonal oder ganzjährig.
          </p>
          <ul className="flex flex-col gap-2 mb-6 sm:items-center" role="list">
            <li className="flex items-center gap-3">
              <CheckCircle size={20} className="text-green-600 shrink-0" aria-hidden="true" />
              <span className="text-charcoal">Individuelle Jahrespflegeverträge</span>
            </li>
            <li className="flex items-center gap-3">
              <CheckCircle size={20} className="text-green-600 shrink-0" aria-hidden="true" />
              <span className="text-charcoal">Feste Ansprechpartner und planbare Kosten</span>
            </li>
            <li className="flex items-center gap-3">
              <CheckCircle size={20} className="text-green-600 shrink-0" aria-hidden="true" />
              <span className="text-charcoal">Ganzjährige Außenanlagenpflege aus einer Hand</span>
            </li>
          </ul>
          <a href="#anfrage">
            <Button variant="primary" size="lg" className="w-full">
              Kostenloses Angebot anfordern
            </Button>
          </a>
          <a
            href={`tel:${SITE.phone.replace(/\s/g, '')}`}
            className="mt-4 inline-flex items-center justify-center gap-2 text-green-700 font-semibold hover:text-green-800 transition-colors duration-200"
          >
            <Phone size={18} aria-hidden="true" />
            {SITE.phone}
          </a>
          <div className="mt-4 flex items-center justify-center gap-2">
            <div className="flex gap-0.5" aria-hidden="true">
              {[1, 2, 3, 4, 5].map((i) => (
                <Star key={i} size={14} className="fill-amber-400 text-amber-400" />
              ))}
            </div>
            <span className="text-sm text-muted">5,0 von 5 · 17 Google-Bewertungen</span>
          </div>
        </div>
      </section>

      {/* Leistungsübersicht */}
      <section id="leistungen" className="section-padding bg-white scroll-mt-20">
        <div className="container-max max-w-2xl lg:max-w-5xl">
          <h2 className="text-2xl font-bold text-charcoal mb-3 text-center">
            Professionelle Grünflächen- und Außenanlagenpflege
          </h2>
          <p className="text-muted leading-relaxed mb-10 text-center max-w-2xl mx-auto">
            Wir übernehmen die regelmäßige und saisonale Pflege gewerblicher und verwalteter Grundstücke. Unsere Leistungen werden individuell auf Ihre Immobilie, die vorhandenen Außenflächen und den gewünschten Pflegeumfang abgestimmt.
          </p>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mb-10">
            {LEISTUNGEN.map(({ icon: Icon, title, bullets }) => (
              <div
                key={title}
                className="bg-green-800 rounded-2xl p-5 sm:p-6 flex flex-col gap-3"
              >
                <Icon size={26} className="text-green-300" aria-hidden="true" />
                <h3 className="font-semibold text-white text-base sm:text-lg leading-tight">{title}</h3>
                <ul className="flex flex-col gap-1.5" role="list">
                  {bullets.map((bullet) => (
                    <li key={bullet} className="flex items-start gap-2 text-green-200 text-sm leading-snug">
                      <Check size={14} className="text-green-400 shrink-0 mt-0.5" aria-hidden="true" />
                      {bullet}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <a href="#anfrage" className="block max-w-md mx-auto">
            <Button variant="primary" size="lg" className="w-full">
              Kostenloses Angebot anfordern
            </Button>
          </a>
        </div>
      </section>

      {/* Zielgruppen */}
      <section className="section-padding bg-green-50">
        <div className="container-max max-w-2xl lg:max-w-5xl">
          <h2 className="text-2xl font-bold text-charcoal mb-3 text-center">
            Ihr Partner für gewerbliche und verwaltete Immobilien
          </h2>
          <p className="text-muted leading-relaxed mb-10 text-center max-w-2xl mx-auto">
            Wir bieten professionelle Außenanlagenpflege für unterschiedliche Immobilienarten und entwickeln individuelle Pflegekonzepte entsprechend den Anforderungen Ihres Objekts.
          </p>
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-4">
            {ZIELGRUPPEN.map(({ icon: Icon, title, text }) => (
              <div
                key={title}
                className="bg-white rounded-2xl p-6 flex flex-col items-center text-center gap-3 shadow-sm"
              >
                <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center">
                  <Icon size={22} className="text-green-700" aria-hidden="true" />
                </div>
                <h3 className="font-semibold text-charcoal">{title}</h3>
                <p className="text-sm text-muted leading-relaxed">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Jahrespflegeverträge */}
      <section id="jahrespflege" className="section-padding bg-green-800 scroll-mt-20">
        <div className="container-max max-w-5xl">
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            <div>
              <h2 className="text-2xl font-bold text-white mb-4">
                Ganzjährige Außenanlagenpflege mit individuellen Jahrespflegeverträgen
              </h2>
              <p className="text-green-100 leading-relaxed mb-4">
                Eine dauerhaft gepflegte Außenanlage erfordert regelmäßige und saisonal abgestimmte Pflegearbeiten. Mit unseren individuellen Jahrespflegeverträgen übernehmen wir die kontinuierliche Betreuung Ihrer Immobilien entsprechend einem gemeinsam vereinbarten Leistungs- und Pflegeplan.
              </p>
              <p className="text-green-100 leading-relaxed">
                Hausverwaltungen und Gewerbebetriebe profitieren dadurch von planbaren Kosten, festen Ansprechpartnern und einem reduzierten organisatorischen Aufwand.
              </p>
            </div>
            <div className="bg-white rounded-2xl p-6 sm:p-8">
              <h3 className="font-semibold text-charcoal text-lg mb-4">
                Ihre Vorteile auf einen Blick
              </h3>
              <ul className="flex flex-col gap-3" role="list">
                {VORTEILE.map((vorteil) => (
                  <li key={vorteil} className="flex items-center gap-3">
                    <CheckCircle size={20} className="text-green-600 shrink-0" aria-hidden="true" />
                    <span className="text-charcoal">{vorteil}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <a href="#anfrage" className="block max-w-md mx-auto mt-10">
            <Button variant="primary" size="lg" className="w-full">
              Kostenloses Angebot anfordern
            </Button>
          </a>
        </div>
      </section>

      {/* Warum Green & Clean */}
      <section id="vorteile" className="section-padding bg-white scroll-mt-20">
        <div className="container-max max-w-2xl lg:max-w-5xl">
          <h2 className="text-2xl font-bold text-charcoal mb-3 text-center">
            Warum Green &amp; Clean?
          </h2>
          <p className="text-muted leading-relaxed mb-10 text-center max-w-2xl mx-auto">
            Wir wissen, worauf es bei der Betreuung gewerblicher und verwalteter Immobilien ankommt. Klare Absprachen, eine zuverlässige Ausführung und eine unkomplizierte Kommunikation bilden die Grundlage unserer Zusammenarbeit.
          </p>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
            {WARUM.map(({ icon: Icon, title, text }) => (
              <div key={title} className="bg-green-50 rounded-2xl p-6 flex flex-col gap-3">
                <div className="w-11 h-11 bg-white rounded-xl flex items-center justify-center shadow-sm">
                  <Icon size={20} className="text-green-700" aria-hidden="true" />
                </div>
                <h3 className="font-semibold text-charcoal">{title}</h3>
                <p className="text-sm text-muted leading-relaxed">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Einsatzgebiet */}
      <section className="section-padding bg-white">
        <div className="container-max max-w-2xl">
          <div className="flex items-center justify-center gap-3 mb-4">
            <MapPin size={22} className="text-green-600 shrink-0" />
            <h2 className="text-xl font-bold text-charcoal">
              Gewerbliche Gartenpflege in Mainz und Rheinhessen
            </h2>
          </div>
          <p className="text-muted leading-relaxed mb-6 text-center">
            Als regionaler Dienstleister für Gartenpflege, Außenanlagenpflege und Winterdienst betreuen wir gewerbliche und verwaltete Immobilien in Mainz, Alzey, Bad Kreuznach, Ingelheim und den umliegenden Gemeinden.
          </p>
          <div className="flex flex-wrap justify-center gap-2 mb-6">
            {['Mainz', 'Alzey', 'Bad Kreuznach', 'Ingelheim', 'Nieder-Olm', 'Wörrstadt', 'Bingen am Rhein', 'Rheinhessen'].map((city) => (
              <span
                key={city}
                className="inline-flex items-center gap-1.5 bg-green-50 border border-green-200 text-green-800 text-sm font-medium px-4 py-2 rounded-full"
              >
                <Check size={14} className="text-green-600 shrink-0" aria-hidden="true" />
                {city}
              </span>
            ))}
          </div>
          <p className="text-muted leading-relaxed text-center">
            Ihr Objekt befindet sich außerhalb unseres regulären Einsatzgebietes? Sprechen Sie uns gerne an.
          </p>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="section-padding bg-white pt-0 scroll-mt-20">
        <div className="container-max">
          <h2 className="text-2xl font-bold text-charcoal mb-6 text-center">
            Häufige Fragen zur Gartenpflege für Gewerbe und Hausverwaltungen
          </h2>
          <div className="flex flex-col gap-3 max-w-2xl mx-auto">
            {FAQS.map(({ q, a }) => (
              <details key={q} className="group bg-green-800 rounded-2xl px-5 py-4">
                <summary className="flex items-center justify-between gap-4 cursor-pointer list-none font-semibold text-white">
                  {q}
                  <ChevronDown size={20} className="text-green-300 shrink-0 transition-transform duration-200 group-open:rotate-180" aria-hidden="true" />
                </summary>
                <p className="text-green-200 text-sm leading-relaxed mt-3">{a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <GewerbeAnfrageForm />
    </>
  )
}
