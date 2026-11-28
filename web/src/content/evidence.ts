import type { EvidenceStatus, LocalizedText } from "../model/types";

export type EvidenceFormat = "millionEur" | "billionEur" | "percent" | "integer";

export type EvidenceEntry = {
  id: string;
  label: LocalizedText;
  shortLabel: LocalizedText;
  value: number;
  format: EvidenceFormat;
  qualifier?: LocalizedText;
  qualifierPosition?: "prefix" | "suffix";
  status: EvidenceStatus;
  dataYear: LocalizedText;
  priceYear?: LocalizedText;
  published: string;
  scope: LocalizedText;
  source: { organisation: string; title: string; url: string };
  formula?: LocalizedText;
  uncertainty: LocalizedText;
};

const sprintiSource = {
  organisation: "Region Hannover",
  title: "Region Hannover plant Verlängerung des sprinti bis Ende 2027",
  url: "https://www.hannover.de/Leben-in-der-Region-Hannover/Mobilit%C3%A4t/Bus-Bahn/Aktuelle-Meldungen-aus-dem-Bereich-%C3%96PNV/Region-Hannover-plant-Verl%C3%A4ngerung-des-%E2%80%9Esprinti%E2%80%9C-bis-Ende-2027",
};

const difuSource = {
  organisation: "Difu / Zukunft nachhaltige Mobilität",
  title: "On-Demand besser ans Ziel — Praxistest für die ÖPNV-Integration",
  url: "https://www.zukunft-nachhaltige-mobilitaet.de/wp-content/uploads/2024/12/On-Demand-besser-ans-Ziel-Praxistest-fuer-die-OePNV-Integration-von-On-Demand-Verkehren.pdf",
};

const destatisSource = {
  organisation: "Statistisches Bundesamt (Destatis)",
  title: "Öffentliches Finanzierungsdefizit im Jahr 2025 bei 127,3 Milliarden Euro, Pressemitteilung Nr. 117",
  url: "https://www.destatis.de/DE/Presse/Pressemitteilungen/2026/04/PD26_117_711.html",
};

