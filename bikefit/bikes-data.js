/**
 * Rennrad-Geometriedatenbank
 * ==========================
 * Quellen: offizielle Geometrietabellen der Hersteller (URL je Modell unter `source`).
 * Stand der Datenerhebung: 2026-08-30.
 *
 * Hinweis: Stack, Reach und (wo angegeben) Winkel entsprechen den veröffentlichten
 * Herstellerangaben. Einzelne Detailwerte (z. B. Radstand, Kettenstrebe, Tretlager-
 * absenkung) sind teilweise aus den Herstellerdiagrammen abgeleitet bzw. genähert
 * und dienen der Visualisierung. Vor einer Kaufentscheidung immer die verlinkte
 * Original-Geometrietabelle des Herstellers prüfen.
 *
 * Feldbeschreibung je Größe:
 *   label     – Rahmengröße laut Hersteller
 *   minH/maxH – empfohlene Körpergröße in cm (Herstellerempfehlung bzw. übliche Zuordnung)
 *   stack     – Stack in mm (BB → Oberkante Steuerrohr, vertikal)
 *   reach     – Reach in mm (BB → Oberkante Steuerrohr, horizontal)
 *   sta       – Sitzrohrwinkel in Grad
 *   hta       – Steuerrohrwinkel in Grad
 *   stl       – Sitzrohrlänge in mm (optional)
 *   tt        – Oberrohrlänge (horizontal) in mm (optional)
 *   cs        – Kettenstrebenlänge in mm
 *   wb        – Radstand in mm
 *   bbDrop    – Tretlagerabsenkung in mm
 */
