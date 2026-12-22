import { Metadata } from "next";
import Link from "next/link";
import FaqSection from "@/components/faq-section";

const BASE_URL = "https://ordinacijabozic.si";

/**
 * Landing page for new patients. Copy approved by the clinic on 2026-09-18.
 *
 * It deliberately does not promise availability. Check with the clinic before
 * adding claims about free slots, waiting times, insurance or referrals.
 */

export const metadata: Metadata = {
  title: "Sprejemamo nove paciente – Sežana in Portorož | Ordinacija Božič",
  description:
    "Iščete zobozdravnika, ki sprejema nove paciente? Preverite razpoložljivost v ordinaciji Božič v Štorjah pri Sežani in Portorožu. Pokličite nas ali izpolnite obrazec.",
  alternates: {
    canonical: "/novi-pacienti",
  },
  openGraph: {
    title: "Sprejemamo nove paciente – Sežana in Portorož | Ordinacija Božič",
    description:
      "Iščete zobozdravnika, ki sprejema nove paciente? Preverite razpoložljivost v ordinaciji Božič v Štorjah pri Sežani in Portorožu.",
    url: `${BASE_URL}/novi-pacienti`,
    type: "website",
  },
};

const LOCATIONS = [
  {
    name: "Ordinacija Štorje",
    sub: "Štorje 41A, 6210 Sežana",
    phones: [
      { label: "041 823 515", href: "tel:041823515" },
      { label: "05 7686 001", href: "tel:057686001" },
    ],
    href: "/ordinacija-storje",
    accent: {
      ring: "ring-emerald-400/30",
      chip: "bg-emerald-100 text-emerald-800",
      icon: "text-emerald-700",
      line: "bg-emerald-700",
    },
  },
  {
    name: "Ordinacija Portorož",
    sub: "Zatišje 5, 6320 Portorož",
    phones: [
      { label: "040 771 804", href: "tel:040771804" },
      { label: "05 6744 025", href: "tel:056744025" },
    ],
    href: "/ordinacija-portoroz",
    accent: {
      ring: "ring-sky-400/30",
      chip: "bg-sky-100 text-sky-800",
      icon: "text-sky-700",
      line: "bg-sky-700",
    },
  },
];

const STEPS = [
  {
    n: "1",
    title: "Stopite v stik",
    body: "Pokličite nas v času ordinacijskih ur ali nam pišite preko spletnega obrazca. Povejte, katera lokacija vam bolj ustreza in kakšno obravnavo potrebujete.",
  },
  {
    n: "2",
    title: "Preverimo razpoložljivost",
    body: "Sporočili vam bomo, ali trenutno sprejemamo nove paciente za želeno storitev, in predlagali prvi prosti termin.",
  },
  {
    n: "3",
    title: "Prvi pregled",
    body: "Ob prvem obisku naredimo natančen pregled zob, obzobnih tkiv in celotne ustne votline ter se pogovorimo o vaših željah in možnostih zdravljenja.",
  },
  {
    n: "4",
    title: "Načrt zdravljenja",
    body: "Na podlagi pregleda in diagnostike pripravimo predlog zdravljenja z jasnim opisom postopkov in stroškov, preden se za karkoli odločite.",
  },
];

const FAQ = [
  {
    question: "Ali sprejemate nove paciente?",
    answer:
      "Razpoložljivost se skozi leto spreminja in je odvisna od lokacije ter vrste obravnave. Najhitreje boste izvedeli, če nas pokličete – povedali vam bomo, kakšno je stanje za storitev, ki jo potrebujete.",
  },
  {
    question: "Kaj naj prinesem s seboj na prvi obisk?",
    answer:
      "Osebni dokument. Če imate morebitne prejšnje rentgenske posnetke, izvide ali podatke o zdravilih, ki jih jemljete, jih prosimo prinesite s seboj – pomagajo nam pri celoviti oceni stanja.",
  },
  {
    question: "Ali lahko pridem samo na pregled in mnenje?",
    answer:
      "Seveda. Marsikdo pride najprej na pregled in posvet, da se seznani z možnostmi, preden se odloči za zdravljenje. V tem primeru plačate samo stroške prvega pregleda.",
  },
  {
    question: "Katero lokacijo naj izberem?",
    answer:
      "Ordinacija Štorje je 5 km iz Sežane, ordinacija Portorož pa je tik ob glavni cesti. Obe vodi ista ekipa, zato izberite tisto, ki vam je bližje ali časovno bolj ustreza. Ordinacijski čas se med lokacijama razlikuje.",
  },
  {
    question: "Ali obravnavate tudi otroke?",
    answer:
      "Pri ortodontskih obravnavah delamo z otroki, najstniki in odraslimi – prvi ortodontski pregled je smiseln že v času mlečnega ali mešanega zobovja. Za ostale storitve se, prosimo, pozanimajte ob naročanju.",
  },
];

