/* Fälle Abdomen / Becken / Urogenital / Gefäße */
(function () {
  const { E, S, A, R, C } = RTEngine;
  const L = (window.RT_CASES = window.RT_CASES || []);
  const strand = (x, y, rx, ry, z) => E(x, y, rx, ry, 'fat', { v: { ct: -45, ctv: -35 }, z, e: .6, mask: { f: 22, th: .4 } });

  L.push({
    id: 'abd-appendizitis', cat: 'Abdomen', mod: 'CT', lvl: 1, ort: 'Klinik', title: 'Akute Appendizitis', side: 'rechts', measure: true,
    klinik: '29-jähriger Patient, seit 24 h periumbilikaler Schmerz mit Wanderung in den rechten Unterbauch, Fieber 38,4 °C, Leukozyten 15/nl, CRP 85 mg/l. Sonographie wegen Adipositas nicht konklusiv.',
    frage: 'Appendizitis? Komplikationen?',
    img: {
      reg: 'abdomen', series: ['ctv'], n: 26, z0: .5, z1: 1, win: 'weichteil',
      les: [strand(-.45, -.08, .14, .12, [.72, .98]),
        E(-.45, -.08, .032, .032, 'bowel', { v: { ctv: 125 }, z: [.74, .96], flat: true, e: .2 }),
        E(-.45, -.08, .018, .018, 'fluid', { z: [.74, .96], flat: true, e: .3 }),
        E(-.45, -.08, .012, .012, 'bone', { v: { ct: 600, ctv: 600 }, z: [.92, .96], flat: true, e: .3 })]
    },
    find: [
      { t: 'Verdickte Appendix vermiformis (ca. 11 mm, >6 mm)', w: 3, crit: true, k: ['appendix', 'wurmfortsatz', '11 mm', 'verdickt', 'aufgetrieben', 'distendiert'] },
      { t: 'Wandverdickung mit vermehrter KM-Aufnahme', w: 1, k: ['wandverdick', 'enhancement', 'anreicher', 'hyperaem', 'hyperäm', 'kontrastmittelaufnahme'] },
      { t: 'Periappendizitische Fettgewebsimbibierung', w: 2, k: ['imbibier', 'fettgewebs', 'stranding', 'entzuendlich', 'entzündlich', 'umgebungsreaktion'] },
      { t: 'Appendikolith', w: 2, k: ['appendikolith', 'kotstein', 'fecalith', 'koprolith'] },
      { t: 'Keine Perforation / kein Abszess / keine freie Luft', w: 2, neg: true, k: ['perforation', 'abszess', 'freie luft', 'extraluminale luft'] }
    ],
    dx: { t: 'Akute, unkomplizierte Appendizitis mit Appendikolith', k: ['appendizitis', 'appendicitis', 'blinddarmentzuendung', 'blinddarmentzündung'] },
    cls: { n: 'Unkompliziert vs. kompliziert', a: 'Unkomplizierte Appendizitis (keine Perforation, kein Abszess, keine Phlegmone) – Appendikolith als Risikofaktor für Komplikation', k: ['unkompliziert', 'kompliziert'], info: 'Kompliziert: Perforation (Wanddefekt, extraluminale Luft, Appendikolith extraluminal), Abszess, Phlegmone, Peritonitis. Appendikolith erhöht Perforations- und Rezidivrisiko bei konservativer Therapie. Normalwert: Durchmesser ≤6 mm.' },
    ddx: ['Epiploische Appendagitis (fetthaltiger ovaler Herd mit Ring)', 'Ileitis terminalis (M. Crohn, Yersinien)', 'Coecaldivertikulitis', 'Adnexpathologie (Frauen)'],
    befund: 'CT Abdomen/Becken mit KM i.v. (portalvenös), keine Voraufnahmen. Im rechten Unterbauch aufgetriebene Appendix vermiformis mit einem Durchmesser von ca. 11 mm, Wandverdickung und vermehrter Wandkontrastierung. Appendikolith (ca. 5 mm) an der Appendixbasis. Periappendizitische Fettgewebsimbibierung. Keine extraluminale Luft, kein Abszess, keine freie Flüssigkeit. Terminales Ileum und Coecum unauffällig. Übrige Abdominalorgane regelrecht.',
    beurteilung: 'Akute, unkomplizierte Appendizitis mit Appendikolith an der Basis. Kein Hinweis auf Perforation oder Abszess.',
    phr: ['„Aufgetriebene Appendix vermiformis mit einem Durchmesser von 11 mm.“', '„Periappendizitische Fettgewebsimbibierung.“', '„Kein Hinweis auf Perforation oder Abszess“ – entscheidet über OP-Dringlichkeit.'],
    pit: ['Retrozökale oder pelvine Appendix übersehen – vom Coecum aus verfolgen.', 'Spitzenappendizitis: nur distaler Abschnitt entzündet.'],
    rp: 'acute appendicitis appendicolith', ra: 'appendicitis'
  });

  L.push({
    id: 'abd-divertikulitis', cat: 'Abdomen', mod: 'CT', lvl: 2, ort: 'Klinik', title: 'Sigmadivertikulitis mit Abszess', side: 'links', measure: true,
    klinik: '64-jährige Patientin, linksseitige Unterbauchschmerzen seit 4 Tagen, Fieber, CRP 180 mg/l, Druckschmerz und Abwehrspannung im linken Unterbauch.',
    frage: 'Divertikulitis? Komplikationen (Abszess, Perforation)?',
    img: {
      reg: 'becken', series: ['ctv'], n: 24, z0: 0, z1: .6, win: 'weichteil',
      les: [strand(.38, -.05, .22, .16, [.1, .5]),
        E(.36, -.05, .09, .065, 'bowel', { v: { ctv: 95 }, z: [.1, .5], flat: true, e: .2 }),
        E(.36, -.05, .035, .025, 'air', { z: [.1, .5], flat: true, e: .3 }),
        E(.27, -.1, .018, .018, 'air', { z: [.2, .28], flat: true, e: .3 }), E(.44, .02, .016, .016, 'air', { z: [.3, .36], flat: true, e: .3 }),
        E(.55, .05, .075, .065, 'bowel', { v: { ctv: 110 }, z: [.24, .44], e: .2 }),
        E(.55, .05, .055, .045, 'fluid', { v: { ctv: 20 }, z: [.24, .44], e: .2 }),
        E(.55, .02, .015, .012, 'air', { z: [.3, .38], flat: true, e: .3 })]
    },
    find: [
      { t: 'Wandverdicktes Sigma mit Divertikeln', w: 3, crit: true, k: ['sigma', 'divertik', 'wandverdick'] },
      { t: 'Perikolische Fettgewebsimbibierung', w: 2, k: ['imbibier', 'stranding', 'fettgewebs', 'entzuendlich', 'entzündlich', 'umgebungsreaktion', 'phlegmon'] },
      { t: 'Perikolischer Abszess (randständig anreichernd, ca. 2,5 cm, Lufteinschluss)', w: 3, crit: true, k: ['abszess', 'verhalt', 'kollektion', 'einschmelz'] },
      { t: 'Abszessgröße gemessen (>1 cm)', w: 1, k: ['mm', 'cm'] },
      { t: 'Keine freie Luft / keine freie Perforation', w: 2, neg: true, k: ['freie luft', 'freie perforation', 'pneumoperitoneum'] }
    ],
    dx: { t: 'Komplizierte Sigmadivertikulitis mit perikolischem Abszess (Makroabszess)', k: ['divertikulitis'] },
    cls: { n: 'CDD (S3-Leitlinie) / Hinchey', a: 'CDD Typ 2b (Makroabszess >1 cm); modifiziert nach Hinchey Ib', k: ['cdd', 'hinchey', '2b', 'ib'], info: 'Classification of Diverticular Disease: 0 asymptomatische Divertikulose; 1a unkomplizierte Divertikulitis ohne, 1b mit phlegmonöser Umgebungsreaktion; 2a Mikroabszess (≤1 cm), gedeckte Perforation, minimale parakolische Luft; 2b Makroabszess (>1 cm); 2c freie Perforation (2c1 eitrige, 2c2 fäkale Peritonitis); 3 chronisch-rezidivierend (3a SUDD, 3b rezidivierend unkompliziert, 3c kompliziert: Stenose, Fistel); 4 Divertikelblutung. Modifiziert nach Hinchey: Ia Phlegmone, Ib perikolischer Abszess, II pelviner/entfernter Abszess, III eitrige, IV fäkale Peritonitis.' },
    ddx: ['Kolonkarzinom (Schulterbildung, Lymphknoten, Wandverdickung >2 cm ohne Divertikel) – Koloskopie nach Abheilung', 'Epiploische Appendagitis', 'Ischämische Kolitis'],
    befund: 'CT Abdomen/Becken mit KM i.v., keine Voraufnahmen. Ausgeprägte Divertikulose des Colon sigmoideum. Segmentale Wandverdickung des mittleren Sigmas über ca. 10 cm mit ausgeprägter perikolischer Fettgewebsimbibierung. Lateral angrenzend randständig KM-anreichernde Flüssigkeitskollektion von ca. 2,6 x 2,2 cm mit kleinem Lufteinschluss, vereinbar mit perikolischem Abszess. Keine freie intraperitoneale Luft, keine freie Flüssigkeit. Kein Hinweis auf Fistelung zur Harnblase. Kein Aufstau des Darms. Übrige Organe unauffällig.',
    beurteilung: 'Komplizierte Sigmadivertikulitis mit perikolischem Abszess (2,6 cm) – CDD Typ 2b, modifiziert nach Hinchey Ib. Keine freie Perforation.\nEmpfehlung: Prüfung einer CT-gesteuerten Drainage; Koloskopie nach Abklingen der Entzündung (Ausschluss Karzinom).',
    phr: ['„Segmentale Wandverdickung des Sigmas mit perikolischer Fettgewebsimbibierung.“', '„Randständig KM-anreichernde Flüssigkeitskollektion mit Lufteinschluss, vereinbar mit Abszess.“', 'CDD-Typ immer nennen – in Deutschland Leitlinien-Standard.'],
    pit: ['Kolonkarzinom kann eine Divertikulitis imitieren.', 'Kleine extraluminale Luftbläschen (Lungenfenster!) entscheiden zwischen 1b und 2a.'],
    rp: 'sigmoid diverticulitis abscess', ra: 'diverticulitis'
  });

  L.push({
    id: 'abd-pankreatitis', cat: 'Abdomen', mod: 'CT', lvl: 2, ort: 'Klinik', title: 'Akute ödematöse Pankreatitis',
    klinik: '47-jähriger Patient mit Alkoholabusus, gürtelförmige Oberbauchschmerzen seit 5 Tagen, Lipase 2.400 U/l. Persistierendes Fieber und CRP-Anstieg, Frage nach Nekrosen.',
    frage: 'Nekrosen? Flüssigkeitsverhalte? Komplikationen?',
    img: {
      reg: 'abdomen', series: ['ctv'], n: 26, z0: 0, z1: .7, win: 'weichteil',
      les: [strand(.12, .0, .4, .14, [.26, .52]),
        S(-.1, .06, .36, .02, .07, 'pancreas', { v: { ctv: 85 }, z: [.28, .48], flat: true, e: .2, tex: .2 }),
        E(.22, -.08, .16, .05, 'fluid', { v: { ctv: 15 }, z: [.3, .48], e: .2 }),
        E(.48, .12, .06, .1, 'fluid', { v: { ctv: 15 }, z: [.3, .5], e: .3 }),
        C(.4, .38, .35, .25, .35, .25, .33, .25, 'fluid', { z: [0, .14], flat: true, e: .2 })]
    },
    find: [
      { t: 'Ödematös aufgetriebenes Pankreas mit homogener Parenchymperfusion (keine Nekrose)', w: 3, crit: true, k: ['pankreas', 'oedemat', 'ödemat', 'aufgetrieben', 'homogen'] },
      { t: 'Keine Pankreasnekrose', w: 3, neg: true, k: ['nekrose'] },
      { t: 'Peripankreatische Fettgewebsimbibierung', w: 1, k: ['imbibier', 'peripankreat', 'stranding', 'umgebung'] },
      { t: 'Akute peripankreatische Flüssigkeitsansammlung (APFC) in Bursa omentalis und linkem Pararenalraum', w: 2, k: ['apfc', 'fluessigkeit', 'flüssigkeit', 'kollektion', 'bursa', 'pararenal'] },
      { t: 'Pleuraerguss links', w: 1, k: ['pleuraerguss', 'erguss'] },
      { t: 'CTSI angegeben', w: 2, k: ['ctsi', 'balthazar', 'mortele'] }
    ],
    dx: { t: 'Akute interstitiell-ödematöse Pankreatitis mit akuten peripankreatischen Flüssigkeitsansammlungen', k: ['pankreatitis'] },
    cls: { n: 'Revidierte Atlanta-Klassifikation 2012 / modifizierter CTSI', a: 'Interstitiell-ödematöse Pankreatitis mit APFC; mCTSI 6 (Flüssigkeit 4 + Nekrose 0 + extrapankreatisch 2) = mittelschwer', k: ['atlanta', 'ctsi', 'apfc'], info: 'Atlanta 2012: interstitiell-ödematös vs. nekrotisierend. Kollektionen: <4 Wo. APFC (ohne Nekrose) bzw. ANC (mit Nekrose); >4 Wo. Pseudozyste bzw. walled-off necrosis (WON). Modifizierter CTSI (Mortele): Entzündung 0/2/4, Nekrose 0 / ≤30 % 2 / >30 % 4, extrapankreatische Komplikationen 2 → max. 10 (0–2 mild, 4–6 moderat, 8–10 schwer). Bestes CT-Zeitfenster: 72–96 h nach Symptombeginn.' },
    ddx: ['Nekrotisierende Pankreatitis (fehlende Parenchymanreicherung)', 'Pankreaskarzinom mit Begleitpankreatitis', 'Autoimmunpankreatitis (wurstförmig, Halo)'],
    befund: 'CT Abdomen mit KM i.v. (portalvenös), Tag 5 nach Symptombeginn, keine Voraufnahmen. Diffus ödematös aufgetriebenes Pankreas mit homogener Parenchymkontrastierung ohne Nachweis von Nekrosen. Ausgeprägte peripankreatische Fettgewebsimbibierung. Nicht abgekapselte, homogene peripankreatische Flüssigkeitsansammlungen in der Bursa omentalis und im linken vorderen Pararenalraum. Pleuraerguss links. Gallenblase ohne Konkremente, Gallenwege nicht erweitert. Milzvene und Pfortader regelrecht kontrastiert. Keine freie Luft.',
    beurteilung: 'Akute interstitiell-ödematöse Pankreatitis mit akuten peripankreatischen Flüssigkeitsansammlungen (APFC) in Bursa omentalis und linkem Pararenalraum, keine Nekrosen (revidierte Atlanta-Klassifikation). Modifizierter CTSI 6 (moderat). Pleuraerguss links. Keine vaskulären Komplikationen.',
    phr: ['„Homogene Parenchymkontrastierung ohne Nachweis von Nekrosen.“', '„Nicht abgekapselte peripankreatische Flüssigkeitsansammlungen (APFC).“', 'Atlanta-Terminologie exakt verwenden – „Pseudozyste“ erst nach 4 Wochen!'],
    pit: ['Zu frühes CT (<72 h) unterschätzt Nekrosen.', 'Milzvenenthrombose und Pseudoaneurysma (A. lienalis) aktiv suchen.'],
    rp: 'acute interstitial oedematous pancreatitis', ra: 'pancreatitis atlanta'
  });

  const bigLoop = (x, y, r, z) => [E(x, y, r, r * .9, 'bowel', { v: { ctv: 80 }, z, flat: true, e: .1 }), E(x, y, r * .82, r * .72, 'fluid', { z, flat: true, e: .15 }), R(x, y - r * .5, r * 1.3, r * .5, 'air', { z, flat: true, e: .05 })];
  L.push({
    id: 'abd-ileus', cat: 'Abdomen', mod: 'CT', lvl: 2, ort: 'Klinik', title: 'Mechanischer Dünndarmileus (Bride)',
    klinik: '58-jährige Patientin, Z. n. Hysterektomie vor 10 Jahren. Seit 2 Tagen krampfartige Bauchschmerzen, galliges Erbrechen, kein Stuhlgang/Wind. Hochgestellte Darmgeräusche.',
    frage: 'Ileus? Ursache? Strangulation?',
    img: {
      reg: 'abdomen', series: ['ctv'], n: 26, z0: .4, z1: 1, win: 'weichteil', opt: {},
      les: [].concat(bigLoop(-.2, -.3, .13, [.45, 1]), bigLoop(.15, -.3, .13, [.45, 1]), bigLoop(.0, -.05, .12, [.5, .9]), bigLoop(.35, -.1, .11, [.5, 1]),
        [E(-.4, .05, .03, .03, 'bowel', { z: [.85, 1], flat: true, e: .3 }), E(-.62, .0, .07, .07, 'bowel', { z: [.48, 1], flat: true, e: .2 }), E(.66, .12, .05, .05, 'bowel', { z: [.4, 1], flat: true, e: .2 })])
    },
    find: [
      { t: 'Distendierte, flüssigkeitsgefüllte Dünndarmschlingen (>3 cm) mit Spiegeln', w: 3, crit: true, k: ['dilat', 'distend', 'erweitert', 'spiegel', 'aufgeweitet', 'fluessigkeitsgefuellt', 'flüssigkeitsgefüllt', 'dünndarm', 'duenndarm'] },
      { t: 'Kalibersprung (Transitionszone) im rechten Unterbauch', w: 3, crit: true, k: ['kalibersprung', 'transition', 'uebergang', 'übergang', 'zone'] },
      { t: 'Kollabiertes Kolon und terminales Ileum', w: 2, k: ['kollab', 'kolon', 'colon', 'entleert'] },
      { t: 'Keine Strangulationszeichen (normale Wandkontrastierung, kein Mesenterialödem, kein Whirl)', w: 2, k: ['strangulation', 'wandkontrast', 'ischaem', 'ischäm', 'whirl', 'mesenterial', 'closed loop'] },
      { t: 'Keine freie Luft, keine Pneumatosis', w: 1, neg: true, k: ['freie luft', 'pneumatos'] }
    ],
    dx: { t: 'Mechanischer Dünndarmileus mit Kalibersprung im rechten Unterbauch, am ehesten bridenbedingt; keine Strangulationszeichen', k: ['ileus', 'dünndarmileus', 'duenndarmileus', 'obstruktion', 'bride'] },
    cls: { n: 'Schweregrad / Komplikationen', a: 'Hochgradig, einfach (nicht strangulierend); kein Closed-Loop', k: ['closed loop', 'strangulation', 'hochgradig', 'komplett'], info: 'Kriterien: Dünndarm >2,5–3 cm, Kalibersprung, kollabiertes distales Darmsegment, „small bowel feces sign“. Gefahrenzeichen (OP-Indikation): Closed-Loop (U-/C-förmige Schlinge, zwei Kalibersprünge), Whirl-Sign, verminderte oder fehlende Wandkontrastierung, Wandverdickung mit Target-Zeichen, Mesenterialödem, Aszites, Pneumatosis intestinalis, Pfortadergas.' },
    ddx: ['Paralytischer Ileus (Dünn- und Dickdarm gleichmäßig erweitert, kein Kalibersprung)', 'Innere Hernie', 'Tumorobstruktion', 'Gallensteinileus (Pneumobilie, ektoper Stein – Rigler-Trias)'],
    befund: 'CT Abdomen mit KM i.v., keine Voraufnahmen. Mehrere flüssigkeitsgefüllte, auf bis 4 cm distendierte Jejunum- und Ileumschlingen mit Flüssigkeitsspiegeln. Kalibersprung im rechten Unterbauch mit dahinter kollabiertem terminalem Ileum und weitgehend entleertem Kolon. Keine Raumforderung am Kalibersprung, am ehesten bridenbedingt. Regelrechte Wandkontrastierung der distendierten Schlingen. Kein Mesenterialödem, kein Whirl-Zeichen, keine Closed-Loop-Konfiguration. Geringe freie Flüssigkeit zwischen den Schlingen. Keine freie Luft, keine Pneumatosis intestinalis.',
    beurteilung: 'Hochgradiger mechanischer Dünndarmileus mit Kalibersprung im rechten Unterbauch, am ehesten bridenbedingt (Z. n. Hysterektomie). Keine Strangulations- oder Ischämiezeichen, keine Closed-Loop-Konfiguration.',
    phr: ['„Distendierte, flüssigkeitsgefüllte Dünndarmschlingen bis 4 cm mit Spiegeln.“', '„Kalibersprung im rechten Unterbauch mit dahinter kollabiertem terminalem Ileum.“', '„Keine Strangulations- oder Ischämiezeichen“ – das ist die wichtigste Aussage für die Chirurgie.'],
    pit: ['Kalibersprung in koronaren Rekonstruktionen suchen.', 'Verminderte Wandkontrastierung ist subtil – im engen Fenster vergleichen.'],
    rp: 'small bowel obstruction adhesion transition point', ra: 'small bowel obstruction'
  });

  L.push({
    id: 'abd-perforation', cat: 'Abdomen', mod: 'CT', lvl: 2, ort: 'Klinik', title: 'Freie Perforation (Ulcus duodeni)',
    klinik: '53-jähriger Patient, plötzlicher heftigster Oberbauchschmerz vor 4 h, brettharter Bauch. Langjährige NSAR-Einnahme wegen Rückenschmerzen.',
    frage: 'Perforation? Freie Luft?',
    img: {
      reg: 'abdomen', series: ['ctv'], n: 26, z0: 0, z1: .7, win: 'weichteil',
      les: [E(-.18, -.56, .4, .055, 'air', { z: [0, .5], flat: true, e: .15 }),
        E(.18, -.55, .2, .04, 'air', { z: [.1, .45], flat: true, e: .2 }),
        E(-.18, -.05, .015, .015, 'air', { z: [.3, .42], flat: true, e: .3 }), E(-.12, .02, .012, .012, 'air', { z: [.3, .42], flat: true, e: .3 }),
        C(-.34, -.02, .52, .54, -.31, .0, .47, .5, 'fluid', { v: { ctv: 15 }, z: [0, .55], flat: true, e: .15 }),
        E(-.15, -.08, .05, .04, 'bowel', { v: { ctv: 90 }, z: [.32, .44], flat: true, e: .2 })]
    },
    find: [
      { t: 'Freie intraperitoneale Luft (ventral unter der Bauchwand, Pneumoperitoneum)', w: 3, crit: true, k: ['freie luft', 'pneumoperitoneum', 'extraluminale luft', 'freie intraperitoneale luft'] },
      { t: 'Kleine Luftbläschen periduodenal/im Lig. hepatoduodenale', w: 2, k: ['periduoden', 'duoden', 'hepatoduoden', 'luftblaeschen', 'luftbläschen', 'periportal'] },
      { t: 'Wandverdickung Bulbus duodeni (Lokalisation der Perforation)', w: 2, k: ['bulbus', 'duodenum', 'wandverdick', 'ulkus', 'ulcus'] },
      { t: 'Freie Flüssigkeit perihepatisch', w: 2, k: ['freie fluessigkeit', 'freie flüssigkeit', 'aszites', 'perihepat'] },
      { t: 'Lungenfenster/Luftfenster verwendet', w: 1, k: ['lungenfenster', 'luftfenster'] }
    ],
    dx: { t: 'Freie Perforation eines Ulcus duodeni mit Pneumoperitoneum', k: ['perforation', 'perforiert', 'hohlorganperforation'] },
    cls: { n: 'Lokalisationshinweise der Perforation', a: 'Obere GI-Perforation: viel freie Luft, Luft am Lig. falciforme/periportal, Bläschen am Duodenum', k: ['lokalisation', 'oberer', 'obere'], info: 'Hinweise auf den Ort: Menge (Magen/Duodenum: viel Luft; Dünndarm: wenig), Lage konzentrierter Gasbläschen, fokale Wandverdickung/Wanddefekt, Fettgewebsimbibierung. Röntgen: Luftsichel unter dem Zwerchfell (stehend) bzw. Linksseitenlage; Rigler-Zeichen (Darmwand beidseits sichtbar).' },
    ddx: ['Postoperatives Pneumoperitoneum (bis ca. 7 Tage)', 'Pneumatosis intestinalis mit Ruptur', 'Retroperitoneale Luft (Duodenum Pars II–III, Rektum)'],
    befund: 'CT Abdomen mit KM i.v., keine Voraufnahmen. Im Lungenfenster ausgeprägtes Pneumoperitoneum mit freier Luft ventral unter der Bauchwand und perihepatisch. Konzentration kleiner extraluminaler Luftbläschen periduodenal und im Lig. hepatoduodenale. Wandverdickung des Bulbus duodeni mit umgebender Fettgewebsimbibierung, Verdacht auf Wanddefekt der Vorderwand. Freie Flüssigkeit perihepatisch und im Morison-Pouch. Kein Ileus. Übrige Organe regelrecht.',
    beurteilung: 'Pneumoperitoneum bei freier Perforation, Lokalisation am ehesten Bulbus duodeni (perforiertes Ulcus duodeni bei NSAR-Einnahme). Freie Flüssigkeit perihepatisch.\nNotfall – Befund sofort telefonisch an Viszeralchirurgie übermittelt.',
    phr: ['„Im Lungenfenster ausgeprägtes Pneumoperitoneum mit freier Luft ventral unter der Bauchwand.“', '„Konzentration extraluminaler Luftbläschen periduodenal – Perforationsort am ehesten Bulbus duodeni.“', 'Immer Perforationsort vermuten und begründen.'],
    pit: ['Freie Luft nur im Lungenfenster gut sichtbar – immer umschalten.', 'Kleine Luftmengen zwischen Leber und Bauchwand übersehen.'],
    rp: 'pneumoperitoneum perforated duodenal ulcer', ra: 'acute abdomen free air'
  });

  L.push({
    id: 'abd-cholezystitis', cat: 'Abdomen', mod: 'CT', lvl: 1, ort: 'Klinik', title: 'Akute Cholezystitis', measure: true,
    klinik: '56-jährige Patientin, seit 2 Tagen Schmerzen im rechten Oberbauch, Fieber 38,6 °C, positives Murphy-Zeichen. Leukozytose 14/nl.',
    frage: 'Cholezystitis? Komplikationen?',
    img: {
      reg: 'abdomen', series: ['ctv'], n: 24, z0: .15, z1: .75, win: 'weichteil', opt: { noGB: true },
      les: [strand(-.42, -.28, .16, .2, [.33, .6]),
        E(-.42, -.28, .1, .14, 'bowel', { v: { ctv: 110 }, z: [.33, .6], e: .15, a: 30 }),
        E(-.42, -.28, .08, .12, 'fluid', { v: { ctv: 18 }, z: [.33, .6], e: .2, a: 30 }),
        E(-.36, -.18, .022, .022, 'bone', { v: { ct: 450, ctv: 450 }, z: [.38, .46], flat: true, e: .3 }),
        C(-.42, -.28, .13, .17, -.42, -.28, .11, .15, 'fluid', { v: { ctv: 15 }, z: [.4, .55], flat: true, e: .2 })]
    },
    find: [
      { t: 'Distendierte Gallenblase (Hydrops)', w: 2, k: ['distend', 'hydrop', 'vergroessert', 'vergrößert', 'prall'] },
      { t: 'Wandverdickung >3 mm mit vermehrter Wandkontrastierung', w: 3, crit: true, k: ['wandverdick', 'wand', 'mm'] },
      { t: 'Konkrement im Gallenblasenhals/Infundibulum', w: 2, k: ['konkrement', 'stein', 'cholezystolith', 'cholecystolith'] },
      { t: 'Perivesikale Flüssigkeit / Fettgewebsimbibierung', w: 2, k: ['perivesikal', 'pericholezyst', 'imbibier', 'fluessigkeit', 'flüssigkeit', 'umgebung'] },
      { t: 'Gallenwege nicht erweitert / keine Perforation / kein Abszess / keine Gasbildung', w: 1, k: ['gallenwege', 'choledoch', 'perforation', 'abszess', 'emphysemat', 'gas'] }
    ],
    dx: { t: 'Akute kalkulöse Cholezystitis', k: ['cholezystitis', 'cholecystitis'] },
    cls: { n: 'Tokyo Guidelines 2018 (TG18)', a: 'Bildgebendes Kriterium C erfüllt; mit A+B → definitive Diagnose; Schweregrad klinisch (Grad I–III)', k: ['tokyo', 'tg18'], info: 'TG18: A lokale Entzündungszeichen (Murphy, Schmerz/Resistenz RUQ), B systemische Zeichen (Fieber, CRP, Leukozytose), C bildgebende Befunde (Wandverdickung ≥4 mm, vergrößerte Gallenblase, Konkremente, perivesikale Flüssigkeit, sonographisches Murphy-Zeichen). Komplikationen: gangränös (fehlende Wandanreicherung, irreguläre Wand), emphysematös (Gas in Wand/Lumen), Perforation, Abszess.' },
    ddx: ['Wandverdickung bei Hypoalbuminämie/Aszites/Herzinsuffizienz (ohne Distension)', 'Akute Hepatitis', 'Gallenblasenkarzinom (fokal, Lebereinbruch)', 'Adenomyomatose'],
    befund: 'CT Abdomen mit KM i.v. (portalvenös). Distendierte Gallenblase (ca. 11 x 5 cm) mit auf 6 mm verdickter, vermehrt kontrastierter Wand. Verkalktes Konkrement (ca. 9 mm) im Infundibulum. Perivesikale Flüssigkeitssaum und Fettgewebsimbibierung. Keine Gaseinschlüsse in Wand oder Lumen, kein Wanddefekt, kein Abszess. Intra- und extrahepatische Gallenwege nicht erweitert. Pankreas unauffällig.',
    beurteilung: 'Akute kalkulöse Cholezystitis mit Infundibulumkonkrement (bildgebende TG18-Kriterien erfüllt). Kein Hinweis auf Gangrän, Perforation oder Abszess. Keine Cholestase.',
    phr: ['„Distendierte Gallenblase mit auf 6 mm verdickter, vermehrt kontrastierter Wand.“', '„Perivesikaler Flüssigkeitssaum.“', 'Komplikationen (Gangrän, Emphysem, Perforation, Abszess) aktiv ausschließen.'],
    pit: ['CT-Sensitivität für nicht verkalkte Steine nur ~75 % – Sonographie ist Erstlinie.', 'Wandverdickung allein ist unspezifisch (Aszites, Hypalbuminämie).'],
    rp: 'acute calculous cholecystitis CT', ra: 'acute cholecystitis'
  });

  L.push({
    id: 'abd-hcc', cat: 'Abdomen', mod: 'CT', lvl: 3, ort: 'Klinik', title: 'HCC in Leberzirrhose (LI-RADS)', measure: true,
    klinik: '64-jähriger Patient mit Leberzirrhose bei chronischer Hepatitis C (Child A). Im Surveillance-Ultraschall neue 2,5-cm-Läsion im rechten Leberlappen. AFP 180 ng/ml.',
    frage: 'HCC? LI-RADS-Kategorie?',
    img: {
      reg: 'abdomen', series: ['ct', 'cta', 'ctv'], n: 24, z0: 0, z1: .7, win: 'leber',
      les: [E(-.5, .08, .07, .068, 'liver', { v: { ct: 70, cta: 75, ctv: 128 }, z: [.18, .38], e: .2 }),
        E(-.5, .08, .062, .06, 'liver', { v: { ct: 46, cta: 135, ctv: 82 }, z: [.18, .38], e: .2, tex: .2 }),
        C(-.34, -.02, .5, .53, -.3, .0, .46, .5, 'fluid', { z: [0, .6], flat: true, e: .15 }),
        E(.58, .15, .2, .3, 'spleen', { z: [0, .6], e: .06, a: -30 })]
    },
    find: [
      { t: 'Arterielle Hyperenhancement (APHE, nicht randständig)', w: 3, crit: true, k: ['aphe', 'arteriell', 'hypervaskul', 'hyperenhancement', 'arterielle phase', 'arteriellen phase', 'wash-in', 'washin'] },
      { t: 'Wash-out in der portalvenösen Phase', w: 3, crit: true, k: ['washout', 'wash-out', 'auswasch'] },
      { t: 'Anreichernde Kapsel', w: 2, k: ['kapsel', 'capsule', 'pseudokapsel'] },
      { t: 'Größe ca. 25 mm, Segment VI/VII', w: 2, k: ['mm', 'cm', 'segment'] },
      { t: 'Zirrhosezeichen, Splenomegalie, Aszites', w: 1, k: ['zirrhos', 'splenomegal', 'aszites', 'portale hypertension'] },
      { t: 'Pfortader frei / kein Tumorthrombus', w: 1, k: ['pfortader', 'tumorthromb', 'portal'] }
    ],
    dx: { t: 'Hepatozelluläres Karzinom (LR-5) im Segment VI in Leberzirrhose', k: ['hcc', 'hepatozellul', 'leberzellkarzinom'] },
    cls: { n: 'LI-RADS v2018 (CT/MRT)', a: 'LR-5 (≥20 mm, APHE + Wash-out + Kapsel)', k: ['li-rads', 'lirads', 'lr-5', 'lr 5', 'lr5'], info: 'Nur bei Risikopatienten (Zirrhose, chronische HBV). Hauptkriterien: nicht randständiges APHE, nicht randständiges Wash-out, anreichernde Kapsel, Schwellenwachstum (≥50 % in ≤6 Mo.), Größe. LR-5: ≥20 mm mit APHE + ≥1 weiteres Kriterium; 10–19 mm mit APHE + Wash-out oder Schwellenwachstum. LR-5 erlaubt die Diagnose HCC ohne Biopsie. LR-M: wahrscheinlich maligne, nicht HCC-spezifisch (z. B. randständiges APHE, targetoid). LR-TIV: Tumor in Vene.' },
    ddx: ['Hypervaskulärer Pseudoläsion/arterioportaler Shunt (kein Wash-out, keilförmig)', 'Intrahepatisches cholangiozelluläres Karzinom (LR-M, progrediente Anreicherung)', 'Regeneratknoten/dysplastischer Knoten'],
    befund: 'Dreiphasen-CT der Leber (nativ, arteriell, portalvenös). Vergleich: Sonographie vom ... Zirrhotisch umgebaute Leber mit nodulärer Oberfläche und Hypertrophie des Lobus caudatus. Im Segment VI rundliche Läsion von 25 mm mit nicht randständigem arteriellem Hyperenhancement, Wash-out in der portalvenösen Phase und anreichernder Kapsel. Pfortader, Lebervenen frei, kein Tumorthrombus. Splenomegalie (14 cm). Geringer Aszites perihepatisch. Keine weiteren suspekten Leberläsionen. Keine Lymphadenopathie.',
    beurteilung: '1. 25 mm messende Läsion im Segment VI mit APHE, Wash-out und Kapsel – LI-RADS 5 (definitives HCC).\n2. Leberzirrhose mit Zeichen der portalen Hypertension (Splenomegalie, Aszites). Kein Gefäßeinbruch.\nEmpfehlung: Vorstellung im interdisziplinären Lebertumorboard (BCLC-Staging).',
    phr: ['„Nicht randständiges arterielles Hyperenhancement mit Wash-out in der portalvenösen Phase und anreichernder Kapsel.“', '„LI-RADS 5.“', 'Segmentlokalisation nach Couinaud angeben.'],
    pit: ['Wash-out nur relativ zum umgebenden Leberparenchym beurteilen.', 'Ohne Risikoprofil (keine Zirrhose) ist LI-RADS nicht anwendbar.'],
    rp: 'hepatocellular carcinoma LI-RADS 5', ra: 'LI-RADS liver'
  });

  L.push({
    id: 'abd-lebermets', cat: 'Abdomen', mod: 'CT', lvl: 1, ort: 'Beides', title: 'Lebermetastasen (kolorektales Karzinom)', measure: true,
    klinik: '69-jähriger Patient, Erstdiagnose Rektumkarzinom (Koloskopie letzte Woche). Staging.',
    frage: 'Fernmetastasen?',
    img: {
      reg: 'abdomen', series: ['ctv'], n: 24, z0: 0, z1: .7, win: 'leber',
      les: [E(-.45, .05, .075, .07, 'liver', { v: { ctv: 118 }, z: [.1, .32], e: .2 }), E(-.45, .05, .065, .06, 'liver', { v: { ctv: 55 }, z: [.1, .32], e: .25 }),
        E(-.2, -.25, .045, .045, 'liver', { v: { ctv: 115 }, z: [.28, .42], e: .2 }), E(-.2, -.25, .037, .037, 'liver', { v: { ctv: 58 }, z: [.28, .42], e: .25 }),
        E(-.55, -.25, .03, .03, 'liver', { v: { ctv: 60 }, z: [.4, .5], e: .25 }),
        E(.05, -.2, .03, .028, 'liver', { v: { ctv: 60 }, z: [.12, .2], e: .25 })]
    },
    find: [
      { t: 'Multiple hypodense Leberläsionen (4) in beiden Leberlappen', w: 3, crit: true, k: ['multipl', 'mehrere', 'hypodens', 'leberlaesion', 'leberläsion', 'herde', 'rundherde'] },
      { t: 'Randständiges KM-Enhancement (Target/Halo)', w: 2, k: ['randstaendig', 'randständig', 'ring', 'target', 'halo', 'rim'] },
      { t: 'Größe der größten Läsion (ca. 28 mm) und Segmentlokalisation', w: 2, k: ['segment', 'mm', 'cm'] },
      { t: 'Bilobärer Befall benannt', w: 1, k: ['bilobaer', 'bilobär', 'beide leberlappen', 'beiden leberlappen', 'links', 'rechts'] },
      { t: 'Pfortader/Lebervenen frei, keine Lymphadenopathie, kein Aszites', w: 1, k: ['pfortader', 'lebervene', 'lymph', 'aszites'] }
    ],
    dx: { t: 'Multiple bilobäre Lebermetastasen des Rektumkarzinoms', k: ['metasta', 'filia'] },
    cls: { n: 'TNM / Resektabilität', a: 'M1a (nur Leber); Anzahl, Segmente und Bezug zu Gefäßen für Resektabilität angeben', k: ['m1', 'tnm', 'resektab'], info: 'Kolorektal TNM: M1a = ein Organ ohne Peritoneum, M1b = mehrere Organe, M1c = Peritoneum. Für die Leberchirurgie relevant: Anzahl, Segmentverteilung, Gefäßbezug (Lebervenen, Pfortaderäste), Größe der verbleibenden Leber. MRT mit leberspezifischem KM (Gd-EOB) + DWI ist sensitiver für kleine Läsionen.' },
    ddx: ['Leberzysten (wasseräquivalent, keine Anreicherung, scharf begrenzt)', 'Hämangiome (peripher-noduläres Enhancement)', 'Abszesse (Klinik, Septen, Gas)'],
    befund: 'CT Thorax/Abdomen mit KM i.v. (portalvenös), Staging. Leber normal groß mit insgesamt vier hypodensen, randständig KM-anreichernden Läsionen: Segment VI 28 mm, Segment VIII 18 mm, Segment V 12 mm, Segment III 11 mm. Pfortader und Lebervenen frei, kein Gefäßeinbruch. Kein Aszites. Keine retroperitoneale Lymphadenopathie. Primärtumor im Rektum (siehe Becken-MRT).',
    beurteilung: 'Multiple (n = 4) bilobäre Lebermetastasen des bekannten Rektumkarzinoms (größte im Segment VI, 28 mm), M1a.\nEmpfehlung: MRT der Leber mit leberspezifischem Kontrastmittel und Diffusion zur Resektabilitätsplanung; Vorstellung im Tumorboard.',
    phr: ['„Insgesamt vier hypodense, randständig KM-anreichernde Läsionen.“', 'Läsionen nach Couinaud-Segmenten auflisten.'],
    pit: ['Kleine Metastasen <1 cm im CT als „zu klein zur Charakterisierung“ benennen, nicht ignorieren.', 'Steatose kann Metastasen kaschieren.'],
    rp: 'colorectal liver metastases', ra: 'liver masses'
  });

  L.push({
    id: 'abd-haemangiom', cat: 'Abdomen', mod: 'CT', lvl: 2, ort: 'Praxis', title: 'Leberhämangiom (Zufallsbefund)', measure: true,
    klinik: '42-jährige Patientin, sonographischer Zufallsbefund einer echoreichen Leberläsion von 4 cm. Keine Tumoranamnese, Leberwerte normal.',
    frage: 'Dignität der Leberläsion?',
    img: {
      reg: 'abdomen', series: ['ct', 'cta', 'ctv'], n: 24, z0: 0, z1: .7, win: 'leber',
      les: [E(-.38, -.15, .1, .095, 'liver', { v: { ct: 40, cta: 45, ctv: 95 }, z: [.15, .45], e: .2 }),
        E(-.46, -.18, .022, .02, 'blood', { v: { ct: 40, cta: 260, ctv: 160 }, z: [.2, .4], e: .3 }), E(-.3, -.08, .02, .02, 'blood', { v: { ct: 40, cta: 260, ctv: 160 }, z: [.22, .4], e: .3 }),
        E(-.36, -.24, .018, .018, 'blood', { v: { ct: 40, cta: 260, ctv: 160 }, z: [.2, .36], e: .3 }), E(-.3, -.2, .02, .02, 'blood', { v: { ct: 40, cta: 260, ctv: 160 }, z: [.24, .4], e: .3 })]
    },
    find: [
      { t: 'Nativ hypodense, scharf begrenzte Läsion (isodens zum Blutpool)', w: 1, k: ['hypodens', 'scharf', 'blutpool', 'isodens'] },
      { t: 'Arteriell peripher-noduläres, diskontinuierliches Enhancement', w: 3, crit: true, k: ['peripher', 'nodul', 'diskontinuier', 'irisblende', 'schollig'] },
      { t: 'Zentripetale Auffüllung in der portalvenösen Phase', w: 3, k: ['zentripetal', 'auffuell', 'auffüll', 'irisblende', 'fill-in', 'fill in'] },
      { t: 'Größe ca. 4 cm, Segment IVa/VIII', w: 1, k: ['mm', 'cm', 'segment'] }
    ],
    dx: { t: 'Typisches kavernöses Leberhämangiom', k: ['haemangiom', 'hämangiom', 'hemangiom'] },
    cls: { n: 'Enhancement-Muster fokaler Leberläsionen', a: 'Peripher-nodulär, diskontinuierlich, zentripetale Auffüllung = Hämangiom; keine Kontrolle nötig', k: ['irisblende', 'zentripetal', 'keine kontrolle', 'keine weitere'], info: 'Hämangiom: Enhancement folgt dem Blutpool (Aorta) in allen Phasen, peripher-nodulär → zentripetal; MRT T2 sehr hell („Glühbirne“). FNH: homogen arteriell, zentrale Narbe, isodens portalvenös; Adenom: arteriell, Fett/Blutung; Metastase: randständig, kontinuierlicher Ring, Wash-out. Flash-filling-Hämangiome (<2 cm) können sofort homogen anreichern.' },
    ddx: ['Hypervaskuläre Metastase (kontinuierlicher Ring, Wash-out)', 'FNH (homogen, zentrale Narbe)', 'Hepatozelluläres Adenom'],
    befund: 'Dreiphasen-CT der Leber. Im Segment VIII/IVa scharf begrenzte, nativ hypodense Läsion von ca. 4,0 x 3,8 cm. Arteriell peripher-noduläres, diskontinuierliches Enhancement mit Dichte entsprechend dem Blutpool, in der portalvenösen Phase zentripetale Auffüllung. Keine weiteren Leberläsionen. Übrige Leber regelrecht, keine Zirrhosezeichen.',
    beurteilung: 'Typisches kavernöses Hämangiom im Segment VIII/IVa (4 cm). Benigner Befund, keine weitere Abklärung oder Verlaufskontrolle erforderlich.',
    phr: ['„Peripher-noduläres, diskontinuierliches Enhancement mit zentripetaler Auffüllung (Irisblendenphänomen).“', '„Dichte in allen Phasen entsprechend dem Blutpool.“', 'Benigne Diagnose klar formulieren – unnötige Kontrollen vermeiden.'],
    pit: ['Kontinuierlicher Ringsaum = eher Metastase, nicht Hämangiom.', 'Bei Tumorpatienten im Zweifel MRT (T2, DWI).'],
    rp: 'hepatic haemangioma', ra: 'liver masses'
  });

  L.push({
    id: 'abd-bosniak', cat: 'Abdomen', mod: 'CT', lvl: 3, ort: 'Beides', title: 'Komplexe Nierenzyste rechts (Bosniak)', side: 'rechts', measure: true,
    klinik: '61-jähriger Patient, im Ultraschall zystische Läsion der rechten Niere mit Septen. Keine Beschwerden, Nierenfunktion normal.',
    frage: 'Charakterisierung der zystischen Nierenläsion (Bosniak)?',
    img: {
      reg: 'abdomen', series: ['ct', 'ctv'], n: 24, z0: .2, z1: .9, win: 'weichteil',
      les: [E(.46, .36, .09, .085, 'kidney', { v: { ct: 38, ctv: 120 }, z: [.4, .6], e: .1 }),
        E(.46, .36, .08, .075, 'fluid', { v: { ct: 12, ctv: 14 }, z: [.4, .6], e: .1 }),
        S(.4, .3, .52, .42, .012, 'soft', { v: { ct: 38, ctv: 115 }, z: [.42, .58], flat: true, e: .3 }),
        S(.39, .41, .5, .3, .006, 'soft', { v: { ct: 35, ctv: 95 }, z: [.45, .55], flat: true, e: .3 })]
    },
    find: [
      { t: 'Zystische Läsion der rechten Niere (ca. 35 mm)', w: 2, crit: true, k: ['zyst', 'zystisch'] },
      { t: 'Verdicktes (≥4 mm) KM-anreicherndes Septum', w: 3, k: ['septum', 'septen', 'septier', '4 mm', 'verdickt'] },
      { t: 'Messbares Enhancement (>20 HE Dichteanstieg)', w: 2, k: ['enhancement', 'anreicher', 'he', 'hu', 'dichteanstieg', 'kontrastmittelaufnahme'] },
      { t: 'Kein solider Knoten (≥4 mm, konvex) abgrenzbar', w: 1, neg: true, k: ['knoten', 'nodul', 'solider anteil', 'solide anteile'] },
      { t: 'Vena renalis frei / keine Lymphknoten', w: 1, k: ['vena renalis', 'nierenvene', 'lymph'] }
    ],
    dx: { t: 'Komplexe zystische Nierenläsion rechts, Bosniak III', k: ['bosniak', 'komplexe zyste', 'zystische raumforderung', 'zystische laesion', 'zystische läsion'] },
    cls: { n: 'Bosniak-Klassifikation 2019', a: 'Bosniak III (≥1 anreicherndes dickes Septum ≥4 mm) – Malignitätsrisiko ca. 50 %', k: ['bosniak iii', 'bosniak 3', 'iii'], info: 'Bosniak 2019 (CT/MRT): I glatt, dünnwandig (≤2 mm), wasseräquivalent, keine Septen; II u. a. wenige (1–3) dünne Septen, homogen hyperdens ≥70 HE nativ, nicht anreichernd; IIF glatte minimal verdickte (3 mm) anreichernde Wand/Septen oder viele (≥4) dünne Septen; III ≥1 anreichernde dicke (≥4 mm) Wand/Septum oder irreguläre ≤3 mm Protrusion; IV anreichernder Knoten ≥4 mm (stumpfwinklig) oder jeder Größe mit spitzem Winkel. Enhancement: Dichteanstieg ≥20 HE.' },
    ddx: ['Zystisches Nierenzellkarzinom', 'Multilokuläres zystisches Nephrom', 'Komplizierte (eingeblutete/infizierte) Zyste'],
    befund: 'CT der Nieren nativ und nephrographisch. Am Unterpol der rechten Niere zystische Läsion von 35 mm mit nativ wasseräquivalentem Inhalt (12 HE). Ein ca. 4–5 mm verdicktes Septum mit messbarem Enhancement (nativ 38 HE, nach KM 115 HE) sowie ein weiteres dünnes Septum. Kein abgrenzbarer solider Knoten. Glatte Außenkontur, keine Infiltration des Sinus renalis. Vena renalis frei, keine Lymphadenopathie. Rechte Niere unauffällig.',
    beurteilung: 'Komplexe zystische Läsion der rechten Niere (35 mm) mit verdicktem, KM-anreicherndem Septum – Bosniak III (Malignitätsrisiko ca. 50 %).\nEmpfehlung: urologische Vorstellung (Teilresektion vs. aktive Überwachung).',
    phr: ['„Septum von 4–5 mm Dicke mit messbarem Enhancement (Dichteanstieg >20 HE).“', '„Bosniak III gemäß Bosniak-Klassifikation 2019.“', 'Dichtewerte nativ und nach KM explizit angeben.'],
    pit: ['Ohne Nativphase kein Enhancement messbar – Protokoll prüfen.', 'Pseudoenhancement kleiner Zysten (<1,5 cm) durch Aufhärtung.'],
    rp: 'bosniak III renal cyst', ra: 'bosniak classification 2019'
  });

  L.push({
    id: 'abd-ncc', cat: 'Abdomen', mod: 'CT', lvl: 2, ort: 'Beides', title: 'Nierenzellkarzinom rechts', side: 'rechts', measure: true,
    klinik: '63-jährige Patientin, schmerzlose Makrohämaturie seit 2 Wochen. Raucherin.',
    frage: 'Tumor des oberen Harntrakts? Staging?',
    img: {
      reg: 'abdomen', series: ['ct', 'ctv'], n: 24, z0: .2, z1: .9, win: 'weichteil',
      les: [E(-.45, .38, .14, .13, 'kidney', { v: { ct: 36, ctv: 135 }, z: [.4, .7], e: .15, tex: .6 }),
        E(-.47, .4, .05, .045, 'fluid', { v: { ct: 20, ctv: 25 }, z: [.48, .6], e: .4 })]
    },
    find: [
      { t: 'Solide, heterogen KM-anreichernde Raumforderung rechte Niere (Mittelgeschoss/Unterpol)', w: 3, crit: true, k: ['raumforderung', 'solide', 'tumor', 'masse'] },
      { t: 'Zentrale Nekrose, heterogenes Enhancement', w: 1, k: ['nekros', 'heterogen', 'inhomogen'] },
      { t: 'Größe ca. 55 mm', w: 2, k: ['mm', 'cm'] },
      { t: 'Kein Tumorzapfen in V. renalis / V. cava', w: 2, k: ['vena renalis', 'nierenvene', 'v. renalis', 'cava', 'tumorthromb', 'tumorzapfen'] },
      { t: 'Perirenales Fett / Nebenniere / Lymphknoten beurteilt', w: 1, k: ['perirenal', 'nebenniere', 'lymph', 'gerota'] }
    ],
    dx: { t: 'Nierenzellkarzinom rechts (am ehesten klarzellig), cT1b N0', k: ['nierenzellkarzinom', 'ncc', 'rcc', 'hypernephrom', 'nierenkarzinom'] },
    cls: { n: 'TNM Niere (8. Aufl.)', a: 'cT1b (>4–7 cm, auf Niere begrenzt), cN0', k: ['t1b', 'ct1b', 'tnm'], info: 'T1a ≤4 cm, T1b >4–7 cm, T2a >7–10 cm, T2b >10 cm (auf Niere begrenzt); T3a V. renalis/Segmentvenen, perirenales oder Sinusfett; T3b V. cava unterhalb Zwerchfell; T3c oberhalb Zwerchfell/Wand der V. cava; T4 jenseits der Gerota-Faszie/ipsilaterale Nebenniere. Klarzellig: kräftig arteriell, heterogen; papillär: hypovaskulär, homogen.' },
    ddx: ['Onkozytom (zentrale Narbe, nicht sicher abgrenzbar)', 'Fettarmes Angiomyolipom', 'Urothelkarzinom des Nierenbeckens (zentral, infiltrativ)'],
    befund: 'CT Abdomen nativ und nephrographisch. Im Mittelgeschoss/Unterpol der rechten Niere exophytisch wachsende, solide Raumforderung von 55 x 50 x 52 mm mit kräftigem heterogenem Enhancement (nativ 36 HE, nach KM bis 135 HE) und zentraler nicht anreichernder Nekrose. Keine Fettanteile. Perirenales Fett und Sinus renalis frei. Vena renalis und V. cava inferior ohne Tumorzapfen. Rechte Nebenniere unauffällig. Keine retroperitoneale Lymphadenopathie. Linke Niere unauffällig.',
    beurteilung: 'Solide, heterogen KM-anreichernde Raumforderung der rechten Niere (55 mm), hochverdächtig auf ein Nierenzellkarzinom (am ehesten klarzellig), cT1b cN0. Kein Venenbefall.\nEmpfehlung: CT-Thorax zum Staging, urologische Vorstellung (nierenerhaltende Resektion prüfen).',
    phr: ['„Exophytisch wachsende, solide Raumforderung mit kräftigem heterogenem Enhancement.“', '„Vena renalis und V. cava inferior ohne Tumorzapfen.“', 'R.E.N.A.L.-Score für nierenerhaltende OP-Planung (Radius, exophytisch, Nähe zum Sinus, anterior/posterior, Lage zu Polen).'],
    pit: ['Fettnachweis (−10 HE) → Angiomyolipom, kein NCC.', 'Kleine NCC im portalvenösen Scan isodens zur Rinde → nephrographische Phase nutzen.'],
    rp: 'clear cell renal cell carcinoma', ra: 'renal cell carcinoma'
  });

  L.push({
    id: 'abd-urolith', cat: 'Abdomen', mod: 'CT', lvl: 1, ort: 'Beides', title: 'Prävesikaler Harnleiterstein links mit Harnstau', side: 'links', measure: true,
    klinik: '38-jähriger Patient, kolikartige Flankenschmerzen links mit Ausstrahlung in die Leiste seit 6 h, Mikrohämaturie. Low-dose-CT ohne KM.',
    frage: 'Urolithiasis? Steingröße und Lage? Harnstau?',
    img: {
      reg: 'abdomen', series: ['ct'], n: 26, z0: .25, z1: 1, win: 'weichteil',
      les: [E(.33, .3, .05, .07, 'fluid', { z: [.45, .62], e: .2, a: -25 }),
        E(.27, .34, .02, .02, 'fluid', { z: [.6, .86], flat: true, e: .3 }),
        strand(.4, .32, .17, .2, [.42, .7]),
        E(.25, .35, .016, .015, 'bone', { v: { ct: 950 }, z: [.86, .9], flat: true, e: .3 })]
    },
    find: [
      { t: 'Konkrement im distalen (prävesikalen) Harnleiter links (ca. 6 mm)', w: 3, crit: true, k: ['konkrement', 'stein', 'ureterolith', 'urolith', 'harnleiterstein'] },
      { t: 'Steingröße in mm', w: 2, k: ['mm'] },
      { t: 'Harnstau links (erweitertes Nierenbecken/-kelche, Ureter proximal erweitert)', w: 3, crit: true, k: ['harnstau', 'hydronephros', 'ektasie', 'dilatat', 'erweitert', 'aufstau'] },
      { t: 'Perirenale Fettgewebsimbibierung', w: 1, k: ['perirenal', 'imbibier', 'stranding'] },
      { t: 'Keine Fornixruptur / kein Urinom', w: 1, neg: true, k: ['fornix', 'urinom'] },
      { t: 'Dichte (HE) / weitere Konkremente', w: 1, k: ['he', 'hu', 'dichte', 'weitere'] }
    ],
    dx: { t: 'Obstruktive Ureterolithiasis links (prävesikaler Harnleiter) mit Harnstau', k: ['urolithiasis', 'ureterolithiasis', 'harnleiterstein', 'nephrolithiasis', 'steinleiden'] },
    cls: { n: 'Harnstau-Grad / Spontanabgang', a: 'Harnstau Grad II; 6 mm: Spontanabgangswahrscheinlichkeit mäßig (≤5 mm hoch)', k: ['grad', 'spontanabgang', 'abgang'], info: 'Harnstau (sonographisch, DEGUM): I Nierenbecken erweitert; II + Kelche erweitert, Papillen erhalten; III + Papillen abgeflacht; IV + Parenchymverschmälerung. Spontanabgang: ≤5 mm ca. 70–90 %, 5–10 mm deutlich geringer; distale Steine gehen leichter ab. Lage: Nierenbecken, pyeloureteraler Übergang, proximal/mittel/distal (prävesikal), Ostium.' },
    ddx: ['Phlebolith (zentral hell mit Ring, „comet tail“, außerhalb des Ureters)', 'Pyelonephritis', 'Gefäßverkalkung'],
    befund: 'Low-dose-CT Abdomen/Becken nativ. Im proximalen linken Harnleiter auf Höhe LWK 3 Konkrement von 6 x 5 mm (ca. 950 HE). Proximal davon Ektasie des Harnleiters sowie Erweiterung des Nierenbeckenkelchsystems links (Harnstau Grad II). Perirenale Fettgewebsimbibierung links. Keine Fornixruptur, kein Urinom. Rechte Niere ohne Konkremente oder Harnstau. Harnblase unauffällig. Appendix regelrecht.',
    beurteilung: 'Obstruktive Ureterolithiasis links: 6 mm Konkrement im prävesikalen Harnleiter mit Harnstau Grad II. Keine Fornixruptur.',
    phr: ['„Konkrement von 6 x 5 mm im distalen, prävesikalen linken Harnleiter.“', '„Harnstau Grad II links.“', 'Größe (in 2 Ebenen), Lage, Dichte, Harnstau, weitere Konkremente immer angeben.'],
    pit: ['Phlebolithen im Becken mit distalen Uretersteinen verwechseln – Ureter kontinuierlich verfolgen („soft tissue rim sign“).', 'Bei Fieber + Harnstau → Notfall (infizierte Harnstauungsniere).'],
    rp: 'ureteric calculus hydronephrosis', ra: 'urinary tract stone'
  });

  L.push({
    id: 'abd-raaa', cat: 'Abdomen', mod: 'CT', lvl: 2, ort: 'Klinik', title: 'Rupturiertes Bauchaortenaneurysma', measure: true,
    klinik: '76-jähriger Patient, akuter Rücken- und Flankenschmerz links, Kollapsneigung, RR 90/60 mmHg, pulsierender Tumor im Mittelbauch.',
    frage: 'Rupturiertes Aortenaneurysma?',
    img: {
      reg: 'abdomen', series: ['ctv'], n: 26, z0: .4, z1: 1, win: 'weichteil',
      les: [E(.4, .28, .3, .22, 'blood', { v: { ct: 62, ctv: 64 }, z: [.5, .95], e: .4, tex: .3 }),
        E(.08, .2, .19, .18, 'blood', { v: { ctv: 48, ct: 45 }, z: [.5, .92], e: .1 }),
        E(.1, .17, .1, .09, 'blood', { z: [.5, .92], e: .1 }),
        A(.08, .2, .175, .02, 120, 200, 'blood', { v: { ctv: 75 }, z: [.55, .85], flat: true, e: .4 })]
    },
    find: [
      { t: 'Infrarenales Bauchaortenaneurysma, Durchmesser ca. 7,5 cm', w: 3, crit: true, k: ['aneurysma', 'baa', 'aaa', 'ektasie', 'durchmesser', 'cm'] },
      { t: 'Ausgedehntes retroperitoneales Hämatom links', w: 3, crit: true, k: ['haematom', 'hämatom', 'retroperitoneal', 'einblutung'] },
      { t: 'Rupturzeichen (Crescent sign / Diskontinuität des Thrombus)', w: 1, k: ['crescent', 'sichel', 'ruptur', 'diskontinu'] },
      { t: 'Wandständiger Thrombus', w: 1, k: ['thrombus', 'thrombotisch', 'wandstaendig', 'wandständig'] },
      { t: 'Bezug zu Nierenarterien (Hals) beschrieben', w: 1, k: ['nierenarterie', 'hals', 'infrarenal', 'abgang'] },
      { t: 'Aktive Blutung (KM-Extravasat) beurteilt', w: 1, any: true, k: ['extravasat', 'aktive blutung'] }
    ],
    dx: { t: 'Rupturiertes infrarenales Bauchaortenaneurysma mit retroperitonealem Hämatom', k: ['ruptur', 'rupturiert', 'raaa', 'gedeckte'] },
    cls: { n: 'Aneurysma-Schwellenwerte (ESVS 2024)', a: 'BAA ≥3 cm; elektive Therapie ab 5,5 cm (Männer) / 5,0 cm (Frauen); Ruptur = Notfall', k: ['esvs', '5,5', 'schwellen', 'rupturiert', 'ruptur'], info: 'BAA: Durchmesser ≥3 cm (äußerer Wand-zu-Wand-Durchmesser senkrecht zur Mittellinie). Rupturzeichen: retroperitoneales Hämatom, aktive KM-Extravasation, „hyperattenuating crescent sign“ (frische Blutung im Thrombus), „draped aorta sign“, Diskontinuität der Wandverkalkung. Für EVAR-Planung: Halslänge (≥10–15 mm), Halswinkel, Beckenachsen.' },
    ddx: ['Inflammatorisches Aneurysma (periaortale Fibrose)', 'Retroperitoneale Blutung unter Antikoagulation', 'Aortendissektion'],
    befund: 'CT-Angiographie Abdomen/Becken. Infrarenales Bauchaortenaneurysma mit einem maximalen Außendurchmesser von 7,5 cm, ausgedehntem exzentrischem wandständigem Thrombus und hyperdenser Sichel im Thrombus links lateral („crescent sign“). Ausgedehntes retroperitoneales Hämatom links paraaortal mit Ausdehnung in den linken Psoas- und Pararenalraum. Kein aktives KM-Extravasat in der arteriellen Phase. Aneurysmahals 18 mm unterhalb der Nierenarterien, Länge ca. 20 mm. Beckenarterien nicht aneurysmatisch.',
    beurteilung: 'Rupturiertes infrarenales Bauchaortenaneurysma (7,5 cm) mit ausgedehntem retroperitonealem Hämatom links – vitale Bedrohung.\nBefund sofort telefonisch an Gefäßchirurgie übermittelt. Morphologie grundsätzlich EVAR-geeignet (Halslänge ca. 20 mm).',
    phr: ['„Infrarenales Bauchaortenaneurysma mit maximalem Außendurchmesser von 7,5 cm.“', '„Ausgedehntes retroperitoneales Hämatom – Ruptur.“', 'EVAR-relevante Maße (Hals, Beckenachsen) kurz mitliefern.'],
    pit: ['Durchmesser schräg gemessen überschätzt – senkrecht zur Mittellinie messen.', 'Bei instabilem Patienten keine Zeit mit vollständigem Befund verlieren: erst telefonieren.'],
    rp: 'ruptured abdominal aortic aneurysm', ra: 'abdominal aortic aneurysm'
  });

  L.push({
    id: 'abd-mesenterial', cat: 'Abdomen', mod: 'CT', lvl: 3, ort: 'Klinik', title: 'Akute Mesenterialischämie (AMS-Embolie)',
    klinik: '81-jährige Patientin mit Vorhofflimmern, plötzlich heftige Bauchschmerzen seit 6 h, „Schmerz stärker als Befund“. Laktat 6,2 mmol/l.',
    frage: 'Mesenterialischämie?',
    img: {
      reg: 'abdomen', series: ['cta', 'ctv'], n: 26, z0: .1, z1: 1, win: 'weichteil',
      les: [E(.06, .08, .022, .022, 'blood', { v: { cta: 40, ctv: 40 }, z: [.5, .7], flat: true, e: .2 }),
        E(-.1, -.3, .07, .06, 'bowel', { v: { ctv: 40, cta: 38 }, z: [.5, .95], flat: true, e: .2 }), E(-.1, -.3, .07, .06, 'air', { z: [.5, .95], flat: true, e: .1, mask: { f: 1, th: -1, inner: .82 } }),
        E(.12, -.22, .07, .06, 'bowel', { v: { ctv: 40, cta: 38 }, z: [.5, .95], flat: true, e: .2 }), E(.12, -.22, .07, .06, 'air', { z: [.5, .95], flat: true, e: .1, mask: { f: 1, th: -1, inner: .82 } }),
        E(-.5, -.2, .015, .015, 'air', { z: [.12, .3], flat: true, e: .4 }), E(-.6, -.05, .012, .012, 'air', { z: [.12, .3], flat: true, e: .4 }), E(-.42, -.38, .013, .013, 'air', { z: [.15, .32], flat: true, e: .4 })]
    },
    find: [
      { t: 'Embolischer Verschluss der A. mesenterica superior (wenige cm nach Abgang)', w: 3, crit: true, k: ['mesenterica superior', 'ams', 'sma', 'verschluss', 'embol', 'fuellungsdefekt', 'füllungsdefekt'] },
      { t: 'Fehlende/verminderte Wandkontrastierung von Dünndarmschlingen', w: 3, k: ['wandkontrast', 'minderperfu', 'hypoperfu', 'fehlende', 'verminderte'] },
      { t: 'Pneumatosis intestinalis', w: 2, k: ['pneumatos', 'intramural'] },
      { t: 'Portalvenöses Gas (Leberperipherie)', w: 2, k: ['portalven', 'pfortadergas', 'gas in der pfortader', 'portal'] },
      { t: 'Keine freie Luft', w: 1, neg: true, k: ['freie luft'] }
    ],
    dx: { t: 'Akute okklusive Mesenterialischämie durch Embolie der A. mesenterica superior mit transmuraler Dünndarmischämie', k: ['mesenterialischaem', 'mesenterialischäm', 'mesenterialinfarkt', 'darmischaem', 'darmischäm', 'mesenteriale ischaem', 'mesenteriale ischäm'] },
    cls: { n: 'Embolie vs. Thrombose (AMI-Typen)', a: 'Embolisch: Verschluss 3–8 cm distal des Abgangs, proximale Jejunaläste ausgespart; mit Spätzeichen (Pneumatosis, Portalgas) = transmurale Nekrose', k: ['embolie', 'embolisch', 'thrombose'], info: 'Typen: arteriell-embolisch (~50 %), arteriell-thrombotisch (ostial, Verkalkung, Kollateralen), NOMI (Gefäße offen, Vasospasmus, Katecholamine), mesenterialvenöse Thrombose. Biphasisches CT (arteriell + portalvenös) obligat. Spätzeichen der Nekrose: Pneumatosis intestinalis, Gas in Mesenterial-/Pfortadervenen, papierdünne Wand.' },
    ddx: ['NOMI (keine Okklusion)', 'Mesenterialvenenthrombose (Wandverdickung, venöse Stauung)', 'Ischämische Kolitis (Watershed-Areale)'],
    befund: 'Biphasische CT (arteriell/portalvenös). Abrupter Kontrastmittelabbruch in der A. mesenterica superior ca. 5 cm distal des Abgangs mit intraluminalem Füllungsdefekt, proximale Jejunaläste erhalten – vereinbar mit Embolie. Truncus coeliacus und A. mesenterica inferior offen. Mehrere Jejunum- und Ileumschlingen im Versorgungsgebiet mit fehlender Wandkontrastierung, papierdünner Wand und Pneumatosis intestinalis. Gas in peripheren Pfortaderästen der Leber. Geringe freie Flüssigkeit. Keine freie Luft.',
    beurteilung: 'Akute embolische Mesenterialischämie bei Verschluss der A. mesenterica superior mit Zeichen der transmuralen Dünndarmnekrose (Pneumatosis intestinalis, portalvenöses Gas).\nNotfall – sofortige telefonische Übermittlung an Viszeral-/Gefäßchirurgie und Interventionelle Radiologie.',
    phr: ['„Abrupter Kontrastmittelabbruch in der A. mesenterica superior ca. 5 cm distal des Abgangs.“', '„Fehlende Wandkontrastierung mit Pneumatosis intestinalis und portalvenösem Gas.“'],
    pit: ['Nur portalvenöses CT kann die Okklusion übersehen – arterielle Phase einfordern.', 'Portalvenöses Gas (peripher) vs. Pneumobilie (zentral) unterscheiden.'],
    rp: 'acute mesenteric ischaemia SMA embolus', ra: 'mesenteric ischemia'
  });

  L.push({
    id: 'abd-pirads', cat: 'Abdomen', mod: 'MRT', lvl: 3, ort: 'Praxis', title: 'Prostata-MRT PI-RADS 5', side: 'rechts', measure: true,
    klinik: '66-jähriger Patient, PSA 9,8 ng/ml (Anstieg von 5,1 in 1 Jahr), Prostatavolumen 40 ml, Tastbefund unauffällig. Keine Vorbiopsie.',
    frage: 'Signifikantes Prostatakarzinom? PI-RADS?',
    img: {
      reg: 'becken', series: ['t2', 'dwi', 'adc', 't1km'], n: 20, z0: .5, z1: 1,
      les: [E(0, .1, .14, .11, 'prost', { z: [.6, .95], e: .1 }), E(0, .06, .07, .055, 'prost', { v: { t2: .45, adc: .45 }, z: [.6, .95], e: .3 }),
        E(.07, .16, .045, .035, 'prost', { v: { t2: .2, dwi: .92, adc: .12, t1km: .85 }, z: [.68, .86], e: .25 })]
    },
    find: [
      { t: 'Fokale Läsion in der peripheren Zone rechts posterolateral (Midgland)', w: 3, crit: true, k: ['periphere zone', 'pz', 'peripher', 'posterolateral', 'laesion', 'läsion', 'herd'] },
      { t: 'Deutlich hyperintens in hoher b-Wert-DWI und hypointens im ADC', w: 3, crit: true, k: ['diffusionsrestrik', 'adc', 'dwi', 'b-wert', 'b1400', 'b 1400'] },
      { t: 'T2-hypointens, unscharf begrenzt', w: 1, k: ['t2-hypo', 't2 hypo', 'hypointens'] },
      { t: 'Größe ≥1,5 cm (ca. 18 mm)', w: 2, k: ['mm', 'cm', '1,5', '1,8'] },
      { t: 'Keine extraprostatische Ausdehnung / Samenblasen frei', w: 1, k: ['extraprostat', 'kapsel', 'samenblase', 'epe'] }
    ],
    dx: { t: 'Hochgradiger Verdacht auf klinisch signifikantes Prostatakarzinom rechts peripher', k: ['prostatakarzinom', 'prostata-ca', 'karzinom', 'pca', 'signifikant'] },
    cls: { n: 'PI-RADS v2.1', a: 'PI-RADS 5 (PZ: DWI-Score 5, ≥1,5 cm)', k: ['pi-rads 5', 'pirads 5', 'pi-rads5', 'pi rads 5'], info: 'Periphere Zone: DWI dominant – 4: fokal deutlich ADC-hypointens und b-hoch-hyperintens, <1,5 cm; 5: wie 4, aber ≥1,5 cm oder extraprostatische Ausdehnung. DCE positiv hebt PZ-DWI 3 auf 4. Transitionalzone: T2 dominant (DWI hebt 2→3 bzw. 3→4 an). Empfehlung bei PI-RADS ≥4 bzw. ≥3 je nach PSA-Dichte: MRT-gezielte Biopsie.' },
    ddx: ['Prostatitis (diffus, keilförmig)', 'Postbioptische Einblutung (T1-hyperintens)', 'BPH-Knoten in der TZ'],
    befund: 'Multiparametrische MRT der Prostata (3 T). Prostatavolumen 40 ml (PSA-Dichte 0,25 ng/ml²). In der peripheren Zone rechts posterolateral im Mittelgeschoss (Sektor 7p/9p rechts) fokale, unscharf begrenzte T2-hypointense Läsion von 18 x 14 mm mit deutlicher Hyperintensität in der b1400-Diffusion und ausgeprägter ADC-Hypointensität (ADC ca. 650 µm²/s), frühes Enhancement in der DCE. Kapselkontakt ca. 8 mm, ohne Vorwölbung oder Kapseldurchbruch. Samenblasen und neurovaskuläre Bündel frei. Keine suspekten Lymphknoten, keine ossären Läsionen.',
    beurteilung: 'PI-RADS 5: 18 mm messende Läsion der peripheren Zone rechts posterolateral (Mittelgeschoss) – hochgradiger Verdacht auf klinisch signifikantes Prostatakarzinom. Kein Hinweis auf extraprostatische Ausdehnung.\nEmpfehlung: MRT-gezielte (Fusions-)Biopsie plus systematische Biopsie.',
    phr: ['„Fokale Läsion der peripheren Zone rechts posterolateral mit ausgeprägter Diffusionsrestriktion.“', '„PI-RADS 5 (PI-RADS v2.1).“', 'Lokalisation nach Sektorenschema angeben; PSA-Dichte berechnen.'],
    pit: ['Anteriores Fibromuskuläres Stroma physiologisch T2-dunkel – nicht als Läsion werten.', 'Zentrale Zone (basal, symmetrisch) ist ebenfalls physiologisch T2/ADC-dunkel.'],
    rp: 'prostate cancer PI-RADS 5 peripheral zone', ra: 'prostate cancer PI-RADS'
  });

  L.push({
    id: 'abd-milz', cat: 'Abdomen', mod: 'CT', lvl: 2, ort: 'Klinik', title: 'Milzlazeration (Polytrauma)', side: 'links', measure: true,
    klinik: '34-jähriger Motorradfahrer, Polytrauma, Schmerzen linker Oberbauch und Thorax links, Kreislauf stabil nach 1 l Volumen. Hb 10,2 g/dl.',
    frage: 'Polytrauma-CT: Organverletzungen? Aktive Blutung?',
    img: {
      reg: 'abdomen', series: ['ctv'], n: 26, z0: 0, z1: .7, win: 'weichteil',
      les: [S(.45, .02, .6, .28, .015, 'blood', { v: { ctv: 55 }, z: [.06, .4], flat: true, e: .3 }),
        S(.5, .05, .68, .12, .012, 'blood', { v: { ctv: 55 }, z: [.12, .32], flat: true, e: .3 }),
        C(.55, .16, .22, .32, .53, .16, .17, .27, 'blood', { v: { ctv: 55, ct: 55 }, z: [0, .45], flat: true, e: .15, a: -30 }),
        C(-.34, -.02, .52, .54, -.31, .0, .48, .51, 'fluid', { v: { ctv: 38, ct: 38 }, z: [0, .5], flat: true, e: .15 })]
    },
    find: [
      { t: 'Lazeration der Milz (>3 cm Tiefe)', w: 3, crit: true, k: ['lazeration', 'riss', 'ruptur', 'einriss', 'lacer'] },
      { t: 'Perisplenisches Hämatom', w: 2, k: ['perisplen', 'haematom', 'hämatom', 'subkapsul'] },
      { t: 'Hämoperitoneum (perihepatisch, Morison)', w: 2, k: ['haemoperitoneum', 'hämoperitoneum', 'freie fluessigkeit', 'freie flüssigkeit', 'blut'] },
      { t: 'Keine aktive KM-Extravasation, kein Pseudoaneurysma', w: 2, neg: true, k: ['extravasat', 'aktive blutung', 'pseudoaneurysma'] },
      { t: 'AAST-Grad angegeben', w: 2, k: ['aast', 'grad'] }
    ],
    dx: { t: 'Milzlazeration AAST Grad III mit Hämoperitoneum, ohne aktive Blutung', k: ['milzlazeration', 'milzruptur', 'milzverletzung', 'milzeinriss'] },
    cls: { n: 'AAST Organ Injury Scale Milz (2018)', a: 'Grad III (Lazeration >3 cm Tiefe; keine Gefäßverletzung)', k: ['aast', 'grad iii', 'grad 3'], info: 'I: subkapsuläres Hämatom <10 % Oberfläche, Lazeration <1 cm. II: Hämatom 10–50 %, intraparenchymal <5 cm, Lazeration 1–3 cm. III: Hämatom >50 % oder rupturiert, intraparenchymal ≥5 cm, Lazeration >3 cm. IV: jede Gefäßverletzung (Pseudoaneurysma, AV-Fistel) oder aktive Blutung innerhalb der Kapsel; Lazeration mit Segment-/Hilusgefäßen und >25 % Devaskularisation. V: zertrümmerte Milz; aktive Blutung über die Milz hinaus ins Peritoneum.' },
    ddx: ['Milzspalten/Lappung (glatt, keine Flüssigkeit)', 'Inhomogene arterielle Kontrastierung („zebra spleen“) – nur portalvenös beurteilen'],
    befund: 'Polytrauma-CT mit KM (arteriell Thorax, portalvenös Abdomen). Lineare, bis 4 cm tiefe hypodense Lazeration der Milz vom lateralen Rand bis in Hilusnähe, ohne Beteiligung der Hilusgefäße. Perisplenisches Hämatom (bis 2 cm). Hämoperitoneum perihepatisch, im Morison-Pouch und pelvin (Dichte 38–45 HE). Kein aktives KM-Extravasat in arterieller und portalvenöser Phase, kein Pseudoaneurysma. Leber, Nieren, Pankreas ohne Verletzungszeichen. Rippenserienfraktur links 9–11 (siehe Thorax).',
    beurteilung: '1. Milzlazeration AAST Grad III mit perisplenischem Hämatom und mäßigem Hämoperitoneum, ohne aktive Blutung oder Gefäßverletzung.\n2. Rippenserienfraktur links 9–11.\nBefund im Schockraum mitgeteilt; bei Kreislaufstabilität konservatives Management/ggf. Angiographie möglich.',
    phr: ['„Lineare, bis 4 cm tiefe Lazeration der Milz ohne Beteiligung der Hilusgefäße.“', '„Kein aktives KM-Extravasat, kein Pseudoaneurysma.“', 'AAST-Grad immer nennen – steuert konservatives vs. operatives Vorgehen.'],
    pit: ['In der arteriellen Phase inhomogene Milz nicht als Verletzung werten.', 'Rippenfrakturen 9–12 links → Milz, rechts → Leber, dorsal → Nieren gezielt prüfen.'],
    rp: 'splenic laceration AAST', ra: 'abdominal trauma'
  });
})();
