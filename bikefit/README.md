# RoadFit – Sitzpositions-Visualisierung für Rennräder

Eine eigenständige, abhängigkeitsfreie Web-App (reines HTML/CSS/JS, kein Build-Schritt):
Körpermaße eingeben, Rennrad über das Such-Dropdown wählen und die daraus resultierende
Sitzposition maßstabsgetreu als Seitenansicht ansehen – inklusive Rahmengrößen-Empfehlung,
Fit-Kennzahlen und optionalem Überlagerungs-Vergleich mit einem zweiten Rad.

## Starten

Einfach `bikefit/index.html` im Browser öffnen (Doppelklick genügt) oder z. B.:

```bash
npx serve bikefit
# oder
python3 -m http.server -d bikefit 8080
```

## Benötigte Körpermaße

| Maß | Messung | Auto-Schätzung |
|---|---|---|
| Körpergröße | ohne Schuhe | – |
| Schrittlänge | Boden bis Schritt, innen (Buch an die Wand) | ≈ 47 % der Körpergröße |
| Oberkörperlänge | Schritt bis Schultergelenk | ≈ 29 % der Körpergröße |
| Armlänge | Schultergelenk bis Handwurzel | ≈ 33 % der Körpergröße |

Die Schätz-Buttons füllen die Werte aus der Körpergröße, gemessene Werte sind immer genauer.

## Berechnungsgrundlagen

- **Sattelhöhe**: 0,883 × Schrittlänge (LeMond-Methode, Tretlager → Satteloberkante).
- **Rahmenzeichnung**: aus Stack, Reach, Sitz-/Lenkwinkel, Kettenstrebe, Radstand und
  Tretlagerabsenkung der Original-Herstellergeometrie (Tretlager = Ursprung).
- **Fahrermodell**: anthropometrische Segmentlängen (Oberschenkel ≈ 24,5 %, Unterschenkel
  ≈ 28,5 % der Körpergröße nach Winter); Schulterposition als Kreisschnitt aus
  Oberkörper- und Armlänge zur Griffposition auf den Hoods.
- **Fit-Stil** (Komfort / Sportlich / Aggressiv) variiert Spacerhöhe, Vorbaulänge und -winkel.
- **Kennzahlen**: Rumpfwinkel, Kniewinkel am unteren Totpunkt (Ideal 25–40°),
  Sattelüberhöhung, Stack-to-Reach, Abstand Sattel–Griff.

## Geometriedaten & Quellen

Die Daten liegen in [`bikes-data.js`](bikes-data.js) – pro Modell mit Link auf die
offizielle Hersteller-Geometrieseite (Canyon, CUBE, Cannondale, Trek, Giant, Rose)
und Datenstand.

**Wichtiger Hinweis zur Datenerhebung:** Der direkte automatisierte Abruf der
Herstellerseiten war aus dieser Umgebung heraus durch die Netzwerk-Richtlinie
(Egress-Proxy) blockiert. Die Werte wurden daher aus den veröffentlichten
Geometrietabellen der Hersteller zusammengetragen und – wo möglich – per Websuche
gegen die Originalangaben verifiziert (u. a. vollständige Stack/Reach-Reihen für
Trek Madone Gen 8, Trek Domane Gen 4, Giant TCR, Cube Attain, Canyon Aeroad sowie
die komplette Rose-XLITE-Tabelle inkl. Winkel). Einzelne Detailwerte (Radstand,
Kettenstrebe, BB-Drop, einzelne Winkel und Zwischengrößen) sind aus den
Herstellerdiagrammen abgeleitet bzw. genähert. Vor einer Kaufentscheidung immer die
verlinkte Original-Geometrietabelle prüfen – die App zeigt dafür je Modell die Quelle an.

## Neues Modell hinzufügen

In `bikes-data.js` einen Eintrag mit `brand`, `model`, `category`, `source.url`
(Hersteller-Geometrieseite) und den Größenzeilen (`stack`, `reach`, `sta`, `hta`,
`cs`, `wb`, `bbDrop`, Körpergrößenbereich `minH`/`maxH`) ergänzen – das Dropdown,
die Größenempfehlung und die Visualisierung übernehmen es automatisch.

## Haftungsausschluss

Die App ersetzt kein professionelles Bikefitting; alle Angaben ohne Gewähr.