export default function NewPatientsPage() {
  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-primary/10 via-primary/5 to-base-100">
        <div className="absolute -top-16 -right-16 w-56 h-56 bg-primary/20 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-20 -left-12 w-48 h-48 bg-secondary/20 rounded-full blur-3xl pointer-events-none" />

        <div className="container mx-auto px-4 py-14 lg:py-20 relative">
          <div className="max-w-3xl mx-auto text-center">
            <span className="text-[11px] lg:text-xs uppercase tracking-[0.2em] text-primary/80 font-semibold">
              Novi pacienti
            </span>
            <h1 className="text-3xl lg:text-5xl font-serif font-bold text-gray-800 mt-2 mb-4 leading-tight">
              Sprejemamo nove paciente
            </h1>
            <div className="w-12 h-0.5 bg-primary mx-auto mb-6" />
            <p className="text-lg text-gray-600 leading-relaxed">
              Iščete zobozdravnika na Krasu ali na Obali? V specialistični
              zobozdravstveni ordinaciji Božič v Štorjah pri Sežani in v
              Portorožu preverimo razpoložljivost za vašo obravnavo in vam
              predlagamo prvi prosti termin.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center mt-8">
              <Link
                href="/kontaktiraj-nas"
                className="btn btn-primary btn-lg text-white gap-2 shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition-all duration-300"
              >
                Pišite nam
                <svg
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M14 5l7 7m0 0l-7 7m7-7H3"
                  />
                </svg>
              </Link>
              <a
                href="tel:041823515"
                className="btn btn-outline btn-primary btn-lg gap-2"
              >
                <svg
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                  />
                </svg>
                041 823 515
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Locations */}
      <section className="container mx-auto px-4 py-12 lg:py-16">
        <h2 className="text-2xl lg:text-3xl font-serif font-bold text-gray-800 text-center mb-2">
          Dve lokaciji, ista ekipa
        </h2>
        <p className="text-center text-gray-600 mb-10 max-w-2xl mx-auto">
          Izberite tisto, ki vam je bližje. Ordinacijski čas se med lokacijama
          razlikuje.
        </p>

        <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {LOCATIONS.map((loc) => (
            <div
              key={loc.href}
              className={`bg-white rounded-2xl border border-gray-100 ring-1 ${loc.accent.ring} shadow-md p-6 lg:p-8`}
            >
              <div className="flex items-start gap-3 mb-4">
                <div className="w-10 h-10 shrink-0 rounded-xl bg-gray-50 flex items-center justify-center">
                  <svg
                    className={`w-5 h-5 ${loc.accent.icon}`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                    />
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                    />
                  </svg>
                </div>
                <div>
                  <h3 className="text-xl font-serif font-bold text-gray-800 leading-tight">
                    {loc.name}
                  </h3>
                  <p className="text-sm text-gray-500 mt-0.5">{loc.sub}</p>
                </div>
              </div>

              <div className={`w-8 h-0.5 ${loc.accent.line} mb-4`} />

              <div className="flex flex-wrap gap-2 mb-5">
                {loc.phones.map((p) => (
                  <a
                    key={p.href}
                    href={p.href}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm font-medium ${loc.accent.chip} hover:opacity-80 transition-opacity`}
                  >
                    <svg
                      className="w-3.5 h-3.5"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                      aria-hidden="true"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                      />
                    </svg>
                    {p.label}
                  </a>
                ))}
              </div>

              <Link
                href={loc.href}
                className="inline-flex items-center gap-2 text-primary font-semibold text-sm hover:gap-3 transition-all duration-300"
              >
                Ordinacijski čas in lokacija
                <svg
                  className="w-4 h-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M14 5l7 7m0 0l-7 7m7-7H3"
                  />
                </svg>
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section className="bg-gradient-to-b from-base-100 to-primary/5 py-12 lg:py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-2xl lg:text-3xl font-serif font-bold text-gray-800 text-center mb-2">
            Kako poteka naročanje
          </h2>
          <div className="w-12 h-0.5 bg-primary mx-auto mb-10" />

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 max-w-5xl mx-auto">
            {STEPS.map((s) => (
              <div
                key={s.n}
                className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100"
              >
                <div className="w-9 h-9 rounded-full bg-primary/10 text-primary font-bold flex items-center justify-center mb-3">
                  {s.n}
                </div>
                <h3 className="font-serif font-bold text-gray-800 mb-1.5">
                  {s.title}
                </h3>
                <p className="text-sm text-gray-600 leading-relaxed">{s.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ — reuses the shared component, so this page also emits FAQPage schema */}
      <FaqSection items={FAQ} heading="Pogosta vprašanja novih pacientov" />

      {/* Closing CTA */}
      <section className="bg-gradient-to-r from-primary to-primary/90 py-12 lg:py-16">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-2xl lg:text-3xl font-serif font-bold text-white mb-3">
            Naredimo prvi korak skupaj
          </h2>
          <p className="text-white/90 max-w-2xl mx-auto mb-8">
            Pokličite nas ali nam pišite – povedali vam bomo, kakšna je
            trenutna razpoložljivost, in predlagali termin, ki vam ustreza.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link
              href="/kontaktiraj-nas"
              className="btn btn-lg bg-white text-primary border-white hover:bg-gray-50 hover:border-gray-50 shadow-lg"
            >
              Izpolnite obrazec
            </Link>
            <a
              href="tel:041823515"
              className="btn btn-lg btn-outline border-2 border-white text-white hover:bg-white hover:text-primary hover:border-white"
            >
              Pokličite nas
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