export const evidenceEntries: EvidenceEntry[] = [
  {
    id: "sprinti-gross",
    label: { de: "Geplante durchschnittliche sprinti-Bruttokosten", en: "Planned average sprinti gross costs" },
    shortLabel: { de: "sprinti Bruttokosten", en: "sprinti gross costs" },
    value: 24,
    format: "millionEur",
    qualifier: { de: "pro Jahr", en: "per year" },
    qualifierPosition: "suffix",
    status: "documented",
    dataYear: { de: "2025–2027 (Plan)", en: "2025–2027 (plan)" },
    priceYear: { de: "nicht spezifiziert", en: "not specified" },
    published: "2024-04-23",
    scope: { de: "Zwölf Kommunen, rund 360.000 Menschen im Bediengebiet; geplanter Durchschnitt, kein Ist und keine Wunstorf-Allokation.", en: "Twelve municipalities, about 360,000 people in the service area; planned average, neither outturn nor Wunstorf allocation." },
    source: sprintiSource,
    uncertainty: { de: "Keine Übertragung auf einzelne Kommunen, andere Jahre oder nationale Flotten ohne weitere Betriebsdaten.", en: "Do not transfer to individual municipalities, other years or national fleets without further operating data." },
  },
  {
    id: "sprinti-savings",
    label: { de: "Identifizierte Einsparungen durch wegfallende Verkehre", en: "Identified savings from removed services" },
    shortLabel: { de: "sprinti Einsparungen", en: "sprinti savings" },
    value: 5.5,
    format: "millionEur",
    qualifier: { de: "pro Jahr", en: "per year" },
    qualifierPosition: "suffix",
    status: "documented",
    dataYear: { de: "2025–2027 (Plan)", en: "2025–2027 (plan)" },
    priceYear: { de: "nicht spezifiziert", en: "not specified" },
    published: "2024-04-23",
    scope: { de: "Wegfallende Bus- und Bedarfsverkehre im regionalen Planungsscope; keine gesellschaftliche Bewertung.", en: "Removed bus and demand-responsive services in the regional planning scope; not a societal valuation." },
    source: sprintiSource,
    uncertainty: { de: "Geplante, identifizierte Ausgabenentlastung; tatsächliche Kassenwirkung und Übergangskosten bleiben zu prüfen.", en: "Planned identified expenditure release; realised cash effect and transition costs still require verification." },
  },
  {
    id: "sprinti-residual",
    label: { de: "Verbleibende regionale öffentliche Kosten", en: "Residual regional public costs" },
    shortLabel: { de: "sprinti Restkosten", en: "sprinti residual costs" },
    value: 18.5,
    format: "millionEur",
    qualifier: { de: "pro Jahr", en: "per year" },
    qualifierPosition: "suffix",
    status: "derived",
    dataYear: { de: "2025–2027 (Plan)", en: "2025–2027 (plan)" },
    priceYear: { de: "nicht spezifiziert", en: "not specified" },
    published: "2024-04-23",
    scope: { de: "Arithmetischer Rest im selben regionalen Planungsscope; keine Wunstorf-Nettokosten.", en: "Arithmetic residual in the same regional planning scope; not Wunstorf net costs." },
    source: sprintiSource,
    formula: { de: "24,0 Mio. € − 5,5 Mio. € = 18,5 Mio. € pro Jahr", en: "EUR 24.0m − EUR 5.5m = EUR 18.5m per year" },
    uncertainty: { de: "Fahrgeldeinnahmen sind hier nicht zusätzlich abgezogen. Finanzierung und Investitionen sind nicht enthalten.", en: "Fare receipts are not additionally deducted. Financing and investment are not included." },
  },
  {
    id: "difu-car",
    label: { de: "Selbstberichtete Ersetzung des eigenen Autos", en: "Self-reported replacement of respondents’ own car" },
    shortLabel: { de: "Eigenes Auto ersetzt", en: "Own car replaced" },
    value: 0.29,
    format: "percent",
    status: "documented",
    dataYear: { de: "Frühjahr 2023", en: "Spring 2023" },
    published: "2024-12",
    scope: { de: "Difu-Befragung; 948 Antworten zu ersetzten Verkehrsmitteln im On-Demand-Praxistest.", en: "Difu survey; 948 responses on replaced modes in the on-demand field trial." },
    source: difuSource,
    uncertainty: { de: "Selbstberichtete Alternative, keine gemessene Netto-Pkw-, Verkehrs- oder Emissionsreduktion.", en: "Self-reported alternative, not measured net car, traffic or emissions reduction." },
  },
  {
    id: "difu-no-trip",
    label: { de: "Wege, die ohne Angebot nicht unternommen worden wären", en: "Trips that would not have been made without the service" },
    shortLabel: { de: "Neu ermöglichte Wege", en: "Newly enabled trips" },
    value: 0.28,
    format: "percent",
    status: "documented",
    dataYear: { de: "Frühjahr 2023", en: "Spring 2023" },
    published: "2024-12",
    scope: { de: "Dieselbe Befragungsgruppe: 948 Antworten zu ersetzten Verkehrsmitteln beziehungsweise ausgelassenen Wegen.", en: "Same survey group: 948 responses on replaced modes or trips that would have been forgone." },
    source: difuSource,
    uncertainty: { de: "Neue Mobilität kann Zugang verbessern und zugleich zusätzlichen Verkehr erzeugen; die Bilanz bleibt offen.", en: "New mobility can improve access while generating additional traffic; the net effect remains open." },
  },
  {
    id: "difu-sample",
    label: { de: "Befragungsbasis für ersetzte Verkehrsmittel", en: "Survey base for replaced modes" },
    shortLabel: { de: "Difu-Stichprobe", en: "Difu sample" },
    value: 948,
    format: "integer",
    qualifier: { de: "Antworten", en: "responses" },
    qualifierPosition: "suffix",
    status: "documented",
    dataYear: { de: "Frühjahr 2023", en: "Spring 2023" },
    published: "2024-12",
    scope: { de: "Teilmenge der 1.172 vollständigen Fragebögen; nur Antworten zur Frage nach ersetzten Verkehrsmitteln.", en: "Subset of 1,172 complete questionnaires; only responses to the replaced-mode question." },
    source: difuSource,
    uncertainty: { de: "Nicht mit anderen Teilstichproben der Studie verwechseln; keine Repräsentativität für Deutschland angenommen.", en: "Do not confuse with other subsamples in the study; no national representativeness is assumed." },
  },
  {
    id: "de-revenue-2025",
    label: { de: "Einnahmen des öffentlichen Gesamthaushalts", en: "General government revenue" },
    shortLabel: { de: "Öffentliche Einnahmen", en: "Public revenue" },
    value: 2081,
    format: "billionEur",
    qualifier: { de: "rund", en: "about" },
    status: "documented",
    dataYear: { de: "2025 (vorläufiges Ist)", en: "2025 (provisional actual)" },
    priceYear: { de: "2025, nominal", en: "2025, nominal" },
    published: "2026-04-07",
    scope: { de: "Öffentlicher Gesamthaushalt in finanzstatistischer Abgrenzung, Kassenstatistik der Kern- und Extrahaushalte.", en: "General government under the financial-statistics boundary, cash statistics for core and extra-budgetary accounts." },
    source: destatisSource,
    uncertainty: { de: "Nicht ESVG-Staatssaldo, nicht Bundeshaushalt und kein frei verfügbarer Szenariotopf.", en: "Not the ESA government balance, not the federal budget and not a freely available scenario fund." },
  },
  {
    id: "de-spending-2025",
    label: { de: "Ausgaben des öffentlichen Gesamthaushalts", en: "General government expenditure" },
    shortLabel: { de: "Öffentliche Ausgaben", en: "Public expenditure" },
    value: 2208,
    format: "billionEur",
    qualifier: { de: "rund", en: "about" },
    status: "documented",
    dataYear: { de: "2025 (vorläufiges Ist)", en: "2025 (provisional actual)" },
    priceYear: { de: "2025, nominal", en: "2025, nominal" },
    published: "2026-04-07",
    scope: { de: "Öffentlicher Gesamthaushalt in finanzstatistischer Abgrenzung; einzelne Ebenen nicht zur Gesamtsumme addieren.", en: "General government under the financial-statistics boundary; do not add individual levels to reproduce the total." },
    source: destatisSource,
    uncertainty: { de: "Vorläufige Kassenwerte; kein transportspezifischer oder konsolidierter Szenario-Cashflow.", en: "Provisional cash values; not a transport-specific or consolidated scenario cash flow." },
  },
  {
    id: "de-deficit-2025",
    label: { de: "Finanzierungsdefizit des öffentlichen Gesamthaushalts", en: "General government financing deficit" },
    shortLabel: { de: "Finanzierungsdefizit", en: "Financing deficit" },
    value: 127.3,
    format: "billionEur",
    status: "documented",
    dataYear: { de: "2025 (vorläufiges Ist)", en: "2025 (provisional actual)" },
    priceYear: { de: "2025, nominal", en: "2025, nominal" },
    published: "2026-04-07",
    scope: { de: "Ausgewiesenes Defizit im finanzstatistischen Gesamthaushalt; separat von Nettokreditaufnahme verstehen.", en: "Reported deficit under the general-government financial-statistics boundary; distinct from net borrowing." },
    source: destatisSource,
    uncertainty: { de: "Nicht aus den gerundeten Einnahmen und Ausgaben nachrechnen; Defizit und Kreditaufnahme nicht gleichsetzen.", en: "Do not reconstruct from rounded revenue and expenditure; deficit and borrowing are not interchangeable." },
  },
  {
    id: "rail-renewal-2025",
    label: { de: "Zustandsbasierter Erneuerungsbedarf des Schienennetzes", en: "Condition-based renewal need of the rail network" },
    shortLabel: { de: "DB Erneuerungsbedarf", en: "DB renewal need" },
    value: 105.9,
    format: "billionEur",
    status: "documented",
    dataYear: { de: "2025", en: "2025" },
    priceYear: { de: "2025 laut Zustandsbericht", en: "2025 as stated in condition report" },
    published: "2026",
    scope: { de: "DB InfraGO Zustandsbericht; Wiederbeschaffungswert beziehungsweise zustandsbasierter Erneuerungsbedarf, kein Jahresbudget.", en: "DB InfraGO condition report; replacement-value/condition-based renewal need, not an annual budget." },
    source: {
      organisation: "DB InfraGO",
      title: "Zustandsbericht Infrastruktur 2025",
      url: "https://www.deutschebahn.com/resource/blob/13865548/20add12224f2c4eb00394670fc5f8be8/InfraGO-Zustandsbericht_2025_Final-data.pdf",
    },
    uncertainty: { de: "Nicht mit jährlichem Erhalt, Kapazitätsausbau oder einem pauschalen Sanierungsstau gleichsetzen.", en: "Do not equate with annual preservation, capacity expansion or a generic maintenance backlog." },
  },
];

export const evidenceById = Object.fromEntries(evidenceEntries.map((entry) => [entry.id, entry]));
