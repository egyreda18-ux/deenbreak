/* Fälle Kardiale Bildgebung (CT/MRT) – eigener Trainingsblock */
(function () {
  const { E, S, A, R, C } = RTEngine;
  const L = (window.RT_CASES = window.RT_CASES || []);
  // LGE/Ödem als Bogen im LV-Myokard der Kurzachse; Winkel: 270 = anterior, 180 = septal, 90 = inferior, 0 = lateral
  const arc = (r, w, a0, a1, t, z, o) => A(.1, .02, r, w, a0, a1, t, Object.assign({ lv: true, z, e: .4 }, o));
  const spot = (ang, rad, sz, t, z, o) => E(0, 0, sz, sz * .8, t, Object.assign({ lv: true, z, lvx: rad * Math.cos(ang * Math.PI / 180), lvy: rad * Math.sin(ang * Math.PI / 180), e: .4 }, o));

  L.push({
    id: 'kar-kalk', cat: 'Kardio', mod: 'CT', lvl: 1, ort: 'Praxis', title: 'Koronarkalk-Scoring (Agatston)', lesson: 'kar-l1',
    klinik: '56-jähriger Mann, asymptomatisch, Hypercholesterinämie, Raucher, Vater mit Herzinfarkt mit 58 Jahren. Hausarzt wünscht Kalk-Scoring zur Risikostratifizierung (Statin ja/nein).',
    frage: 'Koronarkalk? Agatston-Score? Risikoeinordnung?',
    img: {
      reg: 'thorax', series: ['ct'], n: 30, z0: .35, z1: .95, win: 'weichteil', slice: 3,
      les: [E(.0, -.22, .018, .014, 'calc', { z: [.5, .56], flat: true, e: .3 }),
        E(.06, -.3, .02, .016, 'calc', { z: [.54, .64], flat: true, e: .3 }), E(.13, -.29, .016, .014, 'calc', { z: [.6, .7], flat: true, e: .3 }), E(.18, -.27, .012, .01, 'calc', { z: [.7, .74], flat: true, e: .3 }),
        E(-.2, -.13, .02, .018, 'calc', { z: [.6, .72], flat: true, e: .3 }), E(-.22, -.05, .014, .012, 'calc', { z: [.76, .8], flat: true, e: .3 })]
    },
    find: [
      { t: 'Koronarkalk im RIVA (LAD) proximal–mittig', w: 3, crit: true, k: ['riva', 'lad', 'ramus interventricularis anterior', 'vorderwand'] },
      { t: 'Koronarkalk in der RCA', w: 2, k: ['rca', 'rechte koronar', 'right coronary', 'acd', 'arteria coronaria dextra'] },
      { t: 'Hauptstamm (LM) mit kleiner Verkalkung', w: 1, k: ['hauptstamm', 'lm', 'left main', 'lca-hauptstamm'] },
      { t: 'Agatston-Score angegeben (ca. 420)', w: 3, k: ['agatston', 'score', '420'] },
      { t: 'Perzentile / Einordnung (hoch, >75. Perzentile)', w: 2, k: ['perzentil', 'mesa', 'alters', 'hoch', 'hohes risiko'] },
      { t: 'Extrakardiale Nebenbefunde (Lunge) mitbeurteilt', w: 1, k: ['lunge', 'rundherd', 'nebenbefund', 'extrakardial'] }
    ],
    dx: { t: 'Ausgeprägte Koronarsklerose (Agatston 420, Zwei-Gefäß-Verkalkung) – hohes kardiovaskuläres Risiko', k: ['koronarsklerose', 'koronarverkalkung', 'koronarkalk', 'atherosklerose', 'khk'] },
    cls: { n: 'CAC-DRS / Agatston', a: 'Agatston 420 → CAC-DRS A3/N3 (≥300; LM, LAD, RCA)', k: ['cac-drs', 'cacdrs', 'a3', 'agatston'], info: 'Agatston-Score (nativ, EKG-getriggert, 3 mm, Schwelle 130 HE): Fläche × Dichtefaktor (130–199 HE = 1, 200–299 = 2, 300–399 = 3, ≥400 = 4), summiert über alle Läsionen. Klassisch: 0 = kein Kalk, 1–99 gering, 100–399 mäßig, ≥400 ausgeprägt. CAC-DRS (SCCT 2018): A0 = 0, A1 = 1–99, A2 = 100–299, A3 = ≥300; N = Anzahl betroffener Gefäße (LM, LAD, LCX, RCA). Zusätzlich alters-/geschlechtsbezogene Perzentile (MESA). Kalk-Scoring sagt nichts über den Stenosegrad aus.' },
    ddx: ['Klappenverkalkung (Aortenklappe, Mitralanulus) – nicht mitzählen', 'Perikardverkalkung', 'Rauschen/Artefakt über Schwellenwert'],
    befund: 'Nativ-CT des Herzens, prospektiv EKG-getriggert, 3 mm Schichtdicke. Keine Voraufnahmen. Verkalkungen im Hauptstamm (Agatston 12), im proximalen und mittleren RIVA (Agatston 268) und in der proximalen bis mittleren RCA (Agatston 140). RCX ohne Verkalkung. Gesamt-Agatston-Score 420 (Kalkvolumen 350 mm³), entsprechend > 90. Perzentile für Alter und Geschlecht (MESA). Keine Klappenverkalkungen. Kein Perikarderguss. In den miterfassten Lungenabschnitten keine Rundherde. Aorta ascendens normkalibrig (34 mm).',
    beurteilung: '1. Ausgeprägte Koronarsklerose mit einem Agatston-Score von 420 (> 90. Perzentile), CAC-DRS A3/N3 (LM, LAD, RCA) – hohes kardiovaskuläres Risiko.\nEmpfehlung: konsequente Risikofaktorkontrolle inkl. Statintherapie; bei Symptomen weiterführende Ischämie- bzw. Koronardiagnostik.\n2. Keine relevanten extrakardialen Nebenbefunde.',
    phr: ['„Gesamt-Agatston-Score 420, entsprechend > 90. Perzentile für Alter und Geschlecht.“', 'Gefäßweise Scores auflisten (LM, LAD, RCX, RCA).', '„CAC-DRS A3/N3.“', 'Klarstellen: Kalk-Score ≠ Stenosegrad.'],
    pit: ['Mitralanulus- oder Aortenklappenkalk fälschlich als Koronarkalk zählen.', 'Lungen-Zufallsbefunde im Nativscan nicht übersehen (Raucher!).'],
    rp: 'coronary artery calcium score agatston', ra: 'cardiac CT calcium score'
  });

  L.push({
    id: 'kar-cad', cat: 'Kardio', mod: 'CT', lvl: 2, ort: 'Beides', title: 'Hochgradige RIVA-Stenose (Koronar-CTA)', measure: true, lesson: 'kar-l1',
    klinik: '61-jährige Patientin, seit 6 Wochen Belastungsdyspnoe und thorakales Engegefühl beim Treppensteigen, intermediäre Vortestwahrscheinlichkeit, Belastungs-EKG nicht aussagekräftig. Koronar-CTA (HF 58/min nach Betablocker, Nitro s.l.).',
    frage: 'Stenosierende KHK?',
    img: {
      reg: 'koro', series: ['cta'], n: 12, win: 'koro', labels: { cta: 'CTA – RIVA (cMPR)' },
      les: [E(-.48, 0, .14, .105, 'plaque', { e: .25, tex: .2 }),
        E(-.5, -.04, .05, .03, 'plaque', { v: { cta: 15 }, e: .4 }),
        S(-.68, 0, -.3, 0, .013, 'blood', { e: .4 }),
        E(-.38, .06, .016, .013, 'calc', { e: .3 }),
        E(.6, .045, .02, .015, 'calc', { e: .3 })]
    },
    find: [
      { t: 'Hochgradige Stenose (70–99 %) im proximalen RIVA', w: 3, crit: true, k: ['riva', 'lad', 'proximal', 'hochgradig', 'stenose'] },
      { t: 'Gemischter, überwiegend nicht kalzifizierter Plaque', w: 2, k: ['gemischt', 'nicht kalzifiziert', 'nichtkalzifiziert', 'weich', 'fibroes', 'fibrös', 'plaque'] },
      { t: 'High-Risk-Plaque-Merkmale (positives Remodeling, Low-attenuation-Kern <30 HE, Spotty Calcification)', w: 3, k: ['remodeling', 'low attenuation', 'low-attenuation', 'hrp', 'high-risk', 'high risk', 'spotty', 'napkin', 'vulnerab'] },
      { t: 'Stenosegrad in % angegeben', w: 2, k: ['%', 'prozent'] },
      { t: 'Übrige Gefäße/Distalabschnitte beurteilt', w: 1, k: ['rcx', 'lcx', 'rca', 'distal', 'uebrige', 'übrige', 'hauptstamm'] }
    ],
    dx: { t: 'Koronare Herzkrankheit mit hochgradiger proximaler RIVA-Stenose durch High-Risk-Plaque', k: ['khk', 'koronare herzkrankheit', 'koronarstenose', 'riva-stenose', 'lad-stenose', 'stenosierende'] },
    cls: { n: 'CAD-RADS 2.0 (2022)', a: 'CAD-RADS 4A / P2 / HRP', k: ['cad-rads', 'cadrads', 'cad rads', '4a'], info: 'Stenosegrad (maximale Stenose): 0 = 0 %, 1 = 1–24 %, 2 = 25–49 %, 3 = 50–69 %, 4A = 70–99 % in 1–2 Gefäßen, 4B = Hauptstamm ≥50 % oder 3-Gefäß ≥70 %, 5 = Verschluss, N = nicht diagnostisch. Modifier: P1–P4 (Plaquelast), HRP (≥2 Merkmale: positives Remodeling, Low-attenuation-Plaque <30 HE, Spotty Calcification, Napkin-Ring), I (Ischämie, z. B. FFR-CT), S (Stent), G (Bypass), E (Exception). Empfehlung bei 4A: invasive Koronarangiographie oder funktionelle Testung.' },
    ddx: ['Bewegungs-/Blooming-Artefakt überschätzt Stenose (v. a. bei Kalk)', 'Myokardiale Brücke (Gefäß taucht ins Myokard, systolische Kompression)'],
    befund: 'Koronar-CTA, prospektiv EKG-getriggert, gute Bildqualität. Rechtsversorgungstyp. Hauptstamm ohne Stenose. Im proximalen RIVA ca. 10 mm langer, gemischter, überwiegend nicht kalzifizierter Plaque mit positivem Remodeling, Low-attenuation-Kern (ca. 15 HE) und punktförmiger Verkalkung, hochgradige Stenose von ca. 70–80 %. Mittlerer und distaler RIVA mit geringen Kalkplaques ohne relevante Stenose. RCX und RCA mit minimalen Wandunregelmäßigkeiten (<25 %). Gesamt-Agatston-Score 85. Keine extrakardialen Auffälligkeiten.',
    beurteilung: 'Koronare Herzkrankheit mit hochgradiger (70–80 %) Stenose im proximalen RIVA durch einen gemischten High-Risk-Plaque (positives Remodeling, Low-attenuation-Kern, Spotty Calcification) – CAD-RADS 4A/P2/HRP.\nEmpfehlung: invasive Koronarangiographie (ggf. mit FFR) bzw. funktionelle Ischämiediagnostik; optimierte medikamentöse Therapie.',
    phr: ['„Gemischter, überwiegend nicht kalzifizierter Plaque mit positivem Remodeling und Low-attenuation-Kern.“', '„Hochgradige Stenose von ca. 70–80 % im proximalen RIVA.“', '„CAD-RADS 4A/P2/HRP.“', 'Segmente nach SCCT benennen (z. B. RIVA proximal = Segment 6).'],
    pit: ['Blooming durch Kalk überschätzt den Stenosegrad.', 'Hohe Herzfrequenz → Bewegungsartefakte; nicht beurteilbare Segmente als „N“ angeben.'],
    rp: 'CAD-RADS 4 coronary CT angiography LAD stenosis', ra: 'cardiac CT coronary CAD-RADS'
  });

  L.push({
    id: 'kar-infarkt', cat: 'Kardio', mod: 'MRT', lvl: 2, ort: 'Klinik', title: 'Subakuter Vorderwandinfarkt (LGE, MVO)', lesson: 'kar-l3',
    klinik: '54-jähriger Patient, vor 5 Tagen Vorderwand-STEMI, Rekanalisation des proximalen RIVA nach 6 h Schmerzbeginn (Stent). Frage nach Infarktausdehnung und Vitalität.',
    frage: 'Infarktgröße, Transmuralität, Vitalität, Komplikationen (Thrombus)?',
    img: {
      reg: 'herzsax', series: ['lge', 'cine', 'stir'], n: 12, labels: { lge: 'LGE (PSIR)', cine: 'Cine SSFP', stir: 'T2-STIR' },
      les: [arc(.19, .085, 175, 305, 'myoedema', [0, 1]),
        arc(.19, .062, 180, 300, 'scar', [.3, 1]), arc(.172, .028, 200, 290, 'scar', [0, .3]),
        arc(.19, .02, 215, 265, 'myo', [.42, .65], { v: { lge: .06 } }),
        spot(245, .135, .03, 'myo', [.75, 1], { v: { lge: .03, cine: .25 } })]
    },
    find: [
      { t: 'LGE im RIVA-Territorium (anteroseptal, anterior; mittventrikulär bis apikal)', w: 3, crit: true, k: ['lge', 'late enhancement', 'spaetanreicherung', 'spätanreicherung', 'anteroseptal', 'anterior', 'vorderwand', 'riva', 'lad'] },
      { t: 'Subendokardiales Muster mit Transmuralität >50–75 % (mittventrikulär/apikal transmural)', w: 3, k: ['transmural', 'subendokardial', 'transmuralitaet', 'transmuralität', '%'] },
      { t: 'Mikrovaskuläre Obstruktion (dunkler Kern im LGE)', w: 2, k: ['mikrovaskul', 'mvo', 'no-reflow', 'no reflow'] },
      { t: 'Myokardödem (T2-STIR) – akut/subakut', w: 1, k: ['oedem', 'ödem', 'stir', 'akut', 'subakut', 'area at risk'] },
      { t: 'Apikaler LV-Thrombus', w: 3, crit: true, k: ['thromb'] },
      { t: 'Vitalität: betroffene Segmente nicht vital, basal anterior vital', w: 2, any: true, k: ['vital', 'viabil'] },
      { t: 'Segmente nach AHA genannt', w: 1, k: ['segment', 'aha'] }
    ],
    dx: { t: 'Subakuter transmuraler Vorderwandinfarkt im RIVA-Stromgebiet mit mikrovaskulärer Obstruktion und apikalem LV-Thrombus', k: ['infarkt', 'myokardinfarkt', 'stemi', 'ischaemische narbe', 'ischämische narbe'] },
    cls: { n: 'Transmuralität & Vitalität (17-Segment-Modell)', a: 'Mittventrikulär/apikal >75 % transmural (nicht vital); basal anterior <50 % (vital)', k: ['transmural', 'vital', '17-segment', '17 segment', 'aha'], info: 'LGE-Transmuralität pro Segment: 0 % / 1–25 % / 26–50 % / 51–75 % / 76–100 %. Erholung der Wandbewegung nach Revaskularisation wahrscheinlich bei <25 %, unwahrscheinlich bei >50 %. Ischämisches Muster: immer subendokardial beginnend, im Koronarterritorium. MVO (dunkler Kern im LGE, „no reflow“) und Infarktgröße sind Prognosefaktoren. Thrombus: im LGE mit langer TI schwarz (avaskulär), typisch apikal bei Vorderwandinfarkt.' },
    ddx: ['Myokarditis (subepikardial, nicht territorial)', 'Takotsubo (Ödem apikal ohne LGE)'],
    befund: 'Kardio-MRT 1,5 T (Cine, T2-STIR, LGE). LV normal groß (LVEDVi 88 ml/m²), LVEF 38 % mit Akinesie anteroseptal und anterior mittventrikulär sowie apikal. Myokardödem im RIVA-Stromgebiet (T2-STIR). Late Gadolinium Enhancement im RIVA-Territorium: basal anterior/anteroseptal subendokardial (<50 % Transmuralität), mittventrikulär anterior und anteroseptal sowie apikal (Segmente 7, 8, 13, 14, 17) >75 % transmural. Darin dunkler, nicht anreichernder Kern mittventrikulär anteroseptal (mikrovaskuläre Obstruktion). Apikal wandständiger, im LGE schwarzer Thrombus (ca. 12 x 8 mm). Übrige Segmente ohne LGE. Kein Perikarderguss. RV-Funktion normal.',
    beurteilung: '1. Subakuter Vorderwandinfarkt im RIVA-Stromgebiet, mittventrikulär und apikal >75 % transmural (nicht vital), basal anterior <50 % transmural (vital); mikrovaskuläre Obstruktion. LVEF 38 %.\n2. Apikaler LV-Thrombus (12 mm) – Antikoagulation empfohlen. Befund telefonisch übermittelt.',
    phr: ['„Late Gadolinium Enhancement im RIVA-Stromgebiet, Segmente 7, 8, 13, 14, 17, >75 % transmural.“', '„Dunkler Kern im LGE als Zeichen der mikrovaskulären Obstruktion.“', 'Vitalität segmentweise nach Transmuralität angeben.'],
    pit: ['Kleiner apikaler Thrombus im Cine übersehen – LGE mit langer TI hilft.', 'MVO nicht als „fehlendes LGE“ = gesundes Myokard fehldeuten.'],
    rp: 'myocardial infarction LGE microvascular obstruction', ra: 'cardiac MRI ischemic'
  });

  L.push({
    id: 'kar-myokarditis', cat: 'Kardio', mod: 'MRT', lvl: 2, ort: 'Beides', title: 'Akute Myokarditis', lesson: 'kar-l4',
    klinik: '24-jähriger Mann, 10 Tage nach grippalem Infekt Thoraxschmerz, Troponin T 480 ng/l, ST-Hebungen inferolateral. Koronarangiographie: keine Stenosen.',
    frage: 'Myokarditis? Ausschluss Infarkt (MINOCA)?',
    img: {
      reg: 'herzsax', series: ['lge', 'stir', 'cine'], n: 12, opt: { effusion: .05 }, labels: { lge: 'LGE (PSIR)', cine: 'Cine SSFP', stir: 'T2-STIR' },
      les: [arc(.19, .07, -15, 95, 'myoedema', [0, .7]), arc(.208, .026, -10, 85, 'scar', [0, .65]), arc(.21, .02, 300, 340, 'scar', [.1, .4])]
    },
    find: [
      { t: 'Subepikardiales (nicht-ischämisches) LGE inferolateral basal bis mittventrikulär', w: 3, crit: true, k: ['subepikardial', 'epikardial', 'nicht-ischaem', 'nicht ischäm', 'nicht-ischäm', 'nichtischäm', 'inferolateral', 'lateral'] },
      { t: 'Regionales Myokardödem (T2-STIR, T2-Mapping erhöht)', w: 3, crit: true, k: ['oedem', 'ödem', 'stir', 't2'] },
      { t: 'Kein subendokardiales/territoriales Muster (kein Infarkt)', w: 2, neg: true, k: ['subendokardial', 'territori', 'infarkt', 'ischaem', 'ischäm'] },
      { t: 'Kleiner Perikarderguss (Begleitperikarditis)', w: 1, k: ['perikard'] },
      { t: 'LV-Funktion angegeben', w: 1, k: ['lvef', 'ejektionsfraktion', 'pumpfunktion', 'ef '] },
      { t: 'T1-Mapping/ECV erwähnt', w: 1, k: ['t1', 'mapping', 'ecv'] }
    ],
    dx: { t: 'Akute Myokarditis (Lake-Louise-Kriterien 2018 erfüllt)', k: ['myokarditis', 'perimyokarditis', 'myoperikarditis'] },
    cls: { n: 'Lake-Louise-Kriterien 2018', a: 'Erfüllt: T2-basiert (Ödem/T2↑) + T1-basiert (nicht-ischämisches LGE, T1/ECV↑)', k: ['lake louise', 'lake-louise'], info: 'Myokardiale Inflammation hochwahrscheinlich bei ≥1 T2-basiertem Kriterium (T2-Mapping erhöht oder regionale T2-Hyperintensität) UND ≥1 T1-basiertem Kriterium (natives T1 oder ECV erhöht, oder nicht-ischämisches LGE). Supportiv: Perikarderguss/perikardiales LGE, systolische LV-Dysfunktion. Nur eines der beiden Kriterien → Myokarditis möglich (Kontext!). Typisches LGE: subepikardial/midmyokardial, inferolateral.' },
    ddx: ['Infarkt mit spontaner Rekanalisation (subendokardial, territorial)', 'Takotsubo-Kardiomyopathie (apikales Ödem, kein LGE)', 'Sarkoidose (septal, RV-Insertion, Mehretagen)'],
    befund: 'Kardio-MRT 1,5 T mit Mapping. LV normal groß, LVEF 54 % mit leichter Hypokinesie inferolateral. Regionale T2-Hyperintensität und erhöhte T2-Zeiten (58 ms) inferolateral basal bis mittventrikulär. Natives T1 (1080 ms) und ECV (33 %) regional erhöht. Subepikardiales, streifiges LGE inferolateral basal bis mittventrikulär sowie fokal anterolateral, ohne subendokardiale Beteiligung. Kleiner Perikarderguss (4 mm). RV unauffällig.',
    beurteilung: 'Akute Myokarditis mit subepikardialem LGE und Ödem inferolateral; Lake-Louise-Kriterien (2018) erfüllt. Kein Hinweis auf ischämische Myokardschädigung. Begleitender kleiner Perikarderguss. LVEF leicht reduziert (54 %).\nEmpfehlung: Sportkarenz, Verlaufs-MRT in 3–6 Monaten.',
    phr: ['„Subepikardiales, streifiges LGE inferolateral ohne subendokardiale Beteiligung.“', '„Lake-Louise-Kriterien (2018) erfüllt.“', 'Muster benennen: ischämisch (subendokardial, Territorium) vs. nicht-ischämisch.'],
    pit: ['Subepikardiales LGE vom epikardialen Fett abgrenzen (fettgesättigte Sequenz, Cine-Vergleich).', 'Ohne Mapping wird diffuses Ödem leicht übersehen.'],
    rp: 'acute myocarditis subepicardial LGE', ra: 'cardiomyopathy MRI myocarditis'
  });

  L.push({
    id: 'kar-hcm', cat: 'Kardio', mod: 'MRT', lvl: 2, ort: 'Beides', title: 'Hypertrophe Kardiomyopathie (septal)', measure: true, lesson: 'kar-l4',
    klinik: '38-jähriger Patient, Synkope beim Sport, systolisches Austreibungsgeräusch. Echo: Septumhypertrophie, LVOT-Gradient in Ruhe 40 mmHg. Bruder plötzlicher Herztod mit 30 Jahren.',
    frage: 'HCM? Fibrose? Risikoparameter?',
    img: {
      reg: 'herzsax', series: ['cine', 'lge'], n: 12, labels: { lge: 'LGE (PSIR)', cine: 'Cine SSFP' },
      les: [arc(.245, .09, 135, 255, 'myo', [0, .8]),
        spot(128, .225, .035, 'scar', [.05, .7]), spot(250, .225, .03, 'scar', [.05, .65]), arc(.22, .03, 160, 220, 'scar', [.25, .55])]
    },
    find: [
      { t: 'Asymmetrische septale Hypertrophie (max. ca. 22 mm, Verhältnis Septum/Lateralwand >1,5)', w: 3, crit: true, k: ['septal', 'septum', 'asymmetr', 'hypertroph'] },
      { t: 'Maximale Wanddicke gemessen (≥15 mm)', w: 2, k: ['mm'] },
      { t: 'Fleckiges LGE an den RV-Insertionsstellen / septal midmyokardial', w: 3, k: ['insertion', 'fleckig', 'patchy', 'midmyokard', 'intramyokard', 'lge'] },
      { t: 'LGE-Ausmaß quantifiziert (% LV-Masse)', w: 1, k: ['%', 'prozent', 'lv-masse', 'lv masse'] },
      { t: 'LVOT-Obstruktion / SAM der Mitralklappe beurteilt', w: 2, k: ['lvot', 'sam', 'systolic anterior', 'obstruktion', 'mitral'] },
      { t: 'Kein apikales Aneurysma', w: 1, neg: true, k: ['aneurysma', 'apikal'] }
    ],
    dx: { t: 'Hypertrophe obstruktive Kardiomyopathie (HOCM) mit septaler Hypertrophie und Fibrose', k: ['hypertrophe kardiomyopathie', 'hcm', 'hocm', 'hypertroph-obstruktiv'] },
    cls: { n: 'ESC 2023 Kardiomyopathie / SCD-Risiko', a: 'HCM: Wanddicke ≥15 mm; LGE ~10 % der LV-Masse (≥15 % = Risikomodifikator für ICD)', k: ['esc', 'hcm risk', 'scd', '15 %', '15%', 'icd'], info: 'HCM-Diagnose (Erwachsene): LV-Wanddicke ≥15 mm in einem Segment (≥13 mm bei Angehörigen/Genträgern), nicht durch Druckbelastung erklärt. Phänotypen: septal (asymmetrisch), konzentrisch, apikal (Ace-of-spades), mittventrikulär. MRT-Risikomodifikatoren für plötzlichen Herztod: LGE ≥15 % LV-Masse, apikales Aneurysma, LVEF <50 %, maximale Wanddicke ≥30 mm. Obstruktion: LVOT-Gradient ≥30 mmHg (Echo), SAM.' },
    ddx: ['Hypertensive Herzkrankheit (konzentrisch, meist <15 mm)', 'Sportlerherz (Regression unter Trainingspause, normale Diastole)', 'Amyloidose (diffuses subendokardiales LGE)', 'Morbus Fabry (inferolaterales LGE, niedriges natives T1)'],
    befund: 'Kardio-MRT 1,5 T. Asymmetrische Hypertrophie des interventrikulären Septums basal bis mittventrikulär mit einer maximalen enddiastolischen Wanddicke von 22 mm (Lateralwand 10 mm, Verhältnis 2,2). Systolische anteriore Bewegung (SAM) des vorderen Mitralsegels mit Flussbeschleunigung im LVOT. LVEF 72 % (hyperdynam), LV-Volumina normal. Fleckiges midmyokardiales LGE im hypertrophierten Septum und an beiden RV-Insertionsstellen, ca. 10 % der LV-Masse. Kein apikales Aneurysma. Kein Perikarderguss.',
    beurteilung: 'Hypertrophe obstruktive Kardiomyopathie mit asymmetrischer septaler Hypertrophie (max. 22 mm), SAM und LVOT-Obstruktion sowie fleckiger Fibrose (LGE ca. 10 % der LV-Masse) an den RV-Insertionsstellen/septal.\nEmpfehlung: Einbeziehung in die HCM-Risikostratifizierung (HCM Risk-SCD), genetische Diagnostik und Familienscreening.',
    phr: ['„Maximale enddiastolische Wanddicke von 22 mm im basalen Septum.“', '„Fleckiges midmyokardiales LGE an den RV-Insertionsstellen, ca. 10 % der LV-Masse.“', 'Maximale Wanddicke immer in der Kurzachse senkrecht zur Wand messen.'],
    pit: ['Wanddicke schräg angeschnitten → Überschätzung.', 'Apikale HCM im Echo oft übersehen – MRT-Langachse prüfen.'],
    rp: 'hypertrophic cardiomyopathy septal LGE', ra: 'cardiomyopathy MRI hypertrophic'
  });

  L.push({
    id: 'kar-amyloid', cat: 'Kardio', mod: 'MRT', lvl: 3, ort: 'Klinik', title: 'Kardiale Amyloidose', lesson: 'kar-l4',
    klinik: '78-jähriger Patient mit Herzinsuffizienz bei erhaltener EF (HFpEF), beidseitigem Karpaltunnelsyndrom und Niedervoltage im EKG trotz dicker Wände im Echo.',
    frage: 'Ursache der LV-Hypertrophie? Speichererkrankung?',
    img: {
      reg: 'herzsax', series: ['lge', 'cine'], n: 12, opt: { wall: 1.75, effusion: .05 }, labels: { lge: 'LGE (PSIR)', cine: 'Cine SSFP' },
      les: [arc(.185, .05, 0, 360, 'scar', [0, .9], { v: { lge: .8 } }), E(.1, .02, .155, .155, 'blood', { lv: true, z: [0, 1], v: { lge: .22 }, e: .2 }), arc(.272, .02, 100, 260, 'scar', [.1, .8], { v: { lge: .7 } })]
    },
    find: [
      { t: 'Konzentrische LV-Hypertrophie (ca. 17 mm) bei normal großem LV', w: 2, k: ['konzentrisch', 'hypertroph', 'wanddick', 'mm'] },
      { t: 'Diffuses, zirkumferentielles subendokardiales LGE (nicht territorial)', w: 3, crit: true, k: ['diffus', 'zirkumferent', 'subendokardial', 'global', 'transmural'] },
      { t: 'Dunkler Blutpool / gestörte Nullung (Myokard nullt vor Blut)', w: 2, k: ['blutpool', 'nullung', 'nulling', 'dunkel', 'inversionszeit', 'ti '] },
      { t: 'Stark erhöhtes natives T1 und ECV (>40 %)', w: 2, k: ['ecv', 't1', 'mapping'] },
      { t: 'RV-Beteiligung / Vorhöfe vergrößert / Perikarderguss', w: 1, k: ['rv', 'rechtsventrik', 'vorhof', 'vorhoef', 'vorhöf', 'perikard', 'erguss'] },
      { t: 'Empfehlung: Knochenszintigraphie (DPD/PYP) und Leichtkettendiagnostik', w: 2, k: ['szintigraph', 'dpd', 'pyp', 'leichtkett', 'monoklonal', 'paraprotein'] }
    ],
    dx: { t: 'Kardiale Amyloidose (Phänotyp vereinbar mit Transthyretin-Amyloidose)', k: ['amyloid', 'attr', 'al-amyloid'] },
    cls: { n: 'Amyloidose-Diagnostik (ESC 2021 Positionspapier)', a: 'MRT hochsuggestiv (diffuses LGE, ECV >40 %); nicht-invasive ATTR-Diagnose: Szintigraphie Perugini 2–3 + fehlende monoklonale Leichtketten', k: ['perugini', 'ecv', 'szintigraph', 'esc'], info: 'MRT-Zeichen: konzentrische Hypertrophie, diffuses subendokardiales bis transmurales LGE, Myokard nullt vor dem Blutpool (TI-Scout), stark erhöhtes natives T1 und ECV (>40 % hochspezifisch), Vorhofwand-LGE, Perikard-/Pleuraergüsse. ATTR nicht-invasiv: Knochenszintigraphie Perugini-Grad 2–3 UND Ausschluss monoklonaler Proteine (Serum/Urin-Immunfixation, freie Leichtketten). Sonst Biopsie (AL-Amyloidose → hämatologisch).' },
    ddx: ['Hypertensive Herzkrankheit (kein diffuses LGE, ECV normal)', 'Hypertrophe Kardiomyopathie (asymmetrisch, fleckiges LGE)', 'Morbus Fabry (T1 erniedrigt)'],
    befund: 'Kardio-MRT 1,5 T mit Mapping. Konzentrische LV-Hypertrophie (Septum 17 mm, Lateralwand 16 mm) bei normal großem LV, LVEF 52 %, reduzierte longitudinale Funktion. Biatriale Dilatation, verdickte Vorhofsepten. Im TI-Scout Nullung des Myokards vor dem Blutpool, im LGE dunkler Blutpool mit diffusem, zirkumferentiellem subendokardialem bis transmuralem Enhancement des LV sowie Enhancement der RV-Wand und der Vorhöfe. Natives T1 stark erhöht (1180 ms), ECV 52 %. Kleiner Perikarderguss, beidseitige Pleuraergüsse.',
    beurteilung: 'Konzentrische LV-Hypertrophie mit diffusem subendokardialem LGE, gestörter Nullung und stark erhöhtem ECV (52 %) – hochgradig verdächtig auf eine kardiale Amyloidose (klinisch ATTR wahrscheinlich).\nEmpfehlung: Knochenszintigraphie (DPD) sowie Serum/Urin-Immunfixation und freie Leichtketten.',
    phr: ['„Diffuses, zirkumferentielles subendokardiales LGE mit dunklem Blutpool.“', '„Nullung des Myokards vor dem Blutpool im TI-Scout.“', '„ECV 52 % – hochgradig verdächtig auf kardiale Amyloidose.“'],
    pit: ['Falsche Inversionszeit lässt das LGE „normal“ aussehen – PSIR verwenden.', 'Amyloidose als „hypertensive Hypertrophie“ verkennen.'],
    rp: 'cardiac amyloidosis LGE', ra: 'cardiomyopathy MRI amyloidosis'
  });

  L.push({
    id: 'kar-dcm', cat: 'Kardio', mod: 'MRT', lvl: 2, ort: 'Beides', title: 'Dilatative Kardiomyopathie', measure: true, lesson: 'kar-l4',
    klinik: '49-jährige Patientin, neu diagnostizierte Herzinsuffizienz NYHA III, LVEF im Echo 25 %. Koronarangiographie ohne relevante Stenosen.',
    frage: 'Ätiologie der Herzinsuffizienz? Fibrose?',
    img: {
      reg: 'herzsax', series: ['cine', 'lge'], n: 12, opt: { lv: 1.35, wall: .8 }, labels: { lge: 'LGE (PSIR)', cine: 'Cine SSFP' },
      les: [arc(.24, .014, 125, 235, 'scar', [.1, .75])]
    },
    find: [
      { t: 'Dilatierter linker Ventrikel (LVEDVi erhöht, LVEDD ca. 68 mm)', w: 3, crit: true, k: ['dilat', 'erweitert', 'vergroessert', 'vergrößert', 'lvedv', 'lvedd'] },
      { t: 'Hochgradig reduzierte LVEF (ca. 24 %)', w: 3, k: ['lvef', 'ejektionsfraktion', 'pumpfunktion', '%'] },
      { t: 'Streifiges midmyokardiales septales LGE („midwall stripe“)', w: 3, k: ['midmyokard', 'midwall', 'intramyokard', 'septal', 'streif'] },
      { t: 'Kein ischämisches (subendokardiales) LGE', w: 2, neg: true, k: ['ischaem', 'ischäm', 'subendokardial', 'infarkt'] },
      { t: 'Wandverdünnung / globale Hypokinesie', w: 1, k: ['hypokinesi', 'wandverduenn', 'wandverdünn', 'global'] },
      { t: 'Mitralinsuffizienz / RV-Funktion beurteilt', w: 1, k: ['mitral', 'rv', 'rechtsventrik'] }
    ],
    dx: { t: 'Dilatative Kardiomyopathie (nicht-ischämisch) mit septaler midmyokardialer Fibrose', k: ['dilatative kardiomyopathie', 'dcm', 'dilatativ'] },
    cls: { n: 'ESC 2023 Kardiomyopathien', a: 'DCM: LV-Dilatation + globale systolische Dysfunktion, nicht durch KHK/Volumen-/Druckbelastung erklärt; septales Midwall-LGE als Prognosemarker', k: ['esc', 'midwall', 'prognos'], info: 'ESC 2023: DCM = LV-Dilatation und globale oder regionale systolische Dysfunktion ohne ausreichende Erklärung durch abnorme Füllungsbedingungen oder KHK. Neu: NDLVC (non-dilated LV cardiomyopathy) bei nicht-ischämischem LGE ohne Dilatation. Midwall-septales LGE (ca. 30 %) ist mit Arrhythmien und plötzlichem Herztod assoziiert – relevant für ICD-Entscheidung. Ursachen: genetisch (Titin, Lamin A/C), toxisch (Alkohol, Chemotherapie), postmyokarditisch, peripartal.' },
    ddx: ['Ischämische Kardiomyopathie (subendokardiales LGE im Territorium)', 'Postmyokarditische Kardiomyopathie (subepikardial)', 'Tachykardie-induzierte Kardiomyopathie'],
    befund: 'Kardio-MRT 1,5 T. Dilatierter linker Ventrikel (LVEDVi 148 ml/m², LVEDD 68 mm) mit verdünnten Wänden (Septum 7 mm) und globaler Hypokinesie, LVEF 24 %. Mittelgradige funktionelle Mitralinsuffizienz. RV normal groß, RVEF 44 %. Streifiges midmyokardiales LGE im basalen bis mittventrikulären Septum („midwall stripe“). Kein subendokardiales oder territoriales LGE. Kein LV-Thrombus. Kein Perikarderguss.',
    beurteilung: 'Dilatative Kardiomyopathie mit hochgradig reduzierter LVEF (24 %) und septaler midmyokardialer Fibrose (Midwall-LGE) – nicht-ischämisches Muster, prognostisch ungünstig (Arrhythmierisiko).\nEmpfehlung: genetische Abklärung, Berücksichtigung bei der ICD-Indikation.',
    phr: ['„Streifiges midmyokardiales LGE im Septum (midwall stripe).“', '„Kein subendokardiales oder territoriales LGE – kein Hinweis auf ischämische Genese.“', 'Volumina immer indexiert auf die Körperoberfläche angeben.'],
    pit: ['Ischämische KM ohne LGE-Prüfung als DCM bezeichnen.', 'Volumetrie: basale Schicht (Vorhof vs. Ventrikel) korrekt zuordnen.'],
    rp: 'dilated cardiomyopathy midwall LGE', ra: 'cardiomyopathy MRI dilated'
  });

  L.push({
    id: 'kar-perikard', cat: 'Kardio', mod: 'CT', lvl: 2, ort: 'Klinik', title: 'Perikarderguss mit Tamponadezeichen', measure: true, lesson: 'kar-l5',
    klinik: '63-jähriger Patient mit metastasiertem Bronchialkarzinom, zunehmende Dyspnoe, Hypotonie 90/60 mmHg, gestaute Halsvenen, Pulsus paradoxus.',
    frage: 'Lungenembolie? Perikarderguss? Progress?',
    img: {
      reg: 'thorax', series: ['ctv'], n: 30, win: 'weichteil',
      les: [E(.07, -.06, .39, .37, 'fluid', { v: { ctv: 25, ct: 25 }, a: -25, z: [.42, .97], e: .1, mask: { f: 1, th: -1, inner: .74 } }),
        E(-.15, .14, .075, .065, 'blood', { v: { ctv: 230 }, z: [.84, 1], flat: true, e: .2 }),
        C(.37, .03, .33, .46, .37, -.03, .3, .42, 'fluid', { z: [.55, 1], flat: true, e: .15 })]
    },
    find: [
      { t: 'Zirkumferentieller Perikarderguss, groß (ca. 25 mm)', w: 3, crit: true, k: ['perikarderguss', 'perikard', 'erguss'] },
      { t: 'Ergussbreite gemessen', w: 2, k: ['mm', 'cm'] },
      { t: 'Dichte >20 HE (exsudativ/hämorrhagisch, maligne?)', w: 1, k: ['he', 'hu', 'dichte', 'exsudat', 'haemorrhag', 'hämorrhag'] },
      { t: 'Tamponadezeichen: gestaute V. cava inferior/Lebervenen, KM-Reflux, komprimierte rechte Herzhöhlen', w: 3, crit: true, k: ['tamponade', 'cava', 'reflux', 'lebervene', 'gestaut', 'komprim', 'flattened', 'abgeflacht'] },
      { t: 'Keine Lungenarterienembolie', w: 2, neg: true, k: ['lungenembolie', 'lungenarterienembolie', 'lae'] },
      { t: 'Pleuraerguss links', w: 1, k: ['pleuraerguss', 'pleura'] }
    ],
    dx: { t: 'Großer, vermutlich maligner Perikarderguss mit CT-Zeichen der Perikardtamponade', k: ['tamponade', 'perikarderguss', 'perikardtamponade'] },
    cls: { n: 'Ergussgröße (ESC 2015) / Tamponadezeichen im CT', a: 'Groß (>20 mm); CT-Tamponadezeichen vorhanden – klinische Diagnose, Echo + Perikardiozentese', k: ['gross', 'groß', '>20', 'esc', 'tamponade'], info: 'Ergussgröße (diastolisch, Echo-Analogie): klein <10 mm, mittel 10–20 mm, groß >20 mm. Dichte: <10 HE eher Transsudat, >20 HE Exsudat, >60 HE Hämoperikard. CT-Zeichen der Tamponade: erweiterte V. cava inferior/Lebervenen mit KM-Reflux, komprimierter rechter Vorhof/Ventrikel („flattened heart“), Septumdeviation, Abflachung der Koronarsinus-Kontur. Tamponade bleibt eine klinisch-echokardiographische Diagnose.' },
    ddx: ['Perikardverdickung/Konstriktion (kein Erguss, Verkalkung)', 'Perikardzyste (umschrieben, rechter Herz-Zwerchfell-Winkel)', 'Epikardiales Fett (Fettdichte)'],
    befund: 'CT Thorax mit KM (portalvenös), Vergleich zur Voruntersuchung vor 3 Monaten: neu aufgetretener zirkumferentieller Perikarderguss mit einer Breite bis 25 mm, Dichte ca. 25 HE, fokal noduläre Perikardverdickung. Komprimierter rechter Vorhof und abgeflachter rechter Ventrikel. Erweiterte V. cava inferior und Lebervenen mit KM-Reflux. Keine Lungenarterienembolie. Neuer mittelgroßer Pleuraerguss links. Bekannter Primärtumor im rechten Oberlappen größenkonstant.',
    beurteilung: '1. Großer, neu aufgetretener Perikarderguss (25 mm, 25 HE) mit nodulärer Perikardverdickung, vereinbar mit malignem Erguss, und CT-Zeichen der Perikardtamponade (komprimierte rechte Herzhöhlen, gestaute VCI mit KM-Reflux) – Notfall, Befund telefonisch übermittelt; umgehende Echokardiographie/Perikardiozentese.\n2. Keine Lungenembolie. Neuer Pleuraerguss links.',
    phr: ['„Zirkumferentieller Perikarderguss mit einer Breite bis 25 mm und einer Dichte von 25 HE.“', '„CT-Zeichen der Tamponade: komprimierter rechter Vorhof, gestaute V. cava inferior mit KM-Reflux.“', 'Bei Tamponadezeichen sofort telefonieren.'],
    pit: ['Perikarderguss im Lungenfenster übersehen – Weichteilfenster!', 'Perikardialer Recessus superior nicht als Lymphknoten oder Dissektion fehlinterpretieren.'],
    rp: 'pericardial effusion tamponade CT', ra: 'pericardium imaging'
  });
})();