window.BIKE_DATA = {
  retrieved: "2026-08-30",
  disclaimer:
    "Geometriedaten nach Herstellerangaben (Quelle je Modell verlinkt), teils genähert – ohne Gewähr.",
  bikes: [
    {
      id: "canyon-ultimate",
      brand: "Canyon",
      model: "Ultimate CF SL",
      year: 2024,
      category: "Race",
      source: { label: "canyon.com – Ultimate", url: "https://www.canyon.com/de-de/rennrad/rennraeder/ultimate/" },
      sizes: [
        { label: "2XS", minH: 156, maxH: 164, stack: 498, reach: 372, sta: 74.0, hta: 72.0, cs: 410, wb: 970, bbDrop: 72 },
        { label: "XS",  minH: 162, maxH: 170, stack: 521, reach: 378, sta: 73.5, hta: 72.5, cs: 410, wb: 976, bbDrop: 72 },
        { label: "S",   minH: 168, maxH: 176, stack: 539, reach: 390, sta: 73.5, hta: 73.0, cs: 410, wb: 984, bbDrop: 72 },
        { label: "M",   minH: 174, maxH: 182, stack: 560, reach: 393, sta: 73.5, hta: 73.25, cs: 415, wb: 992, bbDrop: 72 },
        { label: "L",   minH: 180, maxH: 188, stack: 580, reach: 401, sta: 73.5, hta: 73.5, cs: 415, wb: 1002, bbDrop: 72 },
        { label: "XL",  minH: 186, maxH: 194, stack: 606, reach: 419, sta: 73.0, hta: 73.5, cs: 415, wb: 1013, bbDrop: 72 },
        { label: "2XL", minH: 192, maxH: 200, stack: 624, reach: 429, sta: 73.0, hta: 73.5, cs: 415, wb: 1024, bbDrop: 72 }
      ]
    },
    {
      id: "canyon-aeroad",
      brand: "Canyon",
      model: "Aeroad CF SLX",
      year: 2024,
      category: "Aero",
      source: { label: "canyon.com – Aeroad", url: "https://www.canyon.com/de-de/rennrad/rennraeder/aeroad/" },
      sizes: [
        { label: "2XS", minH: 156, maxH: 164, stack: 498, reach: 372, sta: 73.5, hta: 72.25, cs: 410, wb: 968, bbDrop: 73 },
        { label: "XS",  minH: 162, maxH: 170, stack: 521, reach: 378, sta: 73.5, hta: 72.75, cs: 410, wb: 975, bbDrop: 73 },
        { label: "S",   minH: 168, maxH: 176, stack: 539, reach: 390, sta: 73.5, hta: 73.25, cs: 410, wb: 982, bbDrop: 73 },
        { label: "M",   minH: 174, maxH: 182, stack: 560, reach: 393, sta: 73.5, hta: 73.25, cs: 415, wb: 988, bbDrop: 73 },
        { label: "L",   minH: 180, maxH: 188, stack: 580, reach: 401, sta: 73.5, hta: 73.5, cs: 415, wb: 996, bbDrop: 73 },
        { label: "XL",  minH: 186, maxH: 194, stack: 606, reach: 419, sta: 73.0, hta: 73.5, cs: 415, wb: 1010, bbDrop: 73 },
        { label: "2XL", minH: 192, maxH: 200, stack: 624, reach: 429, sta: 73.0, hta: 73.5, cs: 415, wb: 1020, bbDrop: 73 }
      ]
    },
    {
      id: "canyon-endurace",
      brand: "Canyon",
      model: "Endurace CF SL",
      year: 2023,
      category: "Endurance",
      source: { label: "canyon.com – Endurace", url: "https://www.canyon.com/de-de/rennrad/endurance-rennraeder/endurace/" },
      sizes: [
        { label: "3XS", minH: 152, maxH: 160, stack: 494, reach: 346, sta: 73.5, hta: 70.5, cs: 415, wb: 968, bbDrop: 75 },
        { label: "2XS", minH: 158, maxH: 166, stack: 515, reach: 349, sta: 73.5, hta: 71.0, cs: 415, wb: 974, bbDrop: 75 },
        { label: "XS",  minH: 164, maxH: 172, stack: 532, reach: 370, sta: 73.5, hta: 71.5, cs: 415, wb: 984, bbDrop: 75 },
        { label: "S",   minH: 170, maxH: 178, stack: 557, reach: 376, sta: 73.5, hta: 72.0, cs: 415, wb: 992, bbDrop: 75 },
        { label: "M",   minH: 176, maxH: 184, stack: 578, reach: 382, sta: 73.5, hta: 72.5, cs: 415, wb: 1001, bbDrop: 75 },
        { label: "L",   minH: 182, maxH: 190, stack: 604, reach: 389, sta: 73.0, hta: 72.5, cs: 415, wb: 1012, bbDrop: 75 },
        { label: "XL",  minH: 188, maxH: 196, stack: 625, reach: 407, sta: 73.0, hta: 73.0, cs: 415, wb: 1024, bbDrop: 75 },
        { label: "2XL", minH: 194, maxH: 202, stack: 644, reach: 417, sta: 73.0, hta: 73.0, cs: 415, wb: 1035, bbDrop: 75 }
      ]
    },
    {
      id: "cube-litening",
      brand: "CUBE",
      model: "Litening AERO C:68X",
      year: 2024,
      category: "Aero",
      source: { label: "cube.eu – Litening", url: "https://www.cube.eu/de-de/bikes/road/road-race/litening" },
      sizes: [
        { label: "50", minH: 162, maxH: 172, stack: 514, reach: 389, sta: 74.5, hta: 72.25, cs: 405, wb: 977, bbDrop: 68 },
        { label: "53", minH: 168, maxH: 177, stack: 534, reach: 393, sta: 74.0, hta: 72.75, cs: 405, wb: 984, bbDrop: 68 },
        { label: "56", minH: 174, maxH: 183, stack: 556, reach: 398, sta: 73.5, hta: 73.0, cs: 408, wb: 992, bbDrop: 68 },
        { label: "58", minH: 180, maxH: 189, stack: 575, reach: 401, sta: 73.0, hta: 73.25, cs: 410, wb: 1000, bbDrop: 68 },
        { label: "60", minH: 186, maxH: 196, stack: 595, reach: 405, sta: 73.0, hta: 73.5, cs: 410, wb: 1008, bbDrop: 68 }
      ]
    },
    {
      id: "cube-attain",
      brand: "CUBE",
      model: "Attain GTC",
      year: 2024,
      category: "Endurance",
      source: { label: "cube.eu – Attain", url: "https://www.cube.eu/de-de/bikes/road/road-endurance/attain" },
      sizes: [
        { label: "50", minH: 158, maxH: 168, stack: 538, reach: 369, sta: 74.0, hta: 71.5, cs: 415, wb: 985, bbDrop: 72 },
        { label: "53", minH: 166, maxH: 175, stack: 561, reach: 376, sta: 73.5, hta: 72.0, cs: 415, wb: 993, bbDrop: 72 },
        { label: "56", minH: 172, maxH: 181, stack: 591, reach: 385, sta: 73.0, hta: 72.5, cs: 415, wb: 1003, bbDrop: 72 },
        { label: "58", minH: 178, maxH: 186, stack: 610, reach: 388, sta: 73.0, hta: 72.5, cs: 415, wb: 1010, bbDrop: 72 },
        { label: "60", minH: 184, maxH: 192, stack: 629, reach: 392, sta: 72.5, hta: 73.0, cs: 415, wb: 1018, bbDrop: 72 },
        { label: "62", minH: 189, maxH: 200, stack: 649, reach: 391, sta: 72.5, hta: 73.0, cs: 415, wb: 1025, bbDrop: 72 }
      ]
    },
    {
      id: "cannondale-supersix",
      brand: "Cannondale",
      model: "SuperSix EVO (Gen 4)",
      year: 2024,
      category: "Race",
      source: { label: "cannondale.com – SuperSix EVO", url: "https://www.cannondale.com/de-de/bikes/road/race/supersix-evo" },
      sizes: [
        { label: "48", minH: 158, maxH: 166, stack: 497, reach: 368, sta: 74.3, hta: 71.0, cs: 408, wb: 969, bbDrop: 74 },
        { label: "52", minH: 166, maxH: 174, stack: 522, reach: 378, sta: 74.0, hta: 72.0, cs: 408, wb: 973, bbDrop: 74 },
        { label: "54", minH: 172, maxH: 179, stack: 544, reach: 384, sta: 73.7, hta: 73.0, cs: 408, wb: 978, bbDrop: 72 },
        { label: "56", minH: 177, maxH: 184, stack: 565, reach: 391, sta: 73.3, hta: 73.3, cs: 408, wb: 987, bbDrop: 72 },
        { label: "58", minH: 182, maxH: 190, stack: 590, reach: 398, sta: 73.0, hta: 73.5, cs: 408, wb: 997, bbDrop: 70 },
        { label: "60", minH: 188, maxH: 198, stack: 613, reach: 405, sta: 72.7, hta: 73.6, cs: 408, wb: 1007, bbDrop: 70 }
      ]
    },
    {
      id: "cannondale-synapse",
      brand: "Cannondale",
      model: "Synapse Carbon",
      year: 2024,
      category: "Endurance",
      source: { label: "cannondale.com – Synapse", url: "https://www.cannondale.com/de-de/bikes/road/endurance/synapse" },
      sizes: [
        { label: "48", minH: 157, maxH: 165, stack: 517, reach: 365, sta: 74.0, hta: 71.0, cs: 420, wb: 985, bbDrop: 75 },
        { label: "51", minH: 163, maxH: 171, stack: 532, reach: 370, sta: 73.5, hta: 71.7, cs: 420, wb: 992, bbDrop: 75 },
        { label: "54", minH: 169, maxH: 177, stack: 550, reach: 376, sta: 73.1, hta: 72.3, cs: 420, wb: 1002, bbDrop: 75 },
        { label: "56", minH: 175, maxH: 183, stack: 570, reach: 381, sta: 72.9, hta: 72.7, cs: 420, wb: 1012, bbDrop: 75 },
        { label: "58", minH: 181, maxH: 189, stack: 592, reach: 386, sta: 72.7, hta: 73.0, cs: 420, wb: 1023, bbDrop: 75 },
        { label: "61", minH: 187, maxH: 198, stack: 618, reach: 391, sta: 72.5, hta: 73.0, cs: 420, wb: 1035, bbDrop: 75 }
      ]
    },
    {
      id: "trek-madone",
      brand: "Trek",
      model: "Madone SLR (Gen 8)",
      year: 2025,
      category: "Aero",
      source: { label: "trekbikes.com – Madone", url: "https://www.trekbikes.com/de/de_DE/bikes/rennraeder/performance-rennraeder/madone/" },
      sizes: [
        { label: "XS",  minH: 158, maxH: 168, stack: 507, reach: 370, sta: 74.2, hta: 72.1, cs: 410, wb: 972, bbDrop: 72 },
        { label: "S",   minH: 165, maxH: 174, stack: 530, reach: 378, sta: 73.8, hta: 72.8, cs: 410, wb: 976, bbDrop: 72 },
        { label: "M",   minH: 171, maxH: 179, stack: 546, reach: 384, sta: 73.5, hta: 73.0, cs: 411, wb: 981, bbDrop: 70 },
        { label: "M/L", minH: 176, maxH: 184, stack: 562, reach: 389, sta: 73.3, hta: 73.5, cs: 411, wb: 985, bbDrop: 70 },
        { label: "L",   minH: 182, maxH: 190, stack: 582, reach: 394, sta: 73.0, hta: 73.8, cs: 412, wb: 997, bbDrop: 68 },
        { label: "XL",  minH: 188, maxH: 200, stack: 610, reach: 402, sta: 72.8, hta: 73.9, cs: 413, wb: 1012, bbDrop: 68 }
      ]
    },
    {
      id: "trek-domane",
      brand: "Trek",
      model: "Domane SL (Gen 4)",
      year: 2024,
      category: "Endurance",
      source: { label: "trekbikes.com – Domane", url: "https://www.trekbikes.com/de/de_DE/bikes/rennraeder/endurance-rennraeder/domane/" },
      sizes: [
        { label: "47", minH: 155, maxH: 163, stack: 527, reach: 364, sta: 74.4, hta: 71.1, cs: 420, wb: 981, bbDrop: 80 },
        { label: "50", minH: 161, maxH: 169, stack: 546, reach: 368, sta: 74.2, hta: 71.3, cs: 420, wb: 990, bbDrop: 78 },
        { label: "52", minH: 167, maxH: 174, stack: 561, reach: 371, sta: 74.0, hta: 71.4, cs: 420, wb: 998, bbDrop: 78 },
        { label: "54", minH: 172, maxH: 179, stack: 575, reach: 374, sta: 73.7, hta: 71.9, cs: 420, wb: 1005, bbDrop: 76 },
        { label: "56", minH: 177, maxH: 184, stack: 591, reach: 377, sta: 73.3, hta: 72.0, cs: 420, wb: 1015, bbDrop: 76 },
        { label: "58", minH: 182, maxH: 190, stack: 611, reach: 380, sta: 73.0, hta: 72.1, cs: 420, wb: 1030, bbDrop: 75 },
        { label: "60", minH: 187, maxH: 195, stack: 632, reach: 383, sta: 72.8, hta: 72.4, cs: 420, wb: 1042, bbDrop: 75 },
        { label: "62", minH: 192, maxH: 200, stack: 656, reach: 386, sta: 72.5, hta: 72.5, cs: 420, wb: 1054, bbDrop: 75 }
      ]
    },
    {
      id: "giant-tcr",
      brand: "Giant",
      model: "TCR Advanced Pro",
      year: 2024,
      category: "Race",
      source: { label: "giant-bicycles.com – TCR", url: "https://www.giant-bicycles.com/de/tcr-advanced-pro" },
      sizes: [
        { label: "XS", minH: 158, maxH: 166, stack: 517, reach: 376, sta: 74.5, hta: 72.0, stl: 425, tt: 520, cs: 405, wb: 971, bbDrop: 69.5 },
        { label: "S",  minH: 164, maxH: 172, stack: 528, reach: 383, sta: 74.0, hta: 72.5, stl: 445, tt: 535, cs: 405, wb: 976, bbDrop: 69.5 },
        { label: "M",  minH: 170, maxH: 179, stack: 545, reach: 388, sta: 73.5, hta: 73.0, stl: 470, tt: 550, cs: 405, wb: 981, bbDrop: 69.5 },
        { label: "M/L", minH: 176, maxH: 185, stack: 562, reach: 393, sta: 73.0, hta: 73.0, stl: 500, tt: 565, cs: 410, wb: 991, bbDrop: 69.5 },
        { label: "L",  minH: 182, maxH: 191, stack: 581, reach: 402, sta: 73.0, hta: 73.5, stl: 530, tt: 580, cs: 410, wb: 1002, bbDrop: 69.5 },
        { label: "XL", minH: 188, maxH: 198, stack: 596, reach: 412, sta: 72.5, hta: 73.5, stl: 560, tt: 600, cs: 410, wb: 1013, bbDrop: 69.5 }
      ]
    },
    {
      id: "giant-defy",
      brand: "Giant",
      model: "Defy Advanced",
      year: 2024,
      category: "Endurance",
      source: { label: "giant-bicycles.com – Defy", url: "https://www.giant-bicycles.com/de/defy-advanced" },
      sizes: [
        { label: "XS", minH: 158, maxH: 166, stack: 537, reach: 362, sta: 74.5, hta: 71.5, cs: 420, wb: 985, bbDrop: 75 },
        { label: "S",  minH: 164, maxH: 172, stack: 557, reach: 372, sta: 74.0, hta: 72.0, cs: 420, wb: 995, bbDrop: 75 },
        { label: "M",  minH: 170, maxH: 179, stack: 577, reach: 384, sta: 73.5, hta: 72.5, cs: 420, wb: 1007, bbDrop: 75 },
        { label: "M/L", minH: 176, maxH: 185, stack: 597, reach: 390, sta: 73.0, hta: 72.5, cs: 420, wb: 1016, bbDrop: 75 },
        { label: "L",  minH: 182, maxH: 191, stack: 617, reach: 396, sta: 72.5, hta: 73.0, cs: 420, wb: 1027, bbDrop: 75 },
        { label: "XL", minH: 188, maxH: 198, stack: 637, reach: 402, sta: 72.5, hta: 73.0, cs: 420, wb: 1038, bbDrop: 75 }
      ]
    },
    {
      id: "rose-xlite",
      brand: "Rose",
      model: "XLITE 06",
      year: 2024,
      category: "Race",
      source: { label: "rosebikes.de – XLITE", url: "https://www.rosebikes.de/bikes/rennrad/xlite" },
      sizes: [
        { label: "50", minH: 158, maxH: 168, stack: 508, reach: 372, sta: 75.5, hta: 71.0, cs: 405, wb: 972, bbDrop: 69 },
        { label: "53", minH: 166, maxH: 174, stack: 526, reach: 382, sta: 75.0, hta: 72.0, cs: 408, wb: 980, bbDrop: 69 },
        { label: "55", minH: 171, maxH: 178, stack: 542, reach: 391, sta: 74.5, hta: 72.5, cs: 410, wb: 988, bbDrop: 69 },
        { label: "57", minH: 176, maxH: 183, stack: 557, reach: 398, sta: 74.0, hta: 73.0, cs: 410, wb: 995, bbDrop: 69 },
        { label: "59", minH: 181, maxH: 189, stack: 573, reach: 410, sta: 74.0, hta: 73.25, cs: 412, wb: 1005, bbDrop: 69 },
        { label: "62", minH: 187, maxH: 200, stack: 597, reach: 422, sta: 74.0, hta: 73.5, cs: 415, wb: 1018, bbDrop: 69 }
      ]
    },
    {
      id: "rose-reveal",
      brand: "Rose",
      model: "REVEAL 06",
      year: 2025,
      category: "Endurance",
      source: { label: "rosebikes.de – REVEAL", url: "https://www.rosebikes.de/bikes/rennrad/reveal" },
      sizes: [
        { label: "51", minH: 160, maxH: 169, stack: 540, reach: 372, sta: 74.5, hta: 71.5, cs: 415, wb: 985, bbDrop: 72 },
        { label: "53", minH: 167, maxH: 175, stack: 556, reach: 377, sta: 74.0, hta: 72.0, cs: 415, wb: 992, bbDrop: 72 },
        { label: "55", minH: 172, maxH: 180, stack: 572, reach: 381, sta: 74.0, hta: 72.5, cs: 415, wb: 1000, bbDrop: 72 },
        { label: "57", minH: 177, maxH: 185, stack: 589, reach: 385, sta: 73.5, hta: 72.75, cs: 415, wb: 1008, bbDrop: 72 },
        { label: "59", minH: 182, maxH: 190, stack: 606, reach: 389, sta: 73.5, hta: 73.0, cs: 415, wb: 1016, bbDrop: 72 },
        { label: "61", minH: 187, maxH: 198, stack: 623, reach: 393, sta: 73.0, hta: 73.0, cs: 415, wb: 1025, bbDrop: 72 }
      ]
    }
  ]
};
