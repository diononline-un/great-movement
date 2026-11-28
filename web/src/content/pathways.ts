import type { LocalizedText, Maturity } from "../model/types";

export type Pathway = {
  id: string;
  title: LocalizedText;
  maturity: Maturity;
  useCase: LocalizedText;
  prerequisite: LocalizedText;
  counterargument: LocalizedText;
  source: { organisation: string; title: string; url: string };
};

export const pathways: Pathway[] = [
  {
    id: "connections",
    title: { de: "Takt, Interlining und Anschlusszuverlässigkeit", en: "Frequency, interlining and connection reliability" },
    maturity: "proven",
    useCase: { de: "Wartezeit und Umsteigerisiko zwischen Feeder, S-Bahn und Regionalverkehr reduzieren.", en: "Reduce waiting and transfer risk between feeder, S-Bahn and regional rail." },
    prerequisite: { de: "Betriebsdaten, abgestimmte Fahrpläne, Warte- und Ausweichregeln sowie ausreichende Kapazität.", en: "Operating data, coordinated timetables, waiting and alternative rules, and sufficient capacity." },
    counterargument: { de: "Koordination kann Verspätungen übertragen und benötigte Puffer vergrößern; volle Strecken werden nicht leerer.", en: "Coordination can propagate delay and require larger buffers; full tracks do not become empty." },
    source: { organisation: "Deutschlandtakt", title: "Downloads und Zielnetzmaterial", url: "https://www.deutschlandtakt.de/news-and-downloads/downloads/" },
  },
  {
    id: "on-demand",
    title: { de: "On-Demand und letzte Meile", en: "On-demand and last mile" },
    maturity: "proven",
    useCase: { de: "Zugang in Gebieten ohne attraktive feste Bus- oder Bahnverbindung verbessern.", en: "Improve access in areas without attractive fixed bus or rail service." },
    prerequisite: { de: "Flotte, Personal, Leitstelle, Telefonbuchung, Barrierefreiheit, Reserve und Fahrgeldmodell.", en: "Fleet, staff, control centre, phone booking, accessibility, reserves and fare model." },
    counterargument: { de: "Pooling, Leerfahrten und neu erzeugte Wege können Kosten und Verkehr erhöhen; Klimanutzen ist nicht automatisch.", en: "Pooling, empty running and newly enabled trips can raise costs and traffic; climate benefit is not automatic." },
    source: { organisation: "Difu", title: "On-Demand besser ans Ziel", url: "https://www.zukunft-nachhaltige-mobilitaet.de/wp-content/uploads/2024/12/On-Demand-besser-ans-Ziel-Praxistest-fuer-die-OePNV-Integration-von-On-Demand-Verkehren.pdf" },
  },
  {
    id: "conventional",
    title: { de: "Konventioneller Netz- und Knotenausbau", en: "Conventional network and node expansion" },
    maturity: "proven",
    useCase: { de: "Physische Kapazität schaffen, wo zusätzliche Züge nicht mehr eingeplant werden können.", en: "Create physical capacity where additional trains can no longer be scheduled." },
    prerequisite: { de: "Machbarkeit, Trassenwahl, Planung, Finanzierung, Bauphasenbetrieb und Betriebskonzept.", en: "Feasibility, alignment, planning, financing, operations during construction and service concept." },
    counterargument: { de: "Hohe Investition und lange Realisierung; neue Kapazität ohne passendes Betriebskonzept bleibt ungenutzt.", en: "High investment and long delivery; new capacity without a matching service concept remains unused." },
    source: { organisation: "Region Hannover", title: "Bahnknotenstudie II", url: "https://www.hannover.de/Leben-in-der-Region-Hannover/Verwaltungen-Kommunen/Die-Verwaltung-der-Region-Hannover/Pressebereich-Region-Hannover/Archiv-Pressemitteilungen/2025/Bahnknotenstudie-II-Es-besteht-Handlungsbedarf-rund-um-Hannover" },
  },
  {
    id: "digital",
    title: { de: "Digitale Signaltechnik und ATO over ETCS", en: "Digital signalling and ATO over ETCS" },
    maturity: "pilot",
    useCase: { de: "Fahrfunktionen und Betriebsabläufe auf geeigneten, technisch ausgerüsteten Strecken unterstützen.", en: "Support driving functions and operations on suitable, equipped routes." },
    prerequisite: { de: "Strecken- und Fahrzeugausrüstung, Zulassung, Betriebsregeln, Personal und nachgewiesener anwendungsfallspezifischer Nutzen.", en: "Track and vehicle equipment, approval, operating rules, staff and demonstrated use-case-specific benefit." },
    counterargument: { de: "GoA2 behält verantwortliches Fahrpersonal; eine universelle Kapazitätsgarantie oder Fahrerlosigkeit folgt nicht.", en: "GoA2 retains responsible driving staff; neither universal capacity gains nor driverlessness follow automatically." },
    source: { organisation: "Digitale Schiene Deutschland", title: "Automatic Train Operation", url: "https://digitale-schiene-deutschland.de/en/Automatic-Train-Operation" },
  },
  {
    id: "high-speed",
    title: { de: "Hochgeschwindigkeit und Netzfreisetzung", en: "High speed and network release" },
    maturity: "proven",
    useCase: { de: "Reisezeit, Kapazität und mögliche Entlastung bestehender Korridore projektbezogen prüfen.", en: "Assess journey time, capacity and possible release of existing corridors project by project." },
    prerequisite: { de: "Nachfrage, Netzintegration, Anschlusskonzept, Projekt- statt Durchschnittskosten und Alternativvergleich.", en: "Demand, network integration, connecting services, project rather than average costs, and comparison with alternatives." },
    counterargument: { de: "Eine schnelle Neubaustrecke verbessert nicht automatisch die letzte Meile oder lokale Anschlüsse; Mitteleinsatz und Bauwirkungen konkurrieren mit Alternativen.", en: "A fast new line does not automatically improve last-mile or local connections; funding and construction effects compete with alternatives." },
    source: { organisation: "Deutscher Bundestag", title: "Verkehrsinvestitionsbericht 2024, Drucksache 21/5910", url: "https://dserver.bundestag.de/btd/21/059/2105910.pdf" },
  },
  {
    id: "freight",
    title: { de: "Kombinierter Güterverkehr und Straße–Schiene", en: "Combined freight and road–rail" },
    maturity: "proven",
    useCase: { de: "Geeignete Relationen über Terminal, Umschlag und Schienenhauptlauf untersuchen.", en: "Examine suitable relations using terminals, transhipment and rail trunk haul." },
    prerequisite: { de: "Relationsspezifische Nachfrage, Terminalkapazität, Vor- und Nachlauf, Trassen und belastbare Verlagerungswirkung.", en: "Relation-specific demand, terminal capacity, first/last mile, train paths and demonstrated mode shift." },
    counterargument: { de: "Umschlag kann Zeit und Kosten erhöhen; Straßenverfall ist kein Beleg für eine verlagerte Tonne oder freie öffentliche Ausgaben.", en: "Transhipment can add time and cost; road wear is not evidence of shifted tonnes or released public expenditure." },
    source: { organisation: "Destatis", title: "Güterverkehrsstatistik 2024", url: "https://www.destatis.de/DE/Themen/Branchen-Unternehmen/Transport-Verkehr/Gueterverkehr/Tabellen/verkehrstraeger-gueterabteilung-b.html" },
  },
  {
    id: "automation",
    title: { de: "Automatisierung nach Betriebsumfeld", en: "Automation by operating environment" },
    maturity: "research",
    useCase: { de: "Abstellung, Bereitstellung, Hindernisreaktion und geschlossene Systeme getrennt von offener Hauptbahn bewerten.", en: "Assess stabling, preparation, obstacle response and closed systems separately from open mainline rail." },
    prerequisite: { de: "Zulassung, Standardisierung, geeignete Bordrechner, Betriebsumfeld, Sicherheitsnachweis und Personalmodell.", en: "Approval, standardisation, suitable onboard computers, operating environment, safety case and staffing model." },
    counterargument: { de: "Piloten in Depot, Metro oder Testbetrieb belegen keinen fahrerlosen 24/7-Betrieb auf offener Hauptbahn oder in Wunstorf.", en: "Depot, metro or test pilots do not demonstrate driverless 24/7 operation on open mainline rail or in Wunstorf." },
    source: { organisation: "Digitale Schiene Deutschland", title: "AutomatedTrain", url: "https://digitale-schiene-deutschland.de/en/projects/AutomatedTrain" },
  },
];
