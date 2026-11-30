/* Lehrplan, MSK-Kurs, Diktat-Regeln, Normalbefund-Bausteine */
(function () {
  window.RT_PLAN = [
    { w: 1, d: 1, t: 'Systematik & Normalbefunde', f: 'Wiedereinstieg: Befundstruktur, Normalbefund flüssig diktieren', cases: ['neuro-normal', 'thx-normal'], read: 'regeln' },
    { w: 1, d: 2, t: 'Neuro-Notfall I', f: 'Schlaganfall, Blutung, SDH – Lyse-/OP-relevante Aussagen zuerst', cases: ['neuro-mca', 'neuro-ich', 'neuro-sdh'] },
    { w: 1, d: 3, t: 'Thorax-Röntgen I', f: 'Pneumonie, Erguss, Stauung – Systematik und Stadien', cases: ['thx-pneumonie', 'thx-erguss', 'thx-stauung'] },
    { w: 1, d: 4, t: 'MSK: Obere Extremität', f: 'Frakturbeschreibung nach Schema, Fettpolster, Skaphoid', cases: ['msk-radius', 'msk-scaphoid', 'msk-radiuskopf'], lesson: 'msk-l0', msk: true },
    { w: 1, d: 5, t: 'Akutes Abdomen I', f: 'Appendizitis, Urolithiasis, Cholezystitis', cases: ['abd-appendizitis', 'abd-urolith', 'abd-cholezystitis'] },
    { w: 1, d: 6, t: 'Thorax-Röntgen II (Intensiv)', f: 'Pneumothorax, Fremdmaterial, Hili', cases: ['thx-ptx', 'thx-lage', 'thx-sarkoidose'] },
    { w: 1, d: 7, t: 'Wiederholung Woche 1', f: '4 Zufallsfälle aus Woche 1 – ohne Hilfen diktieren', mode: 'review', fromDays: [1, 2, 3, 4, 5, 6], n: 4 },

    { w: 2, d: 8, t: 'Neuro-Trauma & SAB', f: 'EDH, chronisches SDH, SAB – Messen, Herniationszeichen, Fisher', cases: ['neuro-edh', 'neuro-csdh', 'neuro-sab'] },
    { w: 2, d: 9, t: 'Gefäßnotfälle', f: 'LAE, Dissektion, rAAA – kritische Befunde kommunizieren', cases: ['thx-le', 'thx-dissektion', 'abd-raaa'] },
    { w: 2, d: 10, t: 'MSK: Schulter', f: 'Luxation, Rotatorenmanschette', cases: ['msk-schulterlux', 'msk-ssp'], lesson: 'msk-l2', msk: true },
    { w: 2, d: 11, t: 'Akutes Abdomen II', f: 'Ileus, Perforation, Divertikulitis (CDD)', cases: ['abd-ileus', 'abd-perforation', 'abd-divertikulitis'] },
    { w: 2, d: 12, t: 'MSK: Hüfte & Becken', f: 'Schenkelhals vs. pertrochantär, Garden, AO 31', cases: ['msk-garden', 'msk-pertroch'], lesson: 'msk-l3', msk: true },
    { w: 2, d: 13, t: 'Abdomen III', f: 'Pankreatitis (Atlanta), Mesenterialischämie, Milztrauma (AAST)', cases: ['abd-pankreatitis', 'abd-mesenterial', 'abd-milz'] },
    { w: 2, d: 14, t: 'Wiederholung Woche 2', f: '4 Zufallsfälle aus Woche 2', mode: 'review', fromDays: [8, 9, 10, 11, 12, 13], n: 4 },

    { w: 3, d: 15, t: 'Lunge onkologisch', f: 'Fleischner, TNM, Lymphknotenstationen', cases: ['thx-rundherd', 'thx-bc'] },
    { w: 3, d: 16, t: 'MSK: Sprunggelenk & Knie-Trauma', f: 'Weber, Schatzker, Lipohämarthros', cases: ['msk-weber', 'msk-schatzker'], lesson: 'msk-l4', msk: true },
    { w: 3, d: 17, t: 'Leber', f: 'Metastasen, Hämangiom, HCC/LI-RADS', cases: ['abd-lebermets', 'abd-haemangiom', 'abd-hcc'] },
    { w: 3, d: 18, t: 'Neuro-Onkologie', f: 'Glioblastom, Metastasen, Meningeom – intra- vs. extraaxial', cases: ['neuro-gbm', 'neuro-mets', 'neuro-meningeom'] },
    { w: 3, d: 19, t: 'MSK: Arthrose & Kinder', f: 'Kellgren-Lawrence, Salter-Harris, Gartland', cases: ['msk-gonarthrose', 'msk-sh2', 'msk-gartland'], lesson: 'msk-l6', msk: true },
    { w: 3, d: 20, t: 'Niere & Prostata', f: 'Bosniak 2019, NCC-Staging, PI-RADS', cases: ['abd-bosniak', 'abd-ncc', 'abd-pirads'] },
    { w: 3, d: 21, t: 'Wiederholung Woche 3', f: '4 Zufallsfälle aus Woche 3', mode: 'review', fromDays: [15, 16, 17, 18, 19, 20], n: 4 },

    { w: 4, d: 22, t: 'Neuro-MRT', f: 'MS (McDonald), Wake-up-Stroke, NPH', cases: ['neuro-ms', 'neuro-dwi', 'neuro-nph'] },
    { w: 4, d: 23, t: 'MSK: Wirbelsäule', f: 'AO Spine, Genant/OF, Bandscheiben-Nomenklatur', cases: ['msk-lwk1', 'msk-genant', 'msk-bsv'], lesson: 'msk-l7', msk: true },
    { w: 4, d: 24, t: 'MSK: Knie-MRT', f: 'Kreuzband, Meniskus – Checkliste', cases: ['msk-vkb', 'msk-meniskus'], lesson: 'msk-l8', msk: true },
    { w: 4, d: 25, t: 'HRCT & Infektion', f: 'UIP-Muster, Spondylodiszitis', cases: ['thx-uip', 'msk-spondylodiszitis'] },
    { w: 4, d: 26, t: 'Schwächen-Tag', f: 'Deine 4 schwächsten Fälle erneut diktieren', mode: 'weak', n: 4 },
    { w: 4, d: 27, t: 'MSK-Prüfung', f: '5 zufällige MSK-Fälle ohne Kurs-Hilfe', mode: 'random', n: 5, filter: { cat: 'MSK' }, msk: true },
    { w: 4, d: 28, t: 'Dienst-Simulation', f: '6 zufällige Klinik-Notfälle, Ziel: je ≤6 Minuten', mode: 'random', n: 6, filter: { ort: 'Klinik' } },
    { w: 4, d: 29, t: 'Praxis-Tag', f: '5 zufällige ambulante Fälle (Praxis)', mode: 'random', n: 5, filter: { ort: 'Praxis' } },
    { w: 4, d: 30, t: 'Abschlussprüfung', f: '8 Zufallsfälle aus allen Bereichen – Vergleich mit Woche 1', mode: 'random', n: 8 }
  ];

  window.RT_WEEKS = {
    1: 'Wiedereinstieg & Röntgen-Basics',
    2: 'Notfall-CT',
    3: 'Onkologie & elektive Fragestellungen',
    4: 'MRT-Spezialitäten & Prüfung'
  };

  window.RT_LESSONS = [
    {
      id: 'msk-l0', t: 'Grundlagen: Frakturen beschreiben', cases: ['msk-radius', 'msk-weber'],
      intro: 'Die meisten MSK-Befunde scheitern nicht am Erkennen, sondern an einer unvollständigen Beschreibung. Arbeite jede Fraktur mit demselben Schema ab – dann fehlt nichts.',
      schema: ['Untersuchung: Region, Seite, Anzahl der Ebenen (mind. 2!)', 'Knochen und Lokalisation: proximal / Schaft (Drittel) / distal; epi-, meta-, diaphysär', 'Frakturverlauf: quer, schräg, spiral, mehrfragmentär, Trümmer; Impaktion', 'Gelenkbeteiligung: extra- oder intraartikulär, Stufe (mm), Spalt', 'Dislokation: ad axim (Winkel), ad latus (Schaftbreite), ad longitudinem (Verkürzung/Distraktion), ad peripheriam (Rotation)', 'Weichteile: Schwellung, Fettpolster, Luft (offen?), Fremdkörper', 'Begleitverletzungen und Nachbargelenke', 'Klassifikation (AO/OTA oder Eponym) + Konsequenz (stabil/instabil, CT empfohlen?)'],
      merke: ['Eine Ebene ist keine Ebene.', 'Wo eine Fraktur ist, such die zweite (Ring-Prinzip: Unterarm, Unterschenkel, Becken).', 'Kinder: immer Wachstumsfuge und Salter-Harris.', 'Unsicher? Dann „kein sicherer Frakturnachweis“ + Empfehlung (CT/MRT, Kontrolle in 10–14 Tagen).'],
      norm: [['Radiale Inklination', 'ca. 22°'], ['Palmarneigung distaler Radius', 'ca. 11°'], ['Radiale Länge', 'ca. 11 mm'], ['Medial clear space OSG', '≤4 mm'], ['Akromiohumeraler Abstand', '≥7 mm']]
    },
    {
      id: 'msk-l1', t: 'Obere Extremität (Handgelenk, Ellenbogen)', cases: ['msk-radius', 'msk-scaphoid', 'msk-radiuskopf'],
      intro: 'Handgelenk und Ellenbogen sind die häufigsten MSK-Röntgen im Dienst. Achte besonders auf indirekte Zeichen (Fettpolster, Skaphoid-Fettstreifen) – sie verraten okkulte Frakturen.',
      schema: ['Handgelenk: Radius (Inklination, Neigung, Länge), Ulna/Styloid, DRUG, Karpalreihen (Gilula-Bögen), SL-Abstand (<3 mm), Skaphoid', 'Ellenbogen: Fettpolster anterior/posterior, vordere Humeruslinie, radiokapitelläre Linie, Radiuskopf, Olekranon, Epikondylen'],
      merke: ['Posteriores Fettpolster sichtbar = Erguss = okkulte Fraktur bis zum Beweis des Gegenteils.', 'Skaphoid: Bis 20 % initial röntgenokkult.', 'Gilula-Bögen unterbrochen → Luxation (perilunär).'],
      norm: [['SL-Abstand', '<3 mm'], ['Ulnavarianz', 'neutral ±2 mm'], ['Radiokapitelläre Linie', 'trifft Capitulum in jeder Ebene']]
    },
    {
      id: 'msk-l2', t: 'Schulter (Röntgen & MRT)', cases: ['msk-schulterlux', 'msk-ssp'],
      intro: 'Röntgen: Luxation und Frakturen. MRT: Rotatorenmanschette, Labrum, Bizepssehne. Für Chirurgen zählen Größe, Retraktion und Muskelqualität.',
      schema: ['Röntgen: Gelenkstellung (a.p. + Y/axial), Humeruskopf (Hill-Sachs), Glenoid (Bankart), Tuberculum, Collum, AC-Gelenk, Klavikula', 'MRT: Supraspinatus → Infraspinatus → Subscapularis (axial!) → Teres minor → lange Bizepssehne (Pulley) → Labrum → Knorpel → Bursa → AC-Gelenk/Akromion → Muskelqualität (Goutallier)'],
      merke: ['Hintere Luxation wird in a.p. übersehen – immer 2. Ebene.', 'Rotatorenmanschette: Partial (Ellman) vs. transmural; Größe (Bateman), Retraktion (Patte), Atrophie (Goutallier).'],
      norm: [['Akromiohumeraler Abstand', '≥7 mm'], ['AC-Gelenkspalt', '≤7 mm'], ['Korakoklavikulärer Abstand', '≤13 mm']]
    },
    {
      id: 'msk-l3', t: 'Hüfte & Becken', cases: ['msk-garden', 'msk-pertroch'],
      intro: 'Hüftnahe Frakturen beim Älteren sind Routine – Garden (Schenkelhals) und AO 31A (Trochanter) entscheiden über Endoprothese vs. Osteosynthese.',
      schema: ['Beckenübersicht + Hüfte axial', 'Shenton-Ménard-Linie, Kortikalis Schenkelhals, Trabekelverlauf', 'Trochanter major/minor, laterale Wand', 'Beckenring (Schambeinäste!), ISG, Gegenseite', 'Osteolysen (pathologische Fraktur?)'],
      merke: ['Schmerz + Röntgen negativ beim Älteren → CT oder MRT (okkulte Fraktur).', 'Schambeinastfraktur ist die häufigste Alternativdiagnose.'],
      norm: [['CCD-Winkel', '125–135°'], ['Centrum-Ecken-Winkel (LCE)', '>25°']]
    },
    {
      id: 'msk-l4', t: 'Sprunggelenk & Knie (Trauma)', cases: ['msk-weber', 'msk-schatzker'],
      intro: 'OSG: Weber + Stabilität. Knie: Tibiakopf, Patella, Lipohämarthros, Segond. Ottawa-Regeln steuern die Indikation.',
      schema: ['OSG: Außenknöchel (Höhe zur Syndesmose), Innenknöchel, Hinterkante (Volkmann), Malleolengabel, medial clear space, Talus, Basis Os metatarsale V', 'Knie: Tibiaplateau (Impression), Femurkondylen, Patella, Fibulaköpfchen, Eminentia, Segond, Erguss/Lipohämarthros (horizontaler Strahl)'],
      merke: ['Medial clear space >4 mm → Deltaband-Insuffizienz → instabil.', 'Lipohämarthros = intraartikuläre Fraktur.', 'Segond-Fraktur → VKB-Ruptur in ~75–100 %.'],
      norm: [['Medial clear space', '≤4 mm'], ['Tibiofibulärer Clear Space (a.p.)', '<6 mm'], ['Insall-Salvati-Index', '0,8–1,2']]
    },
    {
      id: 'msk-l5', t: 'Degenerative Gelenkerkrankungen', cases: ['msk-gonarthrose'],
      intro: 'Arthrose-Befunde sind in der Praxis Alltag. Wichtig: Kompartimente einzeln bewerten, Grad angeben und entzündliche Muster nicht übersehen.',
      schema: ['Gelenkspaltverschmälerung (wo?), Osteophyten, subchondrale Sklerose, Geröllzysten, Deformität/Achse', 'Entzündliche Zeichen: gelenknahe Osteopenie, Erosionen, symmetrische Verschmälerung, Weichteilschwellung', 'Chondrokalzinose (Menisken, Faserknorpel)'],
      merke: ['Arthrose = Osteophyten + asymmetrische Verschmälerung; RA = Erosionen + symmetrisch, ohne Osteophyten.', 'Knie immer im Stehen beurteilen.'],
      norm: [['Kellgren-Lawrence', '0–4'], ['Normaler Kniegelenkspalt (stehend)', 'ca. 4–6 mm']]
    },
    {
      id: 'msk-l6', t: 'Kinder-Traumatologie', cases: ['msk-sh2', 'msk-gartland'],
      intro: 'Kinderknochen brechen anders: Wulst-, Grünholz-, Fugenverletzungen. Kenne die Ossifikationszentren, sonst hältst du Normalbefunde für Frakturen.',
      schema: ['Wachstumsfugen: Breite, Stufe, Salter-Harris', 'Ellenbogen: CRITOE (Capitulum 1 J., Radiuskopf 3, Epicondylus medialis/„internus“ 5, Trochlea 7, Olekranon 9, Epicondylus lateralis/„externus“ 11 – grobe Richtwerte)', 'Fettpolster, vordere Humeruslinie', 'Plastische Verbiegung, Wulst-/Grünholzfraktur', 'Misshandlung bedenken: metaphysäre Kantenabrisse, Rippenfrakturen dorsal, unterschiedlich alte Frakturen'],
      merke: ['Epicondylus medialis muss vor Trochlea sichtbar sein – sonst im Gelenk eingeklemmt!', 'Unklare Verletzungsmuster → Kinderschutz-Diagnostik.'],
      norm: [['Vordere Humeruslinie', 'schneidet mittleres Drittel des Capitulums'], ['Baumann-Winkel', 'ca. 70–75°']]
    },
    {
      id: 'msk-l7', t: 'Wirbelsäule (Trauma, Degeneration, Infektion)', cases: ['msk-lwk1', 'msk-genant', 'msk-bsv', 'msk-spondylodiszitis'],
      intro: 'Wirbelsäulenbefunde sind lang – Struktur hilft: erst Alignement und Höhenzählung, dann Wirbelkörper, Bandscheiben, Spinalkanal, Foramina, hintere Elemente, Weichteile.',
      schema: ['Höhenzählung festlegen (Übergangswirbel?)', 'Alignement (Lordose/Kyphose, Listhese in mm/Meyerding)', 'Wirbelkörper: Höhe, Endplatten, Hinterkante, Knochenmarksignal (T1/STIR)', 'Bandscheiben: Höhe, Signal (Pfirrmann), Herniation (Typ, Lage, Migration)', 'Spinalkanal (mm/qualitativ), Recessus, Neuroforamina, Wurzeln', 'Hintere Elemente: Facetten, Ligamentum flavum, PLC', 'Conus/Myelon, Paravertebralraum'],
      merke: ['Paramediane Hernie L4/5 → Wurzel L5; foraminale L4/5 → Wurzel L4.', 'Frische Fraktur = STIR-Ödem.', 'Bandscheibe hell + beide Endplatten ödematös = Spondylodiszitis bis zum Beweis des Gegenteils.'],
      norm: [['Sagittaler Spinalkanal lumbal', '>12 mm (relative Stenose 10–12, absolute <10 mm)'], ['Conus-Spitze', 'bis LWK 1/2']]
    },
    {
      id: 'msk-l8', t: 'Knie-MRT', cases: ['msk-vkb', 'msk-meniskus'],
      intro: 'Knie-MRT ist die häufigste MSK-MRT in Praxen. Eine feste Reihenfolge verhindert Auslassungen.',
      schema: ['Menisken: Innen (Hinterhorn!) → Außen; Signalgrad, Form, Extrusion, Wurzeln, Fragmente', 'Kreuzbänder: VKB (Verlauf zur Blumensaat-Linie), HKB', 'Seitenbänder: Innenband (Grad I–III), posterolaterale Ecke', 'Knorpel: Femorotibial, Femoropatellar (Outerbridge/ICRS)', 'Knochen: Bone Bruise-Muster, Frakturen, Osteonekrose', 'Streckapparat: Quadrizeps-, Patellarsehne, Retinakula, Patellaposition', 'Erguss, Baker-Zyste, Plica, Hoffa'],
      merke: ['Bone-Bruise-Muster erzählt den Unfallmechanismus (Pivot-Shift vs. Patellaluxation).', 'Riss = Signal an der Oberfläche in ≥2 Schichten.'],
      norm: [['Meniskusextrusion', '<3 mm'], ['Vordere Tibiatranslation', '<5–7 mm']]
    }
  ];

  window.RT_RULES = {
    struktur: [
      ['Untersuchung & Technik', 'Modalität, Region, KM (Phase), Besonderheiten. Bei Röntgen: Ebenen, stehend/liegend.'],
      ['Klinik & Fragestellung', 'Kurz übernehmen – die Beurteilung muss sie beantworten.'],
      ['Vergleich', '„Keine Voraufnahmen“ oder „Im Vergleich zur Voruntersuchung vom …“.'],
      ['Befund', 'Vom Wichtigsten zum Unwichtigen oder streng systematisch – beschreibend, mit Maßen, Seite, Lokalisation.'],
      ['Beurteilung', 'Nummeriert nach klinischer Relevanz. Erst die Antwort auf die Frage, dann Nebenbefunde. Diagnose + Klassifikation + Konsequenz/Empfehlung.'],
      ['Kommunikation', 'Kritische Befunde telefonisch übermitteln und mit Uhrzeit/Name dokumentieren.']
    ],
    do: [
      'Seiten ausschreiben: „rechts/links“, nie „re./li.“ – Diktiersoftware verwechselt Abkürzungen.',
      'Maße mit Einheit und Ebene: „3,5 x 2,8 x 3,0 cm (ap x lr x cc)“.',
      'Beschreiben im Befund, interpretieren in der Beurteilung.',
      'Relevante negative Befunde aktiv nennen („kein Ventrikeleinbruch“, „keine freie Luft“).',
      'Klassifikationen mit Namen und Version: „LI-RADS 5 (v2018)“, „Bosniak III (2019)“.',
      'Empfehlungen konkret: Was, wann, warum („CT-Kontrolle in 6–12 Monaten gemäß Fleischner 2017“).',
      'Kurze Sätze – beim Diktieren hilft die Struktur Satz für Satz.'
    ],
    dont: [
      'Kaskaden von Absicherungen („fraglich … nicht sicher auszuschließen … evtl.“) – lieber Wahrscheinlichkeit klar benennen.',
      '„Unauffällig“ ohne Inhalt bei einer gezielten Frage – sag, was du geprüft hast.',
      'Befundwiederholung in der Beurteilung ohne Interpretation.',
      'DD-Listen ohne Gewichtung – max. 2–3, nach Wahrscheinlichkeit.',
      '„Infiltrat“ als Diagnose – beschreibend „Konsolidierung“, interpretierend „Pneumonie“.'
    ],
    hedging: [
      ['Typisch für / vereinbar mit', 'hohe Wahrscheinlichkeit (>90 %)'],
      ['Am ehesten / wahrscheinlich', 'überwiegend wahrscheinlich (ca. 75 %)'],
      ['Möglich / DD', 'mittlere Wahrscheinlichkeit (ca. 50 %)'],
      ['Wenig wahrscheinlich', 'ca. 25 %'],
      ['Kein Hinweis auf', 'sehr unwahrscheinlich (<10 %)']
    ]
  };

  window.RT_TEMPLATES = [
    { t: 'CT Schädel nativ – Normalbefund', x: 'CT des Neurokraniums nativ. Keine Voraufnahmen.\nBefund: Altersentsprechend normal weite innere und äußere Liquorräume. Mittelständigkeit der Mittellinienstrukturen. Erhaltene Mark-Rinden-Differenzierung, keine umschriebenen Dichteanomalien im Hirnparenchym. Keine intra- oder extraaxiale Blutung. Basale Zisternen frei. Kalotte und Schädelbasis ohne Frakturnachweis. Miterfasste Nasennebenhöhlen und Mastoidzellen regelrecht belüftet.\nBeurteilung: Kein Nachweis einer intrakraniellen Blutung, Raumforderung oder frischen Ischämie (im Rahmen der CT-Sensitivität).' },
    { t: 'Röntgen Thorax pa/seitlich – Normalbefund', x: 'Röntgen Thorax in 2 Ebenen im Stehen. Keine Voraufnahmen.\nBefund: Herz normal groß, Mediastinum schlank und mittelständig. Hili regelrecht. Keine pulmonalvenöse Stauung. Keine Infiltrate, keine Rundherde. Zwerchfell glatt begrenzt, Recessus frei. Kein Pneumothorax. Knöcherner Thorax und Weichteile unauffällig.\nBeurteilung: Kein Nachweis einer akuten kardiopulmonalen Pathologie.' },
    { t: 'Röntgen Thorax liegend (Intensiv) – Grundgerüst', x: 'Röntgen Thorax ap im Liegen. Vergleich zur Voruntersuchung vom …\nFremdmaterial: Endotrachealtubus mit Spitze ca. … cm oberhalb der Carina. ZVK über die V. … mit Spitze in Projektion auf die distale V. cava superior. Magensonde subdiaphragmal. …\nBefund: Herz liegend …. Keine Stauungszeichen. Keine neu aufgetretenen Infiltrate. Kein größerer Erguss. Kein Pneumothorax, soweit in Liegendtechnik beurteilbar.\nBeurteilung: Fremdmaterial regelrecht. Im Verlauf …' },
    { t: 'CT Abdomen/Becken mit KM – Normalbefund', x: 'CT Abdomen/Becken mit KM i.v. in portalvenöser Phase. Keine Voraufnahmen.\nBefund: Leber normal groß, homogen, ohne fokale Läsionen. Gallenblase und Gallenwege unauffällig. Pankreas, Milz und Nebennieren regelrecht. Nieren beidseits normal groß, ohne Harnstau oder Konkremente. Harnblase unauffällig. Keine Darmwandverdickung, kein Ileus. Appendix regelrecht. Keine freie Flüssigkeit, keine freie Luft. Keine Lymphadenopathie. Aorta normkalibrig. Miterfasste Lungenbasen frei. Skelett ohne suspekte Läsionen.\nBeurteilung: Kein Nachweis einer akuten abdominellen Pathologie.' },
    { t: 'CT Thorax mit KM – Normalbefund', x: 'CT Thorax mit KM i.v. Keine Voraufnahmen.\nBefund: Keine pulmonalen Rundherde, keine Infiltrate, kein Emphysem. Tracheobronchialsystem frei. Kein Pleura- oder Perikarderguss. Keine mediastinale, hiläre oder axilläre Lymphadenopathie. Herz normal groß, Aorta und Pulmonalarterien normkalibrig. Miterfasster Oberbauch unauffällig. Skelett ohne suspekte Läsionen.\nBeurteilung: Altersentsprechender Normalbefund.' },
    { t: 'MRT Knie – Normalbefund', x: 'MRT des … Kniegelenks (PD-fs in 3 Ebenen, T1 sagittal). Keine Voraufnahmen.\nBefund: Innen- und Außenmeniskus regelrecht konfiguriert, ohne Signalanhebung mit Oberflächenkontakt. Vorderes und hinteres Kreuzband kontinuierlich und regelrecht verlaufend. Innen- und Außenbandapparat intakt. Knorpel femorotibial und retropatellar ohne Defekt. Kein Knochenmarködem. Streckapparat regelrecht. Kein relevanter Erguss, keine Baker-Zyste.\nBeurteilung: Regelrechter MR-Befund des Kniegelenks.' },
    { t: 'MRT LWS – Grundgerüst', x: 'MRT der LWS (T1, T2 sagittal, T2 axial). Keine Voraufnahmen.\nBefund: Regelrechte Lordose, kein Wirbelgleiten. Höhenzählung: … Wirbelkörper normal hoch, kein Knochenmarködem. Bandscheiben: L1/2 bis L3/4 regelrecht. L4/5: … L5/S1: … Spinalkanal und Neuroforamina …. Conus medullaris regelrecht auf Höhe LWK 1. Facettengelenke … Paravertebrale Weichteile unauffällig.\nBeurteilung: …' },
    { t: 'Röntgen Handgelenk/OSG – Normalbefund', x: 'Röntgen … in 2 Ebenen. Keine Voraufnahmen.\nBefund: Regelrechte Artikulation. Kein Frakturnachweis. Keine Gelenkspaltverschmälerung. Altersentsprechende Knochenstruktur. Keine Weichteilschwellung, kein Fremdkörper.\nBeurteilung: Kein Nachweis einer knöchernen Verletzung.' }
  ];
})();

