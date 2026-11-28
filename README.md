# Große Bewegung — Gesamtkonzept

> Hypothetisches Szenario. Kein politisches Programm, keine Partei, kein
> Wahlkampf. Ein Gedankenexperiment: **Was würde es kosten, die Grundversorgung
> von Menschen und Gütern in Deutschland staatlich zu organisieren — und was
> gäbe es dafür zurück?**
>
> Ziel dieses Repos ist ein **klickbares Web-Konzept**: der kleine Mann soll
> durchscrollen, die Zahlen sehen und selbst urteilen können.

---

## Was hier entsteht

1. **Ein Sektorenkatalog** — welche Bereiche übernommen werden, in welcher
   Reihenfolge, zu welchem Preis.
2. **Ein Kostenmodell** — belegt, gerechnet, nicht geschätzt. Jede Zahl mit
   Quelle oder als Annahme gekennzeichnet.
3. **Ein Gegenrechnungsmodell** — was das System zurückgibt (Unfälle, Emissionen,
   Flächenverbrauch, Zeitgewinne, Gesundheitskosten).
4. **Eine Web-Präsentation** — klickbar, animiert, verständlich ohne Vorwissen.
5. **Ein Startprompt für Kimi** — damit Kimi daraus ein ganzheitliches Konzept
   modellieren kann.

---

## Der sektorale Aufbau

Die Sektoren haben **völlig verschiedene Ökonomien**. Sie dürfen nicht in einen
Topf. Deshalb ist jeder ein eigenes Kapitel mit eigenen Zahlen.

| # | Sektor | Status | Ordner |
|---|---|---|---|
| 1 | **Schienenverkehr & Nahverkehr** | Konzept weit entwickelt | [`docs/01-schiene.md`](docs/01-schiene.md) |
| 2 | **Bus & letzte Meile** | Skizziert, Recherche offen | [`docs/02-bus-letzte-meile.md`](docs/02-bus-letzte-meile.md) |
| 3 | **Güterverkehr & Logistik** | Skizziert | [`docs/03-gueterverkehr.md`](docs/03-gueterverkehr.md) |
| 4 | **Grundversorgung Ernährung** | Recherche läuft | [`docs/04-ernaehrung.md`](docs/04-ernaehrung.md) |
| 5 | **Bahnhöfe & Aufenthaltsorte** | Skizziert | [`docs/05-bahnhoefe.md`](docs/05-bahnhoefe.md) |

Weitere Sektoren sind vorgesehen, aber noch nicht ausgearbeitet. Das Konzept
soll erweiterbar sein, nicht vollständig sein.

---

## Zwei Spalten, die nicht vermischt werden dürfen

Der wichtigste strukturelle Entscheid: **jede Maßnahme gehört in Spalte A oder
Spalte B.** Das ist die Trennlinie zwischen „können wir morgen anfangen" und
„das ist eine Generationenaufgabe".

### Spalte A — sofort, finanzierbar ohne Schulden

Maßnahmen, die unter ~10 Mrd €/Jahr kosten und ohne neue Kredite gehen:

- Durchbindung statt Neubau (weniger Umstiege, dichterer Takt)
- Eigener Bahnkörper oberirdisch statt Tunnel
- Shuttle-System 6–23 Uhr in Orten ohne Bahnhof
- Supermärkte an Bahnhöfen (Bauleitplanung, kein Betrieb)
- Bahnhofs-Robotik (Licht, WC, Kaffee, Notruf)
- Kombinierter Verkehr ausbauen (existiert, muss nur besser werden)

### Spalte B — erst wenn A läuft

Maßnahmen, die dreistellige Milliarden kosten oder erst nach Jahrzehnten wirken:

- Kostenloser Nahverkehr
- 24/7-Betrieb
- Autonomer Flächenbetrieb
- Neues Schnellbahnnetz parallel zum Bestand
- Vollständige Tunnelisierung der Innenstädte

