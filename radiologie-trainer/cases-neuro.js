/* Fälle Neuroradiologie */
(function () {
  const { E, S, A, R, C } = RTEngine;
  const L = (window.RT_CASES = window.RT_CASES || []);

  L.push({
    id: 'neuro-normal', cat: 'Neuro', mod: 'CT', lvl: 1, ort: 'Beides', title: 'Unauffälliges CCT',
    klinik: '34-jährige Patientin, Kopfschmerz seit 3 Tagen ohne neurologisches Defizit, kein Trauma. Hausarzt wünscht Ausschluss.',
    frage: 'Intrakranielle Blutung? Raumforderung?',
    img: { reg: 'kopf', series: ['ct'], n: 22, win: 'hirn', les: [] },
    find: [
      { t: 'Keine intrakranielle Blutung', w: 3, neg: true, k: ['blutung', 'haemorrhag', 'haematom', 'hämorrhag', 'hämatom'], crit: true },
      { t: 'Keine Raumforderung / Mittellinienverlagerung', w: 2, neg: true, k: ['raumforderung', 'mittellinienverlagerung', 'raumfordernd', 'midline shift'] },
      { t: 'Normal weites Ventrikelsystem / Liquorräume', w: 2, k: ['ventrikel', 'liquorraeume', 'liquorräume'] },
      { t: 'Erhaltene Mark-Rinden-Differenzierung', w: 2, k: ['mark-rinden', 'markrinden', 'mark rinden', 'grau-weiss', 'grau weiss', 'grauweiss'] },
      { t: 'Keine Fraktur / Kalotte intakt', w: 1, neg: true, k: ['fraktur'] }
    ],
    dx: { t: 'Altersentsprechender Normalbefund', k: ['normalbefund', 'unauffaellig', 'unauffällig', 'altersentsprechend', 'regelrecht'] },
    cls: null,
    ddx: [],
    befund: 'Keine Voraufnahmen zum Vergleich. Altersentsprechend normal weite innere und äußere Liquorräume, Mittelständigkeit der Mittellinienstrukturen. Erhaltene Mark-Rinden-Differenzierung, keine umschriebenen Dichteanomalien im Hirnparenchym. Keine intra- oder extraaxiale Blutung. Basale Zisternen frei. Regelrechte Darstellung der Kalotte ohne Frakturnachweis. Miterfasste Nasennebenhöhlen und Mastoidzellen regelrecht belüftet.',
    beurteilung: 'Altersentsprechender Normalbefund. Kein Nachweis einer intrakraniellen Blutung oder Raumforderung.',
    phr: ['„Altersentsprechend normal weite innere und äußere Liquorräume.“', '„Erhaltene Mark-Rinden-Differenzierung.“', '„Kein Nachweis einer intrakraniellen Blutung.“', 'Normalbefunde trotzdem strukturiert und vollständig diktieren – das ist die häufigste Untersuchung im Dienst.'],
    pit: ['Isodenses subakutes Subduralhämatom (Tag 7–21) übersehen: auf Sulcus-Verstreichen und Ventrikelasymmetrie achten.', 'Sinusvenenthrombose: hyperdenser Sinus („dense sinus sign“) im nativen CT gezielt suchen, wenn junge Frau mit Kopfschmerz.'],
    rp: 'normal ct brain', ra: 'ct brain anatomy'
  });

  L.push({
    id: 'neuro-mca', cat: 'Neuro', mod: 'CT', lvl: 2, ort: 'Klinik', title: 'Akuter Mediainfarkt rechts', side: 'rechts',
    klinik: '74-jähriger Patient, vor 90 Minuten mit Neglect nach links, Blickwendung nach rechts und Hemiparese links aufgefunden (Last seen well 08:15 Uhr). NIHSS 16. Vorhofflimmern, keine Antikoagulation.',
    frage: 'Blutung? Frühe Ischämiezeichen? Lyse/Thrombektomie?',
    img: {
      reg: 'kopf', series: ['ct'], n: 22, win: 'hirn',
      les: [
        S(.1, -.04, .4, -.06, .016, 'blood', { v: { ct: 78 }, z: [.28, .36], flat: true, e: .4 }),
        E(.44, -.02, .26, .44, 'gm', { v: { ct: 27 }, z: [.4, .78], flat: true, e: .7 }),
        E(.3, -.02, .07, .1, 'gm', { v: { ct: 28 }, z: [.4, .56], flat: true, e: .6 }),
        E(.34, -.03, .05, .14, 'gm', { v: { ct: 27 }, z: [.4, .58], flat: true, e: .6 })
      ]
    },
    find: [
      { t: 'Hyperdenses Mediazeichen rechts (M1)', w: 3, crit: true, k: ['hyperdens', 'dense media', 'mediazeichen', 'dense mca', 'hyperdense mca', 'thrombus', 'm1'] },
      { t: 'Frühe Ischämiezeichen: Verlust der Mark-Rinden-Grenze / Inselzeichen', w: 3, k: ['insel', 'mark-rinden', 'markrinden', 'mark rinden', 'grau-weiss', 'grau weiss', 'insular ribbon', 'verstrichen', 'demarkier', 'hypodens', 'dichteminderung'] },
      { t: 'Linsenkern/Insel betroffen (verwaschen)', w: 1, k: ['linsenkern', 'nucleus lentiformis', 'putamen', 'stammganglien', 'basalganglien'] },
      { t: 'Keine intrakranielle Blutung', w: 3, neg: true, crit: true, k: ['blutung', 'haemorrhag', 'hämorrhag', 'einblutung'] },
      { t: 'ASPECTS angegeben', w: 2, k: ['aspects'] },
      { t: 'Empfehlung CT-Angiographie / Perfusion bzw. Thrombektomie-Abklärung', w: 1, k: ['cta', 'ct-angio', 'ct angio', 'angiographie', 'perfusion', 'thrombektomie', 'neurointervention'] }
    ],
    dx: { t: 'Akuter ischämischer Territorialinfarkt der A. cerebri media rechts bei M1-Verschluss', k: ['mediainfarkt', 'media-infarkt', 'territorialinfarkt', 'ischaemi', 'ischämi', 'infarkt'] },
    cls: { n: 'ASPECTS', a: 'ASPECTS 6 (Abzug: Insel, Linsenkern, M2, M5)', k: ['aspects'], info: 'Alberta Stroke Program Early CT Score: 10 Punkte; je 1 Punkt Abzug pro Region mit frühen Ischämiezeichen – C (Caudatus), L (Linsenkern), IC (Capsula interna), I (Inselrinde), M1–M3 (Ganglienebene), M4–M6 (supraganglionär). Werte ≥6 klassisch günstig für Thrombektomie; neuere Studien zeigen Nutzen auch bei großem Infarktkern (ASPECTS 3–5).' },
    ddx: ['Hirntumor mit Ödem (keine Gefäß-Territorialbegrenzung, kein akuter Beginn)', 'Enzephalitis (Temporallappen, oft bilateral)', 'Todd-Parese nach Krampfanfall'],
    befund: 'Keine Voraufnahmen. Hyperdense Darstellung der A. cerebri media rechts im M1-Segment, vereinbar mit intraluminalem Thrombus („hyperdense media sign“). Verlust der Abgrenzbarkeit der Inselrinde rechts („loss of insular ribbon“) sowie verwaschene Kontur des Nucleus lentiformis rechts. Beginnende Dichteminderung mit Verstreichen der Mark-Rinden-Grenze frontotemporal rechts (Regionen M2 und M5). Keine intrakranielle Blutung. Keine relevante Raumforderung, Mittellinienstrukturen mittelständig. Innere Liquorräume normal weit.',
    beurteilung: '1. Frühe Ischämiezeichen im Stromgebiet der A. cerebri media rechts, ASPECTS 6, bei hyperdensem Mediazeichen rechts (V.a. M1-Verschluss).\n2. Kein Nachweis einer intrakraniellen Blutung.\nEmpfehlung: umgehende CT-Angiographie (Verifizierung LVO) und ggf. CT-Perfusion; Befund telefonisch an Stroke-Unit/Neurologie übermittelt.',
    phr: ['„Hyperdense Darstellung der A. cerebri media rechts (hyperdense media sign).“', '„Verlust der Abgrenzbarkeit der Inselrinde (loss of insular ribbon).“', '„Kein Nachweis einer intrakraniellen Blutung“ – immer als ersten Satz der Beurteilung im Lysekontext.', 'ASPECTS mit den betroffenen Regionen nennen, nicht nur die Zahl.', 'Kritischen Befund telefonisch mitteilen und dokumentieren.'],
    pit: ['Fenster eng einstellen (W 30–40 / L 35) – frühe Ischämiezeichen sind subtil.', 'Hyperdense Arterie kann auch bei hohem Hämatokrit oder Verkalkung beidseits auftreten – Seitenvergleich!', 'Keine Zeit mit Nebenbefunden verlieren: Time is brain.'],
    rp: 'mca infarct hyperdense', ra: 'stroke ASPECTS'
  });

  L.push({
    id: 'neuro-sdh', cat: 'Neuro', mod: 'CT', lvl: 1, ort: 'Klinik', title: 'Akutes Subduralhämatom rechts', side: 'rechts', measure: true,
    klinik: '81-jährige Patientin, Sturz in der Häuslichkeit mit Kopfanprall, zunehmende Vigilanzminderung (GCS 12). Dauertherapie mit Apixaban.',
    frage: 'Intrakranielle Blutung? Raumforderung?',
    img: {
      reg: 'kopf', series: ['ct'], n: 22, win: 'hirn', opt: { shift: .07 },
      les: [C(0, 0, .7, .85, .095, .01, .66, .83, 'blood', { v: { ct: 68 }, z: [.32, .82], flat: true, e: .1 }),
        E(-.79, -.2, .06, .1, 'skin', { v: { ct: 35 }, z: [.45, .65], e: .4 })]
    },
    find: [
      { t: 'Sichelförmige hyperdense extraaxiale Blutung rechts frontoparietal', w: 3, crit: true, k: ['subdural', 'sdh', 'sichelfoermig', 'sichelförmig', 'konkav'] },
      { t: 'Breite gemessen (ca. 12 mm)', w: 2, k: ['mm', 'cm'] },
      { t: 'Mittellinienverlagerung nach links (ca. 8 mm)', w: 3, crit: true, k: ['mittellinienverlagerung', 'mittellinienshift', 'midline', 'verlagerung der mittellinie', 'mittellinie'] },
      { t: 'Kompression des rechten Seitenventrikels / Verstreichen der Sulci', w: 1, k: ['kompression', 'komprimiert', 'pelottiert', 'verstrichen', 'eingeengt'] },
      { t: 'Herniation (subfalcin) / basale Zisternen beurteilt', w: 1, k: ['hernia', 'subfalcin', 'zisternen', 'herniert'] },
      { t: 'Weichteilhämatom / Galeahämatom', w: 1, k: ['galea', 'weichteilhaematom', 'weichteilhämatom', 'kopfschwarte', 'skalp'] }
    ],
    dx: { t: 'Akutes Subduralhämatom rechts frontoparietal mit Mittellinienverlagerung', k: ['subduralhaematom', 'subduralhämatom', 'sdh', 'subdurale blutung'] },
    cls: { n: 'Operationsindikation (BTF)', a: 'Dicke >10 mm bzw. Mittellinienverlagerung >5 mm → OP-Indikation unabhängig vom GCS', k: ['10 mm', 'op-indikation', 'operationsindikation', 'neurochirurg', 'entlastung'], info: 'Brain Trauma Foundation: akutes SDH mit Dicke >10 mm oder MLS >5 mm sollte unabhängig vom GCS operativ entlastet werden. Messung der Mittellinienverlagerung auf Höhe des Foramen Monroi / Septum pellucidum.' },
    ddx: ['Epiduralhämatom (bikonvex, durch Suturen begrenzt)', 'Subdurales Empyem (KM-Enhancement, Klinik)', 'Akut-auf-chronisches SDH (gemischte Dichte)'],
    befund: 'Keine Voraufnahmen. Sichelförmige, hyperdense (ca. 65–70 HE) extraaxiale Blutung entlang der rechten Konvexität frontotemporoparietal mit einer maximalen Breite von ca. 12 mm. Raumforderungseffekt mit Verstreichen der Sulci rechtshemisphäriell, Kompression des rechten Seitenventrikels und Mittellinienverlagerung nach links um ca. 8 mm (gemessen auf Höhe des Septum pellucidum). Beginnende subfalcine Herniation. Basale Zisternen noch abgrenzbar. Keine weiteren intrakraniellen Blutungen. Galeahämatom rechts parietal. Keine Kalottenfraktur.',
    beurteilung: '1. Akutes Subduralhämatom rechts frontotemporoparietal (max. 12 mm) mit Mittellinienverlagerung nach links um 8 mm und beginnender subfalciner Herniation.\n2. Galeahämatom rechts parietal, keine Fraktur.\nBefund telefonisch an Neurochirurgie übermittelt (Uhrzeit). Hinweis auf Antikoagulation (Apixaban) – Antagonisierung erwägen.',
    phr: ['„Sichelförmige, hyperdense extraaxiale Blutung entlang der rechten Konvexität.“', '„Mittellinienverlagerung nach links um 8 mm, gemessen auf Höhe des Septum pellucidum.“', '„Basale Zisternen noch abgrenzbar / verstrichen“ – Herniationszeichen immer kommentieren.', 'Antikoagulation im Befund erwähnen, wenn sie bekannt ist.'],
    pit: ['Dünnes SDH entlang Tentorium oder Falx übersehen – Subdural-Fenster (W 200 / L 70) nutzen.', 'Hyperakutes SDH kann gemischt-hypodense Anteile („swirl sign“) haben = aktive Blutung.', 'Bei Anämie kann akutes SDH isodens sein.'],
    rp: 'acute subdural haematoma', ra: 'traumatic brain injury'
  });

  L.push({
    id: 'neuro-edh', cat: 'Neuro', mod: 'CT', lvl: 1, ort: 'Klinik', title: 'Epiduralhämatom rechts temporal', side: 'rechts', measure: true,
    klinik: '23-jähriger Patient, Fahrradsturz ohne Helm, kurzzeitig bewusstlos, dann wach (luzides Intervall), nun zunehmend somnolent und erbricht.',
    frage: 'Blutung? Fraktur?',
    img: {
      reg: 'kopf', series: ['ct'], n: 22, win: 'hirn', opt: { shift: .04 },
      les: [E(-.55, -.1, .085, .26, 'blood', { v: { ct: 72 }, z: [.3, .62], a: -12, e: .15 }),
        S(-.72, -.18, -.68, -.02, .007, 'air', { v: { ct: 40 }, z: [.4, .52], flat: true, e: .3 }),
        E(-.78, -.12, .05, .12, 'skin', { v: { ct: 38 }, z: [.42, .55], e: .4 })]
    },
    find: [
      { t: 'Bikonvexe (linsenförmige) hyperdense extraaxiale Blutung rechts temporal', w: 3, crit: true, k: ['epidural', 'edh', 'bikonvex', 'linsenfoermig', 'linsenförmig'] },
      { t: 'Kalottenfraktur rechts temporal (Os temporale)', w: 2, crit: true, k: ['fraktur', 'frakturlinie', 'fissur'] },
      { t: 'Ausdehnung/Volumen gemessen', w: 2, k: ['mm', 'cm', 'ml'] },
      { t: 'Raumforderung mit Mittellinienverlagerung', w: 2, k: ['mittellinienverlagerung', 'mittellinie', 'raumforderung', 'raumfordernd'] },
      { t: 'Weichteilhämatom temporal rechts', w: 1, k: ['galea', 'weichteil', 'kopfschwarte'] }
    ],
    dx: { t: 'Akutes Epiduralhämatom rechts temporal mit Kalottenfraktur', k: ['epiduralhaematom', 'epiduralhämatom', 'edh', 'epidurale blutung'] },
    cls: { n: 'Operationsindikation (BTF)', a: 'Volumen >30 ml → OP unabhängig vom GCS; hier ca. 35 ml', k: ['30 ml', 'ml', 'operation', 'neurochirurg', 'entlastung'], info: 'Brain Trauma Foundation: EDH >30 cm³ → Operation unabhängig vom GCS. Volumen nach ABC/2 abschätzen. Typisch: Verletzung der A. meningea media bei temporaler Fraktur.' },
    ddx: ['Subduralhämatom (sichelförmig, überschreitet Suturen)', 'Venöses EDH (Sinus-Verletzung, z. B. Vertex/hintere Schädelgrube)'],
    befund: 'Keine Voraufnahmen. Bikonvexe, hyperdense extraaxiale Blutung rechts temporal mit einer maximalen Dicke von ca. 20 mm, kraniokaudal ca. 55 mm (Volumen nach ABC/2 ca. 35 ml). Die Blutung respektiert die Suturen. Im Knochenfenster nicht dislozierte Frakturlinie der rechten Temporalschuppe, unmittelbar angrenzend an das Hämatom. Raumforderungseffekt mit Kompression des rechten Seitenventrikels und Mittellinienverlagerung nach links um ca. 5 mm. Basale Zisternen abgrenzbar. Weichteilschwellung temporal rechts.',
    beurteilung: '1. Akutes Epiduralhämatom rechts temporal (ca. 35 ml) mit Mittellinienverlagerung um 5 mm – neurochirurgischer Notfall.\n2. Nicht dislozierte Fraktur der rechten Temporalschuppe (Verletzung der A. meningea media wahrscheinlich).\nBefund telefonisch an Neurochirurgie übermittelt.',
    phr: ['„Bikonvexe, hyperdense extraaxiale Blutung, die Suturen respektierend.“', '„Volumen nach ABC/2 ca. 35 ml.“', 'Immer Knochenfenster beurteilen und Fraktur benennen.'],
    pit: ['Kleines EDH in der hinteren Schädelgrube übersehen.', 'EDH kann sich in den ersten Stunden vergrößern – Kontroll-CT bei konservativem Vorgehen.'],
    rp: 'extradural haematoma', ra: 'traumatic brain injury'
  });

  L.push({
    id: 'neuro-sab', cat: 'Neuro', mod: 'CT', lvl: 2, ort: 'Klinik', title: 'Aneurysmatische Subarachnoidalblutung',
    klinik: '52-jährige Patientin, schlagartig einsetzender Vernichtungskopfschmerz beim Sport („schlimmster Kopfschmerz meines Lebens“), Meningismus, GCS 14.',
    frage: 'SAB?',
    img: {
      reg: 'kopf', series: ['ct'], n: 22, win: 'hirn', opt: { vent: .25 },
      les: [E(0, -.06, .13, .08, 'csf', { v: { ct: 65 }, z: [.26, .4], flat: true, e: .3 }),
        E(0, .14, .18, .14, 'csf', { v: { ct: 62 }, z: [.26, .4], flat: true, e: .3, mask: { f: 1, th: -1, inner: .72 } }),
        E(-.33, -.02, .14, .035, 'csf', { v: { ct: 66 }, z: [.28, .44], a: -20, flat: true, e: .3 }),
        E(.33, -.02, .14, .035, 'csf', { v: { ct: 66 }, z: [.28, .44], a: 20, flat: true, e: .3 }),
        E(0, -.32, .02, .14, 'csf', { v: { ct: 64 }, z: [.36, .6], flat: true, e: .4 }),
        E(-.14, .36, .05, .04, 'csf', { v: { ct: 60 }, z: [.5, .64], flat: true, e: .3 }),
        E(.14, .36, .05, .04, 'csf', { v: { ct: 60 }, z: [.5, .64], flat: true, e: .3 })]
    },
    find: [
      { t: 'Hyperdenses Blut in den basalen Zisternen (suprasellär, ambiens)', w: 3, crit: true, k: ['zistern', 'subarachnoidal', 'sab', 'suprasellaer', 'suprasellär'] },
      { t: 'Blut in beiden Fissurae Sylvii und im Interhemisphärenspalt', w: 2, k: ['sylvi', 'interhemisph', 'fissur'] },
      { t: 'Ventrikeleinbruch (Hinterhörner)', w: 2, k: ['ventrikeleinbruch', 'intraventrikul', 'hinterhorn', 'hinterhoerner', 'hinterhörner', 'ivh', 'ventrikel'] },
      { t: 'Beginnender Hydrozephalus (Temporalhörner erweitert)', w: 2, k: ['hydrozephal', 'hydrocephal', 'temporalhoerner', 'temporalhörner', 'aufgeweitet', 'erweitert'] },
      { t: 'Empfehlung CT-Angiographie (Aneurysmasuche)', w: 2, k: ['cta', 'ct-angio', 'ct angio', 'angiographie', 'dsa', 'aneurysma'] }
    ],
    dx: { t: 'Diffuse aneurysmatische Subarachnoidalblutung mit Ventrikeleinbruch und beginnendem Hydrozephalus', k: ['subarachnoidalblutung', 'sab', 'subarachnoidale blutung'] },
    cls: { n: 'modifizierte Fisher-Skala', a: 'Grad 4 (dicke SAB mit intraventrikulärer Blutung)', k: ['fisher'], info: 'Modifizierte Fisher: 0 keine SAB/IVH; 1 dünne SAB ohne IVH; 2 dünne SAB mit IVH; 3 dicke SAB (füllt Zisterne/Fissur komplett) ohne IVH; 4 dicke SAB mit IVH. Prädiziert das Vasospasmusrisiko. Klinische Skalen: Hunt & Hess, WFNS.' },
    ddx: ['Perimesenzephale (nicht-aneurysmatische) SAB – Blut nur präpontin/perimesenzephal', 'Traumatische SAB (Konvexität, Kontusionen)', 'Pseudo-SAB bei globalem Hirnödem'],
    befund: 'Keine Voraufnahmen. Ausgedehnte hyperdense Blutauflagerungen in den basalen Zisternen (suprasellär, Cisterna ambiens), in beiden Fissurae Sylvii sowie im vorderen Interhemisphärenspalt, die Zisternen vollständig ausfüllend. Blutsedimentation in den Hinterhörnern beider Seitenventrikel. Diskret erweiterte Temporalhörner als Hinweis auf beginnenden Hydrocephalus occlusus/malresorptivus. Kein intraparenchymales Hämatom. Keine Mittellinienverlagerung.',
    beurteilung: '1. Ausgedehnte, vermutlich aneurysmatische Subarachnoidalblutung (Blutverteilungsmuster mit Schwerpunkt vordere basale Zisternen/Interhemisphärenspalt, z. B. ACom-Aneurysma) mit Ventrikeleinbruch – modifizierte Fisher Grad 4.\n2. Beginnender Hydrozephalus.\nEmpfehlung: umgehende CT-Angiographie zur Aneurysmasuche. Befund telefonisch an Neurochirurgie/Neurologie.',
    phr: ['„Hyperdense Blutauflagerungen in den basalen Zisternen.“', '„Blutsedimentation in den Hinterhörnern.“', '„Das Verteilungsmuster lässt eine Blutungsquelle im Bereich ... vermuten.“', 'Hydrozephalus immer aktiv kommentieren (Temporalhörner!).'],
    pit: ['Kleine SAB nur in der Interpedunkularzisterne oder im Sulcus übersehen.', 'Sensitivität des CT sinkt nach 6 h – bei negativem CT und starkem Verdacht Lumbalpunktion.'],
    rp: 'subarachnoid haemorrhage', ra: 'subarachnoid hemorrhage'
  });

  L.push({
    id: 'neuro-ich', cat: 'Neuro', mod: 'CT', lvl: 1, ort: 'Klinik', title: 'Hypertensive Stammganglienblutung links', side: 'links', measure: true,
    klinik: '67-jähriger Patient mit bekannter schlecht eingestellter arterieller Hypertonie (RR 220/120 mmHg), akute Hemiparese rechts und Aphasie, Kopfschmerz. Kein Antikoagulans.',
    frage: 'Blutung? Ischämie?',
    img: {
      reg: 'kopf', series: ['ct'], n: 22, win: 'hirn', opt: { shift: .025 },
      les: [E(-.24, -.02, .155, .2, 'gm', { v: { ct: 20 }, z: [.36, .6], e: .5 }),
        E(-.24, -.02, .12, .16, 'blood', { v: { ct: 70 }, z: [.38, .58], e: .2 })]
    },
    find: [
      { t: 'Hyperdenses intraparenchymales Hämatom Stammganglien/Putamen links', w: 3, crit: true, k: ['putamen', 'stammganglien', 'basalganglien', 'linsenkern', 'intrazerebral', 'intraparenchym', 'haematom', 'hämatom', 'ich'] },
      { t: 'Größe/Volumen (ABC/2, ca. 15 ml)', w: 2, k: ['ml', 'abc/2', 'abc / 2', 'cm', 'mm'] },
      { t: 'Perifokales Ödem', w: 1, k: ['oedem', 'ödem', 'perifokal', 'hypodenser saum'] },
      { t: 'Ventrikeleinbruch (Seitenventrikel)', w: 2, k: ['ventrikeleinbruch', 'intraventrikul', 'ivh'] },
      { t: 'Geringe Mittellinienverlagerung', w: 1, k: ['mittellinie', 'mittellinienverlagerung'] },
      { t: 'Kein Hydrozephalus', w: 1, neg: true, k: ['hydrozephal', 'hydrocephal'] }
    ],
    dx: { t: 'Akute hypertensive intrazerebrale Blutung loco typico (Putamen links)', k: ['intrazerebrale blutung', 'ich', 'hypertensiv', 'stammganglienblutung', 'putamenblutung', 'loco typico', 'massenblutung'] },
    cls: { n: 'ICH-Score', a: 'Volumen <30 ml (0), kein IVH (0), supratentoriell (0); GCS/Alter klinisch ergänzen', k: ['ich-score', 'ich score', 'abc/2'], info: 'ICH-Score (Hemphill): GCS 3–4 = 2, 5–12 = 1; Volumen ≥30 ml = 1; IVH = 1; infratentoriell = 1; Alter ≥80 = 1. Radiologisch: Volumen (ABC/2), IVH, Lokalisation, Spot-Sign in der CTA (Expansionsrisiko).' },
    ddx: ['Amyloidangiopathie (lobär, ältere Patienten)', 'Tumorblutung (heterogen, KM-Enhancement, Ödem unverhältnismäßig groß)', 'Hämorrhagische Transformation eines Infarkts', 'Gefäßmalformation (junge Patienten, atypische Lage)'],
    befund: 'Keine Voraufnahmen. Hyperdenses intraparenchymales Hämatom im Bereich des Putamens links mit Ausdehnung in die Capsula externa, Ausmaße ca. 3,5 x 2,8 x 3,0 cm (Volumen nach ABC/2 ca. 15 ml). Schmaler perifokaler hypodenser Ödemsaum. Geringe Kompression des linken Seitenventrikels, Mittellinienverlagerung ca. 3 mm nach rechts. Einbruch der Blutung in das Ventrikelsystem (Seitenventrikel), kein Hydrozephalus. Keine weiteren Blutungen. Darüber hinaus mäßige periventrikuläre Marklagerhypodensitäten im Sinne einer mikroangiopathischen Leukenzephalopathie.',
    beurteilung: '1. Akute intrazerebrale Blutung im Putamen links (ca. 15 ml), Lokalisation typisch für eine hypertensive Genese. Ventrikeleinbruch, kein Hydrozephalus, geringe Raumforderung.\n2. Mikroangiopathische Leukenzephalopathie.\nVerlaufskontrolle nach 6–24 h bzw. bei klinischer Verschlechterung; bei atypischem Verlauf CTA (Spot-Sign, Gefäßmalformation).',
    phr: ['„Hyperdenses intraparenchymales Hämatom ... mit einem Volumen nach ABC/2 von ca. 15 ml.“', '„Lokalisation typisch für eine hypertensive Genese (loco typico).“', 'Ventrikeleinbruch und Hydrozephalus immer positiv oder negativ erwähnen.'],
    pit: ['Lobäre Blutung bei Älteren → an Amyloidangiopathie denken (MRT: Mikroblutungen, kortikale Siderose).', 'Junge Patienten oder atypische Lokalisation → CTA/MRT zur Ursachensuche.'],
    rp: 'hypertensive intracerebral haemorrhage', ra: 'intracerebral hemorrhage'
  });

  L.push({
    id: 'neuro-csdh', cat: 'Neuro', mod: 'CT', lvl: 1, ort: 'Beides', title: 'Chronisches Subduralhämatom beidseits', measure: true,
    klinik: '84-jähriger Patient, seit 3 Wochen zunehmende Verwirrtheit und Gangunsicherheit. Mehrere Stürze in den letzten Monaten. ASS 100.',
    frage: 'Ursache der Verwirrtheit? Blutung?',
    img: {
      reg: 'kopf', series: ['ct'], n: 22, win: 'hirn',
      les: [C(0, 0, .71, .86, .1, .02, .63, .82, 'csf', { v: { ct: 22 }, z: [.4, .86], flat: true, e: .1 }),
        C(0, 0, .71, .86, -.07, .02, .65, .83, 'csf', { v: { ct: 26 }, z: [.45, .82], flat: true, e: .1 }),
        C(0, .5, .7, .4, .08, .45, .64, .38, 'blood', { v: { ct: 55 }, z: [.5, .78], flat: true, e: .2 })]
    },
    find: [
      { t: 'Hypodense subdurale Flüssigkeitskollektion beidseits frontoparietal', w: 3, crit: true, k: ['subdural', 'sdh', 'hygrom', 'chronisch'] },
      { t: 'Rechts breiter (ca. 15 mm) als links (ca. 10 mm), gemessen', w: 2, k: ['mm', 'cm'] },
      { t: 'Hyperdense Anteile/Sedimentation rechts (akut-auf-chronisch)', w: 2, k: ['akut auf chronisch', 'akut-auf-chronisch', 'sedimentation', 'spiegel', 'gemischt', 'hyperdens', 'frische'] },
      { t: 'Keine relevante Mittellinienverlagerung (bilateral)', w: 1, k: ['mittellinie', 'mittelstaendig', 'mittelständig'] },
      { t: 'Verstrichene Sulci / Kompression der Seitenventrikel', w: 1, k: ['verstrichen', 'kompression', 'komprimiert', 'pelottiert'] }
    ],
    dx: { t: 'Chronische Subduralhämatome beidseits, rechts mit frischer Einblutung (akut-auf-chronisch)', k: ['chronische subduralhaematom', 'chronisches subduralhämatom', 'chronische subduralhämatom', 'csdh', 'subduralhaematom', 'subduralhämatom'] },
    cls: { n: 'Dichtebasierte Altersschätzung', a: 'Hypodens = chronisch (>3 Wochen); gemischt = akut-auf-chronisch', k: ['chronisch', 'akut'], info: 'Akut (0–3 d): hyperdens; subakut (3 d – 3 Wo): isodens; chronisch (>3 Wo): hypodens. Bilaterales SDH kann trotz großer Volumina eine nur geringe Mittellinienverlagerung zeigen – auf Kompression beider Ventrikel achten.' },
    ddx: ['Subdurales Hygrom (liquorisodens, keine Membranen)', 'Erweiterte Subarachnoidalräume bei Atrophie (Gefäße verlaufen durch den Raum)', 'Subdurales Empyem'],
    befund: 'Keine Voraufnahmen. Beidseits frontotemporoparietal sichelförmige, überwiegend hypodense subdurale Flüssigkeitskollektionen, rechts mit max. Breite ca. 15 mm, links ca. 10 mm. Rechts parietookzipital zusätzlich hyperdense, dorsal sedimentierte Anteile als Hinweis auf frische Einblutung. Verstrichene Sulci über beiden Konvexitäten, Kompression beider Seitenventrikel. Mittellinienstrukturen bei bilateraler Raumforderung annähernd mittelständig. Basale Zisternen abgrenzbar. Keine Fraktur.',
    beurteilung: '1. Bilaterale chronische Subduralhämatome (rechts 15 mm, links 10 mm), rechts mit frischer Einblutung (akut-auf-chronisch). Relevante beidseitige Raumforderung trotz mittelständiger Mittellinie.\n2. Neurochirurgische Vorstellung empfohlen (Bohrlochtrepanation).',
    phr: ['„Sichelförmige, überwiegend hypodense subdurale Flüssigkeitskollektion.“', '„Dorsal sedimentierte hyperdense Anteile als Hinweis auf frische Einblutung (akut-auf-chronisch).“', '„Bei bilateraler Raumforderung annähernd mittelständige Mittellinie.“'],
    pit: ['Bilaterales SDH wirkt „symmetrisch“ und wird leicht als Atrophie fehlinterpretiert.', 'Isodense Phase: Sulci, die nicht bis an die Kalotte reichen, sind ein Hinweis.'],
    rp: 'chronic subdural haematoma', ra: 'traumatic brain injury'
  });

  L.push({
    id: 'neuro-gbm', cat: 'Neuro', mod: 'MRT', lvl: 2, ort: 'Klinik', title: 'Glioblastom links temporal', side: 'links', measure: true,
    klinik: '61-jähriger Patient, seit 4 Wochen Wortfindungsstörungen, Gedächtnisstörungen und morgendlicher Kopfschmerz. Erstmaliger Krampfanfall gestern.',
    frage: 'Raumforderung? Dignität?',
    img: {
      reg: 'kopf', series: ['t2', 'flair', 't1', 't1km', 'dwi'], n: 20, opt: { shift: -.04 },
      les: [E(.32, -.38, .3, .32, 'wm', { v: { t2: .75, flair: .8, t1: .38, t1km: .38, dwi: .45 }, z: [.4, .85], e: .6, flat: true }),
        E(.3, -.38, .17, .15, 'gm', { v: { t1km: .95, t2: .6, flair: .65, t1: .35, dwi: .5 }, z: [.48, .76], e: .2 }),
        E(.3, -.38, .11, .1, 'fluid', { v: { t2: .9, flair: .45, t1: .15, t1km: .15, dwi: .12 }, z: [.5, .74], e: .3 })]
    },
    find: [
      { t: 'Intraaxiale Raumforderung links temporal', w: 2, crit: true, k: ['raumforderung', 'intraaxial', 'tumor', 'laesion', 'läsion'] },
      { t: 'Girlandenförmiges / randständiges KM-Enhancement', w: 3, k: ['girland', 'randstaendig', 'randständig', 'ringfoermig', 'ringförmig', 'ring', 'enhancement', 'kontrastmittelaufnahme', 'km-aufnahme', 'anreicherung'] },
      { t: 'Zentrale Nekrose', w: 2, k: ['nekros', 'zentral'] },
      { t: 'Ausgedehntes perifokales FLAIR-hyperintenses Ödem/Infiltration', w: 2, k: ['oedem', 'ödem', 'flair', 'infiltration', 'perifokal'] },
      { t: 'Raumforderung mit Mittellinienverlagerung', w: 1, k: ['mittellinie', 'verlagerung', 'raumfordernd', 'masseneffekt'] },
      { t: 'Größe angegeben', w: 1, k: ['mm', 'cm'] }
    ],
    dx: { t: 'Glioblastom (IDH-Wildtyp, ZNS-WHO-Grad 4) links temporal – Hauptdifferentialdiagnose', k: ['glioblastom', 'gbm', 'hochgradiges gliom', 'high-grade', 'hochmalign'] },
    cls: { n: 'WHO-ZNS-Klassifikation 2021 (CNS5)', a: 'Glioblastom, IDH-Wildtyp, ZNS-WHO-Grad 4', k: ['who', 'grad 4', 'idh'], info: 'CNS5 (2021): Glioblastom = IDH-Wildtyp-Astrozytom des Erwachsenen, Grad 4 – auch ohne Nekrose/Gefäßproliferation bei TERT-Promotor-Mutation, EGFR-Amplifikation oder +7/−10. IDH-mutierte Tumoren heißen „Astrozytom, IDH-mutiert, Grad 2–4“. Radiologisch: Nekrose, girlandenförmiges Enhancement, Balkeninfiltration („Schmetterling“), erhöhtes rCBV in der Perfusion.' },
    ddx: ['Solitäre Metastase (scharf begrenzt, Ödem unverhältnismäßig, oft Grenze Mark/Rinde)', 'Hirnabszess (DWI-Restriktion im Zentrum, glatter dünner Ring)', 'Primäres ZNS-Lymphom (homogenes Enhancement, DWI-Restriktion, periventrikulär)', 'Tumefaktive Demyelinisierung (offener Ring)'],
    befund: 'Keine Voraufnahmen. Intraaxiale Raumforderung links temporal mit einer Ausdehnung von ca. 4,5 x 4,0 x 4,2 cm. Nach KM-Gabe kräftiges, irreguläres girlandenförmiges randständiges Enhancement mit zentraler, nicht anreichernder T2-hyperintenser Nekrose. Keine Diffusionsrestriktion der Nekrosezone. Ausgedehnte perifokale T2/FLAIR-Hyperintensität im Marklager links temporal (Ödem/nicht anreichernde Tumorinfiltration). Raumforderung mit Kompression des linken Temporalhorns und Seitenventrikels und Mittellinienverlagerung um ca. 5 mm nach rechts. Kein Hydrozephalus. Keine weiteren Läsionen.',
    beurteilung: '1. Nekrotische, girlandenförmig KM-anreichernde intraaxiale Raumforderung links temporal mit ausgedehntem Ödem und Mittellinienverlagerung (5 mm) – in erster Linie Glioblastom (IDH-Wildtyp, ZNS-WHO-Grad 4).\nDD solitäre Metastase, weniger wahrscheinlich Abszess (keine zentrale Diffusionsrestriktion).\nEmpfehlung: Vorstellung im Neuroonkologischen Tumorboard, ggf. Perfusion/Spektroskopie, Staging-CT Thorax/Abdomen zum Ausschluss eines Primärtumors.',
    phr: ['„Girlandenförmiges, randständiges KM-Enhancement mit zentraler Nekrose.“', '„Perifokale T2/FLAIR-Hyperintensität (Ödem bzw. nicht anreichernde Tumorinfiltration).“', '„Keine Diffusionsrestriktion der Nekrosezone“ – wichtig zur Abgrenzung vom Abszess.'],
    pit: ['Abszess vs. nekrotischer Tumor: DWI im Zentrum! Abszess = Restriktion.', 'Lymphom vor Biopsie: keine Steroide (Befund kann verschwinden) – Hinweis im Befund sinnvoll, wenn Lymphom in der DD.'],
    rp: 'glioblastoma', ra: 'brain tumor'
  });

  L.push({
    id: 'neuro-mets', cat: 'Neuro', mod: 'MRT', lvl: 1, ort: 'Beides', title: 'Multiple Hirnmetastasen',
    klinik: '58-jährige Patientin mit bekanntem nichtkleinzelligem Lungenkarzinom (Adenokarzinom), Staging vor Systemtherapie. Neu aufgetretene Gangunsicherheit.',
    frage: 'Zerebrale Metastasen?',
    img: {
      reg: 'kopf', series: ['flair', 't1', 't1km', 't2'], n: 20,
      les: [
        E(-.42, -.3, .16, .15, 'wm', { v: { flair: .78, t2: .72 }, z: [.5, .75], e: .6 }),
        E(-.42, -.3, .06, .06, 'gm', { v: { t1km: .95, flair: .55 }, z: [.56, .68], e: .2 }),
        E(-.42, -.3, .03, .03, 'fluid', { v: { t1km: .3, t1: .2 }, z: [.58, .66], e: .3 }),
        E(.45, .45, .12, .1, 'wm', { v: { flair: .75, t2: .7 }, z: [.42, .6], e: .6 }),
        E(.45, .45, .035, .035, 'gm', { v: { t1km: .95 }, z: [.46, .56], e: .2 }),
        E(.22, .6, .07, .06, 'gm', { v: { flair: .7, t2: .68 }, z: [.14, .28], e: .5 }),
        E(.22, .6, .025, .025, 'gm', { v: { t1km: .95 }, z: [.16, .26], e: .2 })
      ]
    },
    find: [
      { t: 'Multiple (3) KM-anreichernde Läsionen', w: 3, crit: true, k: ['multipl', 'mehrere', 'drei', '3 '] },
      { t: 'Lokalisation an der Mark-Rinden-Grenze', w: 1, k: ['mark-rinden', 'markrinden', 'mark rinden', 'grau-weiss', 'juxtakortikal', 'kortikomedull'] },
      { t: 'Infratentorielle Läsion (Kleinhirnhemisphäre links)', w: 2, k: ['kleinhirn', 'zerebell', 'cerebell', 'infratentoriell'] },
      { t: 'Perifokales Ödem', w: 1, k: ['oedem', 'ödem', 'perifokal'] },
      { t: 'Größenangaben der Läsionen', w: 1, k: ['mm', 'cm'] },
      { t: 'Kein Hydrozephalus (4. Ventrikel frei)', w: 1, neg: true, k: ['hydrozephal', 'hydrocephal', 'aufstau'] }
    ],
    dx: { t: 'Multiple zerebrale Metastasen (supra- und infratentoriell)', k: ['metasta', 'filia', 'filiae'] },
    cls: { n: 'RANO-BM / Anzahl & Größe', a: 'Anzahl, Lokalisation und größter Durchmesser jeder Läsion (Zielläsionen ≥10 mm)', k: ['rano', 'zielläsion', 'zielaesion', 'drei', 'anzahl', 'vier', 'zwei'], info: 'Für Therapieplanung (Radiochirurgie vs. Ganzhirnbestrahlung) entscheidend: Anzahl, Größe, Lokalisation (eloquent? infratentoriell?), Raumforderung, Einblutung. RANO-BM: messbare Läsion ≥10 mm in einer Dimension.' },
    ddx: ['Septische Embolien/Abszesse (Klinik, DWI)', 'Multifokales Gliom', 'Subakute Infarkte mit Enhancement (Gefäßterritorium)'],
    befund: 'Keine Voraufnahmen. Insgesamt drei KM-anreichernde Läsionen, jeweils an der Mark-Rinden-Grenze gelegen: 1. rechts frontal, ringförmig anreichernd, ca. 14 mm, mit ausgeprägtem perifokalem Ödem; 2. links okzipital, nodulär, ca. 8 mm, mit perifokalem Ödem; 3. Kleinhirnhemisphäre links, nodulär, ca. 6 mm, mit geringem Ödem. Keine Einblutung. Keine Mittellinienverlagerung. Vierter Ventrikel nicht komprimiert, kein Hydrozephalus. Keine leptomeningeale KM-Anreicherung.',
    beurteilung: '1. Drei zerebrale Metastasen (rechts frontal 14 mm, links okzipital 8 mm, zerebellär links 6 mm) mit perifokalem Ödem, vereinbar mit Filiae des bekannten Lungenkarzinoms.\n2. Kein Hydrozephalus, keine leptomeningeale Aussaat.\nEmpfehlung: Vorstellung im Tumorboard (Radiochirurgie).',
    phr: ['„Insgesamt drei KM-anreichernde Läsionen an der Mark-Rinden-Grenze ...“', 'Läsionen nummerieren und einzeln mit Lokalisation und Größe auflisten.', '„Keine leptomeningeale KM-Anreicherung.“'],
    pit: ['Kleine Metastasen nur in der T1-KM sichtbar – immer dünne 3D-T1-KM (MPRAGE/VIBE) durchsehen.', 'Gefäße in der T1-KM nicht als Metastasen fehlinterpretieren (scrollen: Gefäße sind tubulär).'],
    rp: 'brain metastases', ra: 'brain tumor'
  });

  L.push({
    id: 'neuro-ms', cat: 'Neuro', mod: 'MRT', lvl: 2, ort: 'Beides', title: 'Multiple Sklerose',
    klinik: '27-jährige Patientin, vor 2 Wochen Sehstörung rechts (V.a. Optikusneuritis), jetzt Kribbelparästhesien beider Beine.',
    frage: 'Entzündliche ZNS-Erkrankung? McDonald-Kriterien?',
    img: {
      reg: 'kopf', series: ['flair', 't2', 't1', 't1km'], n: 20,
      les: [
        E(-.17, -.18, .025, .06, 'wm', { v: { flair: .85, t2: .8, t1: .45 }, z: [.48, .68], a: 30, e: .3 }),
        E(.18, -.05, .025, .055, 'wm', { v: { flair: .85, t2: .8, t1: .3 }, z: [.5, .72], a: -35, e: .3 }),
        E(-.18, .3, .03, .05, 'wm', { v: { flair: .85, t2: .8, t1km: .95 }, z: [.52, .7], a: -30, e: .3 }),
        E(.17, .25, .025, .05, 'wm', { v: { flair: .85, t2: .8 }, z: [.56, .74], a: 30, e: .3 }),
        E(.5, -.4, .03, .03, 'wm', { v: { flair: .85, t2: .8 }, z: [.6, .78], e: .3 }),
        E(-.05, .14, .03, .03, 'gm', { v: { flair: .85, t2: .8 }, z: [.26, .36], e: .3 })
      ]
    },
    find: [
      { t: 'Mehrere ovaläre periventrikuläre T2/FLAIR-hyperintense Läsionen (senkrecht zu den Ventrikeln, „Dawson fingers“)', w: 3, crit: true, k: ['periventrikul', 'dawson', 'ovalaer', 'ovalär', 'ovoid', 'senkrecht'] },
      { t: 'Juxtakortikale Läsion', w: 2, k: ['juxtakortikal', 'kortikal', 'subkortikal'] },
      { t: 'Infratentorielle Läsion (Pons/Hirnstamm)', w: 2, k: ['infratentoriell', 'pons', 'hirnstamm', 'mesenzephal'] },
      { t: 'Eine KM-anreichernde (aktive) Läsion', w: 3, k: ['enhancement', 'anreicher', 'km-aufnahme', 'aktiv', 'blut-hirn-schranke'] },
      { t: 'Gleichzeitig nicht anreichernde Läsionen (zeitliche Dissemination)', w: 2, k: ['zeitlich', 'dissemination in time', 'dit', 'nicht anreichernd', 'ohne kontrastmittel', 'ohne km'] }
    ],
    dx: { t: 'Chronisch-entzündliche ZNS-Erkrankung, vereinbar mit Multipler Sklerose (räumliche und zeitliche Dissemination erfüllt)', k: ['multiple sklerose', 'multiplen sklerose', 'ms', 'encephalomyelitis disseminata', 'demyelinis'] },
    cls: { n: 'McDonald-Kriterien 2017 (Revision 2024)', a: 'DIS erfüllt (periventrikulär, juxtakortikal, infratentoriell); DIT erfüllt (simultan anreichernd + nicht anreichernd)', k: ['mcdonald', 'dis', 'dit', 'dissemination'], info: 'McDonald 2017: Räumliche Dissemination (DIS) = ≥1 T2-Läsion in ≥2 von 4 Regionen (periventrikulär, kortikal/juxtakortikal, infratentoriell, Rückenmark). Zeitliche Dissemination (DIT) = gleichzeitig KM-anreichernde und nicht anreichernde Läsionen oder neue Läsion im Verlauf (alternativ oligoklonale Banden). Revision 2024: N. opticus als 5. Region, Zentralvenenzeichen und paramagnetische Randläsionen als unterstützende Marker.' },
    ddx: ['Mikroangiopathie (ältere Patienten, nicht periventrikulär-senkrecht, kein Corpus callosum)', 'NMOSD (lange Myelitis, Area postrema, AQP4-AK)', 'MOGAD', 'ADEM (monophasisch, große unscharfe Läsionen)', 'Neurosarkoidose, Vaskulitis'],
    befund: 'Keine Voraufnahmen. Mehrere (insgesamt 6) ovaläre, T2/FLAIR-hyperintense Marklagerläsionen: vier periventrikulär beidseits mit senkrechter Ausrichtung zu den Seitenventrikeln („Dawson fingers“), eine juxtakortikal links frontal sowie eine infratentoriell im Pons. Eine periventrikuläre Läsion rechts okzipital zeigt eine nodulär-ringförmige KM-Anreicherung; die übrigen Läsionen reichern nicht an. Einzelne Läsionen in T1 hypointens („black holes“). Keine Raumforderung, normal weites Ventrikelsystem.',
    beurteilung: 'Multifokale, teils aktive (KM-anreichernde) Marklagerläsionen in typischer Verteilung (periventrikulär, juxtakortikal, infratentoriell), vereinbar mit einer chronisch-entzündlichen ZNS-Erkrankung im Sinne einer Multiplen Sklerose. Kriterien der räumlichen und zeitlichen Dissemination nach McDonald 2017 MR-tomographisch erfüllt.\nEmpfehlung: MRT des Myelons, Liquordiagnostik.',
    phr: ['„Ovaläre, senkrecht zu den Seitenventrikeln orientierte T2/FLAIR-hyperintense Läsionen.“', '„Kriterien der räumlichen und zeitlichen Dissemination nach McDonald erfüllt.“', 'Regionen explizit benennen (periventrikulär / juxtakortikal / infratentoriell / spinal).'],
    pit: ['Unspezifische Marklagerläsionen bei Migräne/Mikroangiopathie überdiagnostizieren – Lage und Form entscheiden.', 'Läsionen im Corpus callosum (sagittale FLAIR) sind sehr spezifisch für MS.'],
    rp: 'multiple sclerosis', ra: 'multiple sclerosis'
  });

  L.push({
    id: 'neuro-nph', cat: 'Neuro', mod: 'CT', lvl: 2, ort: 'Beides', title: 'Normaldruckhydrozephalus', measure: true,
    klinik: '76-jähriger Patient mit zunehmender Gangstörung (kleinschrittig, „magnetisch“), Dranginkontinenz und Gedächtnisstörungen seit 1 Jahr.',
    frage: 'Atrophie? NPH?',
    img: {
      reg: 'kopf', series: ['ct'], n: 22, win: 'hirn', opt: { vent: 1.1 },
      les: [E(-.36, -.02, .16, .06, 'csf', { z: [.28, .48], a: -15, flat: true, e: .2 }),
        E(.36, -.02, .16, .06, 'csf', { z: [.28, .48], a: 15, flat: true, e: .2 })]
    },
    find: [
      { t: 'Erweiterte Seitenventrikel (Evans-Index >0,3)', w: 3, crit: true, k: ['evans', 'erweitert', 'ventrikulomegal', 'aufgeweitet', 'ventrikel'] },
      { t: 'Erweiterte Fissurae Sylvii', w: 2, k: ['sylvi'] },
      { t: 'Enge hochparietale Sulci („tight high convexity“, DESH)', w: 2, k: ['hochparietal', 'konvexitaet', 'konvexität', 'tight', 'desh', 'enge sulci', 'verschmaelert', 'verschmälert'] },
      { t: 'Hydrozephalus disproportional zur Atrophie', w: 1, k: ['disproportional', 'missverhaeltnis', 'missverhältnis'] },
      { t: 'Kein Hinweis auf Verschluss (kommunizierend)', w: 1, k: ['kommunizierend', 'aquaedukt', 'aquädukt', 'kein verschluss'] }
    ],
    dx: { t: 'Kommunizierender Hydrozephalus mit DESH-Konfiguration, vereinbar mit idiopathischem Normaldruckhydrozephalus', k: ['normaldruckhydrozephalus', 'nph', 'normaldruck', 'inph'] },
    cls: { n: 'Evans-Index / Callosalwinkel', a: 'Evans-Index ca. 0,36 (>0,3); Callosalwinkel <90° (koronar)', k: ['evans', 'callosal', 'kallosal'], info: 'Evans-Index = max. Breite der Vorderhörner / max. innerer Schädeldurchmesser, >0,3 pathologisch. DESH (disproportionately enlarged subarachnoid space hydrocephalus): erweiterte Sylvische Fissuren + enge hochparietale Sulci. Callosalwinkel (koronar auf Höhe der hinteren Kommissur) <90° spricht für NPH.' },
    ddx: ['Hirnatrophie (Sulci überall weit, proportional)', 'Obstruktiver Hydrozephalus (Aquäduktstenose, Tumor)', 'Morbus Alzheimer (Hippocampusatrophie)'],
    befund: 'Voraufnahmen liegen nicht vor. Erweiterte Seitenventrikel und dritter Ventrikel mit einem Evans-Index von ca. 0,36. Temporalhörner mäßig erweitert. Disproportional erweiterte Fissurae Sylvii beidseits bei gleichzeitig engen hochparietalen und mittellinien-nahen Sulci („tight high convexity“). Keine periventrikulären Hypodensitäten im Sinne einer transependymalen Liquordiapedese. Vierter Ventrikel normal weit, kein Hinweis auf eine Obstruktion. Keine Blutung, keine Raumforderung.',
    beurteilung: 'Kommunizierender Hydrozephalus mit DESH-Konfiguration (erweiterte Sylvische Fissuren, enge hochparietale Sulci), Evans-Index 0,36 – im klinischen Kontext vereinbar mit idiopathischem Normaldruckhydrozephalus.\nEmpfehlung: Liquorablassversuch (Tap-Test), ggf. MRT mit koronaren Schichten (Callosalwinkel) und Flusssequenz.',
    phr: ['„Evans-Index von ca. 0,36.“', '„DESH-Konfiguration mit erweiterten Sylvischen Fissuren und engen hochparietalen Sulci.“', '„Im klinischen Kontext (Trias) vereinbar mit ...“'],
    pit: ['Nicht jeden weiten Ventrikel als Atrophie abtun – Hochkonvexität anschauen!', 'Evans-Index allein ist unspezifisch.'],
    rp: 'normal pressure hydrocephalus', ra: 'normal pressure hydrocephalus'
  });

  L.push({
    id: 'neuro-meningeom', cat: 'Neuro', mod: 'MRT', lvl: 1, ort: 'Praxis', title: 'Meningeom links frontal', side: 'links', measure: true,
    klinik: '66-jährige Patientin, MRT wegen Schwindel. Kein fokal-neurologisches Defizit.',
    frage: 'Raumforderung?',
    img: {
      reg: 'kopf', series: ['t2', 'flair', 't1', 't1km'], n: 20,
      les: [E(-.52, .2, .12, .13, 'gm', { v: { t1km: .95, t2: .5, flair: .52, t1: .4 }, z: [.55, .78], e: .15 }),
        S(-.63, -.05, -.64, .45, .012, 'dura', { v: { t1km: .85 }, z: [.6, .72], flat: true, e: .4 }),
        E(-.39, .2, .025, .13, 'csf', { z: [.56, .76], e: .4 })]
    },
    find: [
      { t: 'Extraaxiale, breitbasig der Dura anliegende Raumforderung links frontal', w: 3, crit: true, k: ['extraaxial', 'dural', 'breitbasig', 'durabasis'] },
      { t: 'Homogenes kräftiges KM-Enhancement', w: 2, k: ['homogen', 'enhancement', 'anreicher', 'kontrastmittelaufnahme'] },
      { t: 'Dural tail', w: 2, k: ['dural tail', 'duraschwanz', 'dura-schwanz', 'tail'] },
      { t: 'Liquorspalt (CSF cleft) zum Kortex', w: 1, k: ['liquorspalt', 'cleft', 'liquorsaum'] },
      { t: 'Kein perifokales Ödem / keine relevante Raumforderung', w: 1, neg: true, k: ['oedem', 'ödem'] },
      { t: 'Größe gemessen', w: 1, k: ['mm', 'cm'] }
    ],
    dx: { t: 'Meningeom links frontal (Konvexitätsmeningeom)', k: ['meningeom'] },
    cls: { n: 'WHO-Grad Meningeom', a: 'Bildmorphologisch am ehesten WHO-Grad 1 (histologische Sicherung nötig)', k: ['who', 'grad'], info: 'WHO-Grad 1 (ca. 80 %), Grad 2 atypisch (u. a. Hirninvasion), Grad 3 anaplastisch. Hinweise auf höhergradig: Ödem, Nekrose, Hirninvasion, unscharfe Grenze, Knochendestruktion. Bei kleinen asymptomatischen Meningeomen meist MRT-Verlaufskontrolle.' },
    ddx: ['Durale Metastase', 'Hämangioperizytom/solitärer fibröser Tumor', 'Lymphom der Dura'],
    befund: 'Keine Voraufnahmen. Extraaxiale, breitbasig der Dura der linken frontalen Konvexität (parasagittal) aufsitzende Raumforderung von ca. 28 x 26 x 25 mm. T2 annähernd kortexisointens, nach KM homogenes kräftiges Enhancement mit Ausläufer entlang der benachbarten Dura („dural tail“). Erhaltener Liquorspalt zum angrenzenden Kortex. Kein perifokales Ödem. Geringe Pelottierung des Kortex, keine Mittellinienverlagerung. Keine weiteren Raumforderungen.',
    beurteilung: 'Extraaxiale, homogen KM-anreichernde Raumforderung links frontal (28 mm) mit dural tail und Liquorspalt – typisch für ein Konvexitätsmeningeom (bildmorphologisch WHO-Grad 1 wahrscheinlich). Kein Ödem, keine relevante Raumforderung.\nEmpfehlung: neurochirurgische Vorstellung bzw. MRT-Verlaufskontrolle in 6–12 Monaten.',
    phr: ['„Extraaxiale, breitbasig der Dura aufsitzende Raumforderung.“', '„Homogenes KM-Enhancement mit dural tail.“', '„Erhaltener Liquorspalt zum Kortex“ (beweist extraaxiale Lage).'],
    pit: ['Dural tail ist nicht spezifisch (auch bei Metastasen).', 'Hyperostose der angrenzenden Kalotte im CT ist typisch für Meningeom.'],
    rp: 'meningioma', ra: 'brain tumor extra-axial'
  });

  L.push({
    id: 'neuro-dwi', cat: 'Neuro', mod: 'MRT', lvl: 3, ort: 'Klinik', title: 'Wake-up-Stroke: DWI-FLAIR-Mismatch', side: 'links',
    klinik: '63-jähriger Patient, beim Aufwachen um 06:30 Uhr mit Aphasie und brachiofazialer Parese rechts bemerkt; zuletzt gesund gesehen 23:00 Uhr. CT ohne Blutung.',
    frage: 'Akute Ischämie? Lyse möglich (Zeitfenster unklar)?',
    img: {
      reg: 'kopf', series: ['dwi', 'adc', 'flair', 't2'], n: 20,
      les: [E(.55, -.15, .1, .16, 'gm', { v: { dwi: .95, adc: .12, flair: .53, t2: .58 }, z: [.5, .72], e: .4, a: 20 }),
        E(.5, .1, .06, .07, 'gm', { v: { dwi: .9, adc: .15, flair: .52 }, z: [.55, .68], e: .4 })]
    },
    find: [
      { t: 'Diffusionsrestriktion (DWI hell, ADC dunkel) kortikal/subkortikal links frontotemporal', w: 3, crit: true, k: ['diffusionsrestrik', 'dwi', 'adc', 'diffusionsstoerung', 'diffusionsstörung'] },
      { t: 'Kein korrespondierendes FLAIR-Signal (DWI-FLAIR-Mismatch)', w: 3, crit: true, k: ['mismatch', 'flair-negativ', 'flair negativ', 'kein korrelat', 'ohne flair', 'ohne korrespondierend'] },
      { t: 'Territorium (A. cerebri media links, Äste)', w: 1, k: ['media', 'mca', 'stromgebiet', 'territori'] },
      { t: 'Keine Blutung (SWI/T2*)', w: 2, neg: true, k: ['blutung', 'einblutung', 'haemorrhag', 'hämorrhag'] }
    ],
    dx: { t: 'Akute Ischämie im Mediastromgebiet links mit DWI-FLAIR-Mismatch (Alter wahrscheinlich <4,5 h)', k: ['ischaemi', 'ischämi', 'infarkt', 'schlaganfall'] },
    cls: { n: 'DWI-FLAIR-Mismatch (WAKE-UP)', a: 'Mismatch vorhanden → Infarktalter mit hoher Wahrscheinlichkeit <4,5 h → Lyse-Kandidat', k: ['mismatch', 'wake-up', 'wake up', '4,5'], info: 'WAKE-UP-Studie: Bei unklarem Symptombeginn kann bei DWI-positiver, FLAIR-negativer Läsion eine i.v.-Thrombolyse erfolgen (Infarktalter wahrscheinlich <4,5 h). Alternative: CT-Perfusion-Mismatch.' },
    ddx: ['Postiktale Diffusionsstörung (kortikal, nicht territorial)', 'Hypoglykämie', 'Enzephalitis'],
    befund: 'CT von heute 06:55 Uhr ohne Blutung. Kortikal und subkortikal links frontotemporal sowie im Bereich der Inselregion umschriebene Diffusionsrestriktion (DWI hyperintens, ADC hypointens), im Stromgebiet von M2-Ästen der A. cerebri media links. In der FLAIR kein korrespondierendes hyperintenses Signal (DWI-FLAIR-Mismatch). Keine Einblutung in der SWI. Keine Raumforderung.',
    beurteilung: 'Akute Ischämie im Stromgebiet der A. cerebri media links (M2-Äste) mit DWI-FLAIR-Mismatch – Infarktalter mit hoher Wahrscheinlichkeit <4,5 h, i.v.-Thrombolyse nach WAKE-UP-Kriterien möglich. Keine Blutung.\nBefund an Stroke-Unit telefonisch übermittelt.',
    phr: ['„Umschriebene Diffusionsrestriktion (DWI hyperintens, ADC hypointens).“', '„Kein korrespondierendes FLAIR-Signal (DWI-FLAIR-Mismatch).“'],
    pit: ['T2-shine-through: DWI hell, ADC aber nicht dunkel → keine echte Restriktion.', 'Dünne Kortexinfarkte am Rand übersehen – alle Schichten scrollen.'],
    rp: 'acute ischaemic stroke dwi flair mismatch', ra: 'stroke MRI'
  });
})();
