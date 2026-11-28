# Roadmap

## Stand

| Bereich | Status |
|---|---|
| Repo-Gerüst | ✅ |
| Sektor 1 Schiene | ✅ Dossier fertig |
| Sektor 2 Bus/letzte Meile | ✅ Dossier fertig |
| Sektor 3 Güterverkehr | ✅ Dossier fertig |
| Sektor 4 Ernährung | ✅ Dossier fertig, Recherche offen |
| Sektor 5 Bahnhöfe | ✅ Dossier fertig |
| Issue-Vorlagen | ✅ |
| START-PROMPT für Kimi | ✅ |
| Web-Präsentation | ⬜ Kimi |
| Recherche Sektor 4 (tief) | ⬜ |
| Kostenmodell als Script | ⬜ |

---

## Phase 1 — Gerüst (erledigt)

- [x] Repo-Struktur
- [x] README mit Sektorenkatalog
- [x] Sektoren-Dossiers mit belegten Zahlen
- [x] Widersprüche dokumentiert
- [x] Offene Fragen als Issues
- [x] START-PROMPT für Kimi

## Phase 2 — Kimi baut (nächster Schritt)

- [ ] Kimi liest `docs/` + `START-PROMPT.md`
- [ ] Kimi baut Web-Präsentation in `web/`
- [ ] Prüfung gegen die Checkliste in `START-PROMPT.md`

## Phase 3 — Vertiefung (parallel möglich)

### Kostenmodell als Script

Die Rechnungen aus den Dossiers als ausführbares Python-Skript, damit die
Zahlen reproduzierbar sind und bei neuen Annahmen automatisch neu gerechnet
werden.

- [ ] `research/model/` anlegen
- [ ] Schienen-Szenarien (130 Mrd € Stau, Baukosten pro km)
- [ ] Shuttle-Szenarien (4 Varianten, Hochrechnung)
- [ ] Ernährungsrechnung (10,8 Mio t, Warenkorb-Garantie)
- [ ] Gesamtsumme Spalte A / Spalte B

### Recherche Ernährung

Das ist der Sektor mit dem größten Recherchebedarf:

- [ ] Lebensmittelabfälle pro Kopf vs. andere EU-Länder
- [ ] Ackerland pro Kopf, Selbstversorgungsgrad nach Produktgruppe
- [ ] Warenkorb-Definition: was ist "Grundnahrungsmittel"?
- [ ] Kosten einer Warenkorb-Garantie (Modellrechnung)
- [ ] Wer ist auf Lebensmittelhilfe angewiesen (Zahl, Struktur)?
- [ ] Supermarkt-Standortkosten: Bahnhof vs. Gewerbegebiet

### Recherche Schiene (Vertiefung)

- [ ] Bahnübergänge: Anzahl, Auflösungskosten
- [ ] Digitalisierung Leit- und Sicherungstechnik: Kosten, Zeitplan
- [ ] Sanierungsstau unabhängig prüfen (DB bestätigt interne Zahl nicht)

## Phase 4 — Weitere Sektoren (optional)

Vorgesehen, aber nicht ausgearbeitet:

- [ ] Wasser / Abwasser
- [ ] Energie (Netz, nicht Erzeugung)
- [ ] Wohnen
- [ ] Gesundheit / Pflege
- [ ] Bildung

Jeder neue Sektor bekommt:
- eine eigene Datei in `docs/`
- die gleiche Kennzeichnung (belegt/abgeleitet/Annahme)
- mindestens einen Abschnitt „wo das Konzept kippt"

---

## Die Regel, die für alle Phasen gilt

**Jede Zahl trägt eine Kennzeichnung. Jedes Konzept hat einen Abschnitt, in dem
es sich selbst widerspricht.**

Wer diese Regel bricht, macht aus dem Konzept ein Wahlprogramm.
