#!/usr/bin/env python3
"""
Kostenmodell Große Bewegung.

Reproduzierbare Rechnung aller Zahlen aus docs/. Keine Zahl in den Dossiers
darf existieren, die dieses Script nicht ausgibt.

Aufruf:  python3 model.py
"""

# ===================================================================
# ANNAHMEN — alles hier ist setzbar und damit prüfbar
# ===================================================================

# Letzte Meile
KM_KOSTEN_PKW = 0.45      # EUR/km Vollkosten Pkw (Energie, Reifen, Wartung, AfA)
FAHRER_JAHR = 42_000      # EUR/Jahr Vollkosten pro Stelle inkl. AG-Anteil
KM_PRO_STUNDE = 25        # Durchschnittsgeschwindigkeit Stadt inkl. Wartezeit
ORTE_DEUTSCHLAND = 5_000  # Orte ohne Bahnanschluss (~25 Mio Menschen)
STADTTEILE_WUNSTORF = 14  # Beispielort

# Schiene
SANIERUNGSSTAU = 130e9    # EUR, DB-Angabe
SANIERUNGSSTAU_INTERN = 136.5e9
INVEST_2026 = 23e9
NOETIG_ZUM_HALTEN = 20e9

# Baukosten pro km (BMDV/Bögl, Preisstand 2020), zweigleisig
BAU = {
    "Bus Asphalt": (7.5e6, 15e6),
    "Stadtbahn oberirdisch": (10e6, 15e6),
    "S-Bahn oberirdisch": (15e6, 20e6),
    "Trogbauwerk": (15e6, 25e6),
    "Tunnel": (45e6, 70e6),
}

# Bezugsgrößen
BUNDESHAUSHALT = 500e9

# Verkehr
UNFALLKOSTEN_2024 = 40.19e9   # BASt
EXTERNE_KOSTEN = 150e9        # UBA/FAZ
DTICKET_ABOS = 14_000_000     # Annahme
DTICKET_PREIS = 63            # EUR/Monat 2026

# Ernährung
LEBENSMITTEL_ABFALL_T = 10.8e6
MISCHPREIS_KG = 2.50          # Annahme


def eur(x):
    """Formatierung ohne Tausenderpunkt-Falle."""
    return f"{x:,.0f}".replace(",", ".")


def header(titel):
    print()
    print("=" * 74)
    print(f" {titel}")
    print("=" * 74)


# ===================================================================
# 1. LETZTE MEILE
# ===================================================================

def shuttle_kosten(stunden_pro_tag, stellen, km_std=KM_PRO_STUNDE):
    km_jahr = km_std * stunden_pro_tag * 365
    fahrzeug = km_jahr * KM_KOSTEN_PKW
    personal = stellen * FAHRER_JAHR
    gesamt = fahrzeug + personal
    return {
        "km_jahr": km_jahr,
        "fahrzeug": fahrzeug,
        "personal": personal,
        "gesamt": gesamt,
        "anteil_personal": personal / gesamt * 100,
    }


def sektion_letzte_meile():
    header("1. LETZTE MEILE")

    szenarien = [
        ("A: 24/7, 3 Schichten", 24, 3),
        ("B: 24/7, 2 Fahrer", 24, 2),
        ("C: 6-23 Uhr, 2 Schichten", 17, 2),
        ("D: 6-23 Uhr, 1 Fahrer", 17, 1),
    ]

    print("\nKosten pro Einzelort (Beispiel Wunstorf-Stadtteil):\n")
    print(f"  {'Szenario':28} {'EUR/Jahr':>12} {'Personal':>10}")
    print("  " + "-" * 54)
    pro_ort = {}
    for name, h, f in szenarien:
        r = shuttle_kosten(h, f)
        pro_ort[name] = r
        print(f"  {name:28} {eur(r['gesamt']):>12} {r['anteil_personal']:>9.0f}%")

    print(f"\nHochrechnung auf {eur(ORTE_DEUTSCHLAND)} Orte:\n")
    print(f"  {'Szenario':28} {'Mrd EUR/Jahr':>14} {'% Haushalt':>12}")
    print("  " + "-" * 58)
    for name, r in pro_ort.items():
        hoch = r["gesamt"] * ORTE_DEUTSCHLAND
        print(f"  {name:28} {hoch/1e9:>13.2f} {hoch/BUNDESHAUSHALT*100:>11.2f}%")

    a = pro_ort["A: 24/7, 3 Schichten"]
    d = pro_ort["D: 6-23 Uhr, 1 Fahrer"]
    print(f"\n  Variante A ist das {a['gesamt']/d['gesamt']:.1f}-fache von D")
    print(f"  E-Auto-Anteil an den Kosten: {KM_KOSTEN_PKW*0.04/0.45*100:.0f}% (Energie ~4 ct/km)")


# ===================================================================
# 2. SCHIENE
# ===================================================================

