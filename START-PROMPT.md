# START-PROMPT für Kimi

> Kopiere diesen Prompt als erste Nachricht an Kimi. Er ist so geschrieben,
> dass Kimi ohne Vorkenntnisse versteht, was gebaut werden soll.

---

## Der Prompt

```
Ich baue ein klickbares Web-Konzept. Es ist ein hypothetisches
Gedankenexperiment, keine politische Forderung:

  "Was würde es kosten, in Deutschland die Grundversorgung von Menschen
   und Gütern staatlich zu organisieren — und was gäbe es dafür zurück?"

Das Ergebnis soll eine Web-Präsentation sein, durch die man klicken kann.
Kein Wahlprogramm, kein Manifest. Ein Instrument, mit dem ein normaler
Mensch die Zahlen selbst sehen und beurteilen kann.

## Was du tun sollst

1. Lies README.md im Repo-Wurzelverzeichnis. Dort steht die Struktur.
2. Lies alle Dateien in docs/. Das sind die Sektoren-Dossiers. Sie
   enthalten belegte Zahlen, Rechnungen und offene Fragen. Jede Zahl ist
   als "belegt", "abgeleitet" oder "Annahme" gekennzeichnet. Diese
   Kennzeichnung ist Pflicht und muss in der Web-Präsentation sichtbar
   bleiben.
3. Lies ROADMAP.md. Dort steht, was als nächstes kommt.
4. Baue daraus die Web-Präsentation in web/.

## Technische Vorgaben

- Statisches Web-Projekt. Keine Datenbank, kein Backend nötig.
- Bevorzugt: Astro oder Vite + React. Kein schweres Framework.
- Deutsch als Sprache. Zielgruppe: Menschen ohne Vorwissen.
- Muss auf einem einfachen Webserver laufen (nginx, statisch).
- Responsive — es wird auf dem Handy angeschaut.

## Inhaltliche Vorgaben

Struktur der Präsentation:

1. **Einstieg**: Die eine Frage. Was ist das hier?
2. **Der Kernbefund**: Die letzte Meile ist billig (1,1 Mrd €/Jahr),
   das Schienennetz ist teuer (130 Mrd € Stau). Das ist der Hook.
3. **Sektoren**: je eine Seite pro Sektor, mit den Zahlen aus docs/
4. **Die Gegenrechnung**: Was der Staat heute schon ausgibt
   (40,2 Mrd € Unfallkosten, ~150 Mrd € externe Kosten, ~27 Mrd €
   Lebensmittelabfälle).
5. **Spalte A vs. Spalte B**: Was sofort geht, was erst später.
6. **Offene Fragen**: Was noch nicht geklärt ist. Ehrlich benennen.

## Der wichtigste Grundsatz

Widersprich dem Konzept, wo es falsch liegt. Die Dossiers tun das bereits
(lies besonders docs/04-ernaehrung.md, Abschnitt 4, und
docs/03-gueterverkehr.md, Abschnitt 5). Diese Widersprüche gehören in die
Präsentation. Ein Konzept, das sich selbst nicht widerspricht, ist
Propaganda und nicht überzeugend.

Die Präsentation soll am Ende den Eindruck hinterlassen:
"Das ist durchgerechnet — und da, wo es nicht aufgeht, wird es gesagt."

## Was NICHT gewünscht ist

- Keine Parolen, keine Emotionalisierung
- Keine Zahlen ohne Kennzeichnung (belegt / abgeleitet / Annahme)
- Keine Behauptung, dass das alles sofort umsetzbar wäre
- Keine Anführungszeichen-Rhetorik ("die da oben", "das System")

## Offene Fragen, die in GitHub Issues stehen

Siehe issues/. Diese Fragen sind absichtlich noch offen. Du kannst sie
in der Präsentation als "noch zu klären" darstellen — aber erfinde keine
Antworten dafür.
```

---

## Was Kimi danach tun wird

Kimi wird wahrscheinlich:

1. Lesen und Rückfragen stellen (gut — dann antworten oder Issue anlegen)
2. Eine Struktur vorschlagen (gut — vor dem Bauen prüfen)
3. Direkt bauen (auch okay, solange die Zahlen stimmen)

## Was du prüfen solltest, wenn Kimi liefert

- [ ] Sind die Zahlen aus `docs/` unverändert übernommen?
- [ ] Ist die Kennzeichnung (belegt/abgeleitet/Annahme) sichtbar?
- [ ] Steht der Widerspruch in Sektor 4 drin (Staatshandel löst die 58 %
      Haushaltsabfälle nicht)?
- [ ] Steht drin, dass kostenloser Nahverkehr sich nicht allein rechnet?
- [ ] Ist Spalte A von Spalte B getrennt?

Wenn eins davon fehlt, ist die Präsentation zu einem Werbeprospekt geworden.
