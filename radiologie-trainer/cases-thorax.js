/* Fälle Thorax */
(function () {
  const { E, S, A, R, C } = RTEngine;
  const L = (window.RT_CASES = window.RT_CASES || []);

  L.push({
    id: 'thx-normal', cat: 'Thorax', mod: 'Röntgen', lvl: 1, ort: 'Beides', title: 'Unauffälliges Röntgen Thorax',
    klinik: '45-jähriger Patient, präoperatives Röntgen vor Leistenhernien-OP. Nichtraucher, keine Beschwerden.',
    frage: 'Pathologischer Befund vor Narkose?',
    img: { reg: 'xthorax', series: ['xr'], views: ['pa', 'lat'], les: [] },
    find: [
      { t: 'Kein Infiltrat', w: 2, neg: true, k: ['infiltrat', 'pneumoni', 'konsolidierung'] },
      { t: 'Kein Pleuraerguss', w: 2, neg: true, k: ['erguss', 'erguß'] },
      { t: 'Kein Pneumothorax', w: 2, neg: true, k: ['pneumothorax'] },
      { t: 'Herz normal groß', w: 2, k: ['herz', 'kardial', 'herzgroesse', 'herzgröße', 'normal gross', 'normal groß', 'ctr'] },
      { t: 'Keine pulmonalvenöse Stauung', w: 1, neg: true, k: ['stauung', 'kongestion'] },
      { t: 'Mediastinum mittelständig/schlank, Zwerchfell glatt', w: 1, k: ['mediastinum', 'zwerchfell', 'sinus'] }
    ],
    dx: { t: 'Altersentsprechender Normalbefund', k: ['normalbefund', 'unauffaellig', 'unauffällig', 'kein pathologischer', 'regelrecht'] },
    cls: null, ddx: [],
    befund: 'Keine Voraufnahmen. Herz normal groß, schlankes, mittelständiges Mediastinum. Hili beidseits regelrecht konfiguriert. Keine pulmonalvenöse Stauung. Keine Infiltrate, keine Rundherde. Zwerchfellkuppen glatt begrenzt, Recessus costodiaphragmatici beidseits frei, kein Pleuraerguss. Kein Pneumothorax. Miterfasste knöcherne Strukturen und Weichteile unauffällig.',
    beurteilung: 'Altersentsprechender Normalbefund ohne Hinweis auf kardiopulmonale Pathologie.',
    phr: ['„Herz normal groß, Mediastinum schlank und mittelständig.“', '„Keine Infiltrate, keine Stauung, kein Erguss, kein Pneumothorax.“', 'Systematik: Technik → Weichteile → Knochen → Mediastinum/Herz → Hili → Lunge → Pleura/Zwerchfell → Fremdmaterial.'],
    pit: ['Retrokardiale Infiltrate und Rundherde hinter Zwerchfellkuppen/Clavicula übersehen – „review areas“ gezielt anschauen.', 'Liegend-AP-Aufnahme vergrößert das Herz – Aufnahmetechnik nennen.'],
    rp: 'normal chest x-ray', ra: 'chest x-ray basic interpretation'
  });

  L.push({
    id: 'thx-le', cat: 'Thorax', mod: 'CT', lvl: 2, ort: 'Klinik', title: 'Zentrale Lungenarterienembolie mit Rechtsherzbelastung', measure: true,
    klinik: '58-jährige Patientin, 10 Tage nach Knie-TEP, akute Dyspnoe, Tachykardie 120/min, SpO2 86 %, D-Dimere 4,8 mg/l. Troponin leicht erhöht.',
    frage: 'Lungenembolie? Rechtsherzbelastung?',
    img: {
      reg: 'thorax', series: ['cta'], n: 30, win: 'weichteil',
      les: [E(-.15, -.06, .035, .025, 'blood', { v: { cta: 40 }, z: [.36, .47], flat: true, e: .3 }),
        E(.17, -.07, .033, .025, 'blood', { v: { cta: 40 }, z: [.36, .47], flat: true, e: .3 }),
        E(-.38, .18, .028, .028, 'blood', { v: { cta: 330 }, z: [.55, .82], flat: true, e: .3 }),
        E(-.38, .18, .016, .016, 'blood', { v: { cta: 45 }, z: [.55, .82], flat: true, e: .3 }),
        E(.4, .2, .025, .025, 'blood', { v: { cta: 330 }, z: [.6, .85], flat: true, e: .3 }),
        E(.4, .2, .014, .014, 'blood', { v: { cta: 45 }, z: [.6, .85], flat: true, e: .3 }),
        E(-.05, -.15, .19, .14, 'blood', { z: [.55, .86], e: .2 }),
        E(.2, -.03, .07, .08, 'blood', { z: [.55, .82], e: .2 }),
        E(-.6, .3, .09, .07, 'soft', { v: { cta: 35 }, z: [.72, .86], e: .3 })]
    },
    find: [
      { t: 'Embolien in beiden Pulmonalarterien (zentral) und Lappen-/Segmentarterien', w: 3, crit: true, k: ['embol', 'fuellungsdefekt', 'füllungsdefekt', 'thromb', 'kontrastmittelaussparung', 'km-aussparung'] },
      { t: 'Beidseitige Beteiligung', w: 2, k: ['beidseit', 'bilateral', 'beide'] },
      { t: 'RV/LV-Quotient >1 (Rechtsherzbelastung)', w: 3, crit: true, k: ['rv/lv', 'rv-lv', 'rechtsherzbelastung', 'rechtsventrikul', 'rechtsherz', 'quotient'] },
      { t: 'Septumabflachung / KM-Reflux in V. cava inferior', w: 1, k: ['septum', 'reflux', 'cava'] },
      { t: 'Periphere keilförmige Verdichtung (Infarktpneumonie) rechts basal', w: 1, k: ['infarkt', 'keilfoermig', 'keilförmig', 'hampton', 'verdichtung', 'konsolidierung'] }
    ],
    dx: { t: 'Zentrale, beidseitige Lungenarterienembolie mit CT-morphologischer Rechtsherzbelastung', k: ['lungenarterienembolie', 'lungenembolie', 'lae', 'le ', 'pulmonalarterienembolie'] },
    cls: { n: 'RV/LV-Quotient (ESC 2019)', a: 'RV/LV ≈ 1,4 → Rechtsherzbelastung (intermediär-hohes Risiko zusammen mit Troponin)', k: ['rv/lv', 'quotient', 'esc'], info: 'RV/LV-Durchmesser (axial oder 4-Kammer) >1,0 gilt als Zeichen der rechtsventrikulären Dysfunktion. Weitere Zeichen: Septumdeviation nach links, KM-Reflux in V. cava inferior/Lebervenen, erweiterter Truncus pulmonalis (>29 mm). ESC-Risikostratifizierung kombiniert Klinik (sPESI), RV-Dysfunktion und Troponin.' },
    ddx: ['Mischartefakt (Flussartefakt) – unscharfe, nicht reproduzierbare Aussparung', 'Chronisch-thromboembolische Erkrankung (wandständig, Webs, Bänder)', 'Pulmonalarteriensarkom (selten, expansiv)'],
    befund: 'CT-Pulmonalisangiographie, keine Voraufnahmen. Ausgedehnte zentrale Füllungsdefekte in der rechten und linken Pulmonalarterie mit Fortsetzung in die Unterlappenarterien beidseits sowie in mehrere Segmentarterien der Unterlappen. Erweiterter rechter Ventrikel mit einem RV/LV-Quotienten von ca. 1,4, Abflachung des interventrikulären Septums und KM-Reflux in die V. cava inferior. Keilförmige, pleuraständige Konsolidierung im rechten Unterlappen, vereinbar mit Lungeninfarkt. Schmaler Pleuraerguss rechts. Keine weiteren Infiltrate.',
    beurteilung: '1. Zentrale Lungenarterienembolie beidseits mit Beteiligung der Lappen- und Segmentarterien.\n2. CT-morphologische Zeichen der Rechtsherzbelastung (RV/LV 1,4, Septumabflachung, KM-Reflux in die VCI).\n3. Lungeninfarkt im rechten Unterlappen.\nBefund telefonisch an den behandelnden Arzt übermittelt (Uhrzeit, Name).',
    phr: ['„Zentrale Füllungsdefekte in der rechten und linken Pulmonalarterie.“', '„RV/LV-Quotient von 1,4 als Zeichen der Rechtsherzbelastung.“', 'Ausdehnung hierarchisch: zentral → lobär → segmental → subsegmental.', 'Kritischer Befund → telefonische Mitteilung dokumentieren.'],
    pit: ['Atemartefakte/Flussartefakte (Inflow von KM-freiem Blut aus der VCI) als Embolie fehlinterpretieren.', 'Rechtsherzbelastung vergessen – sie entscheidet die Therapie.', 'Kleine subsegmentale Embolien im Lungenfenster nicht sichtbar – immer im Weichteilfenster scrollen.'],
    rp: 'pulmonary embolism right heart strain', ra: 'pulmonary embolism'
  });

  L.push({
    id: 'thx-pneumonie', cat: 'Thorax', mod: 'Röntgen', lvl: 1, ort: 'Beides', title: 'Pneumonie rechter Unterlappen', side: 'rechts',
    klinik: '68-jähriger Patient, seit 3 Tagen Fieber 39,2 °C, produktiver Husten, Rasselgeräusche rechts basal. CRP 210 mg/l.',
    frage: 'Pneumonie?',
    img: {
      reg: 'xthorax', series: ['xr'], views: ['pa', 'lat'],
      les: [E(-.38, -.38, .25, .2, 'soft', { view: 'pa', e: .45, op: .95 }),
        R(-.38, -.2, .5, .04, 'soft', { view: 'pa', e: .8, op: .5 }),
        E(.05, -.38, .3, .2, 'soft', { view: 'lat', e: .6, op: .6 })]
    },
    find: [
      { t: 'Flächige Verschattung/Konsolidierung im rechten Unterfeld (Unterlappen)', w: 3, crit: true, k: ['unterlappen', 'unterfeld', 'konsolidierung', 'verschattung', 'infiltrat', 'transparenzminderung', 'verdichtung'] },
      { t: 'Silhouettenzeichen: rechtes Zwerchfell unscharf, rechter Herzrand erhalten (Unterlappen, nicht Mittellappen)', w: 2, k: ['silhouette', 'zwerchfell', 'herzrand', 'randunschärfe', 'randunschaerfe'] },
      { t: 'Positives Aerobronchogramm', w: 1, k: ['aerobronchogramm', 'bronchopneumogramm', 'luftbronchogramm'] },
      { t: 'Kein Pleuraerguss / keine Einschmelzung', w: 1, neg: true, k: ['erguss', 'erguß', 'einschmelz', 'abszess'] },
      { t: 'Herz/Mediastinum unauffällig', w: 1, k: ['herz', 'mediastinum'] }
    ],
    dx: { t: 'Pneumonie des rechten Unterlappens', k: ['pneumonie', 'lobaerpneumonie', 'lobärpneumonie', 'infiltrat'] },
    cls: { n: 'Pneumonie-Muster', a: 'Lobär/segmental im Unterlappen – typisch für Pneumokokken', k: ['lobaer', 'lobär', 'pneumokokk', 'unterlappen', 'segmental'], info: 'Muster: lobär (Pneumokokken, Klebsiellen), bronchopneumonisch/lobulär (Staph. aureus, Haemophilus), interstitiell (viral, atypisch). Klinische Schwere: CRB-65. Radiologische Kontrolle nach 6–8 Wochen bei Rauchern/>50 J. zum Ausschluss eines poststenotischen Geschehens.' },
    ddx: ['Poststenotische Pneumonie/Atelektase bei zentralem Bronchialkarzinom (Volumenminderung, Golden-S-Zeichen)', 'Lungeninfarkt', 'Organisierende Pneumonie'],
    befund: 'Vergleich: keine Voraufnahmen. Flächige, unscharf begrenzte Transparenzminderung im rechten Unterfeld mit positivem Aerobronchogramm. Die rechte Zwerchfellkontur ist im mittleren Anteil nicht abgrenzbar, der rechte Herzrand bleibt scharf (Silhouettenzeichen – Lokalisation im Unterlappen). Keine Volumenminderung. Kein Pleuraerguss. Herz normal groß, Mediastinum mittelständig. Übrige Lunge frei.',
    beurteilung: 'Pneumonie im rechten Unterlappen. Kein Erguss.\nEmpfehlung: radiologische Verlaufskontrolle nach 6–8 Wochen bzw. nach Therapie zum Ausschluss eines zugrunde liegenden Prozesses (Alter, ggf. Raucheranamnese).',
    phr: ['„Flächige Transparenzminderung im rechten Unterfeld mit positivem Aerobronchogramm.“', '„Rechtes Zwerchfell nicht abgrenzbar, rechter Herzrand scharf (Silhouettenzeichen).“', '„Infiltrat“ ist umgangssprachlich – „Konsolidierung/Transparenzminderung“ beschreibt, „Pneumonie“ interpretiert.'],
    pit: ['Silhouettenzeichen nutzen: Mittellappen → rechter Herzrand unscharf; Lingula → linker Herzrand; Unterlappen → Zwerchfell.', 'Volumenminderung + Konsolidierung → an obstruierenden Tumor denken.'],
    rp: 'lobar pneumonia right upper lobe', ra: 'chest x-ray lung disease'
  });

  L.push({
    id: 'thx-ptx', cat: 'Thorax', mod: 'Röntgen', lvl: 1, ort: 'Klinik', title: 'Spannungspneumothorax rechts', side: 'rechts', measure: true,
    klinik: '22-jähriger, schlanker Patient, plötzlicher rechtsseitiger Thoraxschmerz und zunehmende Luftnot, Tachykardie, Hypotonie 85/50 mmHg.',
    frage: 'Pneumothorax?',
    img: {
      reg: 'xthorax', series: ['xr'], views: ['pa'], opt: {},
      les: [E(-.42, -.02, .33, .68, 'air', { v: { xr: .05 }, e: .05 }),
        E(-.16, .02, .1, .32, 'lung', { v: { xr: .28 }, e: .3 }),
        R(.12, -.2, .26, .9, 'soft', { e: .2 }),
        E(.18, .3, .32, .24, 'soft', { e: .08 }),
        E(-.5, .74, .42, .1, 'soft', { e: .1 })]
    },
    find: [
      { t: 'Rechtsseitiger Pneumothorax mit Kollaps der Lunge (Pleuralinie, fehlende Lungengefäßzeichnung)', w: 3, crit: true, k: ['pneumothorax', 'pleuralinie', 'pleuraspalt', 'kollab', 'fehlende gefaesszeichnung', 'fehlende gefäßzeichnung', 'ptx'] },
      { t: 'Mediastinalverlagerung nach links', w: 3, crit: true, k: ['mediastinalverlagerung', 'mediastinalshift', 'verlagerung', 'mediastinum nach links', 'shift'] },
      { t: 'Abgeflachtes/tiefstehendes rechtes Zwerchfell', w: 1, k: ['zwerchfell', 'abgeflacht', 'tiefstand', 'tiefstehend'] },
      { t: 'Weite angegeben', w: 1, k: ['cm', 'mm'] },
      { t: 'Spannungskomponente benannt', w: 2, k: ['spannung'] }
    ],
    dx: { t: 'Spannungspneumothorax rechts', k: ['spannungspneumothorax', 'spannungspneu'] },
    cls: { n: 'Pneumothorax-Größe / Spannung', a: 'Kompletter Kollaps rechts, Mediastinalshift → Spannungspneumothorax (klinische Notfalldiagnose)', k: ['spannung', 'gross', 'groß', 'bts'], info: 'Größenabschätzung: BTS – interpleuraler Abstand auf Hilushöhe ≥2 cm = groß; ACCP – Apex-Kuppel-Abstand ≥3 cm = groß. BTS-Leitlinie 2023 stellt die Klinik (Symptome, Stabilität) in den Vordergrund. Spannungspneumothorax ist eine klinische Diagnose – sofortige Entlastung, nicht auf Bildgebung warten.' },
    ddx: ['Große Bulla (konkave Innenkontur, Septen)', 'Hautfalte (Linie setzt sich über Thoraxwand fort, Lungengefäße dahinter sichtbar)'],
    befund: 'Keine Voraufnahmen. Ausgedehnter Pneumothorax rechts mit weitgehendem Kollaps der rechten Lunge zum Hilus hin (viszerale Pleuralinie hilusnah, Pleuraspalt lateral ca. 6 cm, peripher fehlende Lungengefäßzeichnung). Mediastinalverlagerung nach links, Abflachung und Tiefstand des rechten Hemidiaphragmas. Linke Lunge regelrecht belüftet. Kein Erguss. Keine Rippenfraktur abgrenzbar.',
    beurteilung: 'Spannungspneumothorax rechts mit nahezu komplettem Lungenkollaps und Mediastinalverlagerung nach links – Notfall, sofortige Entlastung.\nBefund unmittelbar telefonisch übermittelt (Uhrzeit, Name).',
    phr: ['„Viszerale Pleuralinie, lateral davon fehlende Lungengefäßzeichnung.“', '„Mediastinalverlagerung zur Gegenseite und Zwerchfelltiefstand als Zeichen der Spannungskomponente.“'],
    pit: ['Liegendaufnahme: Pneumothorax sammelt sich ventral-basal → „deep sulcus sign“.', 'Hautfalten und Skapularänder als Pleuralinie fehlinterpretieren.'],
    rp: 'tension pneumothorax', ra: 'chest x-ray pneumothorax'
  });

  L.push({
    id: 'thx-erguss', cat: 'Thorax', mod: 'Röntgen', lvl: 1, ort: 'Beides', title: 'Pleuraerguss rechts', side: 'rechts',
    klinik: '71-jährige Patientin mit bekanntem Mammakarzinom rechts (Z. n. Mastektomie), zunehmende Belastungsdyspnoe seit 2 Wochen.',
    frage: 'Erguss? Metastasen?',
    img: {
      reg: 'xthorax', series: ['xr'], views: ['pa', 'lat'],
      les: [E(.45, .58, .36, .34, 'soft', { view: 'pa', e: .15 }), S(.76, .25, .76, .6, .07, 'soft', { view: 'pa', e: .5 }),
        E(.1, .7, .7, .22, 'soft', { view: 'lat', e: .2 }), S(.55, .35, .55, .7, .1, 'soft', { view: 'lat', e: .5 })]
    },
    find: [
      { t: 'Homogene Verschattung rechtsbasal mit Verlust des Sinus phrenicocostalis', w: 3, crit: true, k: ['erguss', 'erguß', 'sinus', 'randwinkel', 'verschattung'] },
      { t: 'Nach lateral ansteigende, konkave Begrenzung (Meniskuszeichen / Ellis-Damoiseau-Linie)', w: 2, k: ['meniskus', 'ellis', 'damoiseau', 'konkav', 'ansteigend'] },
      { t: 'Mengenabschätzung (mittelgroß, ca. 1 l)', w: 1, k: ['ml', 'liter', ' l ', 'mittelgross', 'mittelgroß', 'gross', 'groß', 'menge'] },
      { t: 'Keine Mediastinalverlagerung zur Gegenseite', w: 1, neg: true, k: ['mediastinum', 'mediastinal', 'verlagerung'] },
      { t: 'Dahinterliegende Lunge nicht beurteilbar / Empfehlung CT/Sono', w: 1, k: ['nicht beurteilbar', 'eingeschraenkt', 'eingeschränkt', 'ct', 'sonograph', 'punktion'] }
    ],
    dx: { t: 'Großer Pleuraerguss rechts (bei Mammakarzinom DD maligner Erguss)', k: ['pleuraerguss', 'pleuraerguß', 'erguss', 'erguß'] },
    cls: { n: 'Mengenabschätzung im Röntgen', a: 'Sinus verstrichen ab ca. 200 ml (pa), ca. 50 ml (lateral); bis Hilushöhe ca. 1–1,5 l', k: ['ml', 'liter', '1 l', 'mittelgroß', 'groß'], info: 'Faustregeln: Abstumpfung des lateralen Sinus ab ~200 ml (pa), dorsaler Sinus in der Seitaufnahme ab ~50 ml; Verschattung bis Hilushöhe ~1–1,5 l; kompletter „white-out“ mit Verlagerung zur Gegenseite = massiver Erguss. Sonographie zur Quantifizierung und Punktion.' },
    ddx: ['Atelektase (Volumenminderung, Verlagerung zur selben Seite)', 'Pleurakarzinose/Pleuraschwarte', 'Subpulmonaler Erguss (Zwerchfellhochstand vortäuschend)'],
    befund: 'Keine Voraufnahmen. Homogene Verschattung des rechten Unterfeldes bis etwa Höhe des Hilus mit lateral ansteigender, konkaver Begrenzung (Ellis-Damoiseau-Linie) und Verlust des rechten Sinus phrenicocostalis, auch im dorsalen Sinus der Seitaufnahme. Keine Mediastinalverlagerung. Die dahinter gelegenen Lungenabschnitte sind nicht beurteilbar. Rechts kein Erguss. Herz soweit abgrenzbar normal groß. Keine abgrenzbaren Rundherde. Z. n. Mastektomie rechts (vermehrte Transparenz der rechten Thoraxweichteile).',
    beurteilung: 'Großer Pleuraerguss rechts (geschätzt ca. 1,5 l), bei bekanntem Mammakarzinom DD maligner Erguss. Dahinterliegende Lunge nicht beurteilbar.\nEmpfehlung: sonographisch gesteuerte diagnostische Punktion (Zytologie), ggf. CT-Thorax zum Staging.',
    phr: ['„Lateral ansteigende, konkave Begrenzung (Meniskuszeichen).“', '„Verlust des Sinus phrenicocostalis.“', '„Die dahinterliegenden Lungenabschnitte sind nicht beurteilbar.“'],
    pit: ['Im Liegen verteilt sich der Erguss dorsal → nur diffuse Transparenzminderung („Schleier“).', 'Zwerchfellhochstand vs. subpulmonaler Erguss: Magenblase-Zwerchfell-Abstand >2 cm.'],
    rp: 'pleural effusion meniscus sign', ra: 'chest x-ray pleural effusion'
  });

  L.push({
    id: 'thx-stauung', cat: 'Thorax', mod: 'Röntgen', lvl: 1, ort: 'Klinik', title: 'Kardiale Dekompensation mit interstitiellem Ödem',
    klinik: '79-jähriger Patient mit bekannter ischämischer Kardiomyopathie (EF 30 %), seit 1 Woche zunehmende Dyspnoe, Orthopnoe, Beinödeme, 4 kg Gewichtszunahme. NT-proBNP 8.400 pg/ml.',
    frage: 'Stauung? Erguss? Pneumonie?',
    img: {
      reg: 'xthorax', series: ['xr'], views: ['pa'], opt: { cardio: 1.38 },
      les: [E(-.26, -.02, .22, .32, 'soft', { e: .9, op: .45 }), E(.28, -.02, .22, .32, 'soft', { e: .9, op: .45 }),
        S(-.62, .45, -.5, .45, .008, 'soft', { e: .3, add: .18 }), S(-.62, .5, -.5, .5, .008, 'soft', { e: .3, add: .18 }), S(-.63, .55, -.52, .55, .008, 'soft', { e: .3, add: .18 }),
        S(.62, .48, .5, .48, .008, 'soft', { e: .3, add: .18 }), S(.63, .53, .52, .53, .008, 'soft', { e: .3, add: .18 }),
        E(-.5, .66, .34, .14, 'soft', { e: .2 }), E(.55, .7, .3, .12, 'soft', { e: .2 }),
        S(-.25, -.2, -.35, -.5, .02, 'soft', { e: .5, add: .1 }), S(.25, -.2, .35, -.5, .02, 'soft', { e: .5, add: .1 })]
    },
    find: [
      { t: 'Kardiomegalie (CTR >0,5)', w: 3, crit: true, k: ['kardiomegal', 'herzverbreiterung', 'verbreitert', 'vergroessert', 'vergrößert', 'ctr', 'herz-thorax'] },
      { t: 'Kranialisation / Gefäßumverteilung', w: 2, k: ['kranialisation', 'umverteilung', 'redistribution', 'gefaessumverteilung', 'gefäßumverteilung'] },
      { t: 'Interstitielles Ödem: Kerley-B-Linien, unscharfe Hili, peribronchiales Cuffing', w: 3, k: ['kerley', 'interstitiell', 'unscharf', 'cuffing', 'perihilaer', 'perihilär', 'oedem', 'ödem'] },
      { t: 'Pleuraergüsse beidseits (rechts > links)', w: 2, k: ['erguss', 'erguß', 'ergüsse', 'ergusse'] },
      { t: 'Kein alveoläres Lungenödem / keine Konsolidierung', w: 1, neg: true, k: ['alveolaer', 'alveolär', 'schmetterling', 'konsolidierung'] }
    ],
    dx: { t: 'Kardiale Dekompensation mit pulmonalvenöser Stauung im Stadium des interstitiellen Lungenödems', k: ['dekompensation', 'stauung', 'lungenoedem', 'lungenödem', 'herzinsuffizienz', 'kongestion'] },
    cls: { n: 'Stauungsstadien (Röntgen)', a: 'Stadium II – interstitielles Lungenödem (PCWP ca. 18–25 mmHg)', k: ['stadium', 'grad', 'interstitiell'], info: 'I: Gefäßumverteilung/Kranialisation (PCWP 13–18 mmHg); II: interstitielles Ödem – Kerley-B-Linien, unscharfe Hili, peribronchiales Cuffing, Ergüsse (18–25); III: alveoläres Ödem – perihiläre „Schmetterlings“-Verschattung (>25). CTR = max. Herzbreite / max. innerer Thoraxdurchmesser, >0,5 pathologisch (nur pa-Aufnahme).' },
    ddx: ['Atypische/virale Pneumonie', 'Lymphangiosis carcinomatosa (oft einseitig, Lymphknoten)', 'Überwässerung bei Niereninsuffizienz'],
    befund: 'Vergleich: keine Voraufnahmen. Global verbreiterter Herzschatten (CTR ca. 0,62). Kranialisation der Lungengefäße. Unscharfe, verbreiterte Hili, peribronchiales Cuffing und basal Kerley-B-Linien beidseits. Pleuraergüsse beidseits, rechts mehr als links. Keine alveolären Verschattungen, keine pneumonischen Infiltrate abgrenzbar. Kein Pneumothorax.',
    beurteilung: 'Kardiale Dekompensation mit Kardiomegalie und pulmonalvenöser Stauung im Stadium des interstitiellen Lungenödems (Stadium II) sowie Pleuraergüssen beidseits (rechts > links).\nEmpfehlung: Verlaufskontrolle nach Rekompensation.',
    phr: ['„Kardiomegalie mit einer CTR von ca. 0,62.“', '„Pulmonalvenöse Stauung im Stadium des interstitiellen Ödems mit Kerley-B-Linien und peribronchialem Cuffing.“', 'Stadium explizit nennen, Ergüsse quantifizieren/seitenvergleichen.'],
    pit: ['CTR nur in pa-Stehaufnahme gültig.', 'Infiltrat in gestauter Lunge schwer abgrenzbar → Verlaufskontrolle nach Rekompensation.'],
    rp: 'pulmonary oedema kerley b', ra: 'chest x-ray heart failure'
  });

  L.push({
    id: 'thx-rundherd', cat: 'Thorax', mod: 'CT', lvl: 2, ort: 'Beides', title: 'Solider Lungenrundherd 7 mm (Fleischner)', side: 'rechts', measure: true,
    klinik: '57-jährige Patientin, Raucherin (35 pack years). CT-Abdomen wegen Bauchschmerzen; in den miterfassten Lungenabschnitten Zufallsbefund. Jetzt dediziertes CT-Thorax.',
    frage: 'Rundherd – Dignität? Weiteres Vorgehen?',
    img: {
      reg: 'thorax', series: ['ct'], n: 36, win: 'lunge',
      les: [E(-.48, -.22, .022, .021, 'soft', { z: [.29, .34], e: .25, tex: .2 })]
    },
    find: [
      { t: 'Solider Rundherd im rechten Oberlappen (apikoposterior/posterior)', w: 3, crit: true, k: ['rundherd', 'nodulus', 'knoten', 'herd'] },
      { t: 'Größe: ca. 7 mm (mittlerer Durchmesser)', w: 3, k: ['7 mm', '7mm', '6 mm', '8 mm', '0,7 cm', 'mm'] },
      { t: 'Morphologie: solide, glatt begrenzt, keine Verkalkung, kein Fett', w: 1, k: ['solide', 'glatt', 'verkalk', 'fett', 'spikul'] },
      { t: 'Keine Lymphadenopathie', w: 1, neg: true, k: ['lymphadenopath', 'lymphknotenvergroesserung', 'lymphknotenvergrößerung', 'vergroesserte lymphknoten', 'vergrößerte lymphknoten'] },
      { t: 'Fleischner-Empfehlung (Hochrisiko: CT in 6–12 Monaten, dann 18–24 Monate)', w: 3, k: ['fleischner', '6-12', '6–12', '6 bis 12', 'verlaufskontrolle', 'kontrolle'] }
    ],
    dx: { t: 'Solider, unspezifischer Lungenrundherd 7 mm im rechten Oberlappen bei Hochrisikoprofil', k: ['rundherd', 'nodulus', 'knoten'] },
    cls: { n: 'Fleischner Society 2017', a: 'Solitär, solide, 6–8 mm, Hochrisiko → CT in 6–12 Monaten, dann in 18–24 Monaten', k: ['fleischner'], info: 'Solide solitär: <6 mm – Niedrigrisiko keine Kontrolle, Hochrisiko optional CT nach 12 Mo.; 6–8 mm – CT nach 6–12 Mo., dann (Hochrisiko obligat) 18–24 Mo.; >8 mm – CT nach 3 Mo., PET-CT oder Biopsie erwägen. Subsolide: Milchglas ≥6 mm → CT 6–12 Mo., dann alle 2 J. bis 5 J.; teilsolide ≥6 mm → CT 3–6 Mo. Nicht anwenden bei <35 J., Immunsuppression, bekanntem Malignom oder im Screening (dort Lung-RADS).' },
    ddx: ['Granulom (oft verkalkt)', 'Intrapulmonaler Lymphknoten (perifissural, dreieckig, <10 mm)', 'Bronchialkarzinom im Frühstadium', 'Metastase'],
    befund: 'CT-Thorax nativ in Low-dose-Technik. Vergleich mit CT-Abdomen vom ... (Lungenbasis): Rundherd nicht miterfasst. Im posterioren Segment des rechten Oberlappens solider, glatt begrenzter Rundherd mit einem mittleren Durchmesser von ca. 7 mm (Volumen ca. 180 mm³), ohne Verkalkung oder Fettanteil. Keine weiteren Rundherde. Mäßiges zentrilobuläres Emphysem in den Oberlappen. Keine mediastinale oder hiläre Lymphadenopathie. Kein Erguss.',
    beurteilung: '1. Solider, unspezifischer Lungenrundherd im rechten Oberlappen (7 mm).\nEmpfehlung gemäß Fleischner Society 2017 (Hochrisikopatientin): CT-Kontrolle in 6–12 Monaten, danach erneut in 18–24 Monaten.\n2. Zentrilobuläres Emphysem.',
    phr: ['„Solider, glatt begrenzter Rundherd ... mit einem mittleren Durchmesser von 7 mm.“', 'Mittlerer Durchmesser = (lange + kurze Achse)/2, auf ganze mm gerundet.', 'Empfehlung immer mit Name der Leitlinie und Intervall formulieren.'],
    pit: ['Fleischner gilt nicht für Tumorpatienten (Metastasen-Staging) und Lungenkrebs-Screening.', 'Perifissurale Knoten (dreieckig, an Fissur) sind meist intrapulmonale Lymphknoten – keine Kontrolle nötig.'],
    rp: 'solitary pulmonary nodule', ra: 'fleischner 2017'
  });

  L.push({
    id: 'thx-bc', cat: 'Thorax', mod: 'CT', lvl: 3, ort: 'Klinik', title: 'Bronchialkarzinom rechter Oberlappen', side: 'rechts', measure: true,
    klinik: '66-jähriger Patient, Ex-Raucher (50 pack years), Hämoptysen und 6 kg Gewichtsverlust in 3 Monaten.',
    frage: 'Tumor? Staging?',
    img: {
      reg: 'thorax', series: ['ctv'], n: 32, win: 'weichteil',
      les: [E(-.46, -.18, .12, .11, 'soft', { v: { ctv: 55 }, z: [.24, .44], e: .25, tex: .3 }),
        S(-.46, -.18, -.68, -.3, .007, 'soft', { z: [.28, .4], e: .5 }), S(-.46, -.18, -.4, -.42, .007, 'soft', { z: [.28, .4], e: .5 }),
        S(-.46, -.18, -.62, -.02, .007, 'soft', { z: [.28, .4], e: .5 }), S(-.46, -.18, -.28, -.06, .007, 'soft', { z: [.3, .38], e: .5 }),
        E(-.25, -.02, .048, .045, 'soft', { v: { ctv: 50 }, z: [.42, .52], e: .2 }),
        E(-.12, -.22, .03, .028, 'soft', { v: { ctv: 52 }, z: [.3, .38], e: .2 })]
    },
    find: [
      { t: 'Spikulierte Raumforderung im rechten Oberlappen', w: 3, crit: true, k: ['raumforderung', 'tumor', 'spikul', 'masse', 'corona radiata', 'herd'] },
      { t: 'Größe ca. 45 mm', w: 2, k: ['45 mm', '4,5 cm', 'cm', 'mm'] },
      { t: 'Vergrößerter ipsilateraler hilärer Lymphknoten (N1)', w: 2, k: ['hilaer', 'hilär', 'hilus', 'n1', 'lymphknoten'] },
      { t: 'Kein Pleura-/Thoraxwandkontakt bzw. Infiltration', w: 1, k: ['pleura', 'thoraxwand', 'infiltration'] },
      { t: 'Mediastinale Lymphknoten (paratracheal rechts, Station 4R) beurteilt', w: 1, k: ['4r', 'paratracheal', 'mediastinal'] },
      { t: 'TNM angegeben', w: 2, k: ['tnm', 'ct2b', 'ct2', 't2b', 'cn1', 'n1', 'n2', 'staging'] }
    ],
    dx: { t: 'Bronchialkarzinom des rechten Oberlappens (cT2b N1–2) – histologische Sicherung', k: ['bronchialkarzinom', 'lungenkarzinom', 'bronchial-ca', 'lungenkrebs', 'malign', 'nsclc'] },
    cls: { n: 'TNM 9. Auflage (IASLC 2024)', a: 'T2b (>4–5 cm); N1 (hilär) – bei 4R-Lymphknoten >10 mm N2a; M nach Staging', k: ['tnm', 't2b', 'ct2b', 'cn1', 'n1', 'n2'], info: 'T1 ≤3 cm (a ≤1, b >1–2, c >2–3); T2 >3–5 cm (a >3–4, b >4–5) oder Hauptbronchus, viszerale Pleura, Atelektase bis Hilus; T3 >5–7 cm, Thoraxwand, separater Herd im selben Lappen; T4 >7 cm, Mediastinum, separater Herd anderer ipsilateraler Lappen. N1 ipsilateral hilär/peribronchial; N2 ipsilateral mediastinal/subkarinal (9. Aufl.: N2a eine Station, N2b mehrere); N3 kontralateral/supraklavikulär. Kurzachse >10 mm = suspekt.' },
    ddx: ['Organisierende Pneumonie', 'Tuberkulom', 'Solitäre Metastase'],
    befund: 'CT-Thorax mit KM, keine Voraufnahmen. Im apikalen/posterioren Segment des rechten Oberlappens spikulierte, inhomogen KM-anreichernde Raumforderung von ca. 45 x 40 x 42 mm mit strangförmigen Ausläufern zur Pleura (Pleurafinger), ohne Infiltration der Thoraxwand. Vergrößerter hilärer Lymphknoten rechts (Kurzachse 14 mm, Station 10R) sowie grenzwertiger paratrachealer Lymphknoten rechts (Station 4R, Kurzachse 9 mm). Keine kontralateralen Lymphknoten. Keine weiteren Rundherde. Kein Erguss. Miterfasste Nebennieren schlank.',
    beurteilung: '1. Spikulierte Raumforderung im rechten Oberlappen (45 mm), hochverdächtig auf ein Bronchialkarzinom; cT2b.\n2. Suspekter hilärer Lymphknoten rechts (cN1), grenzwertiger paratrachealer Lymphknoten 4R.\nEmpfehlung: PET-CT, EBUS-TBNA (4R/10R), cMRT; Vorstellung im Thoraxtumorboard.',
    phr: ['„Spikulierte, inhomogen KM-anreichernde Raumforderung.“', '„Lymphknoten Station 10R mit einer Kurzachse von 14 mm.“', 'Lymphknoten nach IASLC-Stationen benennen und Kurzachse angeben.', 'TNM als „cT2b cN1“ (klinisch) kennzeichnen.'],
    pit: ['Nebennieren und Knochen bei Staging nicht vergessen.', 'Lymphknoten <10 mm können befallen sein – PET-CT/EBUS.'],
    rp: 'lung cancer spiculated mass', ra: 'lung cancer TNM'
  });

  L.push({
    id: 'thx-dissektion', cat: 'Thorax', mod: 'CT', lvl: 3, ort: 'Klinik', title: 'Aortendissektion Stanford A', measure: true,
    klinik: '62-jähriger Patient, akuter reißender Thoraxschmerz mit Ausstrahlung in den Rücken, RR-Differenz rechts/links 40 mmHg. Bekannte Hypertonie.',
    frage: 'Aortendissektion? Lungenembolie?',
    img: {
      reg: 'thorax', series: ['cta'], n: 30, win: 'weichteil',
      les: [S(-.15, -.08, .01, -.18, .006, 'soft', { v: { cta: 60 }, z: [.3, .66], flat: true, e: .4 }),
        E(-.05, -.15, .055, .045, 'blood', { v: { cta: 230 }, z: [.3, .66], flat: true, e: .3 }),
        S(.07, .3, .17, .23, .006, 'soft', { v: { cta: 60 }, z: [.27, 1], flat: true, e: .4 }),
        E(.15, .3, .04, .035, 'blood', { v: { cta: 220 }, z: [.27, 1], flat: true, e: .3 }),
        S(-.12, -.18, .1, .16, .006, 'soft', { v: { cta: 60 }, z: [.18, .3], flat: true, e: .4 }),
        E(-.07, -.13, .11, .11, 'blood', { z: [.3, .66], flat: true, e: .1 })]
    },
    find: [
      { t: 'Dissektionsmembran (Intimaflap) in der Aorta ascendens', w: 3, crit: true, k: ['dissektionsmembran', 'intimaflap', 'flap', 'membran', 'dissekt', 'ascendens', 'aszendens'] },
      { t: 'Fortsetzung über den Bogen in die Aorta descendens', w: 2, k: ['descendens', 'deszendens', 'bogen', 'arcus'] },
      { t: 'Wahres und falsches Lumen unterschieden', w: 1, k: ['lumen', 'falsch', 'wahr'] },
      { t: 'Aortendurchmesser Ascendens gemessen (ca. 48 mm)', w: 1, k: ['mm', 'cm', 'durchmesser', 'ektat', 'erweitert'] },
      { t: 'Perikarderguss/Hämoperikard beurteilt', w: 2, any: true, k: ['perikard'] },
      { t: 'Supraaortale Äste / Koronarabgänge kommentiert', w: 1, k: ['supraaortal', 'truncus', 'carotis', 'koronar', 'abgaenge', 'abgänge'] }
    ],
    dx: { t: 'Akute Aortendissektion Stanford Typ A (DeBakey I)', k: ['aortendissektion', 'dissektion', 'stanford a', 'typ a'] },
    cls: { n: 'Stanford / DeBakey', a: 'Stanford A (Ascendens beteiligt) = DeBakey I (Ascendens bis Descendens)', k: ['stanford', 'debakey'], info: 'Stanford A: Beteiligung der Aorta ascendens (→ Notfall-OP); Stanford B: distal der A. subclavia sinistra. DeBakey I: Ascendens + Bogen + Descendens; II: nur Ascendens; III: nur Descendens (IIIa thorakal, IIIb bis abdominal). Ergänzend: TEM-Klassifikation (Typ, Entry, Malperfusion).' },
    ddx: ['Intramurales Hämatom (sichelförmige Wandverdickung ohne Flap, nativ hyperdens)', 'Penetrierendes Aortenulkus', 'Bewegungsartefakt der Ascendens (Pulsationsartefakt – EKG-Triggerung)'],
    befund: 'CT-Angiographie der Aorta (EKG-getriggert), keine Voraufnahmen. Dissektionsmembran beginnend in der Aorta ascendens ca. 2 cm oberhalb der Aortenklappe, über den Aortenbogen bis in die Aorta descendens reichend. Wahres Lumen kleiner und kräftiger kontrastiert, falsches Lumen größer mit verzögerter Kontrastierung. Aorta ascendens auf 48 mm erweitert. Abgänge der supraaortalen Äste aus dem wahren Lumen ohne Dissektionsbeteiligung. Kein Perikarderguss. Kein Mediastinalhämatom. Keine Lungenarterienembolie.',
    beurteilung: 'Akute Aortendissektion Stanford Typ A (DeBakey I) von der Aorta ascendens bis in die Aorta descendens; Aorta ascendens 48 mm. Kein Perikarderguss.\nNotfall – Befund sofort telefonisch an Herzchirurgie übermittelt (Uhrzeit, Name).',
    phr: ['„Dissektionsmembran beginnend in der Aorta ascendens ... bis in die Aorta descendens reichend.“', '„Wahres Lumen kleiner und kräftiger kontrastiert.“', 'Immer: Ausdehnung, Entry (wenn sichtbar), Äste (supraaortal, viszeral, renal), Malperfusion, Perikard.'],
    pit: ['Pulsationsartefakt der Ascendens ohne EKG-Triggerung imitiert Flap.', 'Intramurales Hämatom nur im Nativscan sicher erkennbar.'],
    rp: 'aortic dissection stanford a', ra: 'aortic dissection'
  });

  L.push({
    id: 'thx-uip', cat: 'Thorax', mod: 'CT', lvl: 3, ort: 'Beides', title: 'UIP-Muster (idiopathische Lungenfibrose)',
    klinik: '71-jähriger Patient, seit 2 Jahren progrediente Belastungsdyspnoe und trockener Husten, basales „Knisterrasseln“ (Sklerosiphonie), Trommelschlegelfinger.',
    frage: 'Interstitielle Lungenerkrankung? Muster?',
    img: {
      reg: 'thorax', series: ['ct'], n: 30, win: 'lunge',
      les: [C(-.37, .1, .33, .44, -.33, .02, .27, .36, 'soft', { v: { ct: -350 }, z: [.5, 1], flat: true, e: .2, mask: { f: 26, th: .45 } }),
        C(.37, .1, .33, .44, .33, .02, .27, .36, 'soft', { v: { ct: -350 }, z: [.5, 1], flat: true, e: .2, mask: { f: 26, th: .45 } }),
        C(-.37, .1, .33, .44, -.35, .06, .29, .38, 'air', { v: { ct: -950 }, z: [.65, 1], flat: true, e: .1, mask: { f: 40, th: .55 } }),
        C(.37, .1, .33, .44, .35, .06, .29, .38, 'air', { v: { ct: -950 }, z: [.65, 1], flat: true, e: .1, mask: { f: 40, th: .55 } }),
        E(-.5, .3, .018, .018, 'air', { z: [.6, .9], flat: true, e: .2 }), E(.48, .32, .018, .018, 'air', { z: [.6, .9], flat: true, e: .2 })]
    },
    find: [
      { t: 'Subpleurale, basal betonte retikuläre Zeichnungsvermehrung', w: 3, k: ['retikul', 'subpleural', 'basal', 'zeichnungsvermehrung', 'fibros'] },
      { t: 'Honigwabenmuster (Honeycombing)', w: 3, crit: true, k: ['honigwab', 'honeycomb', 'waben'] },
      { t: 'Traktionsbronchiektasen', w: 2, k: ['traktionsbronchiekt', 'bronchiekt'] },
      { t: 'Kein relevantes Milchglas / keine Konsolidierung / kein Mosaik', w: 1, neg: true, k: ['milchglas', 'mosaik', 'air trapping'] },
      { t: 'Muster benannt (UIP)', w: 2, k: ['uip', 'usual interstitial'] }
    ],
    dx: { t: 'UIP-Muster, im klinischen Kontext vereinbar mit idiopathischer Lungenfibrose (IPF)', k: ['uip', 'lungenfibrose', 'ipf', 'fibrose'] },
    cls: { n: 'ATS/ERS/JRS/ALAT 2022', a: '„UIP“ (typisch): subpleural-basal betont, Honeycombing ± Traktionsbronchiektasen', k: ['uip', 'ats', 'fleischner'], info: 'Kategorien: UIP (Honeycombing, subpleural-basal), wahrscheinliche UIP (Retikulation + Traktionsbronchiektasen ohne Honeycombing), unbestimmt, alternative Diagnose (z. B. Milchglas-dominant, Mosaik/Air-trapping → HP, oberlappenbetont, peribronchovaskulär). Bei typischer UIP und passender Klinik kann IPF ohne Biopsie im ILD-Board diagnostiziert werden.' },
    ddx: ['Fibrotische hypersensitive Pneumonitis (Mosaik, Air trapping, Oberfeld)', 'Fibrotische NSIP (Milchglas, subpleurale Aussparung)', 'Kollagenose-assoziierte ILD (RA, Sklerodermie)', 'Asbestose (Pleuraplaques)'],
    befund: 'Hochauflösendes CT, Rücken- und Bauchlage, In- und Exspiration. Keine Voraufnahmen. Beidseits subpleural und basal betonte retikuläre Zeichnungsvermehrung mit Honigwabenbildung in mehreren Lagen in den dorsobasalen Unterlappenabschnitten sowie Traktionsbronchiektasen. Apikobasaler Gradient. Kein relevantes Milchglas, keine Konsolidierungen, kein Mosaikmuster, kein Air trapping in Exspiration. Keine Pleuraplaques. Grenzwertig große mediastinale Lymphknoten (reaktiv).',
    beurteilung: 'Fibrosierende interstitielle Lungenerkrankung mit typischem UIP-Muster (ATS/ERS 2022): subpleural-basal betonte Retikulation mit Honeycombing und Traktionsbronchiektasen. Im klinischen Kontext vereinbar mit idiopathischer Lungenfibrose.\nEmpfehlung: Diskussion im interdisziplinären ILD-Board.',
    phr: ['„Subpleural und basal betonte retikuläre Zeichnungsvermehrung mit Honigwabenbildung.“', '„Apikobasaler Gradient.“', '„Typisches UIP-Muster gemäß ATS/ERS/JRS/ALAT 2022.“'],
    pit: ['Paraseptales Emphysem mit Honeycombing verwechseln (Emphysem: einschichtig, dünnwandig, Oberlappen).', 'Hypostase dorsal in Rückenlage – Bauchlage-Aufnahmen verwenden.'],
    rp: 'usual interstitial pneumonia honeycombing', ra: 'interstitial lung disease UIP'
  });

  L.push({
    id: 'thx-sarkoidose', cat: 'Thorax', mod: 'Röntgen', lvl: 2, ort: 'Praxis', title: 'Sarkoidose mit bihilärer Lymphadenopathie',
    klinik: '31-jährige Patientin, Erythema nodosum an beiden Unterschenkeln, Sprunggelenksarthritis, leichter Reizhusten.',
    frage: 'Pulmonale Ursache?',
    img: {
      reg: 'xthorax', series: ['xr'], views: ['pa'],
      les: [E(-.2, -.04, .1, .15, 'soft', { e: .3, add: .12 }), E(.22, -.05, .1, .14, 'soft', { e: .3, add: .12 }),
        E(-.34, -.15, .2, .28, 'soft', { e: .6, add: .1, mask: { f: 34, th: .58 } }), E(.36, -.15, .2, .28, 'soft', { e: .6, add: .1, mask: { f: 34, th: .58 } })]
    },
    find: [
      { t: 'Bihiläre, polyzyklische Lymphadenopathie (symmetrisch)', w: 3, crit: true, k: ['bihilaer', 'bihilär', 'hilaer', 'hilär', 'hilus', 'lymphadenopath', 'lymphknoten', 'polyzykl'] },
      { t: 'Perihiläre, mittelfeldbetonte retikulonoduläre Zeichnungsvermehrung', w: 2, k: ['retikulonodul', 'nodul', 'zeichnungsvermehrung', 'perihilaer', 'perihilär', 'mittelfeld', 'parenchym'] },
      { t: 'Kein Erguss', w: 1, neg: true, k: ['erguss', 'erguß'] },
      { t: 'Herz normal groß', w: 1, k: ['herz'] }
    ],
    dx: { t: 'Sarkoidose (Löfgren-Syndrom) mit bihilärer Lymphadenopathie und Lungenparenchymbeteiligung', k: ['sarkoidose', 'boeck', 'löfgren', 'loefgren'] },
    cls: { n: 'Scadding-Stadien', a: 'Stadium II (bihiläre Lymphadenopathie + Parenchymbeteiligung)', k: ['scadding', 'stadium ii', 'stadium 2', 'typ ii'], info: '0: normal; I: bihiläre Lymphadenopathie (BHL) ohne Parenchymbeteiligung; II: BHL + Parenchym; III: nur Parenchym; IV: Lungenfibrose. Löfgren-Syndrom (BHL, Erythema nodosum, Arthritis) mit guter Prognose.' },
    ddx: ['Lymphom (asymmetrisch, mediastinal betont)', 'Tuberkulose (meist einseitig)', 'Lymphknotenmetastasen'],
    befund: 'Keine Voraufnahmen. Beidseits polyzyklisch verbreiterte Hili im Sinne einer symmetrischen bihilären Lymphadenopathie. Perihilär und mittelfeldbetont feinretikulonoduläre Zeichnungsvermehrung beidseits. Keine Konsolidierungen. Kein Erguss. Herz normal groß. Mediastinum nicht verbreitert.',
    beurteilung: 'Bihiläre Lymphadenopathie mit perihilär betonter retikulonodulärer Parenchymzeichnung – im klinischen Kontext (Erythema nodosum, Arthritis) vereinbar mit Sarkoidose im Scadding-Stadium II (Löfgren-Syndrom).\nEmpfehlung: ggf. HRCT und Bronchoskopie mit BAL (CD4/CD8) je nach klinischem Verlauf.',
    phr: ['„Polyzyklisch verbreiterte Hili im Sinne einer bihilären Lymphadenopathie.“', '„Scadding-Stadium II.“'],
    pit: ['Prominente Pulmonalarterien (pulmonale Hypertonie) nicht mit Lymphknoten verwechseln – Lymphknoten sind polyzyklisch, Gefäße verzweigen sich.'],
    rp: 'sarcoidosis bilateral hilar lymphadenopathy', ra: 'sarcoidosis'
  });

  L.push({
    id: 'thx-lage', cat: 'Thorax', mod: 'Röntgen', lvl: 1, ort: 'Klinik', title: 'Lagekontrolle Intensiv: Tubus zu tief',
    klinik: '55-jähriger Patient, Intensivstation nach Reanimation, frisch intubiert, ZVK über V. jugularis interna rechts, Magensonde. Liegendaufnahme ap.',
    frage: 'Lagekontrolle Tubus, ZVK, Magensonde. Pneumothorax?',
    img: {
      reg: 'xthorax', series: ['xr'], views: ['pa'],
      les: [S(0, -1.05, 0, -.4, .02, 'metal', { v: { xr: .78 }, e: .3 }), S(0, -.4, -.1, -.22, .02, 'metal', { v: { xr: .78 }, e: .3 }),
        S(-.28, -1.05, -.14, -.62, .009, 'metal', { v: { xr: .95 }, e: .3 }), S(-.14, -.62, -.08, -.18, .009, 'metal', { v: { xr: .95 }, e: .3 }),
        S(.03, -1.05, .03, .55, .008, 'metal', { v: { xr: .9 }, e: .3 }), S(.03, .55, .3, .72, .008, 'metal', { v: { xr: .9 }, e: .3 }),
        E(.45, -.15, .2, .35, 'soft', { e: .7, op: .55 }),
        E(-.5, -.6, .03, .03, 'metal', { v: { xr: .95 }, e: .3 }), E(.5, -.6, .03, .03, 'metal', { v: { xr: .95 }, e: .3 }), E(.5, .4, .03, .03, 'metal', { v: { xr: .95 }, e: .3 })]
    },
    find: [
      { t: 'Tubusspitze im rechten Hauptbronchus (zu tief)', w: 3, crit: true, k: ['hauptbronchus', 'zu tief', 'einseitig', 'endobronchial', 'zurueckziehen', 'zurückziehen'] },
      { t: 'Empfehlung: Tubus ca. 3–4 cm zurückziehen (Spitze 3–5 cm oberhalb der Carina)', w: 2, k: ['zurueckziehen', 'zurückziehen', 'carina', 'bifurkation', 'cm oberhalb'] },
      { t: 'ZVK-Spitze in der distalen V. cava superior / cavoatrialer Übergang (korrekt)', w: 2, k: ['zvk', 'cava', 'cavoatrial', 'kavoatrial', 'katheter'] },
      { t: 'Magensonde subdiaphragmal im Magen (korrekt)', w: 2, k: ['magensonde', 'subdiaphragmal', 'magen'] },
      { t: 'Kein Pneumothorax', w: 2, neg: true, crit: true, k: ['pneumothorax'] },
      { t: 'Beginnende Minderbelüftung links (Dystelektase)', w: 1, k: ['minderbeluft', 'minderbelüft', 'dystelektase', 'atelektase', 'transparenzminderung'] }
    ],
    dx: { t: 'Fehllage des Endotrachealtubus im rechten Hauptbronchus; ZVK und Magensonde korrekt', k: ['fehllage', 'zu tief', 'hauptbronchus', 'einseitige intubation'] },
    cls: { n: 'Soll-Lagen Fremdmaterial', a: 'ETT: 3–5 cm oberhalb Carina; ZVK: distale VCS/cavoatrialer Übergang; Magensonde: ≥10 cm in den Magen', k: ['carina', 'cavoatrial', 'soll'], info: 'Endotrachealtubus 5 ± 2 cm oberhalb der Carina (Kopf in Neutralstellung; Flexion bewegt die Spitze nach kaudal). ZVK-Spitze: distale V. cava superior/cavoatrialer Übergang (ca. 1–2 Wirbelkörper unterhalb der Carina). Magensonde: Spitze und Seitlöcher mind. 10 cm unterhalb des gastroösophagealen Übergangs. Nach ZVK-Anlage immer Pneumothorax ausschließen.' },
    ddx: [],
    befund: 'Liegendaufnahme ap. Keine Voraufnahmen. Endotrachealtubus mit Spitze im rechten Hauptbronchus, ca. 2 cm unterhalb der Carina. ZVK über die V. jugularis interna rechts mit Spitze in Projektion auf die distale V. cava superior/den cavoatrialen Übergang. Magensonde regelrecht subdiaphragmal mit Spitze im Magen. EKG-Elektroden. Beginnende Minderbelüftung der linken Lunge. Kein Pneumothorax (soweit in Liegendtechnik beurteilbar). Kein größerer Erguss. Herz liegend normal groß.',
    beurteilung: '1. Fehllage des Endotrachealtubus im rechten Hauptbronchus mit beginnender Minderbelüftung links – Empfehlung: Tubus um ca. 4 cm zurückziehen (Ziel: 3–5 cm oberhalb der Carina). Befund unmittelbar telefonisch an Intensivstation übermittelt.\n2. ZVK und Magensonde regelrecht. Kein Pneumothorax.',
    phr: ['„Tubusspitze im rechten Hauptbronchus, ca. 2 cm unterhalb der Carina.“', '„Empfehlung: Tubus um ca. 4 cm zurückziehen.“', 'Jedes Fremdmaterial einzeln: Zugang, Verlauf, Spitze, Bewertung (korrekt/Fehllage).'],
    pit: ['Ohne Benennung jedes Katheters ist der Befund unvollständig.', 'Pneumothorax im Liegen ventral – deep sulcus sign, unscharfer Zwerchfell-/Herzrand.'],
    rp: 'endotracheal tube malposition right main bronchus', ra: 'chest x-ray lines and tubes'
  });
})();
