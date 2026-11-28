import type { LocalizedText, Maturity, SegmentId } from "../model/types";

export type SegmentContent = {
  id: SegmentId;
  short: LocalizedText;
  title: LocalizedText;
  role: LocalizedText;
  body: LocalizedText;
  dependency: LocalizedText;
  maturity: Maturity;
  source?: { organisation: string; title: string; url: string };
};

export const hannoverNodeSource = {
  organisation: "Region Hannover",
  title: "Bahnknotenstudie II: Es besteht Handlungsbedarf rund um Hannover",
  url: "https://www.hannover.de/Leben-in-der-Region-Hannover/Verwaltungen-Kommunen/Die-Verwaltung-der-Region-Hannover/Pressebereich-Region-Hannover/Archiv-Pressemitteilungen/2025/Bahnknotenstudie-II-Es-besteht-Handlungsbedarf-rund-um-Hannover",
};

export const difuSegmentSource = {
  organisation: "Difu",
  title: "On-Demand besser ans Ziel — Praxistest für die ÖPNV-Integration",
  url: "https://www.zukunft-nachhaltige-mobilitaet.de/wp-content/uploads/2024/12/On-Demand-besser-ans-Ziel-Praxistest-fuer-die-OePNV-Integration-von-On-Demand-Verkehren.pdf",
};

export const sprintiSegmentSource = {
  organisation: "Region Hannover",
  title: "Region Hannover plant Verlängerung des sprinti bis Ende 2027",
  url: "https://www.hannover.de/Leben-in-der-Region-Hannover/Mobilit%C3%A4t/Bus-Bahn/Aktuelle-Meldungen-aus-dem-Bereich-%C3%96PNV/Region-Hannover-plant-Verl%C3%A4ngerung-des-%E2%80%9Esprinti%E2%80%9C-bis-Ende-2027",
};

