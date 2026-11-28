---
labels: recherche, blockiert-kimi
---

# Entwicklungsrückstand: Was fehlt Deutschland und was kostet das?

Das ist die **zentrale Rechercheaufgabe**. Sie beantwortet die Frage, die das
ganze Konzept trägt: *Wie weit ist Deutschland vom Idealzustand entfernt, und
was kostet es, die Lücke zu schließen?*

## Der Auftrag

Für jeden Sektor: **Ist-Zustand messen, Soll-Zustand definieren, Lücke
berechnen.** Nicht schätzen — belegen.

## Warum das der Kern ist

Ein Konzept ohne Lückenanalyse ist ein Wunschzettel. Erst die Zahl „es fehlen
X, das kostet Y" macht daraus eine Entscheidungsgrundlage.

Und: Die Lücke ist meist **nicht** das, was man erwartet. Beispiel Schiene:
Nicht die Geschwindigkeit fehlt (die Strecken sind schnell genug), sondern
**Takt und Anschluss**.

## Die Lücken, die gemessen werden müssen

### Schiene

| Frage | Warum |
|---|---|
| Wie viele km Schienennetz sind nicht elektrifiziert? | Elektrifizierung = Voraussetzung für alles |
| Wie viele Stellwerke sind noch mechanisch/elektromechanisch? | Digitalisierung = Voraussetzung für Autonomie |
| Wie viele Bahnübergänge gibt es, wo sind sie? | Sicherheit + Autonomie |
| Wie viele Strecken sind eingleisig? | Eingleisig = kein Takt möglich |
| Wie hoch ist die Pünktlichkeitsquote, aufgeschlüsselt nach Region? | Wo klemmt es wirklich? |
| Wie viele Bahnhöfe sind barrierefrei? | Anteil? |

### Letzte Meile

| Frage | Warum |
|---|---|
| Wie viele Orte in Deutschland haben keinen Bahnanschluss? | Basis der 5.000-Orte-Annahme — **ungeprüft** |
| Wie viele Menschen leben dort? | Basis der 25-Mio-Annahme — **ungeprüft** |
| Wie viele dieser Orte haben überhaupt ÖPNV? | Manche haben gar nichts |
| Wie hoch ist die Nachfrage in Orten unter 5.000 Einwohnern? | Pilotdaten fehlen |

### Güterverkehr

| Frage | Warum |
|---|---|
| Wie viele Lkw überqueren die deutsch-polnische Grenze pro Tag? | Die 3.000 im Dossier ist eine **Annahme** |
| Was kostet ein Grenzterminal? | Referenzprojekte gesucht |
| Wie hoch müsste die Maut sein, damit Verlagerung passiert? | Der eigentliche Hebel |
| Welche Güter sind KV-fähig? | Schüttgut, Kühlware, Flüssigkeiten fallen raus |

### Ernährung

| Frage | Warum |
|---|---|
| Selbstversorgungsgrad nach Produktgruppe | Regionale Lieferketten = Haltung ohne diese Zahl |
| Ackerland pro Kopf | Grenze der Regionalität |
| Was ist ein „Grundnahrungsmittel"? | Warenkorb-Definition fehlt komplett |
| Wie viele Menschen sind auf Lebensmittelhilfe angewiesen? | Adressat des Konzepts |

### Bahnhöfe

| Frage | Warum |
|---|---|
| Wie viele Bahnhöfe sind in Betrieb? | Die 5.400 sind eine **Annahme** |
| Höhe der Vandalismusschäden pro Jahr | Refinanziert die Maßnahme |
| Wie viele Notrufsäulen sind defekt? | Bekanntes Problem, Zahl fehlt |

## Die Methodik

Für jede Lücke:

```
1. IST   — belegte Zahl mit Quelle und Datum
2. SOLL  — was wäre der Idealzustand? (Definition, nicht Wunsch)
3. LÜCKE — IST minus SOLL, in Einheiten (km, Bahnhöfe, Menschen)
4. KOSTEN — Lücke × Stückkosten (aus docs/, belegte Baukosten)
```

Ergebnis in `docs/entwicklungsrueckstand.md` als Tabelle.

## Warum „Sozialismus modellieren" hier funktioniert

Dions Punkt: Es geht nicht darum, ein System zu predigen, sondern **eines
durchzurechnen und dann laufen zu lassen.**

Das heißt konkret: Das Konzept beschreibt den **Idealzustand** (was wäre, wenn
die Grundversorgung funktioniert), rechnet die **Lücke** dorthin, und stellt
beides nebeneinander. Der Leser entscheidet selbst, ob ihm der Weg das wert ist.

Nicht: „So sollte es sein."
Sondern: „So könnte es sein, so viel fehlt dahin, so viel kostet es."

## Ergebnis

1. `docs/entwicklungsrueckstand.md` mit der Lückentabelle pro Sektor
2. Alle Annahmen in den Dossiers durch belegte Zahlen ersetzen, wo möglich
3. Verbleibende Annahmen klar als solche kennzeichnen

## Was das nicht ist

Keine Bewertung, ob Sozialismus gut oder schlecht ist. Das Konzept rechnet
einen möglichen Idealzustand durch — es predigt ihn nicht. Diese Trennung
muss in der Web-Präsentation sichtbar bleiben.