**Der Übergangskriterium ist das eigene:** *Wenn das System so autark ist, dass
es frei sein kann, dann ist es frei.* Nicht vorher.

---

## Der Kernbefund, der das Konzept trägt

Aus der bisherigen Analyse (belegt, siehe `docs/01-schiene.md`):

> **Die letzte Meile ist billig. Das Schienennetz ist teuer.**
>
> 24/7-Shuttle für 25 Mio Menschen ohne Bahnanschluss: **~1,1 Mrd €/Jahr**
> — das sind **0,2 % des Bundeshaushalts**.
>
> Sanierungsstau im Schienennetz: **130 Mrd €** (einmalig), und es fehlen
> jedes Jahr 20 Mrd € nur um den Rückstand zu halten.

Das ist die überraschende Zahl: Was nach dem größten Problem klingt (jeder Ort
bekommt ein Shuttle), ist eine Rundungsfehler-Position. Was nach dem kleineren
Problem klingt (Netz instand halten), ist die eigentliche Last.

---

## Die zentrale Gegenrechnung

Der Staat gibt das Geld **längst aus** — nur woanders:

| Posten | Betrag/Jahr | Quelle |
|---|---|---|
| Unfallkosten Straßenverkehr | 40,2 Mrd € | BASt 2024 |
| Externe Kosten Verkehr gesamt | ~150 Mrd € | UBA/FAZ |
| Lebensmittelabfälle (Wert) | ~27 Mrd € | BMEL 2022/23, eigene Bewertung |

**Das Argument lautet nicht „wir geben mehr aus". Es lautet: wir geben anders
aus.** Diese Gegenrechnung ist der Grund, warum das Konzept überhaupt
verteidigbar ist.

---

## Wie die Arbeit aufgeteilt ist

```
Dion  →  gibt Rohideen per Diktat, entscheidet Prämissen, prüft Zahlen
Luna  →  recherchiert, rechnet, belegt, schreibt die Dossiers
Kimi  →  baut aus den Dossiers das ganzheitliche Konzept + Web-Game
```

Der Ablauf:

1. **Luna** legt das Gerüst, recherchiert jeden Sektor, rechnet nach,
   dokumentiert offene Fragen. → `docs/`, `research/`
2. **Kimi** liest `docs/` + `START-PROMPT.md`, baut daraus das Konzept und
   die Web-Präsentation. → `web/`
3. **Rückkopplung per Issue**: jede offene Frage, jede Korrektur, jede neue
   Zahl wird als GitHub Issue festgehalten, damit Kimi sie aufgreifen kann.

Nichts wird mündlich weitergegeben. Alles steht in Dateien.

---

## Ordnerstruktur

```
docs/                 Sektoren-Dossiers (das Konzept)
research/             Recherche-Rohmaterial, Quellen, Rechnungen
issues/               Vorlagen für GitHub Issues (offene Fragen)
web/                  Die klickbare Präsentation (Kimi baut hier)
START-PROMPT.md       Der Prompt, den Kimi zuerst liest
ROADMAP.md            Was als nächstes kommt
```

## Quellen-Prinzip

Jede Zahl in `docs/` trägt eine Kennzeichnung:

- **belegt** — Quelle existiert, ist prüfbar, steht im Text
- **abgeleitet** — aus belegten Zahlen gerechnet, Rechnung steht dabei
- **Annahme** — eigene Setzung, muss noch geprüft werden

Eine Zahl ohne Kennzeichnung existiert nicht. Das ist die Regel, die dieses
Konzept von einem Wahlprogramm unterscheidet.

---

## Was das hier nicht ist

- Kein Wahlprogramm, keine Partei, keine Bewegung
- Keine Behauptung, dass das umsetzbar wäre
- Keine Behauptung, dass die Zahlen vollständig sind

Es ist ein Gedankenexperiment, das ernst genommen wird. Der Wert liegt darin,
dass es **durchgerechnet** ist.