export const segments: SegmentContent[] = [
  {
    id: "origin",
    short: { de: "Stadtteil", en: "District" },
    title: { de: "Start: Stadtteil ohne eigenen Bahnhof", en: "Origin: district without its own station" },
    role: { de: "Zugang vor dem Zug", en: "Access before rail" },
    body: { de: "Der Startpunkt ist eine bewusste Modellannahme, keine vermessene Wunstorf-Bevölkerungsgruppe. Gehwege, Barrierefreiheit und sichere Übergänge gehören zur Reise.", en: "The origin is an explicit model assumption, not a measured Wunstorf population group. Walking routes, accessibility and safe crossings are part of the journey." },
    dependency: { de: "Tatsächlicher Wohnort, Gehwegnetz, Mobilitätseinschränkungen und Zugang zur Buchung.", en: "Actual origin, walking network, mobility constraints and access to booking." },
    maturity: "proven",
  },
  {
    id: "feeder",
    short: { de: "Feeder", en: "Feeder" },
    title: { de: "Letzte Meile: On-Demand statt fixer Route", en: "Last mile: on-demand instead of a fixed route" },
    role: { de: "Bedarfsgesteuerte Zubringung", en: "Demand-responsive feeder" },
    body: { de: "sprinti liefert einen realen regionalen Referenzbetrieb. Pooling kann Wege verlängern; Leerfahrten, Telefonbuchung, Reserveflotte und Spitzenlast verschwinden nicht durch eine App.", en: "sprinti provides a real regional reference operation. Pooling can lengthen journeys; empty running, phone booking, reserve fleet and peak load do not disappear with an app." },
    dependency: { de: "Lokale Flotte, Betriebszeiten, Fahrgeld, Nachfrage, Barrierefreiheit und dispositive Kapazität sind für Wunstorf offen.", en: "Local fleet, service span, fares, demand, accessibility and dispatch capacity remain open for Wunstorf." },
    maturity: "proven",
    source: sprintiSegmentSource,
  },
  {
    id: "wunstorf",
    short: { de: "Wunstorf", en: "Wunstorf" },
    title: { de: "Bahnhof Wunstorf: Übergang ins Schienennetz", en: "Wunstorf station: transfer into the rail network" },
    role: { de: "Physicher und informationeller Knoten", en: "Physical and information node" },
    body: { de: "Ein Fahrzeug im Modell ist noch kein verlässlicher Umstieg. Ankunftspunkt, Weg zum Gleis, Fahrgastinformation und Ausweichmöglichkeiten müssen zusammenspielen.", en: "A vehicle in the model is not yet a reliable transfer. Drop-off, route to the platform, passenger information and alternatives must work together." },
    dependency: { de: "Reale Ankunfts- und Abfahrtszeiten, Bahnhofszugang und verbindliche Anschlussregeln.", en: "Actual arrival/departure times, station access and binding connection rules." },
    maturity: "proven",
    source: hannoverNodeSource,
  },
  {
    id: "transfer",
    short: { de: "Anschluss", en: "Transfer" },
    title: { de: "Anschluss: Zeitpuffer ist eine Betriebsentscheidung", en: "Connection: buffer time is an operating decision" },
    role: { de: "Zuverlässigkeit zwischen zwei Verkehren", en: "Reliability between two services" },
    body: { de: "Die Difu-Begleitforschung zeigt Anschlussgewährleistung als Schwachstelle. Eine Softwareverbindung allein garantiert weder Warten noch Erreichen des Zugs.", en: "The Difu evaluation identifies connection assurance as a weakness. A software link alone guarantees neither waiting nor reaching the train." },
    dependency: { de: "Koordinierte Fahrpläne, Kommunikation in Echtzeit, Warte- oder Ausweichregeln und ausreichende Puffer.", en: "Coordinated timetables, real-time communication, waiting or alternative rules and sufficient buffers." },
    maturity: "proven",
    source: difuSegmentSource,
  },
  {
    id: "trunk",
    short: { de: "Schiene", en: "Rail" },
    title: { de: "Hauptstrecke: Mehr Angebot braucht freie Trasse", en: "Trunk rail: more service needs an available path" },
    role: { de: "Kapazität zwischen Wunstorf und Hannover", en: "Capacity between Wunstorf and Hannover" },
    body: { de: "Die Region Hannover meldet voll ausgelastete Gleise 1/2 und 13/14. Zusätzliche S-Bahn-Leistungen seien derzeit nicht bestellbar. Deshalb kann das Szenario hier tatsächlich scheitern.", en: "Region Hannover reports fully utilised tracks 1/2 and 13/14. It states that additional S-Bahn services cannot currently be ordered. The scenario can therefore genuinely fail here." },
    dependency: { de: "Neue Gleise 15/16, Ost-West-Weiterführung Richtung Wunstorf und Überwerfung oder Tunnel sind Prüfgegenstände; Machbarkeit und Kosten sind offen.", en: "New tracks 15/16, east–west continuation towards Wunstorf and a grade-separated junction or tunnel are under examination; feasibility and costs are open." },
    maturity: "proven",
    source: hannoverNodeSource,
  },
  {
    id: "hannover",
    short: { de: "Hannover", en: "Hannover" },
    title: { de: "Hannover: Ankunft ist kein isolierter Endpunkt", en: "Hannover: arrival is not an isolated endpoint" },
    role: { de: "Knotenwirkung und Verteilung", en: "Node effects and distribution" },
    body: { de: "Mehr Zulauf verändert den Knoten und die Weiterreise. Ohne freie Kapazität verschiebt ein verbesserter Feeder das Problem nur zum Hauptbahnhof.", en: "More arrivals change the node and onward travel. Without spare capacity, a better feeder merely shifts the problem to the main station." },
    dependency: { de: "Gleis-, Knoten- und Folgeverkehrskapazität sowie die tatsächliche Zielverteilung.", en: "Track, node and onward-service capacity as well as actual destination distribution." },
    maturity: "proven",
    source: hannoverNodeSource,
  },
];

export const segmentById = Object.fromEntries(segments.map((segment) => [segment.id, segment]));
