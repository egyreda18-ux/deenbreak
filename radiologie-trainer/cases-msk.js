/* Fälle Muskuloskelettal (MSK) – eigener Trainingsblock */
(function () {
  const { E, S, A, R, C } = RTEngine;
  const L = (window.RT_CASES = window.RT_CASES || []);
  const fx = (x1, y1, x2, y2, o) => S(x1, y1, x2, y2, .014, 'soft', Object.assign({ add: -.42, e: .6 }, o));
  const ed = (o) => Object.assign({ v: { t1: .22, t2: .7, pdfs: .9, t1km: .5 } }, o);

  L.push({
    id: 'msk-radius', cat: 'MSK', mod: 'Röntgen', lvl: 1, ort: 'Beides', title: 'Distale Radiusfraktur (Colles)', side: 'rechts', measure: true, lesson: 'msk-l1',
    klinik: '72-jährige Patientin, Sturz auf die ausgestreckte rechte Hand (Glatteis). Schwellung und „Bajonett“-Fehlstellung des Handgelenks.',
    frage: 'Fraktur? Stellung?',
    img: {
      reg: 'xhand', series: ['xr'], views: ['dp', 'lat'],
      les: [fx(-.34, .24, -.01, .2, { view: 'dp' }), fx(-.25, .23, -.15, .12, { view: 'dp' }), fx(.18, .02, .27, .06, { view: 'dp' }),
        E(-.18, .2, .2, .05, 'bone', { view: 'dp', add: .12, e: .5 }),
        fx(-.14, .22, .14, .2, { view: 'lat' }), E(.07, .02, .14, .1, 'bone', { view: 'lat', add: .15, e: .3, a: -25 }),
        E(.0, .15, .42, .3, 'soft', { add: .05, e: .6 })]
    },
    find: [
      { t: 'Extraartikuläre distale Radiusfraktur (metaphysär, ca. 2–3 cm proximal der Gelenkfläche)', w: 3, crit: true, k: ['radiusfraktur', 'distale radius', 'radius', 'metaphys'] },
      { t: 'Dorsale Abkippung des distalen Fragments (Palmarneigung aufgehoben/negativ)', w: 3, k: ['dorsal', 'abkipp', 'extension', 'palmar', 'tilt', 'neigung'] },
      { t: 'Verkürzung/Impaktion (Ulnavorschub)', w: 1, k: ['verkuerz', 'verkürz', 'impakt', 'einstauch', 'ulnavorschub', 'ulna-plus', 'plus-variante'] },
      { t: 'Gelenkfläche nicht beteiligt (extraartikulär)', w: 2, k: ['extraartikul', 'gelenkflaeche', 'gelenkfläche', 'intraartikul'] },
      { t: 'Begleitende Fraktur des Proc. styloideus ulnae', w: 2, k: ['styloid', 'ulna'] },
      { t: 'Winkel gemessen (z. B. dorsal 20°)', w: 1, k: ['°', 'grad'] }
    ],
    dx: { t: 'Dorsal abgekippte extraartikuläre distale Radiusfraktur (Colles-Typ) mit Abriss des Proc. styloideus ulnae', k: ['colles', 'radiusfraktur', 'extensionsfraktur', 'distale radiusfraktur'] },
    cls: { n: 'AO/OTA 2R3 (distaler Radius)', a: 'AO 2R3A2 (extraartikulär, einfach, dorsal abgekippt) + Ulnastyloid-Fraktur', k: ['ao', '23-a', '2r3', 'a2', 'frykman'], info: 'AO/OTA 2R3: A extraartikulär (A1 Ulna, A2 einfach, A3 mehrfragmentär), B partiell artikulär (B1 radiale Styloid, B2 dorsale Kante = Barton, B3 palmare Kante = reversed Barton), C vollständig artikulär. Normwerte: radiale Inklination ca. 22°, Palmarneigung ca. 11°, radiale Länge ca. 11 mm, Ulnavarianz neutral. Instabilitätszeichen: dorsale Abkippung >20°, dorsale Trümmerzone, Verkürzung >3–5 mm, intraartikuläre Stufe >2 mm, Alter >60. Eponyme: Colles = Extensionsfraktur, Smith = Flexionsfraktur.' },
    ddx: ['Smith-Fraktur (palmare Abkippung)', 'Barton-Fraktur (Kantenfraktur mit Luxation)', 'Skaphoidfraktur (kann gleichzeitig vorliegen!)'],
    befund: 'Handgelenk rechts in 2 Ebenen. Keine Voraufnahmen. Quer verlaufende, extraartikuläre Fraktur der distalen Radiusmetaphyse ca. 2,5 cm proximal der Gelenkfläche mit dorsaler Abkippung des distalen Fragments (Palmarneigung −20°, Norm +11°) und Verkürzung mit Ulna-Plus-Variante von ca. 3 mm. Radiale Inklination auf 15° vermindert. Begleitende Fraktur der Spitze des Proc. styloideus ulnae. Radiokarpalgelenk ohne Stufe. Karpus regelrecht artikulierend, insbesondere Skaphoid ohne Frakturnachweis. Weichteilschwellung dorsal.',
    beurteilung: 'Dorsal abgekippte (−20°), verkürzte extraartikuläre distale Radiusfraktur rechts (Colles-Typ, AO 2R3A2) mit Abriss des Proc. styloideus ulnae. Instabilitätskriterien (Abkippung >20°, Alter) erfüllt.',
    phr: ['„Quer verlaufende, extraartikuläre Fraktur der distalen Radiusmetaphyse.“', '„Dorsale Abkippung des distalen Fragments, Palmarneigung −20° (Norm +11°).“', 'Fraktur-Schema: Knochen – Lokalisation – Verlauf – Gelenkbeteiligung – Dislokation (ad axim, ad latus, ad longitudinem, ad peripheriam) – Begleitverletzungen.'],
    pit: ['Skaphoid und DRUG (distales Radioulnargelenk) immer mitbeurteilen.', 'Gelenkbeteiligung im Röntgen oft unterschätzt → CT bei OP-Planung.'],
    rp: 'colles fracture', ra: 'wrist fractures'
  });

  L.push({
    id: 'msk-scaphoid', cat: 'MSK', mod: 'Röntgen', lvl: 2, ort: 'Beides', title: 'Skaphoidfraktur (Taille)', side: 'rechts', lesson: 'msk-l1',
    klinik: '24-jähriger Patient, Sturz beim Fußball auf die dorsalextendierte rechte Hand. Druckschmerz in der Tabatière.',
    frage: 'Skaphoidfraktur?',
    img: { reg: 'xhand', series: ['xr'], views: ['dp', 'lat'], les: [fx(-.33, -.07, -.23, -.17, { view: 'dp' }), E(-.3, -.1, .1, .08, 'soft', { add: .03, e: .6, view: 'dp' })] },
    find: [
      { t: 'Frakturlinie im mittleren Drittel (Taille) des Os scaphoideum', w: 3, crit: true, k: ['scaphoid', 'skaphoid', 'kahnbein', 'naviculare', 'taille'] },
      { t: 'Vollständige, nicht dislozierte Fraktur', w: 2, k: ['nicht disloziert', 'unverschoben', 'nicht verschoben', 'undisloziert', 'vollstaendig', 'vollständig'] },
      { t: 'Karpale Stellung regelrecht (kein DISI, SL-Abstand normal)', w: 1, k: ['disi', 'skapholunär', 'scapholunaer', 'sl-', 'karpal', 'stellung'] },
      { t: 'Empfehlung CT (bzw. MRT bei okkulter Fraktur)', w: 2, k: ['ct', 'mrt', 'schnittbild'] },
      { t: 'Distaler Radius intakt', w: 1, k: ['radius'] }
    ],
    dx: { t: 'Nicht dislozierte Skaphoidfraktur im mittleren Drittel (Taillenfraktur) rechts', k: ['skaphoidfraktur', 'scaphoidfraktur', 'kahnbeinfraktur', 'skaphoid', 'scaphoid'] },
    cls: { n: 'Herbert-Klassifikation', a: 'Herbert B2 (vollständige Taillenfraktur = instabil)', k: ['herbert', 'b2'], info: 'Herbert: A stabil akut (A1 Tuberculum, A2 inkomplette Taillenfraktur); B instabil akut (B1 distal schräg, B2 komplette Taille, B3 proximaler Pol, B4 transskaphoidale perilunäre Luxationsfraktur, B5 Trümmer); C verzögerte Heilung; D Pseudarthrose. Proximale Polfrakturen: hohes Nekroserisiko (retrograde Durchblutung). CT entlang der Längsachse zur Beurteilung von Dislokation (>1 mm) und Humpback-Deformität.' },
    ddx: ['Okkulte Fraktur (Röntgen negativ, MRT positiv)', 'Os centrale/Normvariante', 'Skapholunäre Bandläsion'],
    befund: 'Handgelenk rechts in 2 Ebenen plus Skaphoidaufnahmen. Feine, vollständig durchgehende Frakturlinie im mittleren Drittel des Os scaphoideum ohne Dislokation, keine Fragmentdiastase. Skapholunärer Abstand normal, keine DISI-Stellung. Übrige Karpalia, distaler Radius und Ulna ohne Frakturnachweis. Weichteilschwellung radialseitig (Fettstreifen des M. pronator quadratus/Skaphoid-Fettstreifen verstrichen).',
    beurteilung: 'Nicht dislozierte Taillenfraktur des Os scaphoideum rechts (Herbert B2, instabil).\nEmpfehlung: CT des Skaphoids (Längsachse) zur Beurteilung von Dislokation/Trümmerzone und Therapieplanung.',
    phr: ['„Feine, vollständig durchgehende Frakturlinie im mittleren Drittel (Taille) des Os scaphoideum.“', '„Keine Dislokation, keine Fragmentdiastase.“'],
    pit: ['Bis zu 20 % der Skaphoidfrakturen sind initial röntgenokkult → MRT oder CT, Ruhigstellung bei klinischem Verdacht.', 'Verstrichener Skaphoid-Fettstreifen ist ein indirektes Zeichen.'],
    rp: 'scaphoid waist fracture', ra: 'wrist carpal bones'
  });

  L.push({
    id: 'msk-sh2', cat: 'MSK', mod: 'Röntgen', lvl: 1, ort: 'Beides', title: 'Salter-Harris-II-Fraktur distaler Radius (Kind)', side: 'links', lesson: 'msk-l6',
    klinik: '11-jähriger Junge, Sturz vom Trampolin auf die linke Hand. Schwellung und Druckschmerz am distalen Unterarm.',
    frage: 'Fraktur? Wachstumsfuge?',
    img: {
      reg: 'xhand', series: ['xr'], views: ['dp', 'lat'],
      les: [S(-.34, .12, .0, .12, .012, 'soft', { add: -.28, e: .5, view: 'dp' }), S(.08, .1, .3, .1, .01, 'soft', { add: -.25, e: .5, view: 'dp' }),
        fx(-.02, .12, -.08, .28, { view: 'dp' }),
        S(-.14, .12, .14, .1, .012, 'soft', { add: -.28, e: .5, view: 'lat' }), fx(.12, .1, .14, .25, { view: 'lat' }),
        E(.05, .0, .13, .07, 'bone', { view: 'lat', add: .1, e: .4 })]
    },
    find: [
      { t: 'Fraktur durch die distale Radiusepiphysenfuge', w: 3, crit: true, k: ['epiphysenfuge', 'wachstumsfuge', 'fuge', 'physe', 'epiphysiolyse'] },
      { t: 'Metaphysäres Fragment (Thurston-Holland-Fragment)', w: 3, k: ['metaphys', 'thurston', 'holland', 'keil'] },
      { t: 'Dorsale Dislokation der Epiphyse', w: 2, k: ['dorsal', 'disloz', 'verschoben', 'abkipp'] },
      { t: 'Epiphyse selbst nicht frakturiert', w: 1, k: ['epiphyse'] },
      { t: 'Ulna/Ulnaepiphyse beurteilt', w: 1, k: ['ulna'] }
    ],
    dx: { t: 'Epiphysenlösung mit metaphysärem Keil (Salter-Harris II) des distalen Radius links, dorsal disloziert', k: ['salter', 'epiphysenloesung', 'epiphysenlösung', 'epiphysiolyse', 'fugenverletzung'] },
    cls: { n: 'Salter-Harris (Aitken)', a: 'Salter-Harris II (= Aitken I): Fuge + metaphysärer Keil', k: ['salter-harris ii', 'salter harris ii', 'salter-harris 2', 'sh ii', 'sh 2', 'aitken i'], info: 'Salter-Harris: I nur durch die Fuge; II Fuge + Metaphyse (häufigste, ~75 %); III Fuge + Epiphyse (intraartikulär); IV Metaphyse + Fuge + Epiphyse; V Stauchung der Fuge (oft retrospektiv). Merkspruch „SALTR“: Straight across, Above, Lower, Through, Rammed. Typ III–V: höheres Risiko für Wachstumsstörungen. Aitken I = SH II, Aitken II = SH III, Aitken III = SH IV.' },
    ddx: ['Wulstfraktur (Torus) – metaphysär, Fuge intakt', 'Grünholzfraktur'],
    befund: 'Handgelenk links in 2 Ebenen. Erweiterung der distalen Radiusepiphysenfuge mit dorsaler Verschiebung der Epiphyse um ca. ½ Schaftbreite. Kleines dorsal gelegenes metaphysäres Keilfragment (Thurston-Holland). Epiphyse selbst ohne Frakturlinie, Gelenkfläche intakt. Distale Ulna und Ulnaepiphyse unauffällig. Karpus altersentsprechend.',
    beurteilung: 'Epiphysenlösung des distalen Radius links mit metaphysärem Keil – Salter-Harris II (Aitken I), dorsal disloziert.',
    phr: ['„Erweiterung der Epiphysenfuge mit dorsaler Verschiebung der Epiphyse.“', '„Metaphysäres Keilfragment (Thurston-Holland).“', 'Bei Kindern immer Salter-Harris angeben.'],
    pit: ['Normale Fugen nicht als Fraktur fehlinterpretieren – Seitenvergleich nur bei Unsicherheit.', 'SH I ohne Dislokation kann radiologisch normal aussehen.'],
    rp: 'salter harris II distal radius', ra: 'pediatric fractures'
  });

  L.push({
    id: 'msk-gartland', cat: 'MSK', mod: 'Röntgen', lvl: 2, ort: 'Klinik', title: 'Suprakondyläre Humerusfraktur (Kind)', side: 'rechts', lesson: 'msk-l6',
    klinik: '6-jähriges Mädchen, Sturz vom Klettergerüst auf den ausgestreckten rechten Arm. Ellenbogen geschwollen, Bewegung schmerzhaft, periphere Durchblutung und Motorik intakt.',
    frage: 'Fraktur?',
    img: {
      reg: 'xellenbogen', series: ['xr'], views: ['ap', 'lat'], opt: { child: true, supra: .05 },
      les: [fx(-.18, -.22, .2, -.15, { view: 'lat' }), E(-.27, -.28, .07, .18, 'fat', { view: 'lat', e: .3, a: 20 }), E(.3, -.22, .045, .13, 'fat', { view: 'lat', e: .3 }),
        fx(-.22, -.1, .22, -.12, { view: 'ap' }),
        S(-.1, -.9, -.13, .2, .004, 'metal', { view: 'lat', v: { xr: .9 }, e: .5, op: .0 })]
    },
    find: [
      { t: 'Suprakondyläre Frakturlinie des distalen Humerus', w: 3, crit: true, k: ['suprakondyl', 'suprakondylär', 'humerus', 'distale humerus'] },
      { t: 'Vordere Humeruslinie verläuft ventral des Capitulums (Extensionsfehlstellung)', w: 3, k: ['humeruslinie', 'anterior humeral', 'capitulum', 'kapitulum', 'extension', 'dorsal'] },
      { t: 'Posteriores Fettpolster sichtbar / anteriores „sail sign“', w: 2, k: ['fettpolster', 'fat pad', 'fettkoerper', 'fettkörper', 'sail', 'segel'] },
      { t: 'Hintere Kortikalis erhalten (keine komplette Dislokation)', w: 1, k: ['kortikalis', 'kortikalis erhalten', 'hintere', 'intakt'] },
      { t: 'Gelenkerguss', w: 1, k: ['erguss', 'erguß', 'haemarthros', 'hämarthros'] }
    ],
    dx: { t: 'Suprakondyläre Humerusfraktur rechts mit Extensionsfehlstellung (Gartland II)', k: ['suprakondylaere humerusfraktur', 'suprakondyläre humerusfraktur', 'suprakondyl'] },
    cls: { n: 'Gartland (Extensionstyp)', a: 'Gartland II (disloziert, hintere Kortikalis erhalten)', k: ['gartland'], info: 'Gartland: I nicht/minimal disloziert (oft nur Fettpolsterzeichen); II disloziert mit erhaltener dorsaler Kortikalis (Scharnier), vordere Humeruslinie läuft ventral am Capitulum vorbei; III komplett disloziert, kein kortikaler Kontakt; (IV multidirektional instabil – intraoperativ). Normal schneidet die vordere Humeruslinie das mittlere Drittel des Capitulums. Ossifikationsreihenfolge CRITOE beachten.' },
    ddx: ['Condylus-radialis-Fraktur', 'Ellenbogenluxation', 'Fraktur des Epicondylus ulnaris'],
    befund: 'Ellenbogen rechts in 2 Ebenen. Suprakondyläre Querfraktur des distalen Humerus mit Extensionsfehlstellung des distalen Fragments: die vordere Humeruslinie verläuft ventral des Capitulum humeri. Dorsale Kortikalis erhalten (Scharnier). Angehobenes anteriores Fettpolster („sail sign“) und sichtbares posteriores Fettpolster als Zeichen des Gelenkergusses. Radiuskopf und Capitulum regelrecht artikulierend. Ossifikationskerne altersentsprechend.',
    beurteilung: 'Suprakondyläre Humerusfraktur rechts vom Extensionstyp, Gartland II (dorsale Kortikalis erhalten), mit Gelenkerguss.',
    phr: ['„Die vordere Humeruslinie verläuft ventral des Capitulum humeri.“', '„Positives posteriores Fettpolsterzeichen.“', 'Bei kindlichem Ellenbogen: Fettpolster, vordere Humeruslinie, radiokapitelläre Linie, CRITOE.'],
    pit: ['Sichtbares posteriores Fettpolster = immer pathologisch (Erguss/okkulte Fraktur).', 'Gefäß-/Nervenstatus (N. interosseus anterior, A. brachialis) klinisch dokumentieren lassen.'],
    rp: 'supracondylar fracture gartland 2', ra: 'pediatric elbow'
  });

  L.push({
    id: 'msk-radiuskopf', cat: 'MSK', mod: 'Röntgen', lvl: 2, ort: 'Beides', title: 'Radiuskopffraktur (Mason I)', side: 'links', lesson: 'msk-l1',
    klinik: '38-jährige Patientin, Sturz auf die ausgestreckte linke Hand. Druckschmerz über dem Radiuskopf, eingeschränkte Pronation/Supination.',
    frage: 'Fraktur?',
    img: {
      reg: 'xellenbogen', series: ['xr'], views: ['ap', 'lat'],
      les: [fx(-.23, .03, -.2, .16, { view: 'ap' }), E(-.27, -.26, .07, .16, 'fat', { view: 'lat', e: .3, a: 25 }), E(.3, -.22, .045, .13, 'fat', { view: 'lat', e: .3 }), fx(-.05, .13, .02, .2, { view: 'lat' })]
    },
    find: [
      { t: 'Feine, nicht dislozierte Frakturlinie im Radiuskopf', w: 3, crit: true, k: ['radiuskopf', 'radiuskoepfchen', 'radiusköpfchen', 'caput radii'] },
      { t: 'Positives Fettpolsterzeichen (anterior angehoben, posterior sichtbar)', w: 3, k: ['fettpolster', 'fat pad', 'fettkoerper', 'fettkörper', 'sail'] },
      { t: 'Gelenkerguss/Hämarthros', w: 1, k: ['erguss', 'erguß', 'haemarthros', 'hämarthros'] },
      { t: 'Gelenkstufe <2 mm / keine Dislokation', w: 2, k: ['stufe', 'nicht disloziert', 'undisloziert', 'unverschoben', 'mm'] },
      { t: 'Kein Hinweis auf Luxation (radiokapitelläre Linie)', w: 1, k: ['luxation', 'radiokapitell', 'artikul'] }
    ],
    dx: { t: 'Nicht dislozierte Radiuskopffraktur links (Mason I) mit Gelenkerguss', k: ['radiuskopffraktur', 'radiusköpfchenfraktur', 'radiuskoepfchenfraktur'] },
    cls: { n: 'Mason (mod. Johnston)', a: 'Mason I (nicht/minimal disloziert, <2 mm)', k: ['mason'], info: 'Mason I: nicht disloziert bzw. Stufe <2 mm, keine mechanische Blockade; II: disloziert >2 mm, partielle Gelenkfläche; III: Trümmerfraktur des gesamten Kopfes; IV (Johnston): mit Ellenbogenluxation. Häufigste Ellenbogenfraktur beim Erwachsenen. Fettpolsterzeichen bei Erwachsenen ohne sichtbare Fraktur → okkulte Radiuskopffraktur bis zum Beweis des Gegenteils.' },
    ddx: ['Okkulte Fraktur (nur Fettpolsterzeichen)', 'Capitulum-humeri-Fraktur', 'Essex-Lopresti-Verletzung (Handgelenk mitbeurteilen)'],
    befund: 'Ellenbogen links in 2 Ebenen. Feine, nicht dislozierte Frakturlinie am lateralen Radiuskopf mit Gelenkflächenbeteiligung, Stufe <1 mm. Angehobenes anteriores und sichtbares posteriores Fettpolster als Zeichen eines Hämarthros. Regelrechte Artikulation (radiokapitelläre Linie trifft das Capitulum). Übriger Ellenbogen ohne Frakturnachweis.',
    beurteilung: 'Nicht dislozierte Radiuskopffraktur links (Mason I) mit Hämarthros.',
    phr: ['„Positives Fettpolsterzeichen als Zeichen eines Hämarthros.“', '„Nicht dislozierte Frakturlinie am lateralen Radiuskopf, Stufe <1 mm.“'],
    pit: ['Ohne Fettpolsterzeichen-Check wird die feine Fraktur oft übersehen.', 'Essex-Lopresti: Radiuskopf + DRUG-Verletzung – Handgelenk klinisch prüfen.'],
    rp: 'radial head fracture fat pad sign', ra: 'elbow fractures adult'
  });

  L.push({
    id: 'msk-schulterlux', cat: 'MSK', mod: 'Röntgen', lvl: 1, ort: 'Klinik', title: 'Vordere Schulterluxation', side: 'rechts', lesson: 'msk-l2',
    klinik: '27-jähriger Patient, Sturz beim Snowboarden mit Abduktion und Außenrotation des rechten Arms. Arm federnd fixiert, leere Pfanne tastbar.',
    frage: 'Luxation? Fraktur? (vor Reposition)',
    img: { reg: 'xschulter', series: ['xr'], views: ['ap'], opt: { lux: true }, les: [E(-.07, .25, .06, .05, 'soft', { add: -.25, e: .4 }), fx(.28, .25, .36, .3)] },
    find: [
      { t: 'Humeruskopf anterior-inferior (subkorakoidal) luxiert, Pfanne leer', w: 3, crit: true, k: ['luxation', 'luxiert', 'subkorakoid', 'subcoracoid', 'anterior', 'vordere', 'leere pfanne'] },
      { t: 'Hill-Sachs-Impression (posterolateraler Humeruskopf)', w: 2, k: ['hill-sachs', 'hill sachs', 'impression'] },
      { t: 'Knöcherne Bankart-Läsion (vorderer unterer Glenoidrand) beurteilt', w: 2, k: ['bankart', 'glenoid', 'pfannenrand'] },
      { t: 'Tuberculum majus intakt / keine Humerusfraktur', w: 1, k: ['tuberculum', 'tuberkulum', 'humerus', 'fraktur'] },
      { t: 'Postrepositionskontrolle empfohlen', w: 1, k: ['reposition', 'kontrolle'] }
    ],
    dx: { t: 'Vordere (subkorakoidale) Schulterluxation rechts mit Hill-Sachs-Impression und V.a. knöcherne Bankart-Läsion', k: ['schulterluxation', 'luxation', 'vordere luxation'] },
    cls: { n: 'Luxationsrichtung / Begleitläsionen', a: 'Anterior-inferior (subkorakoidal, ~95 %); Hill-Sachs + Bankart', k: ['subkorakoid', 'anterior', 'hill-sachs', 'bankart'], info: 'Vordere Luxation (95 %): subkorakoidal, subglenoidal, subklavikulär. Hintere Luxation (Epilepsie, Stromunfall): „Glühbirnenzeichen“, „trough sign“ (reversed Hill-Sachs), leicht übersehen – Y-Aufnahme! Begleitläsionen: Hill-Sachs (posterolateral), Bankart (vorderer-unterer Labrum ± knöchern), Tuberculum-majus-Fraktur (ältere Pat.), Rotatorenmanschettenruptur (>40 J.). Glenoider Knochenverlust >20–25 % → Instabilität (CT).' },
    ddx: ['Hintere Luxation (Glühbirnenzeichen)', 'Inferiore Luxation (Luxatio erecta)', 'Pseudosubluxation bei Hämarthros'],
    befund: 'Schulter rechts a.p. (und Y-Aufnahme). Humeruskopf nach anterior-inferior in subkorakoidale Position luxiert, Glenoid leer. Impression am posterolateralen Humeruskopf (Hill-Sachs-Läsion). Fragliche kleine knöcherne Absprengung am vorderen unteren Glenoidrand (knöcherne Bankart-Läsion). Tuberculum majus und Collum chirurgicum ohne Frakturnachweis. AC-Gelenk regelrecht.',
    beurteilung: 'Vordere (subkorakoidale) Schulterluxation rechts mit Hill-Sachs-Impression und V.a. knöcherne Bankart-Läsion. Keine Humeruskopf-/Halsfraktur.\nEmpfehlung: Kontrolle nach Reposition; MR-Arthrographie bzw. CT (Glenoid-Knochenverlust) im Verlauf.',
    phr: ['„Humeruskopf nach anterior-inferior in subkorakoidale Position luxiert.“', '„Hill-Sachs-Impression am posterolateralen Humeruskopf.“', 'Vor Reposition Frakturen des Collum ausschließen und benennen.'],
    pit: ['Hintere Luxation in der a.p.-Aufnahme leicht übersehen – immer 2. Ebene (Y/axial).', 'Collum-chirurgicum-Fraktur vor Reposition ausschließen (Gefahr der Dislokation).'],
    rp: 'anterior shoulder dislocation hill-sachs', ra: 'shoulder instability'
  });

  L.push({
    id: 'msk-garden', cat: 'MSK', mod: 'Röntgen', lvl: 1, ort: 'Klinik', title: 'Mediale Schenkelhalsfraktur rechts', side: 'rechts', lesson: 'msk-l3',
    klinik: '84-jährige Patientin, Sturz im Pflegeheim. Rechtes Bein verkürzt und außenrotiert, kann nicht belasten.',
    frage: 'Hüftnahe Fraktur?',
    img: { reg: 'xbecken', series: ['xr'], views: ['ap'], opt: { side: -1, hip: 'neckfx' }, les: [fx(-.53, .2, -.63, .28), E(-.6, .27, .05, .03, 'bone', { add: .1, e: .4 })] },
    find: [
      { t: 'Fraktur des Schenkelhalses rechts (subkapital/medial)', w: 3, crit: true, k: ['schenkelhals', 'collum femoris', 'subkapital', 'medial'] },
      { t: 'Vollständig disloziert / Varusfehlstellung, Trabekel nicht kongruent', w: 2, k: ['disloz', 'varus', 'verschoben', 'trabekel'] },
      { t: 'Verkürzung/Außenrotation (Trochanter minor prominent)', w: 1, k: ['verkuerz', 'verkürz', 'aussenrot', 'außenrot', 'trochanter minor'] },
      { t: 'Klassifikation (Garden) angegeben', w: 2, k: ['garden', 'pauwels'] },
      { t: 'Beckenring/Gegenseite beurteilt', w: 1, k: ['beckenring', 'gegenseite', 'links', 'schambein', 'os pubis'] }
    ],
    dx: { t: 'Dislozierte mediale Schenkelhalsfraktur rechts', k: ['schenkelhalsfraktur', 'shf', 'femurhalsfraktur'] },
    cls: { n: 'Garden / Pauwels', a: 'Garden III (vollständig, teilweise disloziert, Trabekel nicht kongruent)', k: ['garden iii', 'garden 3', 'garden'], info: 'Garden: I unvollständig/valgisch impaktiert; II vollständig, nicht disloziert; III vollständig, teilweise disloziert (Varus, Trabekel nicht parallel); IV vollständig disloziert (Trabekel wieder parallel, Kopf in Pfanne zurückgefallen). Klinisch relevant: I–II „nicht disloziert“ (osteosynthesefähig), III–IV „disloziert“ (Endoprothese beim Älteren). Pauwels (Winkel der Frakturlinie zur Horizontalen): I <30°, II 30–50°, III >50° (scherinstabil).' },
    ddx: ['Pertrochantäre Fraktur', 'Schambeinastfraktur (alternativer Schmerzursprung)', 'Pathologische Fraktur'],
    befund: 'Beckenübersicht und Hüfte rechts axial. Subkapitale Fraktur des rechten Schenkelhalses mit Varusfehlstellung und Verkürzung, Kopf- und Halstrabekel nicht kongruent, teilweise Dislokation. Außenrotation des Femurs (Trochanter minor vermehrt projiziert). Beckenring geschlossen, keine Schambeinastfraktur. Linke Hüfte mit mäßiger Coxarthrose, ohne Fraktur. Diffuse Osteopenie.',
    beurteilung: 'Dislozierte mediale (subkapitale) Schenkelhalsfraktur rechts, Garden III.',
    phr: ['„Subkapitale Schenkelhalsfraktur rechts mit Varusfehlstellung.“', '„Garden III.“', 'Immer Beckenring und Gegenseite kommentieren.'],
    pit: ['Garden I (impaktiert) wird übersehen – Shenton-Ménard-Linie und Kortikalis prüfen, ggf. CT/MRT.', 'Pathologische Fraktur (Osteolyse) aktiv suchen.'],
    rp: 'subcapital neck of femur fracture garden', ra: 'hip fractures'
  });

  L.push({
    id: 'msk-pertroch', cat: 'MSK', mod: 'Röntgen', lvl: 2, ort: 'Klinik', title: 'Pertrochantäre Femurfraktur links', side: 'links', lesson: 'msk-l3',
    klinik: '79-jähriger Patient, Sturz über eine Teppichkante, Schmerzen linke Hüfte, Bein verkürzt und außenrotiert.',
    frage: 'Hüftnahe Fraktur?',
    img: { reg: 'xbecken', series: ['xr'], views: ['ap'], les: [fx(.58, .26, .78, .48), fx(.6, .47, .7, .58), E(.6, .55, .06, .04, 'bone', { add: .08, e: .3 })] },
    find: [
      { t: 'Frakturlinie vom Trochanter major zum Trochanter minor (pertrochantär)', w: 3, crit: true, k: ['pertrochant', 'trochanter', 'intertrochant'] },
      { t: 'Abgesprengter Trochanter minor (mehrfragmentär)', w: 2, k: ['trochanter minor', 'mehrfragment', 'fragment'] },
      { t: 'Laterale Wand beurteilt', w: 1, k: ['laterale wand', 'lateral wall'] },
      { t: 'Varusfehlstellung / Verkürzung', w: 1, k: ['varus', 'verkuerz', 'verkürz', 'disloz'] },
      { t: 'AO-Klassifikation', w: 2, k: ['ao', '31-a', '31a'] }
    ],
    dx: { t: 'Mehrfragmentäre pertrochantäre Femurfraktur links', k: ['pertrochantaere', 'pertrochantäre', 'trochantaere', 'trochantäre fraktur'] },
    cls: { n: 'AO/OTA 31A', a: 'AO 31A2 (pertrochantär mehrfragmentär, Trochanter-minor-Fragment, laterale Wand ≤20,5 mm)', k: ['31a2', '31-a2', 'a2'], info: 'AO/OTA 31A (Trochanterregion): A1 einfach pertrochantär (laterale Wand intakt >20,5 mm); A2 mehrfragmentär pertrochantär (laterale Wand ≤20,5 mm); A3 intertrochantär (reverse oblique/quer) – instabil. Instabilitätskriterien: Trochanter-minor-Fragment, dünne/frakturierte laterale Wand, reverse-obliquer Verlauf, subtrochantäre Ausdehnung. Therapie meist intramedullärer Nagel.' },
    ddx: ['Schenkelhalsfraktur (basozervikal)', 'Subtrochantäre Fraktur (pathologisch? atypische Femurfraktur unter Bisphosphonaten)'],
    befund: 'Beckenübersicht und Hüfte links axial. Pertrochantäre Fraktur des linken Femurs mit Frakturverlauf vom Trochanter major nach medial distal zum Trochanter minor, der als separates Fragment abgesprengt ist. Laterale Wand dünn (ca. 18 mm). Varusfehlstellung und Verkürzung. Schenkelhals und Hüftkopf intakt. Beckenring geschlossen.',
    beurteilung: 'Instabile, mehrfragmentäre pertrochantäre Femurfraktur links (AO/OTA 31A2) mit abgesprengtem Trochanter minor.',
    phr: ['„Pertrochantäre Fraktur mit Verlauf vom Trochanter major zum Trochanter minor.“', '„Trochanter minor als separates Fragment abgesprengt.“', 'Stabil/instabil explizit angeben.'],
    pit: ['Atypische subtrochantäre Femurfraktur unter Bisphosphonaten (lateraler Kortikalis-„Beak“) erkennen.'],
    rp: 'intertrochanteric fracture', ra: 'hip fractures'
  });

  L.push({
    id: 'msk-weber', cat: 'MSK', mod: 'Röntgen', lvl: 1, ort: 'Beides', title: 'OSG-Fraktur Weber B', side: 'links', measure: true, lesson: 'msk-l4',
    klinik: '35-jährige Patientin, Supinationstrauma links beim Joggen. Schwellung und Hämatom am Außenknöchel, Belastung nicht möglich (Ottawa positiv).',
    frage: 'Fraktur? Syndesmose?',
    img: {
      reg: 'xosg', series: ['xr'], views: ['ap', 'lat'],
      les: [fx(.27, .3, .4, .1, { view: 'ap' }), fx(.07, .3, .2, .05, { view: 'lat' }), E(.4, .25, .16, .25, 'soft', { add: .06, e: .6, view: 'ap' })]
    },
    find: [
      { t: 'Schräge Fibulafraktur auf Höhe der Syndesmose (Außenknöchel)', w: 3, crit: true, k: ['fibula', 'aussenknoechel', 'außenknöchel', 'malleolus lateralis', 'syndesmose'] },
      { t: 'Frakturverlauf von anterior-distal nach posterior-proximal (lateral)', w: 1, k: ['schraeg', 'schräg', 'spiral', 'posterior', 'proximal'] },
      { t: 'Mediale Gelenkspalt (medial clear space) nicht erweitert', w: 2, k: ['medial clear', 'medialer gelenkspalt', 'innenknoechel', 'innenknöchel', 'deltaband', 'mortise', 'malleolengabel'] },
      { t: 'Malleolengabel kongruent / keine Talusverschiebung', w: 2, k: ['malleolengabel', 'talus', 'kongruent', 'gabel'] },
      { t: 'Hinterer Volkmann-Fragment ausgeschlossen', w: 1, k: ['volkmann', 'hinterkante', 'posterior'] }
    ],
    dx: { t: 'Distale Fibulafraktur links Typ Weber B (transsyndesmal), Malleolengabel kongruent', k: ['weber', 'sprunggelenksfraktur', 'osg-fraktur', 'fibulafraktur', 'aussenknöchelfraktur', 'aussenknoechelfraktur'] },
    cls: { n: 'Danis-Weber / AO 44', a: 'Weber B (AO 44B1): Fraktur auf Höhe der Syndesmose', k: ['weber b', 'weber-b', '44b', 'b1'], info: 'Weber A: infrasyndesmal (Syndesmose intakt); B: transsyndesmal (Syndesmose evtl. verletzt); C: suprasyndesmal (Syndesmose rupturiert; Maisonneuve = hohe Fibulafraktur). Stabilitätskriterien: medial clear space >4–5 mm bzw. größer als oberer Gelenkspalt → Deltaband-Insuffizienz/Instabilität. Bi-/trimalleolär: + Innenknöchel ± Volkmann-Dreieck (hintere Tibiakante). Belastungs- bzw. Stressaufnahmen bei isolierter Weber-B-Fraktur.' },
    ddx: ['Weber C/Maisonneuve (proximale Fibula klinisch prüfen)', 'Basisfraktur Os metatarsale V (Jones/Pseudo-Jones)', 'Processus-lateralis-tali-Fraktur'],
    befund: 'OSG links in 2 Ebenen. Kurzschräge Fraktur der distalen Fibula auf Höhe der Syndesmose mit Verlauf von anterior-distal nach posterior-proximal, Dislokation <2 mm. Medialer Gelenkspalt (medial clear space) 3 mm, nicht erweitert, Malleolengabel kongruent, keine Talusverschiebung. Innenknöchel und hintere Tibiakante ohne Frakturnachweis. Weichteilschwellung lateral. Basis des Os metatarsale V soweit miterfasst intakt.',
    beurteilung: 'Gering dislozierte distale Fibulafraktur links Typ Weber B (AO 44B1). Malleolengabel kongruent, kein erweiterter medial clear space.\nEmpfehlung: Belastungs- bzw. Stressaufnahme zur Beurteilung der Stabilität (Deltaband).',
    phr: ['„Kurzschräge Fraktur der distalen Fibula auf Höhe der Syndesmose (Weber B).“', '„Medial clear space 3 mm, Malleolengabel kongruent.“', 'Stabilität (medialer Gelenkspalt) entscheidet über OP – immer messen.'],
    pit: ['Maisonneuve: OSG unauffällig/medial weit → ganze Fibula röntgen.', 'Hintere Tibiakante (Volkmann) in der Seitaufnahme suchen.'],
    rp: 'weber b ankle fracture', ra: 'ankle fractures'
  });

  L.push({
    id: 'msk-schatzker', cat: 'MSK', mod: 'Röntgen', lvl: 2, ort: 'Klinik', title: 'Tibiakopffraktur lateral (Schatzker II)', side: 'links', lesson: 'msk-l4',
    klinik: '56-jähriger Fußgänger, von Stoßstange am linken Knie lateral getroffen (Valgustrauma). Massive Schwellung, Kniegelenkserguss.',
    frage: 'Fraktur? Gelenkbeteiligung?',
    img: {
      reg: 'xknie', series: ['xr'], views: ['ap', 'lat'],
      les: [fx(.32, .14, .36, .5, { view: 'ap' }), E(.22, .17, .12, .03, 'soft', { add: -.22, e: .4, view: 'ap' }), R(.2, .23, .2, .03, 'bone', { add: .15, e: .4, view: 'ap' }),
        R(-.28, -.5, .3, .02, 'fat', { view: 'lat', e: .3, add: -.1 }), E(-.28, -.42, .12, .1, 'soft', { add: .05, e: .4, view: 'lat' })]
    },
    find: [
      { t: 'Fraktur des lateralen Tibiaplateaus mit Spaltkomponente', w: 3, crit: true, k: ['tibiaplateau', 'tibiakopf', 'lateral', 'spalt'] },
      { t: 'Impression (Depression) der Gelenkfläche', w: 3, k: ['impression', 'depression', 'imprimiert', 'eingestaucht', 'stufe'] },
      { t: 'Lipohämarthros (Fett-Flüssigkeits-Spiegel)', w: 2, k: ['lipohaem', 'lipohäm', 'fett-fluessig', 'fett-flüssig', 'spiegel'] },
      { t: 'Ausmaß der Impression (mm)', w: 1, k: ['mm'] },
      { t: 'Empfehlung CT zur OP-Planung', w: 2, k: ['ct'] }
    ],
    dx: { t: 'Laterale Tibiakopf-Spalt-Impressionsfraktur links', k: ['tibiakopffraktur', 'tibiaplateaufraktur', 'tibiakopf'] },
    cls: { n: 'Schatzker', a: 'Schatzker II (laterale Spalt-Depression) = AO 41B3', k: ['schatzker'], info: 'Schatzker: I laterale Spaltfraktur (junge Pat.); II laterale Spalt-Impression (häufigste); III reine laterale Impression (Osteoporose); IV mediales Plateau (hochenergetisch, Gefäß/N. peroneus!); V bikondylär; VI metaphysär-diaphysäre Dissoziation. CT obligat zur Bestimmung von Impressionstiefe und Fragmenten; MRT für Menisken/Bänder.' },
    ddx: ['Segond-Fraktur (lateraler Kapselausriss, VKB-Ruptur)', 'Fibulaköpfchenfraktur'],
    befund: 'Kniegelenk links in 2 Ebenen. Fraktur des lateralen Tibiaplateaus mit vertikaler Spaltkomponente und Impression der lateralen Gelenkfläche um ca. 6 mm, subchondrale Verdichtungslinie. Mediales Plateau intakt. In der horizontalen Seitaufnahme Fett-Flüssigkeits-Spiegel im Recessus suprapatellaris (Lipohämarthros). Fibulaköpfchen und Femurkondylen ohne Frakturnachweis.',
    beurteilung: 'Laterale Tibiakopf-Spalt-Impressionsfraktur links (Schatzker II) mit ca. 6 mm Gelenkflächenimpression und Lipohämarthros.\nEmpfehlung: CT des Kniegelenks mit multiplanaren Rekonstruktionen zur OP-Planung.',
    phr: ['„Fraktur des lateralen Tibiaplateaus mit Spaltkomponente und Impression der Gelenkfläche um 6 mm.“', '„Lipohämarthros als Hinweis auf eine intraartikuläre Fraktur.“'],
    pit: ['Lipohämarthros ohne sichtbare Fraktur = intraartikuläre Fraktur bis zum Beweis des Gegenteils (CT).', 'Schatzker IV: Knieluxationsäquivalent – Gefäße prüfen.'],
    rp: 'schatzker II tibial plateau fracture lipohaemarthrosis', ra: 'tibial plateau fractures'
  });

  L.push({
    id: 'msk-gonarthrose', cat: 'MSK', mod: 'Röntgen', lvl: 1, ort: 'Praxis', title: 'Gonarthrose medial betont', side: 'links', lesson: 'msk-l5',
    klinik: '68-jährige Patientin, seit Jahren zunehmende belastungsabhängige Knieschmerzen links, Anlaufschmerz, O-Bein-Stellung. Orthopäde fragt nach Arthrosegrad.',
    frage: 'Arthrosegrad?',
    img: {
      reg: 'xknie', series: ['xr'], views: ['ap', 'lat'], opt: { jsnMed: 1 },
      les: [R(-.2, .13, .32, .06, 'bone', { view: 'ap', e: .3 }), R(-.2, .12, .3, .025, 'bone', { view: 'ap', add: .2, e: .4 }),
        E(-.39, .1, .04, .03, 'bone', { view: 'ap', e: .3 }), E(-.38, -.1, .035, .03, 'bone', { view: 'ap', e: .3 }), E(.38, .1, .03, .025, 'bone', { view: 'ap', e: .3 }),
        E(-.46, -.3, .03, .04, 'bone', { view: 'lat', e: .3 }), E(.28, .22, .04, .03, 'bone', { view: 'lat', e: .3 })]
    },
    find: [
      { t: 'Medial betonte Gelenkspaltverschmälerung', w: 3, crit: true, k: ['gelenkspalt', 'verschmaeler', 'verschmäler', 'medial'] },
      { t: 'Osteophyten (Femur und Tibia, medial > lateral)', w: 3, k: ['osteophyt', 'randzacke', 'randanbau'] },
      { t: 'Subchondrale Sklerosierung', w: 2, k: ['sklerose', 'sklerosier', 'subchondral'] },
      { t: 'Retropatellare Arthrose beurteilt', w: 1, k: ['retropatell', 'femoropatell', 'patella'] },
      { t: 'Achsfehlstellung (Varus) / Aufnahme im Stehen erwähnt', w: 1, k: ['varus', 'achs', 'stehen', 'belastet'] }
    ],
    dx: { t: 'Medial betonte Gonarthrose links', k: ['gonarthrose', 'arthrose', 'osteoarthrose'] },
    cls: { n: 'Kellgren-Lawrence', a: 'KL 3 (mehrere Osteophyten, definitive Gelenkspaltverschmälerung, Sklerose)', k: ['kellgren', 'kl 3', 'kl3', 'grad 3', 'grad iii'], info: 'KL 0: normal; 1: fragliche Gelenkspaltverschmälerung, mögliche Osteophyten; 2: definitive Osteophyten, mögliche Verschmälerung; 3: multiple Osteophyten, definitive Verschmälerung, Sklerose, mögliche Deformität; 4: große Osteophyten, ausgeprägte Verschmälerung (Knochen-auf-Knochen), schwere Sklerose, Deformität. Aufnahme im Stehen (belastet), ideal Rosenberg-Aufnahme (45° Flexion, p.a.).' },
    ddx: ['Osteonekrose (SONK/SIFK)', 'Chondrokalzinose (CPPD)', 'Rheumatoide Arthritis (symmetrische Verschmälerung, Erosionen, keine Osteophyten)'],
    befund: 'Kniegelenk links in 2 Ebenen, a.p. im Stehen. Medial betonte Gelenkspaltverschmälerung (medial ca. 2 mm, lateral 5 mm) mit subchondraler Sklerosierung des medialen Tibiaplateaus. Osteophyten an medialem Femurkondylus und medialem Tibiaplateau, geringer lateral, sowie retropatellar. Geringe Varusstellung. Keine freien Gelenkkörper. Kein Frakturnachweis.',
    beurteilung: 'Medial betonte Gonarthrose links, Kellgren-Lawrence Grad 3, mit Retropatellararthrose und leichter Varusfehlstellung.',
    phr: ['„Medial betonte Gelenkspaltverschmälerung mit subchondraler Sklerosierung und Osteophyten.“', '„Kellgren-Lawrence Grad 3.“', 'Kompartimente (medial, lateral, femoropatellar) einzeln bewerten.'],
    pit: ['Liegendaufnahmen unterschätzen die Gelenkspaltverschmälerung.', 'Erosionen ohne Osteophyten → an entzündliche Arthritis denken.'],
    rp: 'knee osteoarthritis kellgren lawrence 3', ra: 'osteoarthritis knee'
  });

  const lv = (i) => ({ yc: -1.02 + i * .33, xo: -.08 + .05 * Math.sin((i - 1) / 6 * Math.PI) });
  const l1 = lv(1), l2 = lv(2), l3 = lv(3), l4 = lv(4);

  L.push({
    id: 'msk-lwk1', cat: 'MSK', mod: 'CT', lvl: 2, ort: 'Klinik', title: 'LWK-1-Berstungsfraktur', measure: true, lesson: 'msk-l7',
    klinik: '42-jähriger Patient, Sturz vom Gerüst aus 4 m Höhe auf das Gesäß. Rückenschmerzen thorakolumbal, neurologisch intakt. CT der Wirbelsäule (sagittale Rekonstruktion; oberster abgebildeter Wirbel = BWK 12).',
    frage: 'Fraktur? Stabilität? Spinalkanal?',
    img: {
      reg: 'lws', series: ['ct'], n: 13, win: 'knochen',
      les: [R(l1.xo - .19, l1.yc - .1, .24, .08, 'fat', { e: .3, a: 8 }), S(l1.xo - .3, l1.yc - .02, l1.xo + .08, l1.yc + .03, .007, 'soft', { e: .4, v: { ct: 70 } }),
        S(l1.xo - .1, l1.yc - .1, l1.xo - .06, l1.yc + .1, .006, 'soft', { e: .4, v: { ct: 70 } }),
        E(l1.xo + .17, l1.yc - .04, .045, .05, 'bone', { v: { ct: 700 }, z: [.28, .72], flat: true, e: .3 })]
    },
    find: [
      { t: 'Fraktur des LWK 1 mit Beteiligung der Deckplatte', w: 3, crit: true, k: ['lwk 1', 'lwk1', 'l1', 'deckplatte', 'wirbelkoerper', 'wirbelkörper'] },
      { t: 'Hinterkantenbeteiligung mit Retropulsion eines Fragments in den Spinalkanal', w: 3, crit: true, k: ['hinterkante', 'retropuls', 'spinalkanal', 'hinterwand'] },
      { t: 'Spinalkanaleinengung quantifiziert (ca. 30 %)', w: 2, k: ['%', 'prozent', 'einengung', 'stenose'] },
      { t: 'Ventrale Höhenminderung / Keilform', w: 1, k: ['hoehenminder', 'höhenminder', 'keil', 'sinterung', 'kompression'] },
      { t: 'Hintere Elemente intakt (kein Distraktions-/Rotationsmechanismus)', w: 2, k: ['hintere elemente', 'dornfortsatz', 'facetten', 'wirbelbogen', 'distraktion', 'posterior'] }
    ],
    dx: { t: 'Inkomplette Berstungsfraktur LWK 1 (AO Spine A3) mit Retropulsion', k: ['berstungsfraktur', 'burst', 'kompressionsfraktur', 'lwk-1-fraktur', 'lwk 1 fraktur', 'wirbelkörperfraktur', 'wirbelkoerperfraktur'] },
    cls: { n: 'AO Spine Thorakolumbal (TL)', a: 'A3 (inkomplette Berstung: eine Endplatte + Hinterkante), N0', k: ['ao spine', 'a3', 'tlics'], info: 'Typ A (Kompression): A0 Querfortsatz/Dornfortsatz, A1 Keilfraktur einer Endplatte ohne Hinterkante, A2 Spalt-/Kneifzangenfraktur beider Endplatten ohne Hinterkante, A3 inkomplette Berstung (eine Endplatte + Hinterkante), A4 komplette Berstung (beide Endplatten + Hinterkante). Typ B: Zuggurtungsverletzung (B1 knöchern/Chance, B2 posteriores Ligament, B3 Hyperextension). Typ C: Translation/Dislokation. Plus Neurostatus (N0–N4, NX) und Modifier (M1 PLC unklar, M2 Komorbidität). TLICS: Morphologie + PLC + Neuro.' },
    ddx: ['Osteoporotische Sinterungsfraktur (Bagatelltrauma)', 'Pathologische Fraktur (Metastase, Pedikel destruiert)', 'Schmorl-Knötchen'],
    befund: 'CT BWS/LWS, sagittale und koronare Rekonstruktionen. Fraktur des LWK 1 mit Impression der Deckplatte, ventraler Höhenminderung um ca. 30 % und Hinterkantenbeteiligung. Retropulsion eines Hinterkantenfragments mit Einengung des Spinalkanals um ca. 30 %. Grundplatte intakt. Hintere Elemente (Bögen, Facettengelenke, Dornfortsätze) ohne Fraktur, kein Hinweis auf Distraktion oder Rotation. Übrige Wirbelkörper regelrecht. Keine paravertebralen Hämatome relevanten Ausmaßes.',
    beurteilung: 'Inkomplette Berstungsfraktur LWK 1 (AO Spine A3) mit Retropulsion eines Hinterkantenfragments und ca. 30 % Spinalkanaleinengung. Hintere Elemente intakt.\nEmpfehlung: MRT zur Beurteilung des posterioren Ligamentkomplexes und des Myelons/Conus.',
    phr: ['„Fraktur des LWK 1 mit Deckplattenimpression und Hinterkantenbeteiligung.“', '„Retropulsion eines Hinterkantenfragments mit ca. 30 % Spinalkanaleinengung.“', 'Immer: Höhe, Endplatten, Hinterkante, Spinalkanal, hintere Elemente, Alignement.'],
    pit: ['Höhenzählung: von sicher identifiziertem Wirbel (z. B. Rippen an BWK 12) zählen.', 'B-Verletzung (Abstand der Dornfortsätze, Facetten) übersehen = instabile Verletzung verpasst.'],
    rp: 'lumbar burst fracture retropulsion', ra: 'spine thoracolumbar injury'
  });

  L.push({
    id: 'msk-genant', cat: 'MSK', mod: 'MRT', lvl: 2, ort: 'Beides', title: 'Frische osteoporotische Sinterungsfraktur LWK 2', measure: true, lesson: 'msk-l7',
    klinik: '78-jährige Patientin, seit 10 Tagen akute Rückenschmerzen nach Heben einer Getränkekiste. Bekannte Osteoporose. Röntgen: Höhenminderung LWK 2 unklaren Alters.',
    frage: 'Frische Fraktur? Pathologische Fraktur?',
    img: {
      reg: 'lws', series: ['t1', 't2', 'pdfs'], labels: { pdfs: 'STIR' }, n: 13,
      les: [R(l2.xo - .1, l2.yc + .02, .36, .17, 'edema', ed({ e: .2 })),
        R(l2.xo - .1, l2.yc - .1, .42, .08, 'fat', { e: .25 }),
        S(l2.xo - .28, l2.yc - .05, l2.xo + .08, l2.yc - .05, .007, 'tendon', { e: .3 })]
    },
    find: [
      { t: 'Höhenminderung des LWK 2 (Deckplattenimpression)', w: 3, crit: true, k: ['lwk 2', 'lwk2', 'l2', 'hoehenminder', 'höhenminder', 'sinterung', 'deckplatte', 'impression'] },
      { t: 'Knochenmarködem (T1 hypo, STIR hyper) = frische Fraktur', w: 3, crit: true, k: ['oedem', 'ödem', 'stir', 'frisch', 'akut', 'knochenmark'] },
      { t: 'Bandförmige Frakturlinie subchondral', w: 1, k: ['frakturlinie', 'bandfoermig', 'bandförmig', 'linie'] },
      { t: 'Hinterkante intakt, keine Spinalkanalstenose', w: 2, k: ['hinterkante', 'spinalkanal', 'retropuls'] },
      { t: 'Kein Hinweis auf pathologische Fraktur (Restmark erhalten, Pedikel frei, kein Weichteilanteil)', w: 2, k: ['pathologisch', 'metasta', 'pedikel', 'weichteil', 'malign', 'tumor'] }
    ],
    dx: { t: 'Frische osteoporotische Sinterungsfraktur LWK 2 (Genant 2)', k: ['osteoporotisch', 'sinterungsfraktur', 'insuffizienzfraktur', 'kompressionsfraktur', 'wirbelkörperfraktur'] },
    cls: { n: 'Genant (semiquantitativ) / OF-Klassifikation (DGOU)', a: 'Genant Grad 2 (25–40 % Höhenminderung); DGOU OF 2 (Deckplattenimpression, Hinterkante intakt)', k: ['genant', 'of 2', 'of2', 'dgou'], info: 'Genant: Grad 1 = 20–25 %, Grad 2 = 25–40 %, Grad 3 = >40 % Höhenminderung (anterior, mittig oder posterior). DGOU-OF-Klassifikation (osteoporotische Frakturen): OF 1 Ödem ohne Deformität; OF 2 eine Endplatte, ohne/mit geringer Hinterkantenbeteiligung; OF 3 eine Endplatte mit deutlicher Hinterkantenbeteiligung; OF 4 Verlust der Rahmenstruktur/Kneifzange; OF 5 Distraktion/Rotation. Frische vs. alte Fraktur: STIR-Ödem. Malignitätszeichen: konvexe Hinterkante, Pedikelbefall, epiduraler/paravertebraler Weichteiltumor, diffus T1-hypointenses Mark, Diffusionsrestriktion.' },
    ddx: ['Pathologische Fraktur bei Metastase/Myelom', 'Alte (konsolidierte) Sinterungsfraktur ohne Ödem', 'Spondylodiszitis (Bandscheibe beteiligt)'],
    befund: 'MRT der LWS (T1, T2, STIR sagittal, T2 axial). Höhenminderung des LWK 2 mit Deckplattenimpression, ventral ca. 30 %. Bandförmiges, T1-hypointenses, STIR-hyperintenses Knochenmarködem im kranialen Wirbelkörper mit subchondraler Frakturlinie. Restmark mit erhaltenem Fettsignal, Pedikel unauffällig, kein epiduraler oder paravertebraler Weichteilanteil. Hinterkante regelrecht konfiguriert, keine Spinalkanalstenose. Übrige Wirbelkörper ohne frische Frakturen. Degenerative Bandscheibenveränderungen L4/5.',
    beurteilung: 'Frische osteoporotische Sinterungsfraktur LWK 2 (Genant Grad 2, DGOU OF 2) ohne Hinterkantenbeteiligung. Kein Hinweis auf eine pathologische (tumorbedingte) Fraktur.',
    phr: ['„Bandförmiges, T1-hypointenses, STIR-hyperintenses Knochenmarködem – frische Fraktur.“', '„Restmark mit erhaltenem Fettsignal, Pedikel unauffällig – kein Hinweis auf pathologische Fraktur.“'],
    pit: ['Ohne STIR ist das Frakturalter nicht bestimmbar.', 'Konvexe Hinterkante + Pedikelbefall → an Metastase denken.'],
    rp: 'osteoporotic vertebral compression fracture MRI oedema', ra: 'spine osteoporotic fracture'
  });

  L.push({
    id: 'msk-vkb', cat: 'MSK', mod: 'MRT', lvl: 2, ort: 'Beides', title: 'Vordere Kreuzbandruptur mit Bone Bruise', side: 'rechts', lesson: 'msk-l8',
    klinik: '22-jährige Handballspielerin, Pivot-Trauma (Landung mit Valgus-Außenrotation) am rechten Knie, „Plopp“-Geräusch, sofortige Schwellung. Lachman positiv.',
    frage: 'VKB? Menisken? Begleitverletzungen?',
    img: {
      reg: 'knie', series: ['pdfs', 't1', 't2'], labels: { pdfs: 'PD-fs' }, n: 17, opt: { acl: true },
      les: [S(.12, -.1, .0, .1, .045, 'edema', ed({ z: [.4, .6], flat: true, e: .5 })), S(-.06, .25, -.16, .37, .025, 'tendon', { z: [.4, .6], flat: true, e: .3 }),
        S(.1, -.08, .04, .02, .02, 'tendon', { z: [.42, .58], flat: true, e: .4, a: 30 }),
        E(.02, .03, .14, .08, 'edema', ed({ z: [.64, 1], flat: true, e: .5 })), E(.28, .63, .14, .08, 'edema', ed({ z: [.64, 1], flat: true, e: .5 })),
        E(-.32, -.55, .12, .22, 'fluid', { e: .3 })]
    },
    find: [
      { t: 'Kontinuitätsunterbrechung/fehlende Darstellung des VKB mit Ödem in der Notch', w: 3, crit: true, k: ['vkb', 'vorderes kreuzband', 'acl', 'kreuzband'] },
      { t: 'Komplette Ruptur (Diskontinuität, flacher Verlauf)', w: 2, k: ['ruptur', 'diskontinu', 'riss', 'komplett'] },
      { t: 'Bone Bruise am lateralen Femurkondylus (Sulcus terminalis) und posterolateralen Tibiaplateau', w: 3, k: ['bone bruise', 'knochenmarkoedem', 'knochenmarködem', 'kontusion', 'lateral'] },
      { t: 'Gelenkerguss', w: 1, k: ['erguss', 'erguß', 'haemarthros', 'hämarthros'] },
      { t: 'Menisken, HKB, Seitenbänder beurteilt', w: 1, k: ['menisk', 'hkb', 'hinteres kreuzband', 'innenband', 'seitenband', 'kollateral'] }
    ],
    dx: { t: 'Komplette Ruptur des vorderen Kreuzbands rechts mit typischem Pivot-Shift-Bone-Bruise', k: ['vkb-ruptur', 'kreuzbandruptur', 'vkb ruptur', 'acl-ruptur', 'kreuzbandriss', 'ruptur des vorderen kreuzband', 'riss des vorderen kreuzband'] },
    cls: { n: 'Zeichen der VKB-Ruptur', a: 'Primär: Diskontinuität, abnormer Verlauf (flacher als Blumensaat-Linie); sekundär: Kissing-Bone-Bruise, vordere Tibiatranslation >7 mm, HKB-Buckling', k: ['blumensaat', 'translation', 'primaer', 'primär', 'sekundaer', 'sekundär', 'bone bruise', 'pivot', 'diskontinu', 'nicht kontinuierlich'], info: 'Pivot-Shift-Bruise: lateraler Femurkondylus (Sulcus terminalis) + posterolaterales Tibiaplateau. Weitere Zeichen: „deep lateral femoral notch sign“ (>1,5–2 mm), Segond-Fraktur (lateraler Kapselausriss), Ramp-Läsion des Innenmeniskus-Hinterhorns. Partialruptur vs. komplett: erhaltene Faserbündel. Begleitverletzungen: Innenband, Menisken (lateral bei akut, medial bei chronisch).' },
    ddx: ['VKB-Partialruptur', 'Mukoide Degeneration des VKB (verdickt, „Sellerie“-Aspekt, Fasern erhalten)', 'Ganglion des VKB'],
    befund: 'MRT Knie rechts (PD-fs sag/kor/ax, T1 sag, T2 sag). VKB im Verlauf nicht kontinuierlich abgrenzbar, ödematöse Auftreibung in der Notch, tibialer Stumpf mit flachem Verlauf. Knochenmarködem (Bone Bruise) im Sulcus terminalis des lateralen Femurkondylus und am posterolateralen Tibiaplateau. HKB intakt, leichtes Buckling. Innen- und Außenmeniskus ohne Riss. Innenband und laterale Strukturen intakt. Mäßiger Gelenkerguss. Knorpel ohne Defekt.',
    beurteilung: 'Komplette Ruptur des vorderen Kreuzbandes rechts mit typischem Pivot-Shift-Bone-Bruise (lateraler Femurkondylus und posterolaterales Tibiaplateau) und Gelenkerguss. Menisken und Seitenbänder intakt.',
    phr: ['„VKB im Verlauf nicht kontinuierlich abgrenzbar, ödematöse Auftreibung in der Notch.“', '„Typisches Bone-Bruise-Muster (Pivot-Shift).“', 'Knie-MRT-Checkliste: Menisken → Kreuzbänder → Seitenbänder → Knorpel → Knochen → Streckapparat → Erguss/Zysten.'],
    pit: ['Ramp-Läsion am Innenmeniskus-Hinterhorn (meniskokapsulär) übersehen.', 'Bone Bruise ohne VKB-Bild → Patellaluxation als Alternativmechanismus (medial Patella, lateral Femur anterior).'],
    rp: 'acl tear bone bruise pivot shift', ra: 'knee MRI cruciate ligament'
  });

  L.push({
    id: 'msk-meniskus', cat: 'MSK', mod: 'MRT', lvl: 2, ort: 'Praxis', title: 'Innenmeniskus-Hinterhornriss', side: 'links', lesson: 'msk-l8',
    klinik: '49-jähriger Patient, seit 6 Wochen Schmerzen am medialen Gelenkspalt links nach Aufstehen aus der Hocke, gelegentliche Blockaden. Steinmann positiv.',
    frage: 'Meniskusläsion?',
    img: {
      reg: 'knie', series: ['pdfs', 't1', 't2'], labels: { pdfs: 'PD-fs' }, n: 17,
      les: [S(.21, .34, .4, .4, .008, 'fluid', { v: { pdfs: .85, t2: .8, t1: .2 }, z: [0, .34], flat: true, e: .4 }),
        E(.3, .56, .1, .06, 'edema', ed({ z: [0, .3], flat: true, e: .6, v: { t1: .3, t2: .55, pdfs: .6 } }))]
    },
    find: [
      { t: 'Signalanhebung im Innenmeniskus-Hinterhorn mit Kontakt zur Unterfläche (Grad 3 = Riss)', w: 3, crit: true, k: ['innenmeniskus', 'hinterhorn', 'meniskus', 'riss', 'laesion', 'läsion'] },
      { t: 'Horizontaler/schräger Rissverlauf (Unterflächenriss)', w: 2, k: ['horizontal', 'schraeg', 'schräg', 'unterflaeche', 'unterfläche', 'oberflaeche', 'oberfläche', 'gelenkflaeche', 'gelenkfläche'] },
      { t: 'In ≥2 Schichten nachweisbar (Two-slice-touch-Regel)', w: 1, k: ['zwei schichten', 'two-slice', '2 schichten', 'mehreren schichten'] },
      { t: 'Kein disloziertes Fragment (kein Korbhenkel/Flap)', w: 1, neg: true, k: ['korbhenkel', 'flap', 'fragment', 'disloz'] },
      { t: 'Begleitend: subchondrales Ödem medial, Knorpel, Bänder beurteilt', w: 1, k: ['knorpel', 'oedem', 'ödem', 'band', 'kreuzband'] }
    ],
    dx: { t: 'Horizontal-schräger Riss des Innenmeniskus-Hinterhorns links mit Unterflächenkontakt', k: ['meniskusriss', 'meniskusläsion', 'meniskuslaesion', 'innenmeniskusriss', 'hinterhornriss', 'riss des innenmeniskus', 'riss des aussenmeniskus'] },
    cls: { n: 'MRT-Signalgrade (Stoller)', a: 'Grad 3 (Signal erreicht die Gelenkfläche = Riss)', k: ['grad 3', 'grad iii', 'stoller'], info: 'Grad 1: punkt-/globuläres intrameniskales Signal; Grad 2: lineares Signal ohne Kontakt zur Gelenkfläche (mukoide Degeneration); Grad 3: Signal erreicht die Gelenkfläche (Riss). Diagnose Riss: Kontakt zur Oberfläche in ≥2 Schichten („two-slice-touch“) oder Formveränderung. Rissformen: horizontal, longitudinal (vertikal), radiär, Korbhenkel (Double-PCL-sign, Fragment in der Notch), Flap, komplex; Wurzelriss (Extrusion >3 mm).' },
    ddx: ['Mukoide Degeneration Grad 2', 'Meniskokapsuläre Separation/Ramp-Läsion', 'Post-OP Signal (Z. n. Naht/Teilresektion)'],
    befund: 'MRT Knie links. Im Hinterhorn des Innenmeniskus lineare, horizontal-schräg verlaufende Signalanhebung mit Kontakt zur tibialen Unterfläche in mehreren Schichten. Keine Meniskusextrusion, kein disloziertes Fragment, Meniskuswurzel intakt. Gering subchondrales Ödem am medialen Tibiaplateau. Knorpel medial mit oberflächlicher Auffaserung. Außenmeniskus, Kreuz- und Seitenbänder intakt. Geringer Erguss.',
    beurteilung: 'Horizontal-schräger Riss des Innenmeniskus-Hinterhorns links mit Kontakt zur Unterfläche (Grad 3), ohne disloziertes Fragment. Beginnende Chondropathie medial.',
    phr: ['„Lineare Signalanhebung im Innenmeniskus-Hinterhorn mit Kontakt zur tibialen Unterfläche.“', '„Kein disloziertes Fragment, Meniskuswurzel intakt.“'],
    pit: ['Lig. transversum/meniskofemorale Bänder als Pseudoriss.', 'Korbhenkelriss: zu kleines Hinterhorn + „Double PCL“ – Fragment in der Notch suchen.'],
    rp: 'medial meniscus posterior horn horizontal tear', ra: 'knee MRI meniscus'
  });

  L.push({
    id: 'msk-ssp', cat: 'MSK', mod: 'MRT', lvl: 3, ort: 'Praxis', title: 'Supraspinatussehnen-Ruptur', side: 'rechts', measure: true, lesson: 'msk-l2',
    klinik: '61-jähriger Handwerker, seit 4 Monaten Schulterschmerzen rechts, nachts verstärkt, Kraftminderung bei Abduktion. Jobe-Test positiv.',
    frage: 'Rotatorenmanschette?',
    img: {
      reg: 'schulter', series: ['pdfs', 't1', 't2'], labels: { pdfs: 'PD-fs' }, n: 15, opt: { sspTear: true },
      les: [S(.2, -.3, .02, -.29, .038, 'tendon', { e: .25 }), S(.0, -.29, -.37, -.13, .03, 'fluid', { e: .3 }),
        E(-.25, -.36, .18, .02, 'fluid', { e: .4 }), E(.5, -.32, .33, .1, 'fat', { e: .4, mask: { f: 20, th: .62 } }),
        E(-.3, .0, .06, .05, 'edema', ed({ e: .5 }))]
    },
    find: [
      { t: 'Transmurale (komplette) Ruptur der Supraspinatussehne am Ansatz (Tuberculum majus)', w: 3, crit: true, k: ['supraspinatus', 'ssp', 'rotatorenmanschette', 'ruptur', 'transmural', 'komplett'] },
      { t: 'Flüssigkeitsgefüllter Defekt, Breite/Retraktion gemessen (ca. 2 cm)', w: 2, k: ['mm', 'cm', 'retrah', 'retraktion', 'defekt'] },
      { t: 'Retraktion bis Humeruskopfmitte (Patte 2)', w: 2, k: ['patte', 'retrah', 'retraktion'] },
      { t: 'Muskelatrophie/fettige Degeneration beurteilt (Goutallier)', w: 2, k: ['goutallier', 'atroph', 'fettig', 'verfettung'] },
      { t: 'Bursitis subacromialis / Erguss', w: 1, k: ['bursa', 'bursitis', 'erguss', 'erguß'] },
      { t: 'Akromion-Form/AC-Gelenk beurteilt', w: 1, k: ['akromion', 'acromion', 'ac-gelenk', 'impingement'] }
    ],
    dx: { t: 'Transmurale Ruptur der Supraspinatussehne rechts mit Retraktion', k: ['supraspinatussehnenruptur', 'ssp-ruptur', 'rotatorenmanschettenruptur', 'supraspinatusruptur', 'sehnenruptur', 'ruptur der supraspinatussehne', 'riss der supraspinatussehne'] },
    cls: { n: 'Patte / Goutallier / Bateman', a: 'Patte 2 (bis Humeruskopfmitte), Goutallier 1 (einzelne Fettstreifen), Bateman mittelgroß (1–3 cm)', k: ['patte', 'goutallier', 'bateman'], info: 'Partialruptur (Ellman): artikularseitig (A), bursaseitig (B), intratendinös (C), Grad 1 <3 mm, 2 3–6 mm, 3 >6 mm Tiefe. Komplettruptur: Größe nach Bateman (klein <1 cm, mittel 1–3, groß 3–5, massiv >5 cm). Retraktion nach Patte: 1 nahe Insertion, 2 Humeruskopfhöhe, 3 Glenoidhöhe. Fettige Degeneration nach Goutallier (0 normal, 1 einige Fettstreifen, 2 Fett < Muskel, 3 Fett = Muskel, 4 Fett > Muskel) – Stadium ≥3 = schlechte Rekonstruktionsprognose. Tangentenzeichen für Atrophie.' },
    ddx: ['Partialruptur', 'Tendinopathie (Signal ohne Flüssigkeit)', 'Kalkschulter (Tendinosis calcarea)'],
    befund: 'MRT Schulter rechts. Transmurale Ruptur der Supraspinatussehne am Ansatz am Tuberculum majus mit flüssigkeitsgefülltem Defekt, anterior-posterior ca. 2 cm, Retraktion des Sehnenstumpfes bis auf Höhe der Humeruskopfmitte (Patte 2). Muskelbauch des M. supraspinatus mit einzelnen Fettstreifen (Goutallier 1), Tangentenzeichen negativ. Flüssigkeit in der Bursa subacromialis-subdeltoidea. Infraspinatus und Subscapularis intakt. Lange Bizepssehne orthotop. Akromion Typ II, AC-Arthrose. Kleine Zysten im Tuberculum majus.',
    beurteilung: 'Transmurale Ruptur der Supraspinatussehne rechts (mittelgroß, ca. 2 cm) mit Retraktion Patte 2 und geringer fettiger Degeneration (Goutallier 1) – gute Rekonstruktionsvoraussetzungen.\nBegleitend Bursitis subacromialis und AC-Arthrose.',
    phr: ['„Transmurale Ruptur der Supraspinatussehne mit flüssigkeitsgefülltem Defekt.“', '„Retraktion bis Humeruskopfmitte (Patte 2), Goutallier 1.“', 'Für Chirurgen: Größe (ap + mediolateral), Retraktion, Muskelqualität, Begleitsehnen.'],
    pit: ['„Magic-angle“-Effekt in T1/PD am Ansatz nicht als Ruptur fehlinterpretieren – T2 prüfen.', 'Subscapularis-Läsionen (axial!) werden oft übersehen.'],
    rp: 'full thickness supraspinatus tear retraction', ra: 'shoulder rotator cuff MRI'
  });

  L.push({
    id: 'msk-bsv', cat: 'MSK', mod: 'MRT', lvl: 1, ort: 'Praxis', title: 'Bandscheibenvorfall L4/5 links', side: 'links', measure: true, lesson: 'msk-l7',
    klinik: '44-jährige Patientin, seit 3 Wochen Lumboischialgie links mit Ausstrahlung bis zum Fußrücken, Fußheberschwäche KG 4/5, Lasègue links positiv bei 40°.',
    frage: 'Bandscheibenvorfall? Wurzelkompression?',
    img: {
      reg: 'lws', series: ['t2', 't1'], n: 15, opt: { deg: [4] },
      les: [E(l4.xo + .17, l4.yc + .2, .07, .055, 'disc', { v: { t2: .55, t1: .38 }, z: [.45, .78], e: .3 })]
    },
    find: [
      { t: 'Bandscheibenvorfall L4/5 (Segment angegeben)', w: 3, crit: true, k: ['l4/5', 'l4/l5', 'lwk 4/5', 'lwk4/5', 'l 4/5', 'segment'] },
      { t: 'Extrusion (Basis schmaler als Prolaps), leicht nach kaudal umgeschlagen', w: 2, k: ['extrusion', 'extrudiert', 'prolaps', 'sequester', 'kaudal', 'nucleus pulposus'] },
      { t: 'Paramedian links / subartikulär', w: 2, k: ['paramedian', 'subartikul', 'links', 'rezessus', 'recessus'] },
      { t: 'Kompression der Nervenwurzel L5 links im Rezessus', w: 3, crit: true, k: ['l5', 'wurzel', 'nervenwurzel', 'kompression', 'bedraengung', 'bedrängung', 'pelottierung'] },
      { t: 'Degenerierte (dehydrierte) Bandscheibe L4/5', w: 1, k: ['dehydr', 'degener', 'chondrose', 'pfirrmann', 'black disc'] }
    ],
    dx: { t: 'Linksparamedianer Bandscheibenvorfall (Extrusion) L4/5 mit Kompression der Wurzel L5 links', k: ['bandscheibenvorfall', 'bsv', 'diskushernie', 'nucleus-pulposus-prolaps', 'npp', 'prolaps', 'extrusion'] },
    cls: { n: 'Nomenklatur Bandscheibe (NASS/ASSR/ASNR 2.0) + Pfirrmann', a: 'Extrusion paramedian/subartikulär links; Pfirrmann IV', k: ['extrusion', 'protrusion', 'pfirrmann', 'msu', 'nass'], info: 'Lumbar Disc Nomenclature 2.0 (2014): Bulging (>25 % Zirkumferenz, symmetrisch), Hernie (<25 %): Protrusion (Basis breiter als Dom), Extrusion (Dom breiter als Basis in irgendeiner Ebene oder kraniokaudale Migration), Sequestrierung (kein Kontakt zum Mutterbandscheibe). Lage axial: zentral, paramedian (subartikulär), foraminal, extraforaminal. L4/5-paramediane Hernie → Wurzel L5 (traversierend); foraminale → L4 (austretend). Pfirrmann I–V: Grad der Dehydrierung/Höhenminderung. Modic 1–3: Endplattenveränderungen.' },
    ddx: ['Synovialzyste des Facettengelenks', 'Epidurale Fibrose (post-OP, KM-Anreicherung)', 'Neurinom der Wurzel'],
    befund: 'MRT LWS (T1, T2 sagittal, T2 axial). Normale Lordose, kein Gleiten. Bandscheibe L4/5 dehydriert und höhengemindert (Pfirrmann IV). Linksparamediane/subartikuläre Bandscheibenextrusion L4/5 von ca. 10 mm sagittaler Tiefe, nach kaudal umgeschlagen. Kompression der traversierenden Nervenwurzel L5 links im Recessus lateralis, Duralsack links pelottiert. Neuroforamina L4/5 beidseits frei. Übrige Segmente ohne relevante Bandscheibenpathologie. Conus medullaris regelrecht in Höhe LWK 1.',
    beurteilung: 'Linksparamediane Bandscheibenextrusion L4/5 mit Kompression der Nervenwurzel L5 links im Recessus lateralis – korrelierend zur klinischen L5-Symptomatik.',
    phr: ['„Linksparamediane Bandscheibenextrusion L4/5 mit Kompression der traversierenden Wurzel L5 links im Recessus lateralis.“', 'Segment, Typ (Protrusion/Extrusion/Sequester), Lage (axial), Migration, betroffene Wurzel, Spinalkanal, Foramina.', 'Klinik-Korrelation im Befund herstellen.'],
    pit: ['Höhenzuordnung bei Übergangswirbel – Zählweise angeben.', 'Austretende vs. traversierende Wurzel verwechseln.'],
    rp: 'L4-5 disc extrusion L5 nerve root compression', ra: 'lumbar disc herniation nomenclature'
  });

  L.push({
    id: 'msk-spondylodiszitis', cat: 'MSK', mod: 'MRT', lvl: 3, ort: 'Klinik', title: 'Spondylodiszitis L4/5 mit Psoasabszess', measure: true, lesson: 'msk-l7',
    klinik: '69-jähriger Diabetiker, seit 3 Wochen zunehmende Rückenschmerzen, Fieber bis 38,8 °C, CRP 140 mg/l. Vor 6 Wochen Harnwegsinfekt (E. coli).',
    frage: 'Spondylodiszitis? Abszess?',
    img: {
      reg: 'lws', series: ['t1', 't2', 'pdfs', 't1km'], labels: { pdfs: 'STIR' }, n: 15,
      les: [R(l2.xo - .1, l2.yc + .02, .36, .2, 'edema', ed({ e: .3, v: { t1: .22, t2: .7, pdfs: .9, t1km: .75 } })),
        R(l3.xo - .1, l3.yc - .02, .36, .2, 'edema', ed({ e: .3, v: { t1: .22, t2: .7, pdfs: .9, t1km: .75 } })),
        R(l2.xo - .1, l2.yc + .165, .36, .1, 'fluid', { v: { t1: .2, t2: .9, pdfs: .95, t1km: .6 }, e: .3 }),
        E(-.5, -.15, .08, .2, 'fluid', { v: { t1km: .2 }, z: [.05, .4], e: .3 }), E(-.5, -.15, .1, .22, 'soft', { v: { t1km: .9 }, z: [.05, .4], e: .2, mask: { f: 1, th: -1, inner: .82 } }),
        E(.12, -.2, .025, .12, 'fluid', { v: { t1km: .85, t2: .85 }, z: [.35, .65], e: .4 })]
    },
    find: [
      { t: 'Flüssigkeitsäquivalentes Signal/KM-Anreicherung der Bandscheibe L4/5', w: 3, crit: true, k: ['l4/5', 'l4/l5', 'bandscheibe', 'diszitis', 'diskus'] },
      { t: 'Knochenmarködem und KM-Anreicherung beider angrenzender Wirbelkörper', w: 3, k: ['oedem', 'ödem', 'wirbelkoerper', 'wirbelkörper', 'lwk 4', 'lwk 5', 'beide'] },
      { t: 'Endplattenerosionen', w: 2, k: ['endplatte', 'deckplatte', 'grundplatte', 'erosion', 'destruktion', 'unscharf'] },
      { t: 'Abszess im M. psoas (rechts)', w: 2, k: ['psoas', 'abszess', 'paravertebral'] },
      { t: 'Epidurale Beteiligung (Phlegmone/Abszess) beurteilt', w: 2, k: ['epidural', 'spinalkanal'] }
    ],
    dx: { t: 'Spondylodiszitis L4/5 mit Psoasabszess rechts und epiduraler Phlegmone', k: ['spondylodiszitis', 'spondylodiscitis', 'diszitis', 'spondylitis'] },
    cls: { n: 'Pola-Klassifikation (Schweregrad)', a: 'Pola Typ C (Spondylodiszitis mit epiduraler/paravertebraler Abszedierung)', k: ['pola', 'abszedier', 'psoasabszess', 'abszess'], info: 'Pola (2017): A nicht destruierend ohne Abszess/Neuro (A.1–A.4), B destruktiv/instabil, C mit epiduralem Abszess/neurologischem Defizit. Diagnostik: MRT mit KM (Sensitivität >90 %), Erregernachweis (Blutkulturen, CT-gesteuerte Biopsie), Echokardiographie (Endokarditis?). Frühzeichen: Verlust der Endplattenkontur in T1, Bandscheibe T2/STIR-hyperintens.' },
    ddx: ['Erosive Osteochondrose Modic 1 (Bandscheibe T2-dunkel, Endplatten glatt, kein Abszess)', 'Tuberkulöse Spondylitis (Bandscheibe lange erhalten, große Abszesse, Mehretagen)', 'Metastase (Bandscheibe ausgespart)'],
    befund: 'MRT LWS nativ und nach KM. Bandscheibe L4/5 höhengemindert mit flüssigkeitsäquivalentem T2/STIR-Signal und KM-Anreicherung. Ausgedehntes, T1-hypointenses, STIR-hyperintenses Knochenmarködem mit KM-Anreicherung in LWK 4 und LWK 5, unscharfe erodierte Grund- und Deckplatten. Paravertebrale Weichteilinfiltration mit randständig anreichernder Flüssigkeitskollektion im rechten M. psoas (ca. 3 x 2 x 6 cm, Abszess). Epidurale Phlegmone ventral auf Höhe L4/5 mit geringer Einengung des Duralsacks, kein abgekapselter epiduraler Abszess. Conus regelrecht.',
    beurteilung: 'Spondylodiszitis L4/5 mit Endplattendestruktion, Psoasabszess rechts (6 cm) und ventraler epiduraler Phlegmone.\nEmpfehlung: Erregersicherung (Blutkulturen, CT-gesteuerte Punktion des Psoasabszesses), Echokardiographie; Befund telefonisch übermittelt.',
    phr: ['„Flüssigkeitsäquivalentes Signal und KM-Anreicherung der Bandscheibe L4/5 mit Ödem beider angrenzender Wirbelkörper.“', '„Randständig anreichernde Flüssigkeitskollektion im M. psoas, vereinbar mit Abszess.“', 'Epiduralraum und Myelon/Conus immer explizit kommentieren.'],
    pit: ['Modic 1 vs. Spondylodiszitis: Bandscheibensignal und Abszesse entscheiden.', 'Ohne KM wird die epidurale Ausdehnung unterschätzt.'],
    rp: 'spondylodiscitis psoas abscess', ra: 'spine infection'
  });
})();
