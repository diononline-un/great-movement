# Recherche

Rohmaterial, Quellensammlungen, Rechnungen. Das hier ist der Arbeitsbereich —
die aufbereitete Fassung steht in `docs/`.

## Struktur

```
research/
  quellen.md        Alle Quellen, nummeriert, mit Datum
  model/            Kostenmodelle als ausführbare Scripts
  ernaehrung.md     Recherche Sektor 4 (offen)
  schiene.md        Recherche Sektor 1 (Vertiefung, offen)
```

## Die zentrale Quellenliste

| # | Quelle | Was belegt sie | Datum |
|---|---|---|---|
| 1 | VerkehrsRundschau / dpa / InfraGo | Sanierungsstau 130 Mrd €, intern 136,5 Mrd € | 18.03.2026 |
| 2 | Ariadne / MCC-Projekt | Deutschlandticket-Wirkung (kausal) | Oktober 2024 |
| 3 | BASt, Kurzinfo 2025/BA-04 | Unfallkosten Straßenverkehr 2024 | 2025 |
| 4 | Allianz pro Schiene | Fahrerlose Metros, GoA-Stufen, HGV | – |
| 5 | BMDV-Studie (Bögl), via oepnv-db.de | Baukosten pro km, Preisstand 2020 | 2021 |
| 6 | WDR Monitor | Hamburg U5: 17 Mrd € | 23.11.2023 |
| 7 | SGKV / rettet-den-kombinierten-verkehr.de | KV-Anteile, CO₂-Ersparnis | 2023/24 |
| 8 | BALM | Definition begleiteter KV | – |
| 9 | BR24 / BMDV | Verkehrsprognose, Lkw-Anteil 2051 | – |
| 10 | BMEL | Lebensmittelabfälle nach Sektoren | 2022/23 |
| 11 | Umweltbundesamt | Lebensmittelabfälle 2023 | – |
| 12 | Destatis | Verkehrstote 2025 | 12.2025 |
| 13 | hofer-landbus.de | Preise, Betriebszeiten, Abdeckung | – |
| 14 | Tagesspiegel Background | Münster Loop Einstellung | 13.05.2024 |
| 15 | Bundestag, Regionalisierungsgesetz | Deutschlandticket-Finanzierung bis 2030 | 2025 |
| 16 | FAZ / UBA | Externe Kosten Verkehr ~150 Mrd €/Jahr | – |

## Methodik-Hinweise

### Warum "belegt" und "abgeleitet" getrennt sind

Ein Dossier mischt typischerweise beides. Wenn eine Zahl aus einer belegten
Zahl gerechnet wurde (z. B. 10,8 Mio t × 2,50 €/kg = 27 Mrd €), ist das
**abgeleitet** — die Rechnung ist nachvollziehbar, aber der Mischpreis ist
eine Annahme.

Wer beides gleich darstellt, lügt über die Belastbarkeit.

### Warum ein reales Vergleichsobjekt Pflicht ist

Ein Modell kann um Faktor 2 danebenliegen. Ein bestehender Betreiber mit
veröffentlichten Zahlen (Hofer Landbus: 3 €/Fahrt, 365 Tage, 2.000
Haltestellen) ist der einzige Realitätscheck.

Wenn Modell und Vergleichsobjekt auseinanderliegen, stimmt eine Annahme nicht —
und das ist der Punkt, an dem die Analyse interessant wird.

### Formatierung von Rechnungen

Rechnungen gehören in `model/` als ausführbares Script, nicht in Prosa.
Erst das Script rechnet, dann wird das Ergebnis in `docs/` übernommen.

**Nie eine Summe in ein Dossier schreiben, die kein Script gerechnet hat.**