def sektion_schiene():
    header("2. SCHIENE")

    print(f"\n  Sanierungsstau (DB):            {SANIERUNGSSTAU/1e9:.0f} Mrd EUR")
    print(f"  Sanierungsstau (intern):        {SANIERUNGSSTAU_INTERN/1e9:.1f} Mrd EUR")
    print(f"  DB-Investitionen 2026:          {INVEST_2026/1e9:.0f} Mrd EUR")
    print(f"  Nötig nur zum Halten:           {NOETIG_ZUM_HALTEN/1e9:.0f} Mrd EUR/Jahr")

    print("\n  Baukosten pro km (zweigleisig, BMDV/Bögl):\n")
    print(f"  {'System':26} {'von':>10} {'bis':>10}")
    print("  " + "-" * 48)
    for name, (lo, hi) in BAU.items():
        print(f"  {name:26} {lo/1e6:>8.0f} M {hi/1e6:>8.0f} M")

    print("\n  Geschwindigkeitsvergleich (inkl. 15 min Rüstzeit):\n")
    print(f"  {'Strecke':34} {'120':>8} {'280':>8} {'Diff':>8}")
    print("  " + "-" * 60)
    for name, km in [
        ("Hannover - Springe (25 km)", 25),
        ("Hannover - Hildesheim (35 km)", 35),
        ("Hannover - Hamburg (150 km)", 150),
        ("Hannover - Berlin (290 km)", 290),
        ("Hannover - München (630 km)", 630),
    ]:
        t120 = km / 120 * 60 + 15
        t280 = km / 280 * 60 + 15
        print(f"  {name:34} {t120:>6.0f}m {t280:>6.0f}m {t120-t280:>6.0f}m")


# ===================================================================
# 3. DEUTSCHLANDTICKET / KOSTENLOSER NAHVERKEHR
# ===================================================================

def sektion_ticket():
    header("3. KOSTENLOSER NAHVERKEHR")

    einnahmen = DTICKET_ABOS * DTICKET_PREIS * 12
    print(f"\n  Abos (Annahme):                 {eur(DTICKET_ABOS)}")
    print(f"  Einnahmen bei {DTICKET_PREIS} EUR:            {einnahmen/1e9:.1f} Mrd EUR/Jahr")
    print(f"  Zuschuss Bund+Länder heute:     3,0 Mrd EUR/Jahr")
    print(f"  ÖPNV-Gesamtkosten (grob):      ~30 Mrd EUR/Jahr")

    print("\n  Bei 0-Euro-Ticket:")
    print(f"    Einnahmen fallen weg:        -{einnahmen/1e9:.1f} Mrd EUR/Jahr")
    print(f"    Zuschussbedarf gesamt:       15-20 Mrd EUR/Jahr (Annahme)")

    print("\n  Gegenrechnung:")
    print(f"    Unfallkosten 2024:           {UNFALLKOSTEN_2024/1e9:.1f} Mrd EUR")
    for red in (0.30, 0.50):
        print(f"    bei -{red*100:.0f}% Autokm:            -{UNFALLKOSTEN_2024*red/1e9:.1f} Mrd EUR")

    print("\n  Der Vergleich mit dem echten Experiment:")
    print("    Deutschlandticket hat -7,6% Autokilometer gebracht (Ariadne/MCC)")
    print("    Für die Finanzierung bräuchte man -30% oder mehr")


# ===================================================================
# 4. GESAMTRECHNUNG SPALTE A
# ===================================================================

def sektion_gesamt():
    header("4. SPALTE A — SOFORT MACHBAR")

    posten = [
        ("Shuttle 6-23 Uhr, 5.000 Orte",
         shuttle_kosten(17, 1)["gesamt"] * ORTE_DEUTSCHLAND),
        ("Bahnhof-Robotik (5.400 Bahnhöfe, einmalig)",
         5_400 * 70_000),
        ("Eigener Bahnkörper statt Tunnel (angenommen 500 km)",
         500 * 12.5e6),
    ]

    print(f"\n  {'Posten':46} {'Mrd EUR':>10}")
    print("  " + "-" * 58)
    total = 0
    for name, wert in posten:
        total += wert
        print(f"  {name:46} {wert/1e9:>9.2f}")

    print("  " + "-" * 58)
    print(f"  {'SUMME':46} {total/1e9:>9.2f}")
    print(f"\n  Anteil Bundeshaushalt: {total/BUNDESHAUSHALT*100:.2f}%")
    print(f"  Anteil an den externen Verkehrskosten: {total/EXTERNE_KOSTEN*100:.1f}%")


# ===================================================================
# 5. ERNÄHRUNG
# ===================================================================

def sektion_ernaehrung():
    header("5. ERNÄHRUNG")

    wert = LEBENSMITTEL_ABFALL_T * 1000 * MISCHPREIS_KG
    print(f"\n  Lebensmittelabfälle:            {LEBENSMITTEL_ABFALL_T/1e6:.1f} Mio t")
    print(f"  Mischpreis (Annahme):           {MISCHPREIS_KG:.2f} EUR/kg")
    print(f"  Wertverlust:                    {wert/1e9:.1f} Mrd EUR/Jahr")
    print("\n  Verteilung:")
    for sektor, anteil in [
        ("Private Haushalte", 0.58),
        ("Außer-Haus-Verpflegung", 0.18),
        ("Verarbeitung", 0.15),
        ("Handel", 0.07),
        ("Primärproduktion", 0.02),
    ]:
        print(f"    {sektor:28} {anteil*100:>4.0f}%  {LEBENSMITTEL_ABFALL_T*anteil/1e6:.1f} Mio t")


if __name__ == "__main__":
    print("KOSTENMODELL GROSSE BEWEGUNG")
    print("Alle Zahlen reproduzierbar. Annahmen am Script-Kopf.")
    sektion_letzte_meile()
    sektion_schiene()
    sektion_ticket()
    sektion_gesamt()
    sektion_ernaehrung()
    print()