/* Kardio-Kurs: eigener Block, Schritt für Schritt */
(function () {
  window.RT_KLESSONS = [
    {
      id: 'kar-l0', t: 'Schritt 1: Anatomie, Schnittebenen und 17-Segment-Modell', cases: [], bullseye: true,
      intro: 'Bevor du einen Herzbefund diktierst, musst du sicher sagen können, WO etwas liegt. Kardiale Bildgebung nutzt eigene Ebenen entlang der Herzachse und ein standardisiertes Segmentmodell (AHA) – damit sprechen Radiologie und Kardiologie dieselbe Sprache.',
      schema: [
        'Herzachsen: Kurzachse (SAX, von Basis bis Apex – Standard für Volumetrie und Segmentzuordnung), 2-Kammer-Blick (LV + LA), 3-Kammer-Blick (LVOT, Aortenklappe), 4-Kammer-Blick (alle vier Höhlen).',
        'Orientierung in der Kurzachse: anterior oben, Septum (zum RV hin) links, lateral rechts, inferior unten. Die RV-Insertionsstellen markieren die Grenze zwischen Septum und freier Wand.',
        '17-Segment-Modell (AHA): basal 6 Segmente (1–6), mittventrikulär 6 (7–12), apikal 4 (13–16), Apex (17). Basis = Mitralebene, Apex = Spitze.',
        'Koronarterritorien (Näherung): RIVA/LAD → 1, 2, 7, 8, 13, 14, 17; RCA → 3, 4, 9, 10, 15; RCX → 5, 6, 11, 12, 16. Inferolateral/inferior variiert mit dem Versorgungstyp.',
        'Koronaranatomie (SCCT-Segmente): RCA 1–3 (+4 RIVP), Hauptstamm 5, RIVA 6–8 (+ Diagonaläste 9, 10), RCX 11 und 13 (+ Marginaläste 12, 14). Versorgungstyp: rechts (~85 %), links, ausgeglichen.',
        'Diktat-Regel: Befunde immer mit Ebene + Segment (+ Gefäß) angeben, z. B. „LGE mittventrikulär anteroseptal (Segment 8)“.'
      ],
      merke: ['Septum links, anterior oben – in jeder Kurzachse.', 'Jeder LGE- oder Wandbewegungsbefund bekommt Segmentnummern.', 'Territoriales Muster = ischämisch; nicht-territorial = an Kardiomyopathie/Myokarditis denken.'],
      norm: [['Segmente gesamt', '17 (6 + 6 + 4 + 1)'], ['Rechtsversorgungstyp', 'ca. 85 %'], ['Hauptstamm-Länge', 'ca. 5–15 mm']]
    },
    {
      id: 'kar-l1', t: 'Schritt 2: Kalk-Scoring und Koronar-CTA', cases: ['kar-kalk', 'kar-cad'],
      intro: 'Kardio-CT ist in Praxen und Kliniken Routine: Kalk-Scoring zur Risikostratifizierung asymptomatischer Patienten, Koronar-CTA zum Ausschluss einer stenosierenden KHK bei niedriger bis intermediärer Vortestwahrscheinlichkeit.',
      schema: [
        'Technik nennen: EKG-Triggerung (prospektiv/retrospektiv), Herzfrequenz, Betablocker/Nitro, Bildqualität, nicht beurteilbare Segmente.',
        'Kalk-Score: Agatston gesamt und gefäßweise (LM, LAD, RCX, RCA), Perzentile (MESA), CAC-DRS (A0–A3 / N).',
        'Koronar-CTA gefäßweise: Versorgungstyp → Hauptstamm → RIVA (mit Diagonalästen) → RCX (mit Marginalästen) → RCA.',
        'Je Läsion: Segment, Plaquetyp (kalzifiziert, gemischt, nicht kalzifiziert), Stenosegrad in Kategorien (0 / 1–24 / 25–49 / 50–69 / 70–99 / 100 %), High-Risk-Merkmale.',
        'High-Risk-Plaque: positives Remodeling, Low-attenuation-Plaque (<30 HE), Spotty Calcification, Napkin-Ring-Zeichen.',
        'Zusammenfassung: CAD-RADS 2.0 mit Modifiern (P, HRP, N, S, G, I, E) + Handlungsempfehlung.',
        'Extrakardiale Befunde (Lunge, Mediastinum, Oberbauch) nicht vergessen.'
      ],
      merke: ['Kalk-Score sagt etwas über Risiko, nichts über Stenosen.', 'Blooming durch Kalk überschätzt Stenosen – im Zweifel „mindestens mittelgradig, durch Kalk eingeschränkt beurteilbar“.', 'CAD-RADS 0 = sehr gute negative Prädiktion.'],
      norm: [['Ziel-Herzfrequenz CTA', '< 60–65/min'], ['Agatston-Schwelle', '130 HE'], ['CAD-RADS 3', '50–69 % Stenose'], ['CAD-RADS 4A', '70–99 % (1–2 Gefäße)']]
    },
    {
      id: 'kar-l2', t: 'Schritt 3: Kardio-MRT – Sequenzen und Befundschema', cases: ['kar-dcm'],
      intro: 'Die Kardio-MRT beantwortet drei Fragen: Wie gut pumpt das Herz (Cine), ist das Myokard entzündet oder ödematös (T2, Mapping), und wo ist Narbe/Fibrose (LGE)? Wer die Sequenzen in dieser Reihenfolge durchgeht, diktiert strukturiert.',
      schema: [
        'Cine-SSFP (Blut hell): Volumetrie LV/RV (EDV, ESV, SV, EF, Masse – indexiert auf KOF), regionale Wandbewegung (normo-, hypo-, a-, dyskinetisch), Wanddicke enddiastolisch, Klappen (qualitativ).',
        'T2-gewichtet (STIR) / T2-Mapping: Myokardödem (akuter Infarkt, Myokarditis, Takotsubo).',
        'Natives T1-Mapping und ECV: diffuse Fibrose, Amyloid (stark ↑), Fabry (T1 ↓), Eisen (T1 ↓; T2* < 20 ms).',
        'Perfusion (Stress/Ruhe): induzierbare Ischämie (subendokardial betontes Defizit im Territorium).',
        'LGE (Spätanreicherung, 10–15 min nach Gadolinium, PSIR): Muster – subendokardial/transmural (ischämisch), subepikardial, midmyokardial, an RV-Insertionsstellen, diffus.',
        'Perikard: Erguss, Verdickung, Enhancement. Extrakardial: Pleura, Lunge, Leber.',
        'Beurteilung: Funktion → Gewebe (Ödem/Fibrose, Muster) → Diagnose/Klassifikation → Empfehlung.'
      ],
      merke: ['Volumina immer indexiert und mit Normwerten (alters-/geschlechtsabhängig).', 'LGE-Muster ist der Schlüssel zur Ätiologie.', 'Mapping-Normwerte sind gerätespezifisch – Referenz des eigenen Zentrums angeben.'],
      norm: [['LVEF', '≥ 55–57 %'], ['LVEDVi (Männer)', 'ca. 57–105 ml/m²'], ['LVEDVi (Frauen)', 'ca. 56–96 ml/m²'], ['LV-Wanddicke enddiastolisch', '≤ 11–12 mm'], ['RVEF', '≥ 48–50 %'], ['ECV', 'ca. 22–28 %']]
    },
    {
      id: 'kar-l3', t: 'Schritt 4: Ischämie, Infarkt und Vitalität', cases: ['kar-infarkt'],
      intro: 'Ischämische Narben folgen dem „Wellenfront-Prinzip“: Sie beginnen subendokardial und dehnen sich mit der Ischämiedauer Richtung Epikard aus – immer im Versorgungsgebiet eines Gefäßes.',
      schema: [
        'Territorium bestimmen (Segmente → Gefäß).',
        'Transmuralität je Segment schätzen: 0, 1–25, 26–50, 51–75, 76–100 %.',
        'Akut vs. chronisch: Ödem (T2) + MVO = akut/subakut; Wandverdünnung, kein Ödem, ggf. Fettmetaplasie = chronisch.',
        'Mikrovaskuläre Obstruktion (dunkler Kern im LGE) und intramyokardiale Blutung (T2* dunkel) benennen.',
        'Komplikationen: LV-Thrombus (apikal!), Aneurysma, Ventrikelseptumdefekt, Perikarderguss.',
        'Vitalitätsaussage: <50 % Transmuralität → Funktionserholung nach Revaskularisation wahrscheinlich.'
      ],
      merke: ['Ischämisches LGE ist IMMER subendokardial beteiligt.', 'Thrombus ist im LGE mit langer TI schwarz.', 'MVO und Infarktgröße sind starke Prognosefaktoren.'],
      norm: [['Vitalität wahrscheinlich', 'LGE < 50 % transmural'], ['Erholung unwahrscheinlich', 'LGE > 50 % transmural']]
    },
    {
      id: 'kar-l4', t: 'Schritt 5: Myokarditis und Kardiomyopathien', cases: ['kar-myokarditis', 'kar-hcm', 'kar-amyloid', 'kar-dcm'],
      intro: 'Bei nicht-ischämischen Erkrankungen führt dich das LGE-Muster zur Diagnose. Lerne die Muster wie Vokabeln.',
      schema: [
        'Myokarditis: subepikardial/midmyokardial, typisch inferolateral; Ödem (T2) + T1/ECV ↑ → Lake-Louise-Kriterien 2018.',
        'Dilatative KMP: dilatierter LV, EF ↓, ggf. septales Midwall-LGE (Prognosemarker).',
        'Hypertrophe KMP: Wanddicke ≥15 mm (meist septal asymmetrisch), fleckiges LGE an den RV-Insertionsstellen, SAM/LVOT-Obstruktion, apikales Aneurysma?',
        'Amyloidose: konzentrische Hypertrophie, diffuses subendokardiales LGE, Nullungsproblem, ECV > 40 %.',
        'Sarkoidose: fleckig, septal basal/RV-seitig, oft subepikardial + midmyokardial, extrakardiale Befunde (Lymphknoten).',
        'Weitere: Morbus Fabry (inferolateral basal, T1 ↓), ARVC (RV-Dilatation, Aneurysmen, RV-LGE), Takotsubo (apikales Ballooning, Ödem, kein LGE).'
      ],
      merke: ['Subendokardial + Territorium = Infarkt; alles andere = nicht-ischämisch.', 'HCM: Wanddicke senkrecht in der Kurzachse messen.', 'Amyloid-Verdacht → Szintigraphie + Leichtketten empfehlen.'],
      norm: [['HCM-Schwelle', '≥ 15 mm (≥ 13 mm bei Familienanamnese)'], ['ECV Amyloidose', 'meist > 40 %'], ['LGE ≥ 15 % LV-Masse (HCM)', 'SCD-Risikomodifikator']]
    },
    {
      id: 'kar-l5', t: 'Schritt 6: Perikard und kardiale Notfälle im CT', cases: ['kar-perikard', 'thx-le', 'thx-dissektion'],
      intro: 'Viele Herzbefunde stellst du im ganz normalen Notfall-CT: Perikarderguss/Tamponade, Rechtsherzbelastung bei Lungenembolie, Aortendissektion. Die Lektion verknüpft den Kardio-Block mit dem Thorax-Notfall.',
      schema: [
        'Perikarderguss: Breite (diastolisch), Verteilung (zirkumferentiell/lokulär), Dichte (Transsudat < 10 HE, Exsudat > 20 HE, Blut > 60 HE), Perikardverdickung/-knoten.',
        'Tamponadezeichen: komprimierter RA/RV, Septumdeviation, gestaute VCI und Lebervenen mit KM-Reflux.',
        'Rechtsherzbelastung bei LAE: RV/LV > 1, Septumabflachung, KM-Reflux.',
        'Aortendissektion: Flap, Ausdehnung, Perikarderguss (Ruptur ins Perikard!), Koronarbeteiligung.',
        'Perikarditis/Konstriktion: verdicktes (> 4 mm), anreicherndes oder verkalktes Perikard, tubulär konfigurierter Ventrikel, dilatierte Vorhöfe.'
      ],
      merke: ['Tamponade ist eine klinische Diagnose – CT-Zeichen sofort telefonisch melden.', 'Perikarderguss bei Typ-A-Dissektion = Notfall-OP.'],
      norm: [['Perikarddicke', '≤ 2–3 mm (> 4 mm pathologisch)'], ['Ergussgröße groß', '> 20 mm'], ['Truncus pulmonalis', '≤ 29 mm']]
    }
  ];
})();
