/* Diktat-Trainer Radiologie – App-Logik */
(function () {
  'use strict';
  const CASES = window.RT_CASES || [];
  const BY = Object.fromEntries(CASES.map(c => [c.id, c]));
  const PLAN = window.RT_PLAN, LESSONS = window.RT_LESSONS, KLESSONS = window.RT_KLESSONS || [];
  const ALL_LESSONS = LESSONS.concat(KLESSONS);
  const $ = (s, r = document) => r.querySelector(s);
  const app = $('#app');
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, m => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]));

  // ---------- Speicher ----------
  const KEY = 'rt-diktat-v1';
  let ST;
  try { ST = JSON.parse(localStorage.getItem(KEY) || 'null'); } catch (e) { ST = null; }
  if (!ST || ST.v !== 1) ST = { v: 1, start: new Date().toISOString().slice(0, 10), res: {}, picks: {}, drafts: {}, hideTitles: true };
  ST.set = Object.assign({ medfix: true, aiFix: true, orKey: '', orModels: 'nvidia/nemotron-3.5-super-vl:free, google/gemma-4-31b-it:free, nvidia/nemotron-3-ultra-550b-a55b:free' }, ST.set || {});
  let saveT;
  function save() { clearTimeout(saveT); saveT = setTimeout(() => { try { localStorage.setItem(KEY, JSON.stringify(ST)); } catch (e) { } }, 250); }

  function best(id) { const r = ST.res[id]; return r && r.length ? Math.max(...r.map(x => x.s)) : null; }
  function last(id) { const r = ST.res[id]; return r && r.length ? r[r.length - 1] : null; }
  function done(id) { return !!(ST.res[id] && ST.res[id].length); }

  // ---------- Plan-Logik ----------
  function shuffle(a, seed) { const r = (() => { let s = seed >>> 0; return () => (s = (s * 1664525 + 1013904223) >>> 0) / 4294967296; })(); const b = a.slice(); for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; }
  function dayCases(day) {
    if (day.cases) return day.cases;
    if (ST.picks[day.d]) return ST.picks[day.d];
    let pool;
    if (day.mode === 'review') pool = PLAN.filter(p => day.fromDays.includes(p.d)).flatMap(p => p.cases || []);
    else if (day.mode === 'weak') {
      const scored = CASES.filter(c => done(c.id)).sort((a, b) => best(a.id) - best(b.id));
      pool = scored.length >= day.n ? scored.slice(0, day.n).map(c => c.id) : scored.map(c => c.id).concat(shuffle(CASES.filter(c => !done(c.id)).map(c => c.id), Date.now()));
      ST.picks[day.d] = pool.slice(0, day.n); save(); return ST.picks[day.d];
    } else pool = CASES.filter(c => !day.filter || Object.entries(day.filter).every(([k, v]) => k === 'ort' ? (c.ort === v || c.ort === 'Beides') : c[k] === v)).map(c => c.id);
    const pick = shuffle([...new Set(pool)], Date.now() + day.d).slice(0, day.n);
    ST.picks[day.d] = pick; save();
    return pick;
  }
  function dayStatus(day) {
    const cs = day.cases || ST.picks[day.d];
    if (!cs) return { n: day.n || 0, k: 0, avg: null };
    const k = cs.filter(id => (ST.res[id] || []).some(r => r.day === day.d)).length;
    const sc = cs.map(id => (ST.res[id] || []).filter(r => r.day === day.d).map(r => r.s)).filter(a => a.length).map(a => Math.max(...a));
    return { n: cs.length, k, avg: sc.length ? Math.round(sc.reduce((a, b) => a + b, 0) / sc.length) : null };
  }
  function currentDay() {
    for (const d of PLAN) { const s = dayStatus(d); if (!s.n || s.k < s.n) return d; }
    return PLAN[PLAN.length - 1];
  }

  // ---------- Router ----------
  const VIEWS = { heute: vHome, plan: vPlan, faelle: vLib, msk: vMsk, kardio: vKardio, wissen: vWissen, fortschritt: vProg };
  let viewer = null, dict = null;
  function route() {
    const h = (location.hash || '#heute').slice(1);
    cleanupCase();
    let v = h.split('-')[0];
    document.querySelectorAll('nav.tabs a').forEach(a => a.setAttribute('aria-current', a.dataset.v === (v === 'fall' ? 'faelle' : v === 'tag' ? 'plan' : v === 'lektion' ? (h.startsWith('lektion-kar') ? 'kardio' : 'msk') : v) ? 'page' : 'false'));
    window.scrollTo(0, 0);
    if (v === 'fall') return vCase(h.slice(5));
    if (v === 'tag') return vDay(+h.slice(4));
    if (v === 'lektion') return vLesson(h.slice(8));
    (VIEWS[v] || vHome)();
    window.scrollTo(0, 0);
  }
  window.addEventListener('hashchange', route);
  function go(h) { if (location.hash === '#' + h) route(); else location.hash = h; }

  function toast(msg) { const t = document.createElement('div'); t.className = 'toast'; t.textContent = msg; $('#toastwrap').append(t); setTimeout(() => t.remove(), 2600); }

  function scorePill(s) { if (s == null) return '<span class="pill none">offen</span>'; const c = s >= 80 ? 'good' : s >= 55 ? 'warn' : 'bad'; return `<span class="pill ${c}">${s} %</span>`; }
  function caseLabel(c, reveal) { return (reveal || !ST.hideTitles || done(c.id)) ? esc(c.title) : `${esc(c.mod)} · ${esc(regName(c))} – ${esc(c.klinik.split(/[.,]/)[0])}`; }
  function regName(c) { const r = c.img.reg; return ({ kopf: 'Kopf', thorax: 'Thorax', abdomen: 'Abdomen', becken: 'Becken', lws: 'LWS', knie: 'Knie', schulter: 'Schulter', xthorax: 'Thorax', xhand: 'Handgelenk', xosg: 'OSG', xbecken: 'Becken/Hüfte', xknie: 'Knie', xellenbogen: 'Ellenbogen', xschulter: 'Schulter', xabdomen: 'Abdomen', herzsax: 'Herz (Kurzachse)', koro: 'Koronarien' })[r] || r; }
  function caseRow(c, dayD) {
    const b = best(c.id);
    return `<div class="item"><div class="grow"><button class="linkish" data-open="${c.id}" ${dayD ? `data-day="${dayD}"` : ''}><div style="font-weight:600">${caseLabel(c)}</div><div class="row small muted" style="gap:6px;margin-top:3px"><span class="tag${c.cat === 'MSK' ? ' msk' : c.cat === 'Kardio' ? ' kar' : ''}">${esc(c.cat)}</span><span class="tag">${esc(c.mod)}</span><span class="tag">${esc(c.ort === 'Beides' ? 'Klinik + Praxis' : c.ort)}</span><span class="tag">Stufe ${c.lvl}</span>${REAL.has(c.id) || (c.real && c.real.length) ? '<span class="tag" style="border-color:var(--good);color:var(--good)">echte Bilder</span>' : ''}</div></button></div>${scorePill(b)}</div>`;
  }
  function bindOpen(root) { root.querySelectorAll('[data-open]').forEach(b => b.addEventListener('click', () => { CTX.day = b.dataset.day ? +b.dataset.day : null; go('fall-' + b.dataset.open); })); }
  const CTX = { day: null };

  // ---------- Startseite ----------
  function vHome() {
    const d = currentDay(), st = dayStatus(d), cs = dayCases(d);
    const all = Object.values(ST.res).flat();
    const avg = all.length ? Math.round(all.reduce((a, r) => a + r.s, 0) / all.length) : null;
    const daysDone = PLAN.filter(p => { const s = dayStatus(p); return s.n && s.k >= s.n; }).length;
    const lesson = d.lesson ? LESSONS.find(l => l.id === d.lesson) : null;
    app.innerHTML = `<div class="stack">
      <div class="hero">
        <section class="card today">
          <div class="eyebrow">Tag ${d.d} von 30 · Woche ${d.w} – ${esc(RT_WEEKS[d.w])}${d.msk ? ' · MSK' : ''}</div>
          <h1>${esc(d.t)}</h1>
          <p class="focus">${esc(d.f)}</p>
          <div class="progressbar" aria-label="Fortschritt heute"><span style="width:${st.n ? Math.round(st.k / st.n * 100) : 0}%"></span></div>
          <div class="list" style="margin-top:10px">${cs.map(id => BY[id] ? caseRow(BY[id], d.d) : '').join('')}</div>
          <div class="row" style="margin-top:14px">
            <button class="btn primary" id="startday">${st.k ? 'Weiter mit Tag ' + d.d : 'Tag ' + d.d + ' starten'}</button>
            ${lesson ? `<a class="btn" href="#lektion-${lesson.id}">Lektion: ${esc(lesson.t)}</a>` : ''}
            ${d.read === 'regeln' ? '<a class="btn" href="#wissen">Diktat-Regeln lesen</a>' : ''}
          </div>
        </section>
        <section class="card stack">
          <h2>Zufallsfall</h2>
          <p class="muted small">Ein Fall, den du noch nicht oder am schlechtesten gelöst hast – passend zum Filter.</p>
          <div class="row" id="rfilter">
            ${['Alle', 'Neuro', 'Thorax', 'Kardio', 'Abdomen', 'MSK'].map((x, i) => `<button class="chip" data-cat="${x}" aria-pressed="${i === 0}">${x}</button>`).join('')}
          </div>
          <div class="row" id="rmod">
            ${['Alle', 'Röntgen', 'CT', 'MRT'].map((x, i) => `<button class="chip" data-mod="${x}" aria-pressed="${i === 0}">${x}</button>`).join('')}
          </div>
          <div class="row"><button class="btn primary" id="rand">Zufallsfall öffnen</button></div>
          <div class="grid3" style="margin-top:6px">
            <div class="stat"><span class="eyebrow">Tage abgeschlossen</span><b>${daysDone}/30</b></div>
            <div class="stat"><span class="eyebrow">Fälle gelöst</span><b>${Object.keys(ST.res).length}/${CASES.length}</b></div>
            <div class="stat"><span class="eyebrow">Ø Punkte</span><b>${avg == null ? '–' : avg + ' %'}</b></div>
          </div>
        </section>
      </div>
      <section class="card row" style="justify-content:space-between"><div style="min-width:0;flex:1"><div class="eyebrow">Zusatzblock</div><h2 style="margin-top:2px">Kardio-Kurs</h2><p class="small muted" style="margin-top:4px">${KLESSONS.length} Schritte von Anatomie und Segmentmodell bis Kardiomyopathien – ${CASES.filter(c => c.cat === 'Kardio' && done(c.id)).length}/${CASES.filter(c => c.cat === 'Kardio').length} Fälle gelöst. Ideal an den Wiederholungstagen 7, 14, 21 oder zusätzlich.</p></div><a class="btn" href="#kardio">Kardio-Kurs öffnen</a></section>
      <section class="card flat small muted"><b>Echte Bilder:</b> Öffne im Fall den Radiopaedia-Link, speichere die Bilder der passenden Serie und lade sie mit „Echte Bilder hinzufügen“ – sie bleiben für diesen Fall auf deinem Gerät gespeichert und erscheinen ab dann statt der Simulation. Fälle mit echten Bildern sind in der Liste grün markiert.</section>
    </div>`;
    bindOpen(app);
    $('#startday').onclick = () => { const next = cs.find(id => !(ST.res[id] || []).some(r => r.day === d.d)) || cs[0]; CTX.day = d.d; go('fall-' + next); };
    let fc = 'Alle', fm = 'Alle';
    app.querySelectorAll('#rfilter .chip').forEach(b => b.onclick = () => { fc = b.dataset.cat; app.querySelectorAll('#rfilter .chip').forEach(x => x.setAttribute('aria-pressed', x === b)); });
    app.querySelectorAll('#rmod .chip').forEach(b => b.onclick = () => { fm = b.dataset.mod; app.querySelectorAll('#rmod .chip').forEach(x => x.setAttribute('aria-pressed', x === b)); });
    $('#rand').onclick = () => { const c = randomCase(fc, fm); if (c) { CTX.day = null; go('fall-' + c.id); } else toast('Kein Fall für diesen Filter.'); };
  }
  function randomCase(cat, mod, exclude) {
    let pool = CASES.filter(c => (cat === 'Alle' || c.cat === cat) && (mod === 'Alle' || c.mod === mod) && c.id !== exclude);
    if (!pool.length) return null;
    const w = pool.map(c => { const b = best(c.id); return b == null ? 3 : Math.max(.3, (100 - b) / 30); });
    let r = Math.random() * w.reduce((a, b) => a + b, 0);
    for (let i = 0; i < pool.length; i++) { r -= w[i]; if (r <= 0) return pool[i]; }
    return pool[0];
  }

  // ---------- Plan ----------
  function vPlan() {
    const cur = currentDay();
    app.innerHTML = `<div class="stack"><div><div class="eyebrow">Gestartet am ${new Date(ST.start).toLocaleDateString('de-DE')}</div><h1>30-Tage-Plan</h1><p class="muted" style="margin-top:6px;max-width:65ch">Täglich 2–3 Fälle (ca. 30–45 Minuten). Jede Woche endet mit einer Wiederholung, MSK läuft als eigener Strang zweimal pro Woche mit Lektion. Du kannst jeden Tag jederzeit öffnen.</p></div>
      ${[1, 2, 3, 4].map(w => `<section class="card"><div class="weekhead"><h2>Woche ${w}</h2><span class="muted small">${esc(RT_WEEKS[w])}</span></div><div class="list" style="margin-top:8px">
        ${PLAN.filter(p => p.w === w).map(p => { const s = dayStatus(p); const fin = s.n && s.k >= s.n; return `<div class="item"><span class="daynum">Tag ${p.d}</span><div class="grow"><a href="#tag-${p.d}" style="text-decoration:none;color:inherit"><div style="font-weight:600">${esc(p.t)} ${p.msk ? '<span class="tag msk">MSK</span>' : ''} ${p === cur ? '<span class="pill warn">aktuell</span>' : ''}</div><div class="small muted">${esc(p.f)}</div></a></div>${fin ? scorePill(s.avg) : s.k ? `<span class="pill warn">${s.k}/${s.n}</span>` : '<span class="pill none">offen</span>'}</div>`; }).join('')}
      </div></section>`).join('')}
      <section class="card"><div class="weekhead"><h2>Zusatzblock Kardio</h2><span class="muted small">flexibel einschieben, z. B. an den Wiederholungstagen</span></div><div class="list" style="margin-top:8px">${KLESSONS.map((l, i) => { const cs = l.cases.map(id => BY[id]).filter(Boolean); const k = cs.filter(c => done(c.id)).length; return `<div class="item"><span class="daynum">K${i + 1}</span><div class="grow"><a href="#lektion-${l.id}" style="text-decoration:none;color:inherit"><div style="font-weight:600">${esc(l.t.replace(/^Schritt \d+: /, ''))} <span class="tag kar">Kardio</span></div><div class="small muted">${cs.length ? cs.length + ' Fälle' : 'Lektion'}</div></a></div>${cs.length ? `<span class="pill ${k === cs.length ? 'good' : k ? 'warn' : 'none'}">${k}/${cs.length}</span>` : ''}</div>`; }).join('')}</div></section></div>`;
  }
  function vDay(n) {
    const d = PLAN.find(p => p.d === n); if (!d) return vPlan();
    const cs = dayCases(d), lesson = d.lesson ? LESSONS.find(l => l.id === d.lesson) : null;
    app.innerHTML = `<div class="stack"><a href="#plan" class="small">← 30-Tage-Plan</a><section class="card"><div class="eyebrow">Tag ${d.d} · Woche ${d.w}</div><h1 style="margin-top:4px">${esc(d.t)}</h1><p class="muted" style="margin-top:6px">${esc(d.f)}</p>
      <div class="list" style="margin-top:12px">${cs.map(id => BY[id] ? caseRow(BY[id], d.d) : '').join('')}</div>
      <div class="row" style="margin-top:12px"><button class="btn primary" id="go">Starten</button>${lesson ? `<a class="btn" href="#lektion-${lesson.id}">Lektion: ${esc(lesson.t)}</a>` : ''}${d.mode ? '<button class="btn ghost" id="repick">Neu auslosen</button>' : ''}</div></section></div>`;
    bindOpen(app);
    $('#go').onclick = () => { const next = cs.find(id => !(ST.res[id] || []).some(r => r.day === d.d)) || cs[0]; CTX.day = d.d; go('fall-' + next); };
    const rp = $('#repick'); if (rp) rp.onclick = () => { delete ST.picks[d.d]; save(); vDay(n); };
  }

  // ---------- Bibliothek ----------
  function vLib() {
    const f = { cat: 'Alle', mod: 'Alle', ort: 'Alle', q: '' };
    app.innerHTML = `<div class="stack"><div><h1>Fälle</h1><p class="muted" style="margin-top:6px">${CASES.length} Fälle aus Neuro, Thorax, Kardio, Abdomen und MSK. Titel bleiben verborgen, bis du den Fall gelöst hast.</p></div>
      <section class="card stack">
        <div class="row" id="fcat">${['Alle', 'Neuro', 'Thorax', 'Kardio', 'Abdomen', 'MSK'].map((x, i) => `<button class="chip" data-v="${x}" aria-pressed="${i === 0}">${x}</button>`).join('')}</div>
        <div class="row" id="fmod">${['Alle', 'Röntgen', 'CT', 'MRT'].map((x, i) => `<button class="chip" data-v="${x}" aria-pressed="${i === 0}">${x}</button>`).join('')}<span class="sep"></span>${['Alle', 'Klinik', 'Praxis'].map((x, i) => `<button class="chip" data-o="${x}" aria-pressed="${i === 0}">${x === 'Alle' ? 'Klinik + Praxis' : x}</button>`).join('')}</div>
        <div class="row"><input type="search" id="q" placeholder="Suche (nur gelöste Titel, Klinik)" style="flex:1"><label class="row small"><input type="checkbox" id="hide" ${ST.hideTitles ? 'checked' : ''}> Titel verbergen</label></div>
      </section>
      <section class="card"><div class="list" id="liblist"></div></section></div>`;
    const draw = () => {
      const l = CASES.filter(c => (f.cat === 'Alle' || c.cat === f.cat) && (f.mod === 'Alle' || c.mod === f.mod) && (f.ort === 'Alle' || c.ort === f.ort || c.ort === 'Beides') && (!f.q || ((done(c.id) || !ST.hideTitles ? c.title + ' ' : '') + c.klinik).toLowerCase().includes(f.q.toLowerCase())));
      $('#liblist').innerHTML = l.length ? l.map(c => caseRow(c)).join('') : '<p class="muted">Keine Fälle für diesen Filter.</p>';
      bindOpen($('#liblist'));
    };
    const chips = (sel, key, attr) => app.querySelectorAll(sel + ' [data-' + attr + ']').forEach(b => b.onclick = () => { f[key] = b.dataset[attr]; app.querySelectorAll(sel + ' [data-' + attr + ']').forEach(x => x.setAttribute('aria-pressed', x === b)); draw(); });
    chips('#fcat', 'cat', 'v'); chips('#fmod', 'mod', 'v'); chips('#fmod', 'ort', 'o');
    $('#q').oninput = e => { f.q = e.target.value; draw(); };
    $('#hide').onchange = e => { ST.hideTitles = e.target.checked; save(); draw(); };
    draw();
  }

  // ---------- MSK-Kurs ----------
  function vMsk() {
    const msk = CASES.filter(c => c.cat === 'MSK');
    const solved = msk.filter(c => done(c.id)).length;
    app.innerHTML = `<div class="stack"><div><div class="eyebrow">Eigener Trainingsstrang</div><h1>MSK-Kurs</h1><p class="muted" style="margin-top:6px;max-width:65ch">Bewegungsapparat Schritt für Schritt: erst die Lektion mit Befundschema, dann die passenden Fälle. ${solved}/${msk.length} MSK-Fälle gelöst.</p></div>
      <div class="grid2">${LESSONS.map((l, i) => { const cs = l.cases.map(id => BY[id]).filter(Boolean); const k = cs.filter(c => done(c.id)).length; return `<a class="card" href="#lektion-${l.id}" style="text-decoration:none;color:inherit;display:flex;flex-direction:column;gap:6px"><span class="eyebrow">Lektion ${i}</span><h3>${esc(l.t)}</h3><p class="small muted">${esc(l.intro.slice(0, 140))}…</p><div class="row small"><span class="pill ${k === cs.length ? 'good' : k ? 'warn' : 'none'}">${k}/${cs.length} Fälle</span></div></a>`; }).join('')}</div></div>`;
  }
  function vKardio() {
    const kc = CASES.filter(c => c.cat === 'Kardio');
    const solved = kc.filter(c => done(c.id)).length;
    app.innerHTML = `<div class="stack"><div><div class="eyebrow">Zusatzblock</div><h1>Kardio-Kurs</h1><p class="muted" style="margin-top:6px;max-width:65ch">Kardiale Bildgebung Schritt für Schritt: Anatomie und Segmentmodell, Kalk-Score und Koronar-CTA, Kardio-MRT, Infarkt, Kardiomyopathien und kardiale Notfälle im CT. Arbeite die Schritte in Reihenfolge ab – jede Lektion endet mit Fällen. ${solved}/${kc.length} Kardio-Fälle gelöst.</p></div>
      <div class="list card">${KLESSONS.map((l, i) => { const cs = l.cases.map(id => BY[id]).filter(Boolean); const k = cs.filter(c => done(c.id)).length; return `<div class="item"><span class="stepnum">${i + 1}</span><div class="grow"><a href="#lektion-${l.id}" style="text-decoration:none;color:inherit"><h3>${esc(l.t.replace(/^Schritt \d+: /, ''))}</h3><p class="small muted" style="margin-top:2px">${esc(l.intro.slice(0, 150))}…</p></a></div>${cs.length ? `<span class="pill ${k === cs.length ? 'good' : k ? 'warn' : 'none'}">${k}/${cs.length}</span>` : '<span class="pill none">Lektion</span>'}</div>`; }).join('')}</div></div>`;
  }
  function bullseye() {
    const cx = 130, cy = 130, rings = [[118, 88, 6, 1], [88, 58, 6, 7], [58, 28, 4, 13]];
    const terr = n => [1, 2, 7, 8, 13, 14, 17].includes(n) ? 'lad' : [3, 4, 9, 10, 15].includes(n) ? 'rca' : 'lcx';
    const pt = (r, a) => [cx + r * Math.cos(a * Math.PI / 180), cy - r * Math.sin(a * Math.PI / 180)];
    let s = '';
    rings.forEach(([ro, ri, n, start]) => {
      const step = 360 / n, off = n === 6 ? 60 : 45;
      for (let i = 0; i < n; i++) {
        const a0 = off + i * step, a1 = a0 + step, seg = start + i;
        const [x0, y0] = pt(ro, a0), [x1, y1] = pt(ro, a1), [x2, y2] = pt(ri, a1), [x3, y3] = pt(ri, a0);
        const [tx, ty] = pt((ro + ri) / 2, (a0 + a1) / 2);
        s += `<path d="M${x0} ${y0} A${ro} ${ro} 0 0 0 ${x1} ${y1} L${x2} ${y2} A${ri} ${ri} 0 0 1 ${x3} ${y3} Z" fill="var(--${terr(seg)})" stroke="var(--surface)" stroke-width="2"/><text x="${tx}" y="${ty + 4}" text-anchor="middle" font-size="12" font-weight="600" fill="var(--surface)">${seg}</text>`;
      }
    });
    s += `<circle cx="${cx}" cy="${cy}" r="28" fill="var(--lad)" stroke="var(--surface)" stroke-width="2"/><text x="${cx}" y="${cy + 4}" text-anchor="middle" font-size="12" font-weight="600" fill="var(--surface)">17</text>`;
    const lab = (x, y, t, anc) => `<text x="${x}" y="${y}" text-anchor="${anc || 'middle'}" font-size="11" fill="var(--muted)">${t}</text>`;
    s += lab(130, 8, 'anterior') + lab(130, 262, 'inferior') + lab(-6, 134, 'septal', 'end') + lab(266, 134, 'lateral', 'start');
    return `<div class="row" style="align-items:center;gap:20px"><svg viewBox="-52 -6 364 276" width="320" style="max-width:100%" role="img" aria-label="17-Segment-Modell der AHA mit Koronarterritorien">${s}</svg>
      <div class="small stack" style="gap:6px;min-width:0"><b>17-Segment-Modell (AHA)</b><span>Außen: basal 1–6 · Mitte: mittventrikulär 7–12 · innen: apikal 13–16 · Zentrum: Apex 17</span><span><span class="sw" style="background:var(--lad)"></span>RIVA (LAD)</span><span><span class="sw" style="background:var(--rca)"></span>RCA</span><span><span class="sw" style="background:var(--lcx)"></span>RCX</span><span class="muted">Basal: 1 anterior, 2 anteroseptal, 3 inferoseptal, 4 inferior, 5 inferolateral, 6 anterolateral.</span></div></div>`;
  }
  function vLesson(id) {
    const l = ALL_LESSONS.find(x => x.id === id); if (!l) return vMsk();
    const kar = id.startsWith('kar');
    const idx = kar ? KLESSONS.indexOf(l) : -1, nextL = kar ? KLESSONS[idx + 1] : null;
    app.innerHTML = `<div class="stack"><a href="#${kar ? 'kardio' : 'msk'}" class="small">← ${kar ? 'Kardio-Kurs' : 'MSK-Kurs'}</a>
      <section class="card stack"><div><div class="eyebrow">${kar ? 'Kardio-Lektion ' + (idx + 1) + ' von ' + KLESSONS.length : 'MSK-Lektion'}</div><h1 style="margin-top:4px">${esc(l.t)}</h1></div><p style="max-width:68ch">${esc(l.intro)}</p></section>
      ${l.bullseye ? `<section class="card">${bullseye()}</section>` : ''}
      <div class="grid2">
        <section class="card"><h2>${kar ? 'Schritt für Schritt' : 'Befundschema'}</h2><ol style="margin:10px 0 0;padding-left:20px">${l.schema.map(s => `<li style="margin-top:6px">${esc(s)}</li>`).join('')}</ol></section>
        <div class="stack">
          <section class="card"><h2>Merke</h2><ul class="clean" style="margin-top:10px">${l.merke.map(s => `<li>${esc(s)}</li>`).join('')}</ul></section>
          <section class="card"><h2>Normwerte</h2><div class="tablewrap"><table class="norm" style="margin-top:8px">${l.norm.map(r => `<tr><td>${esc(r[0])}</td><td>${esc(r[1])}</td></tr>`).join('')}</table></div></section>
        </div>
      </div>
      ${l.cases.length ? `<section class="card"><h2>Fälle zur Lektion</h2><div class="list" style="margin-top:8px">${l.cases.map(id => BY[id] ? caseRow(BY[id]) : '').join('')}</div></section>` : ''}
      ${nextL ? `<a class="btn primary" href="#lektion-${nextL.id}" style="align-self:flex-start">Weiter: ${esc(nextL.t.replace(/^Schritt \d+: /, ''))}</a>` : ''}</div>`;
    bindOpen(app);
  }

  // ---------- Nachschlagen ----------
  function vWissen() {
    const R = window.RT_RULES;
    const cls = []; const seen = new Set();
    CASES.forEach(c => { if (c.cls && !seen.has(c.cls.n)) { seen.add(c.cls.n); cls.push({ n: c.cls.n, info: c.cls.info, cat: c.cat, id: c.id }); } });
    app.innerHTML = `<div class="stack"><h1>Nachschlagen</h1>
      <div class="grid2">
        <section class="card"><h2>Befundstruktur</h2><div class="list" style="margin-top:8px">${R.struktur.map(s => `<div class="item"><div class="grow"><b>${esc(s[0])}</b><div class="small muted">${esc(s[1])}</div></div></div>`).join('')}</div></section>
        <div class="stack">
          <section class="card"><h2>Gut diktiert</h2><ul class="clean small" style="margin-top:8px">${R.do.map(s => `<li>${esc(s)}</li>`).join('')}</ul></section>
          <section class="card"><h2>Vermeiden</h2><ul class="clean small" style="margin-top:8px">${R.dont.map(s => `<li>${esc(s)}</li>`).join('')}</ul></section>
        </div>
      </div>
      <section class="card"><h2>Wahrscheinlichkeits-Vokabular</h2><p class="small muted" style="margin-top:4px">Einheitliche Begriffe machen deine Beurteilung für Zuweiser lesbar.</p><div class="tablewrap"><table class="norm" style="margin-top:8px">${R.hedging.map(r => `<tr><td><b>${esc(r[0])}</b></td><td>${esc(r[1])}</td></tr>`).join('')}</table></div></section>
      <section class="card"><div class="row" style="justify-content:space-between"><h2>Klassifikationen (${cls.length})</h2><input type="search" id="clq" placeholder="z. B. Fisher, Bosniak, Weber"></div><div id="cllist" style="margin-top:8px"></div></section>
      <section class="card"><h2>Normalbefund-Bausteine</h2><p class="small muted" style="margin-top:4px">Zum Üben laut vorlesen oder als Gerüst kopieren.</p><div id="tpl" style="margin-top:8px"></div></section></div>`;
    const drawCl = q => { $('#cllist').innerHTML = cls.filter(c => !q || (c.n + c.info).toLowerCase().includes(q.toLowerCase())).map(c => `<details class="sec"><summary>${esc(c.n)} <span class="tag${c.cat === 'MSK' ? ' msk' : ''}">${esc(c.cat)}</span></summary><p class="small" style="max-width:75ch">${esc(c.info)}</p></details>`).join(''); };
    drawCl(''); $('#clq').oninput = e => drawCl(e.target.value);
    $('#tpl').innerHTML = RT_TEMPLATES.map((t, i) => `<details class="sec"><summary>${esc(t.t)}</summary><div class="model">${esc(t.x)}</div><button class="btn ghost small" data-copy="${i}" style="margin-top:8px">Kopieren</button></details>`).join('');
    app.querySelectorAll('[data-copy]').forEach(b => b.onclick = () => copyText(RT_TEMPLATES[+b.dataset.copy].x, b));
  }
  function copyText(t, btn) {
    const ok = () => toast('Kopiert');
    try { navigator.clipboard.writeText(t).then(ok, () => fallbackSel(btn)); } catch (e) { fallbackSel(btn); }
  }
  function fallbackSel(btn) { const m = btn.previousElementSibling; if (m) { const r = document.createRange(); r.selectNodeContents(m); const s = getSelection(); s.removeAllRanges(); s.addRange(r); toast('Text markiert – jetzt kopieren'); } }

  // ---------- Fortschritt ----------
  function vProg() {
    const cats = ['Neuro', 'Thorax', 'Kardio', 'Abdomen', 'MSK'];
    const hist = Object.entries(ST.res).flatMap(([id, a]) => a.map(r => Object.assign({ id }, r))).sort((a, b) => b.t - a.t);
    app.innerHTML = `<div class="stack"><h1>Fortschritt</h1>
      <section class="card"><h2>Nach Bereich</h2><div style="margin-top:10px;display:flex;flex-direction:column;gap:12px">${cats.map(cat => {
        const cs = CASES.filter(c => c.cat === cat); const sc = cs.map(c => best(c.id)).filter(x => x != null); const a = sc.length ? Math.round(sc.reduce((x, y) => x + y, 0) / sc.length) : 0;
        return `<div><div class="row" style="justify-content:space-between"><b>${cat}</b><span class="small muted" style="font-variant-numeric:tabular-nums">${sc.length}/${cs.length} gelöst · Ø ${sc.length ? a + ' %' : '–'}</span></div><div style="height:10px;background:var(--surface2);border:1px solid var(--line);border-radius:6px;overflow:hidden;margin-top:6px"><span style="display:block;height:100%;width:${a}%;background:${a >= 80 ? 'var(--good)' : a >= 55 ? 'var(--warn)' : 'var(--bad)'}"></span></div></div>`;
      }).join('')}</div></section>
      <section class="card"><h2>Verlauf</h2><div class="list" style="margin-top:8px">${hist.length ? hist.slice(0, 40).map(r => `<div class="item"><div class="grow"><button class="linkish" data-open="${r.id}"><b>${esc(BY[r.id] ? BY[r.id].title : r.id)}</b><div class="small muted">${new Date(r.t).toLocaleString('de-DE', { dateStyle: 'short', timeStyle: 'short' })} · ${Math.round(r.dur / 60)} min${r.day ? ' · Tag ' + r.day : ''}</div></button></div>${scorePill(r.s)}</div>`).join('') : '<p class="muted">Noch keine ausgewerteten Diktate. Starte mit Tag 1.</p>'}</div></section>
      <section class="card stack"><h2>Diktat & KI</h2>
        <label class="row small"><input type="checkbox" id="s-medfix" ${ST.set.medfix ? 'checked' : ''}> Fachwort-Korrektur beim Diktieren und vor dem Auswerten (offline, z. B. „hyper dense“ → „hyperdense“, „12 Millimeter“ → „12 mm“)</label>
        <label class="row small"><input type="checkbox" id="s-aifix" ${ST.set.aiFix ? 'checked' : ''}> Vor dem Auswerten mit KI korrigieren (nur Sprache/Begriffe – keine inhaltlichen Ergänzungen)</label>
        <div id="s-ai-note" class="small muted"></div>
        <div class="stack" id="s-or" style="gap:8px">
          <p class="small">Für die Handy-App: kostenlosen Schlüssel bei <a href="https://openrouter.ai/keys" target="_blank" rel="noopener">openrouter.ai/keys</a> erstellen und hier einfügen. Er wird nur auf diesem Gerät gespeichert. Genutzt werden ausschließlich kostenlose Modelle (Endung „:free“); fällt eins aus, wird automatisch das nächste versucht. Übertragen wird nur dein Diktattext.</p>
          <input type="password" id="s-key" placeholder="OpenRouter-Schlüssel (sk-or-…)" value="${esc(ST.set.orKey)}" autocomplete="off">
          <input type="text" id="s-models" value="${esc(ST.set.orModels)}" aria-label="Kostenlose Modelle (kommagetrennt)">
          <div class="row"><button class="btn small" id="s-save">Speichern</button><button class="btn ghost small" id="s-test">Testen</button><span class="small muted" id="s-msg"></span></div>
        </div>
      </section>
      <section class="card stack"><h2>Zurücksetzen</h2><p class="small muted">Löscht Ergebnisse, Entwürfe und den Startzeitpunkt des Plans auf diesem Gerät.</p><div id="resetbox"><button class="btn danger" id="reset">Fortschritt zurücksetzen</button></div></section></div>`;
    bindOpen(app);
    $('#s-medfix').onchange = e => { ST.set.medfix = e.target.checked; save(); };
    $('#s-aifix').onchange = e => { ST.set.aiFix = e.target.checked; save(); };
    getSampler().then(s => { if (s) { $('#s-ai-note').textContent = 'In dieser Version korrigiert Claude – kein Schlüssel nötig.'; $('#s-or').hidden = true; } });
    $('#s-save').onclick = () => { ST.set.orKey = $('#s-key').value.trim(); ST.set.orModels = $('#s-models').value.trim() || ST.set.orModels; save(); $('#s-msg').textContent = 'Gespeichert'; };
    $('#s-test').onclick = async () => { $('#s-save').click(); $('#s-msg').textContent = 'Teste …'; try { const f = await aiFix({ mod: 'CT', img: { reg: 'kopf' } }, 'befund hyper denser sichelförmiger rand saum rechts zwölf millimeter beurteilung akutes sub durales hämatom'); $('#s-msg').textContent = 'OK (' + f.by + '): ' + f.text.slice(0, 80); } catch (e) { $('#s-msg').textContent = 'Fehler: ' + (e.message || e.code || 'unbekannt'); } };
    $('#reset').onclick = () => { $('#resetbox').innerHTML = `<div class="confirm stack"><b>Wirklich alles löschen?</b><div class="row"><button class="btn danger" id="yes">Ja, löschen</button><button class="btn" id="no">Abbrechen</button></div></div>`; $('#no').onclick = vProg; $('#yes').onclick = () => { ST = { v: 1, start: new Date().toISOString().slice(0, 10), res: {}, picks: {}, drafts: {}, hideTitles: true }; save(); toast('Fortschritt gelöscht'); vProg(); }; };
  }

  // ---------- Fallansicht ----------
  const SER = { cine: 'Cine SSFP', lge: 'LGE', stir: 'T2-STIR', perf: 'Perfusion', ct: 'CT nativ', ctv: 'CT venös', cta: 'CT arteriell', t1: 'T1', t2: 'T2', flair: 'FLAIR', dwi: 'DWI b1000', adc: 'ADC', t1km: 'T1 + KM', pdfs: 'PD fs', xr: 'Röntgen' };
  const VIEWN = { pa: 'p.a.', lat: 'seitlich', ap: 'a.p.', dp: 'd.p.', y: 'Y-Aufnahme' };
  const WNAME = { koro: 'Koronar', hirn: 'Hirn', subdural: 'Subdural', weichteil: 'Weichteil', leber: 'Leber', lunge: 'Lunge', knochen: 'Knochen', angio: 'Angio' };
  const ORIENT = { kopf: ['R', 'L', 'A', 'P'], thorax: ['R', 'L', 'A', 'P'], abdomen: ['R', 'L', 'A', 'P'], becken: ['R', 'L', 'A', 'P'], lws: ['A', 'P', 'Kr', 'Ka'], knie: ['A', 'P', 'Kr', 'Ka'], schulter: ['Lat', 'Med', 'Kr', 'Ka'], herzsax: ['Sept', 'Lat', 'Ant', 'Inf'] };

  function cleanupCase() {
    if (viewer) { viewer.destroy(); viewer = null; }
    if (dict && dict.stop) { try { dict.stop(); } catch (e) { } }
    if (CASE_T) { clearInterval(CASE_T); CASE_T = null; }
  }
  let CASE_T = null;

  function vCase(id) {
    const c = BY[id]; if (!c) return vLib();
    const day = CTX.day ? PLAN.find(p => p.d === CTX.day) : null;
    const queue = day ? dayCases(day) : null;
    const qpos = queue ? queue.indexOf(id) : -1;
    app.innerHTML = `<div class="stack">
      <div class="row" style="justify-content:space-between"><div class="row small">${day ? `<a href="#tag-${day.d}">← Tag ${day.d}: ${esc(day.t)}</a><span class="muted">Fall ${qpos + 1}/${queue.length}</span>` : '<a href="#faelle">← Fälle</a>'}</div><span class="timer" id="tm">00:00</span></div>
      <div class="caselayout">
        <div class="stack" style="gap:12px">
          <section class="card clin"><div class="row" style="gap:6px"><span class="tag${c.cat === 'MSK' ? ' msk' : c.cat === 'Kardio' ? ' kar' : ''}">${esc(c.cat)}</span><span class="tag">${esc(c.mod)} ${esc(regName(c))}</span><span class="tag">${esc(c.ort === 'Beides' ? 'Klinik/Praxis' : c.ort)}</span>${c.lesson ? `<a class="tag" href="#lektion-${c.lesson}">Lektion</a>` : ''}</div>
            <p style="margin-top:10px"><b>Klinik:</b> ${esc(c.klinik)}</p><p><b>Fragestellung:</b> ${esc(c.frage)}</p></section>
          <section class="viewer" id="viewer"></section>
        </div>
        <div class="stack" style="gap:12px">
          <section class="card stack">
            <div class="row" style="justify-content:space-between"><h2>Dein Befund</h2><span class="small muted" id="wc">0 Wörter</span></div>
            <div class="dictbar">
              <button class="mic" id="mic" title="Diktieren" aria-label="Diktieren" hidden><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/></svg></button>
              <button class="btn ghost small" id="skel">Gerüst einfügen</button>
              <button class="btn ghost small" id="medfix" title="Fachbegriffe, Zahlen und Einheiten korrigieren">Fachbegriffe korrigieren</button>
              <span class="small muted" id="michint"></span>
            </div>
            <textarea id="dictat" placeholder="Diktiere oder tippe deinen Befund …&#10;&#10;Tipp: Sprachbefehle „Punkt“, „Komma“, „Doppelpunkt“, „neue Zeile“, „Absatz“ werden umgesetzt."></textarea>
            <div id="fixbox"></div>
            <div class="row"><button class="btn primary" id="eval">Auswerten</button><button class="btn ghost" id="reveal">Lösung ansehen</button></div>
          </section>
          <div id="result"></div>
        </div>
      </div></div>`;
    // Viewer
    viewer = makeViewer($('#viewer'), c);
    // Timer
    const t0 = Date.now();
    CASE_T = setInterval(() => { const s = Math.round((Date.now() - t0) / 1000); const el = $('#tm'); if (el) el.textContent = String(Math.floor(s / 60)).padStart(2, '0') + ':' + String(s % 60).padStart(2, '0'); }, 1000);
    // Text
    const ta = $('#dictat');
    ta.value = ST.drafts[id] || '';
    const wc = () => { $('#wc').textContent = (ta.value.trim() ? ta.value.trim().split(/\s+/).length : 0) + ' Wörter'; };
    wc();
    ta.addEventListener('input', () => { ST.drafts[id] = ta.value; save(); wc(); });
    $('#skel').onclick = () => { const sk = `${c.mod} ${regName(c)}. Klinik: ${c.frage} Keine Voraufnahmen.\nBefund: \n\nBeurteilung: \n1. `; ta.value = ta.value ? ta.value + '\n' + sk : sk; ta.dispatchEvent(new Event('input')); ta.focus(); };
    setupDictation(ta);
    const runEval = (txt, fixInfo) => {
      const r = evaluate(c, txt);
      const dur = Math.round((Date.now() - t0) / 1000);
      (ST.res[id] = ST.res[id] || []).push({ s: r.score, t: Date.now(), dur, day: CTX.day || null });
      save();
      showResult(c, r, txt, { queue, qpos, day, fix: fixInfo });
    };
    $('#medfix').onclick = () => { const o = ta.value, n = medFix(o); if (n === o) { toast('Keine Fachbegriff-Korrekturen nötig.'); return; } ta.value = n; ta.dispatchEvent(new Event('input')); $('#fixbox').innerHTML = `<div class="ai small"><b>Fachbegriffe korrigiert</b> <button class="btn ghost small" id="undofix">Rückgängig</button><div class="diff" style="margin-top:6px">${wordDiff(o, n)}</div></div>`; $('#undofix').onclick = () => { ta.value = o; ta.dispatchEvent(new Event('input')); $('#fixbox').innerHTML = ''; }; };
    $('#eval').onclick = async () => {
      const orig = ta.value.trim();
      if (orig.split(/\s+/).length < 5) { toast('Diktiere zuerst einen Befund (mind. ein paar Sätze).'); return; }
      let txt = ST.set.medfix ? medFix(orig) : orig;
      let fixInfo = txt !== orig ? { orig, by: 'Fachwort-Korrektur' } : null;
      if (ST.set.aiFix && await aiAvailable()) {
        const btn = $('#eval'); btn.disabled = true; btn.textContent = 'KI korrigiert …';
        try { const f = await aiFix(c, txt); if (f.text && f.text.length > txt.length * 0.5) { fixInfo = { orig, by: f.by }; txt = f.text; } }
        catch (e) { toast(e && e.code === 'nokey' ? 'KI-Korrektur: Kein OpenRouter-Schlüssel hinterlegt (Fortschritt → Diktat & KI).' : 'KI-Korrektur gerade nicht verfügbar – ausgewertet ohne KI.'); }
        btn.disabled = false; btn.textContent = 'Auswerten';
      }
      if (fixInfo) { ta.value = txt; ST.drafts[id] = txt; save(); ta.dispatchEvent(new Event('input')); }
      runEval(txt, fixInfo);
    };
    $('#reveal').onclick = () => showResult(c, null, ta.value.trim(), { queue, qpos, day });
  }

  // ---------- Fachwort-Korrektur (offline) ----------
  const LEX = (() => {
    const m = new Map();
    const add = w => { if (w.length < 5) return; const k = w.toLowerCase(); if (!m.has(k)) m.set(k, w); };
    const extra = 'hyperdens hypodens isodens hyperintens hypointens isointens subdural epidural subarachnoidal intrazerebral intrakraniell intraparenchymal extraaxial intraaxial periventrikulär juxtakortikal infratentoriell supratentoriell Mittellinienverlagerung Mittellinie Seitenventrikel Vorderhorn Hinterhorn Temporalhorn Zisternen Sulci Kalotte Knochenfenster Weichteilfenster Lungenfenster Kontrastmittel KM-Anreicherung Enhancement Diffusionsrestriktion Raumforderung Konsolidierung Transparenzminderung Aerobronchogramm Pleuraerguss Pneumothorax Atelektase Infiltrat Rundherd Lymphknoten Lymphadenopathie Mediastinum mediastinal hilär Kardiomegalie Stauung Kerley-B-Linien Zwerchfell Recessus phrenicocostalis Pneumoperitoneum Aszites Fettgewebsimbibierung Wandverdickung Divertikulitis Appendizitis Cholezystitis Pankreatitis Ileus Kalibersprung Harnstau Konkrement Nierenbeckenkelchsystem Aneurysma Dissektion Dissektionsmembran Thrombus Embolie Lungenarterienembolie Hämatom Kontusion Fraktur Frakturlinie Dislokation disloziert undisloziert Fragment Fehlstellung Gelenkspalt Gelenkspaltverschmälerung Osteophyten Sklerosierung subchondral Knochenmarködem Bandscheibe Bandscheibenvorfall Protrusion Extrusion Sequester Spinalkanal Neuroforamen Rezessus Myelon Konus Wirbelkörper Deckplatte Grundplatte Hinterkante Meniskus Innenmeniskus Außenmeniskus Hinterhorn Kreuzband Supraspinatussehne Rotatorenmanschette Gelenkerguss Fettpolster Epiphysenfuge metaphysär diaphysär epiphysär Spätanreicherung transmural subendokardial subepikardial midmyokardial Myokard Perikard Perikarderguss Ventrikel Vorhof Ejektionsfraktion Beurteilung Voraufnahmen Voruntersuchung Fragestellung Empfehlung Verlaufskontrolle unauffällig regelrecht altersentsprechend Normalbefund Klassifikation Glioblastom Meningeom Metastasen Hydrozephalus Infarkt Ischämie Blutung Aspiration Emphysem Bronchiektasen Honigwabenmuster retikulär Milchglas'.split(' ');
    extra.forEach(add);
    (window.RT_CASES || []).forEach(c => { [c.befund, c.beurteilung, c.dx && c.dx.t, c.cls && c.cls.a].concat(c.find.map(f => f.t)).join(' ').split(/[^\p{L}\-]+/u).forEach(add); });
    return m;
  })();
  function lev(a, b, max) {
    if (Math.abs(a.length - b.length) > max) return max + 1;
    let prev = Array.from({ length: b.length + 1 }, (_, i) => i);
    for (let i = 1; i <= a.length; i++) {
      const cur = [i]; let best = i;
      for (let j = 1; j <= b.length; j++) { cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); best = Math.min(best, cur[j]); }
      if (best > max) return max + 1;
      prev = cur;
    }
    return prev[b.length];
  }
  const LEXKEYS = [...LEX.keys()];
  function caseLike(src, w) { return /^\p{Lu}/u.test(src) && !/^\p{Lu}/u.test(w) ? w[0].toUpperCase() + w.slice(1) : w; }
  const NUMW = { null: 0, eins: 1, ein: 1, eine: 1, einem: 1, zwei: 2, drei: 3, vier: 4, fünf: 5, sechs: 6, sieben: 7, acht: 8, neun: 9, zehn: 10, elf: 11, zwölf: 12, dreizehn: 13, vierzehn: 14, fünfzehn: 15, sechzehn: 16, siebzehn: 17, achtzehn: 18, neunzehn: 19, zwanzig: 20, dreißig: 30, vierzig: 40, fünfzig: 50, sechzig: 60, siebzig: 70, achtzig: 80, neunzig: 90, hundert: 100 };
  function numWord(w) {
    w = w.toLowerCase();
    if (NUMW[w] != null) return NUMW[w];
    const m = w.match(/^(ein|zwei|drei|vier|fünf|sechs|sieben|acht|neun)und(zwanzig|dreißig|vierzig|fünfzig|sechzig|siebzig|achtzig|neunzig)$/);
    return m ? NUMW[m[1] === 'ein' ? 'eins' : m[1]] + NUMW[m[2]] : null;
  }
  function medFix(t) {
    t = t.replace(/\b([\p{L}]+)(?=\s+(?:Millimetern?|Zentimetern?|Millilitern?|mm|cm|ml|Prozent|Grad|Hounsfield)\b)/giu, (m, w) => { const n = numWord(w); return n == null ? m : String(n); });
    t = t.replace(/(\d)\s*Komma\s*(\d)/gi, '$1,$2').replace(/(\d),\s+(\d)/g, '$1,$2')
      .replace(/(\d)\s*(?:mal|x)\s*(\d)/gi, '$1 x $2')
      .replace(/(\d)\s*Millimetern?\b/gi, '$1 mm').replace(/(\d)\s*Zentimetern?\b/gi, '$1 cm').replace(/(\d)\s*Millilitern?\b/gi, '$1 ml')
      .replace(/(\d)\s*(?:Hounsfield[- ]?Einheiten|Hounsfield Units?)\b/gi, '$1 HE').replace(/(\d)\s*Prozent\b/gi, '$1 %').replace(/(\d)\s*Grad\b/g, '$1°');
    const parts = t.split(/(\s+)/);
    const out = [];
    for (let i = 0; i < parts.length; i++) {
      const w = parts[i];
      if (!w || /^\s+$/.test(w)) { out.push(w); continue; }
      const m = w.match(/^([^\p{L}]*)([\p{L}\-]+)([^\p{L}]*)$/u);
      if (!m) { out.push(w); continue; }
      // Zusammenziehen getrennt erkannter Komposita (2–3 Wörter)
      let merged = false;
      for (const n of [3, 2]) {
        if (i + 2 * (n - 1) >= parts.length) continue;
        const ws = []; let ok = true;
        for (let k = 0; k < n; k++) { const p = parts[i + 2 * k]; const mm = p && p.match(/^([^\p{L}]*)([\p{L}\-]+)([^\p{L}]*)$/u); if (!mm || (k > 0 && mm[1]) || (k < n - 1 && mm[3]) || (k > 0 && !/^\s+$/.test(parts[i + 2 * k - 1]) )) { ok = false; break; } ws.push(mm); }
        if (!ok) continue;
        const joined = ws.map(x => x[2]).join('').toLowerCase();
        if (joined.length >= 8 && LEX.has(joined)) { out.push(ws[0][1] + caseLike(ws[0][2], LEX.get(joined)) + ws[n - 1][3]); i += 2 * (n - 1); merged = true; break; }
      }
      if (merged) continue;
      const core = m[2], low = core.toLowerCase();
      if (core.length >= 7 && !LEX.has(low)) {
        const max = core.length >= 11 ? 2 : 1;
        let best = null, bd = max + 1, ties = 0;
        for (const k of LEXKEYS) { if (k[0] !== low[0]) continue; const d = lev(low, k, max); if (d < bd) { bd = d; best = k; ties = 0; } else if (d === bd) ties++; }
        if (best && bd <= max && !ties) { out.push(m[1] + caseLike(core, LEX.get(best)) + m[3]); continue; }
      }
      out.push(w);
    }
    return out.join('');
  }
  function wordDiff(a, b) {
    const A = a.split(/(\s+)/), B = b.split(/(\s+)/);
    const n = A.length, m = B.length;
    if (n * m > 400000) return esc(b);
    const dp = Array.from({ length: n + 1 }, () => new Uint16Array(m + 1));
    for (let i = n - 1; i >= 0; i--) for (let j = m - 1; j >= 0; j--) dp[i][j] = A[i] === B[j] ? dp[i + 1][j + 1] + 1 : Math.max(dp[i + 1][j], dp[i][j + 1]);
    let i = 0, j = 0, h = '';
    while (i < n && j < m) {
      if (A[i] === B[j]) { h += esc(B[j]); i++; j++; }
      else if (dp[i + 1][j] >= dp[i][j + 1]) { if (A[i].trim()) h += '<del>' + esc(A[i]) + '</del>'; i++; }
      else { h += B[j].trim() ? '<ins>' + esc(B[j]) + '</ins>' : esc(B[j]); j++; }
    }
    while (i < n) { if (A[i].trim()) h += '<del>' + esc(A[i]) + '</del>'; i++; }
    while (j < m) { h += B[j].trim() ? '<ins>' + esc(B[j]) + '</ins>' : esc(B[j]); j++; }
    return h;
  }

  // ---------- KI-Korrektur des Diktats ----------
  const FIX_PROMPT = (c, txt) => `Du bist Schreibkraft in einer deutschen Radiologie. Der folgende Befund wurde per Spracherkennung diktiert. Korrigiere NUR: Erkennungsfehler, falsch geschriebene oder zerrissene medizinische Fachbegriffe (zusammengeschrieben, z. B. „Frakturnachweis“), Grammatik, Satzzeichen und Groß-/Kleinschreibung. Schreibe Messwerte immer als Ziffern mit abgekürzter Einheit (12 mm, 3,5 x 2 cm, 15 ml, 60 HE). Das Wort „Befund:“ steht nur einmal als Abschnittsüberschrift. Gliedere in die Abschnitte "Befund:" und "Beurteilung:", falls der Diktierende das erkennbar so meint.
STRENG VERBOTEN: Befunde, Diagnosen, Messwerte, Seitenangaben, Klassifikationen oder Empfehlungen hinzufügen, weglassen oder inhaltlich ändern. Wenn etwas inhaltlich falsch ist, lass es stehen. Antworte ausschließlich mit dem korrigierten Befundtext, ohne Kommentar.
Untersuchung zur Orientierung: ${c.mod} ${regName(c)}.

DIKTAT:
${txt}`;
  async function aiFix(c, txt) {
    const s = await getSampler();
    if (s) { const r = await s(FIX_PROMPT(c, txt), { modelTier: 'quick', cache: false }); return { text: (r.text || '').trim(), by: 'Claude' }; }
    if (!ST.set.orKey) throw { code: 'nokey' };
    const models = ST.set.orModels.split(',').map(x => x.trim()).filter(Boolean);
    const res = await fetch('https://openrouter.ai/api/v1/chat/completions', {
      method: 'POST', headers: { 'Content-Type': 'application/json', 'Authorization': 'Bearer ' + ST.set.orKey, 'X-Title': 'Diktat-Trainer Radiologie' },
      body: JSON.stringify({ models, messages: [{ role: 'user', content: FIX_PROMPT(c, txt) }], temperature: 0.1, max_tokens: 3000, reasoning: { enabled: false } })
    });
    const j = await res.json().catch(() => ({}));
    if (!res.ok) throw { code: 'http', message: (j.error && j.error.message) || ('HTTP ' + res.status) };
    const out = (((j.choices || [])[0] || {}).message || {}).content || '';
    return { text: out.replace(/^```\w*\n?|```$/g, '').trim(), by: j.model || 'OpenRouter' };
  }
  function aiAvailable() { return getSampler().then(s => !!s || !!ST.set.orKey); }

  // ---------- Diktat ----------
  function spoken(s) {
    return s.replace(/\s*\b(neue zeile|neuer zeile)\b\s*/gi, '\n').replace(/\s*\babsatz\b\s*/gi, '\n\n').replace(/\s*\bdoppelpunkt\b/gi, ':').replace(/\s*\bpunkt\b/gi, '.').replace(/\s*\bkomma\b/gi, ',').replace(/\s*\bsemikolon\b/gi, ';').replace(/\s*\bbindestrich\b\s*/gi, '-').replace(/\bschrägstrich\b/gi, '/');
  }
  function insertText(ta, s) {
    s = spoken(s);
    if (ST.set.medfix) s = medFix(s);
    const v = ta.value, pos = ta.selectionStart != null && document.activeElement === ta ? ta.selectionStart : v.length;
    const before = v.slice(0, pos), after = v.slice(pos);
    const sep = before && !/[\s\n]$/.test(before) && !/^[.,:;]/.test(s) ? ' ' : '';
    let ins = sep + s;
    if (/[.:\n]\s*$/.test(before) || !before.trim()) ins = ins.replace(/^(\s*)(\p{L})/u, (m, a, b) => a + b.toUpperCase());
    ta.value = before + ins + after;
    ta.selectionStart = ta.selectionEnd = (before + ins).length;
    ta.dispatchEvent(new Event('input'));
  }
  let claudeDict = null, claudeDictTried = false;
  function setupDictation(ta) {
    const mic = $('#mic'), hint = $('#michint');
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    const useClaude = d => {
      mic.hidden = false; hint.textContent = '';
      let partialEl = null;
      d.onFinal(({ text }) => { if (text) insertText(ta, text); hint.textContent = ''; });
      d.onPartial(({ text }) => { hint.textContent = text ? '… ' + text.slice(-60) : ''; });
      d.onState(({ state, reason }) => { mic.dataset.state = state; if (state === 'idle' && reason && !['stopped', 'viewer_stopped', 'hidden'].includes(reason)) hint.textContent = reason === 'not_granted' ? 'Mikrofon nicht freigegeben – bitte tippen.' : 'Diktat nicht verfügbar (' + reason + ').'; });
      mic.onclick = () => { if (d.active()) { d.stop(); return; } d.start({ language: 'de' }).catch(e => { hint.textContent = e && e.code === 'not_granted' ? 'Mikrofon nicht freigegeben – bitte tippen.' : e && e.code === 'unavailable' ? 'Diktat hier nicht verfügbar.' : ''; }); };
      dict = d;
    };
    const useSR = () => {
      mic.hidden = false;
      let rec = null, on = false;
      mic.onclick = () => {
        if (on) { rec && rec.stop(); return; }
        rec = new SR(); rec.lang = 'de-DE'; rec.continuous = true; rec.interimResults = true;
        rec.onresult = e => { let interim = ''; for (let i = e.resultIndex; i < e.results.length; i++) { const r = e.results[i]; if (r.isFinal) insertText(ta, r[0].transcript.trim()); else interim += r[0].transcript; } hint.textContent = interim ? '… ' + interim.slice(-60) : ''; };
        rec.onend = () => { on = false; mic.dataset.state = 'idle'; hint.textContent = ''; };
        rec.onerror = e => { hint.textContent = e.error === 'not-allowed' ? 'Mikrofon nicht freigegeben – bitte tippen.' : ''; };
        try { rec.start(); on = true; mic.dataset.state = 'listening'; } catch (e) { }
      };
      dict = { stop: () => rec && rec.stop() };
    };
    const fallback = () => { if (SR) useSR(); else { mic.hidden = true; hint.textContent = 'Tipp: Nutze die Mikrofon-Taste deiner Handy-Tastatur zum Diktieren.'; } };
    if (claudeDict) return useClaude(claudeDict);
    if (window.claude && window.claude.use && !claudeDictTried) {
      claudeDictTried = true;
      fallback();
      window.claude.use('dictation').then(d => { if (d) { claudeDict = d; if (document.body.contains(mic)) useClaude(d); } }).catch(() => { });
    } else fallback();
  }

  // ---------- Auswertung ----------
  function norm(s) { return ' ' + String(s).toLowerCase().replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue').replace(/ß/g, 'ss').replace(/[„“"()]/g, ' ').replace(/\s+/g, ' ') + ' '; }
  const NEG_BEFORE = /(kein|keine|keinen|keiner|keinem|keines|ohne|nicht|weder|noch|ausschluss)\b[^.;\n]{0,45}$/;
  const NEG_AFTER = /^[^.;\n]{0,30}(ausgeschlossen|nicht nachweisbar|nicht abgrenzbar|nicht vorhanden|nicht erkennbar|nicht sichtbar)/;
  function occurrences(text, kw) {
    const k = norm(kw).trim();
    const out = [];
    if (k === 'mm' || k === 'cm' || k === 'ml') {
      const re = new RegExp('\\d+([.,]\\d+)?\\s?(x\\s?\\d+([.,]\\d+)?\\s?)*' + k + '\\b', 'g'); let m;
      while ((m = re.exec(text))) out.push(m.index);
      return out;
    }
    if (k === '°' || k === '%') { const re = new RegExp('\\d+\\s?' + (k === '%' ? '%' : '°'), 'g'); let m; while ((m = re.exec(text))) out.push(m.index); return out; }
    if (k.length <= 3) {
      const re = new RegExp('(^|[^a-z0-9])' + k.replace(/[.*+?^${}()|[\]\\/]/g, '\\$&') + '(?=[^a-z0-9]|$)', 'g'); let m;
      while ((m = re.exec(text))) out.push(m.index + m[1].length);
      return out;
    }
    let i = text.indexOf(k);
    while (i >= 0) { out.push(i); i = text.indexOf(k, i + 1); }
    return out;
  }
  function negated(text, idx) {
    const before = text.slice(Math.max(0, idx - 60), idx);
    const sb = before.split(/[.;\n]/).pop().replace(/(nicht|kaum)[- ]?(disloz|verschob|erweiter|anreicher|sicher|eindeutig|komplett|vollstaendig|wesentlich|relevant|raumforder|verkalk|frisch|abgekapsel|verdraeng|dislok|eingeeng|beurteilbar|mehr)\w*/g, ' ');
    if (NEG_BEFORE.test(sb)) return true;
    const after = text.slice(idx, idx + 60);
    return NEG_AFTER.test(after);
  }
  function match(text, kws) {
    let pos = false, neg = false;
    for (const kw of kws) for (const i of occurrences(text, kw)) { if (negated(text, i)) neg = true; else pos = true; }
    return { pos, neg, any: pos || neg };
  }
  function evaluate(c, raw) {
    const text = norm(raw);
    const beuIdx = text.search(/beurteilung|zusammenfassung|impression|fazit/);
    const beu = beuIdx >= 0 ? text.slice(beuIdx) : '';
    let W = 0, Earn = 0;
    const items = c.find.map(f => {
      W += f.w;
      const m = match(text, f.k);
      let st;
      if (f.any) st = m.any ? 'ok' : 'miss';
      else if (f.neg) st = m.neg ? 'ok' : m.pos ? 'wrong' : 'miss';
      else st = m.pos ? 'ok' : m.neg ? 'negated' : 'miss';
      if (st === 'ok') Earn += f.w;
      return Object.assign({ st }, f);
    });
    const dxm = match(text, c.dx.k);
    const dxOk = dxm.pos, dxInBeu = beu && match(beu, c.dx.k).pos;
    const clsOk = c.cls ? match(text, c.cls.k).pos : null;
    const hints = [];
    let struct = 0;
    if (beuIdx >= 0) struct += 4; else hints.push({ t: 'bad', m: 'Keine „Beurteilung“ abgesetzt. Trenne Befund (Beschreibung) und Beurteilung (Interpretation, Antwort auf die Frage).' });
    if (/voraufnahme|voruntersuchung|vergleich|vorbefund|keine voraufnahmen/.test(text)) struct += 2; else hints.push({ t: 'warn', m: 'Vergleich mit Voraufnahmen nicht erwähnt („Keine Voraufnahmen“ oder „Im Vergleich zu …“).' });
    if (c.measure) { if (/\d+([.,]\d+)?\s?(mm|cm|ml)\b/.test(text)) struct += 2; else hints.push({ t: 'warn', m: 'Keine Messwerte angegeben – hier gehört mindestens eine Größenangabe in mm/cm (bzw. ml) dazu.' }); } else struct += 2;
    let sideErr = false;
    if (c.side) {
      const want = c.side === 'rechts' ? /rechts|rechtsseitig|rechter|rechten|rechte/ : /links|linksseitig|linker|linken|linke/;
      const other = c.side === 'rechts' ? /links|linksseitig|linker|linken|linke/ : /rechts|rechtsseitig|rechter|rechten|rechte/;
      if (want.test(text)) struct += 2; else if (other.test(text)) { sideErr = true; hints.unshift({ t: 'bad', m: `Seitenfehler: Der Befund liegt ${c.side} – du hast nur die Gegenseite genannt. Im Viewer gilt bei axialen Bildern: Patient rechts = Bildschirm links (Marker „R“).` }); } else hints.push({ t: 'warn', m: `Seitenangabe fehlt (Befund ${c.side}).` });
    } else struct += 2;
    if (dxOk && !dxInBeu && beuIdx >= 0) hints.push({ t: 'warn', m: 'Die Diagnose steht im Befund, aber nicht in der Beurteilung – die Beurteilung muss die Fragestellung beantworten.' });
    const hedge = (text.match(/fraglich|eventuell|evtl|nicht sicher auszuschliessen|nicht auszuschliessen|nicht ausgeschlossen werden|moeglicherweise|unter umstaenden/g) || []).length;
    if (hedge > 2) hints.push({ t: 'warn', m: `${hedge} Absicherungs-Formulierungen („fraglich“, „evtl.“, „nicht auszuschließen“) – lege dich klarer fest (siehe Wahrscheinlichkeits-Vokabular).` });
    if (/\bre\.|\bli\.|\bbds\./.test(text)) hints.push({ t: 'warn', m: 'Seitenabkürzungen („re.“, „li.“, „bds.“) vermeiden – ausschreiben.' });
    const words = raw.trim().split(/\s+/).length;
    if (words < 30) hints.push({ t: 'warn', m: `Sehr kurz (${words} Wörter) – relevante Negativbefunde und Begleitbefunde ergänzen.` });
    if (words > 380) hints.push({ t: 'warn', m: `Sehr lang (${words} Wörter) – im Dienst zählt Prägnanz. Nebenbefunde knapp halten.` });
    const missedCrit = items.filter(i => i.crit && i.st !== 'ok');
    const findPart = W ? Earn / W * 60 : 60;
    const dxPart = dxOk ? (dxInBeu || beuIdx < 0 ? 20 : 16) : 0;
    const clsPart = c.cls ? (clsOk ? 10 : 0) : 10;
    let score = Math.round(findPart + dxPart + clsPart + struct);
    if (sideErr) score -= 15;
    if (items.some(i => i.st === 'wrong')) score -= 5;
    score = Math.max(0, Math.min(100, score));
    return { score, items, dxOk, clsOk, hints, missedCrit, struct, words };
  }

  function ring(s) {
    const r = 34, C = 2 * Math.PI * r, col = s >= 80 ? 'var(--good)' : s >= 55 ? 'var(--warn)' : 'var(--bad)';
    return `<svg class="ring" viewBox="0 0 84 84" role="img" aria-label="${s} Prozent"><circle cx="42" cy="42" r="${r}" fill="none" stroke="var(--surface2)" stroke-width="9"/><circle cx="42" cy="42" r="${r}" fill="none" stroke="${col}" stroke-width="9" stroke-linecap="round" stroke-dasharray="${C * s / 100} ${C}" transform="rotate(-90 42 42)"/><text x="42" y="48" text-anchor="middle" font-size="20" fill="var(--ink)">${s}</text></svg>`;
  }
  function showResult(c, r, txt, nav) {
    const box = $('#result');
    const rp = 'https://radiopaedia.org/search?lang=us&scope=cases&q=' + encodeURIComponent(c.rp);
    const rpa = 'https://radiopaedia.org/search?lang=us&scope=articles&q=' + encodeURIComponent(c.rp);
    const ra = 'https://duckduckgo.com/?q=' + encodeURIComponent('site:radiologyassistant.nl ' + c.ra);
    const lbl = { ok: ['✓', 'ok'], miss: ['–', 'miss'], negated: ['¬', 'part'], wrong: ['!', 'miss'] };
    const stTxt = { ok: '', miss: 'nicht erwähnt', negated: 'von dir verneint', wrong: 'fälschlich als vorhanden beschrieben' };
    const next = nav.queue && nav.qpos >= 0 && nav.qpos < nav.queue.length - 1 ? nav.queue[nav.qpos + 1] : null;
    const grade = r ? (r.score >= 85 ? 'Facharztniveau' : r.score >= 70 ? 'Solide – kleine Lücken' : r.score >= 50 ? 'Deutliche Lücken' : 'Nochmal üben') : '';
    box.innerHTML = `<section class="card stack">
      ${r ? `<div class="score">${ring(r.score)}<div><div class="eyebrow">Auswertung</div><h2>${grade}</h2><p class="small muted">${c.find.length} Kernbefunde · Diagnose · Klassifikation · Struktur</p></div></div>
      ${r.missedCrit.length ? `<div class="pill bad" style="align-self:flex-start">Kritisch verpasst: ${r.missedCrit.map(i => esc(i.t)).join(' · ')}</div>` : ''}
      <div><h3>Kernbefunde</h3><div style="margin-top:6px">${r.items.map(i => `<div class="check"><span class="ic ${lbl[i.st][1]}">${lbl[i.st][0]}</span><div class="grow small"><div>${esc(i.t)} ${i.crit ? '<span class="tag">kritisch</span>' : ''}</div>${stTxt[i.st] ? `<div class="muted">${stTxt[i.st]}</div>` : ''}</div></div>`).join('')}
        <div class="check"><span class="ic ${r.dxOk ? 'ok' : 'miss'}">${r.dxOk ? '✓' : '–'}</span><div class="small"><b>Diagnose:</b> ${esc(c.dx.t)}</div></div>
        ${c.cls ? `<div class="check"><span class="ic ${r.clsOk ? 'ok' : 'miss'}">${r.clsOk ? '✓' : '–'}</span><div class="small"><b>${esc(c.cls.n)}:</b> ${esc(c.cls.a)}</div></div>` : ''}
      </div></div>
      ${r.hints.length ? `<div><h3>Struktur & Formulierung</h3><div style="margin-top:6px">${r.hints.map(h => `<div class="check"><span class="ic ${h.t === 'bad' ? 'miss' : 'part'}">${h.t === 'bad' ? '!' : 'i'}</span><div class="small">${esc(h.m)}</div></div>`).join('')}</div></div>` : '<p class="small" style="color:var(--good)">Struktur sauber: Beurteilung abgesetzt, Vergleich, Maße und Seite angegeben.</p>'}
      ${nav.fix ? `<details class="sec"><summary>Korrekturen am Diktat (${esc(nav.fix.by)})</summary><p class="small muted">Rot = entfernt, grün = eingefügt. Ausgewertet wurde der korrigierte Text.</p><div class="diff small" style="margin-top:6px">${wordDiff(nav.fix.orig, txt)}</div><button class="btn ghost small" id="restore" style="margin-top:8px">Original wiederherstellen</button></details>` : ''}
      <div id="aibox"></div>` : `<div><div class="eyebrow">Lösung</div><h2>${esc(c.title)}</h2></div>`}
      <details class="sec" open><summary>Musterbefund</summary><div class="model"><b>Befund:</b> ${esc(c.befund)}\n\n<b>Beurteilung:</b>\n${esc(c.beurteilung)}</div><button class="btn ghost small" id="cpmodel" style="margin-top:8px">Kopieren</button></details>
      ${c.cls ? `<details class="sec"><summary>Klassifikation: ${esc(c.cls.n)}</summary><p class="small"><b>${esc(c.cls.a)}</b></p><p class="small" style="margin-top:6px">${esc(c.cls.info)}</p></details>` : ''}
      <details class="sec" ${r ? '' : 'open'}><summary>Wichtige Formulierungen</summary><ul class="clean small">${c.phr.map(p => `<li>${esc(p)}</li>`).join('')}</ul></details>
      <details class="sec"><summary>Fallstricke</summary><ul class="clean small">${c.pit.map(p => `<li>${esc(p)}</li>`).join('')}</ul></details>
      ${c.ddx && c.ddx.length ? `<details class="sec"><summary>Differentialdiagnosen</summary><ul class="clean small">${c.ddx.map(p => `<li>${esc(p)}</li>`).join('')}</ul></details>` : ''}
      <details class="sec"><summary>Echte Bilder & Weiterlesen</summary><div class="stack small"><a href="${rp}" target="_blank" rel="noopener">Radiopaedia: echte Fälle zu „${esc(c.rp)}“ ↗</a><a href="${rpa}" target="_blank" rel="noopener">Radiopaedia: Artikel ↗</a><a href="${ra}" target="_blank" rel="noopener">Radiology Assistant: „${esc(c.ra)}“ ↗</a></div></details>
      <div class="row">${next ? `<button class="btn primary" id="nextc">Nächster Fall (${nav.qpos + 2}/${nav.queue.length})</button>` : nav.day ? `<a class="btn primary" href="#tag-${nav.day.d}">Tag ${nav.day.d} abschließen</a>` : `<button class="btn primary" id="randnext">Nächster Zufallsfall</button>`}<button class="btn ghost" id="again">Neu diktieren</button></div>
    </section>`;
    const rs = $('#restore'); if (rs) rs.onclick = () => { $('#dictat').value = nav.fix.orig; ST.drafts[c.id] = nav.fix.orig; save(); $('#dictat').dispatchEvent(new Event('input')); toast('Original wiederhergestellt'); };
    $('#cpmodel').onclick = e => copyText('Befund: ' + c.befund + '\n\nBeurteilung:\n' + c.beurteilung, e.target);
    const nx = $('#nextc'); if (nx) nx.onclick = () => { CTX.day = nav.day.d; go('fall-' + next); };
    const rn = $('#randnext'); if (rn) rn.onclick = () => { const n = randomCase(c.cat === 'MSK' ? 'MSK' : 'Alle', 'Alle', c.id); CTX.day = null; go('fall-' + n.id); };
    $('#again').onclick = () => { $('#dictat').value = ''; ST.drafts[c.id] = ''; save(); box.innerHTML = ''; $('#dictat').dispatchEvent(new Event('input')); $('#dictat').focus(); };
    if (r) setupAI(c, txt, r);
    box.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' });
  }

  // ---------- KI-Feedback (Claude, falls im Artifact verfügbar) ----------
  let samplerP = null;
  function getSampler() { if (!samplerP) samplerP = (window.claude && window.claude.use) ? window.claude.use('sample').catch(() => null) : Promise.resolve(null); return samplerP; }
  function setupAI(c, txt, r) {
    getSampler().then(sample => {
      const box = $('#aibox'); if (!box || !sample) return;
      box.innerHTML = `<div class="ai stack"><div class="row" style="justify-content:space-between"><b>Ausführliches Feedback durch Claude</b><button class="btn small" id="aigo">Feedback anfordern</button></div><p class="small muted">Bewertet Inhalt, Gewichtung und Formulierung frei – ergänzend zur Checkliste.</p><div id="aiout" class="small"></div></div>`;
      $('#aigo').onclick = async () => {
        const out = $('#aiout'); $('#aigo').disabled = true; out.textContent = 'Claude liest deinen Befund …';
        const prompt = `Du bist erfahrene Oberärztin/erfahrener Oberarzt für Radiologie in Deutschland und gibst einer Assistenzärztin/einem Assistenzarzt Feedback zu einem diktierten Befund. Antworte ausschließlich auf Deutsch und nur mit JSON in diesem Format: {"note":"1 Satz Gesamturteil","staerken":["..."],"fehler":["inhaltliche Fehler oder verpasste Befunde"],"formulierung":["konkrete bessere Formulierung: alt → neu"],"tipp":"ein Lerntipp"}. Maximal je 4 Punkte, knapp.

FALL: ${c.mod} ${regName(c)}. Klinik: ${c.klinik} Fragestellung: ${c.frage}
REFERENZ-BEFUND: ${c.befund}
REFERENZ-BEURTEILUNG: ${c.beurteilung}
SCHLÜSSELBEFUNDE: ${c.find.map(f => f.t).join('; ')}
KLASSIFIKATION: ${c.cls ? c.cls.n + ' – ' + c.cls.a : 'keine'}
HINWEIS: Die Bilder sind schematisch; bewerte gegen die Referenz.

DIKTAT DER ASSISTENZ:
${txt}`;
        try {
          const j = await sample.json(prompt, { modelTier: 'default' });
          const L = (h, a) => a && a.length ? `<p style="margin-top:8px"><b>${h}</b></p><ul class="clean">${a.map(x => `<li>${esc(x)}</li>`).join('')}</ul>` : '';
          out.innerHTML = `<p>${esc(j.note || '')}</p>${L('Stärken', j.staerken)}${L('Fehler / Lücken', j.fehler)}${L('Formulierung', j.formulierung)}${j.tipp ? `<p style="margin-top:8px"><b>Tipp:</b> ${esc(j.tipp)}</p>` : ''}`;
        } catch (e) {
          out.textContent = e && e.code === 'not_granted' ? 'KI-Feedback wurde nicht freigegeben.' : e && e.code === 'rate_limited' ? 'Gerade zu viele Anfragen – bitte später erneut.' : 'Feedback gerade nicht verfügbar.';
          if (!(e && e.code === 'not_granted')) $('#aigo').disabled = false;
        }
      };
    });
  }

  // ---------- Echte Bilder (IndexedDB, nur auf diesem Gerät) ----------
  const IDB = (() => {
    let dbp = null;
    const open = () => dbp || (dbp = new Promise((res, rej) => { try { const q = indexedDB.open('rt-real-images', 1); q.onupgradeneeded = () => q.result.createObjectStore('img'); q.onsuccess = () => res(q.result); q.onerror = () => rej(q.error); } catch (e) { rej(e); } }));
    const tx = (mode, fn) => open().then(db => new Promise((res, rej) => { const t = db.transaction('img', mode); const s = t.objectStore('img'); const out = fn(s); t.oncomplete = () => res(out && out.result); t.onerror = () => rej(t.error); }));
    return {
      get: id => tx('readonly', s => s.get(id)).catch(() => null),
      set: (id, v) => tx('readwrite', s => s.put(v, id)).catch(() => null),
      del: id => tx('readwrite', s => s.delete(id)).catch(() => null),
      keys: () => tx('readonly', s => s.getAllKeys()).catch(() => [])
    };
  })();
  let REAL = new Set();
  IDB.keys().then(k => { REAL = new Set(k || []); });

  // ---------- Viewer ----------
  function makeViewer(root, c) {
    const E = window.RTEngine;
    const img = c.img, reg = E.REG[img.reg];
    const views = img.views, n = views ? views.length : img.n;
    const st = { ser: img.series[0], idx: views ? 0 : Math.floor(n / 2), mode: 'scroll', meas: null, own: null, ownIdx: 0, wl: null, filt: [1, 1] };
    st.wl = E.defaultWL(img, st.ser);
    const isCT = s => s.startsWith('ct');
    const serLabel = s => (img.labels && img.labels[s]) || SER[s] || s;
    root.innerHTML = `<canvas width="512" height="512" aria-label="Bildbetrachter: mit Wischen, Mausrad oder Pfeiltasten durch die Schichten scrollen" tabindex="0"></canvas>
      <div class="vtools">${img.series.length > 1 ? img.series.map(s => `<button class="chip" data-ser="${s}" aria-pressed="${s === st.ser}">${esc(serLabel(s))}</button>`).join('') + '<span class="sep"></span>' : ''}
        <span id="wpre" class="row" style="gap:6px"></span>
        <span class="sep"></span>
        <button class="chip" data-mode="scroll" aria-pressed="true">${views ? 'Ebene' : 'Scrollen'}</button><button class="chip" data-mode="window" aria-pressed="false">Fenster</button><button class="chip" data-mode="measure" aria-pressed="false">Messen</button>
        <button class="chip" id="vreset">Zurücksetzen</button>
        <label class="chip" style="cursor:pointer" id="ownlbl">Echte Bilder hinzufügen<input type="file" accept="image/*" multiple hidden id="own"></label>
        <button class="chip" id="realtoggle" hidden>Simulation zeigen</button>
        <button class="chip" id="realdel" hidden>Echte Bilder entfernen</button>
      </div>
      <div class="vslider"><input type="range" min="0" max="${n - 1}" value="${st.idx}" id="sl" aria-label="Schicht"><span id="slv"></span></div>
      <p class="vnote" id="vnote"></p>`;
    const cv = root.querySelector('canvas'), ctx = cv.getContext('2d');
    const off = document.createElement('canvas'); off.width = off.height = E.SIZE; const octx = off.getContext('2d');
    const cache = new Map();
    function buf(ser, i) { const k = ser + '|' + i; if (!cache.has(k)) cache.set(k, E.renderValues(img, i, ser)); return cache.get(k); }
    function drawWpre() {
      const w = root.querySelector('#wpre');
      if (isCT(st.ser) && !st.own) w.innerHTML = ['hirn', 'subdural', 'weichteil', 'leber', 'lunge', 'knochen', 'angio', 'koro'].filter(k => img.reg === 'kopf' ? ['hirn', 'subdural', 'knochen'].includes(k) : img.reg === 'koro' ? ['koro', 'weichteil'].includes(k) : k !== 'hirn' && k !== 'subdural' && k !== 'koro').map(k => `<button class="chip" data-win="${k}" aria-pressed="false">${WNAME[k]}</button>`).join('');
      else w.innerHTML = '';
      w.querySelectorAll('[data-win]').forEach(b => b.onclick = () => { st.wl = E.WIN[b.dataset.win].slice(); draw(); });
    }
    function draw() {
      const W = cv.width;
      ctx.fillStyle = '#000'; ctx.fillRect(0, 0, W, W);
      ctx.imageSmoothingEnabled = true;
      if (st.own) {
        const im = st.own[st.ownIdx];
        if (im) { const s = Math.min(W / im.width, W / im.height); ctx.filter = `brightness(${st.filt[0]}) contrast(${st.filt[1]})`; ctx.drawImage(im, (W - im.width * s) / 2, (W - im.height * s) / 2, im.width * s, im.height * s); ctx.filter = 'none'; }
      } else {
        const b = buf(st.ser, st.idx);
        octx.putImageData(E.toImageData(octx, b, st.ser, reg.xr, st.wl), 0, 0);
        ctx.drawImage(off, 0, 0, W, W);
      }
      // Overlay
      ctx.font = '500 15px "IBM Plex Mono", monospace'; ctx.fillStyle = '#e9eef0'; ctx.textBaseline = 'top';
      const total = st.own ? st.own.length : n, cur = st.own ? st.ownIdx : st.idx;
      const sName = st.own ? 'Echte Bilder' : (views ? 'Röntgen ' + (VIEWN[views[st.idx]] || views[st.idx]) : serLabel(st.ser));
      ctx.fillText(sName, 12, 10);
      ctx.fillStyle = '#9fb3bb'; ctx.fillText(`${c.mod} ${regName(c)}`, 12, 30);
      ctx.textAlign = 'right'; ctx.fillStyle = '#e9eef0'; ctx.fillText(`${views && !st.own ? 'Ebene' : 'Bild'} ${cur + 1}/${total}`, W - 12, 10);
      if (!st.own && !views) { ctx.fillStyle = '#9fb3bb'; ctx.fillText(img.reg === 'koro' ? `Rotation ${Math.round(cur * 360 / n)}°` : img.reg === 'herzsax' ? (cur < n / 3 ? 'basal' : cur < 2 * n / 3 ? 'mittventrikulär' : 'apikal') : `Pos ${Math.round((cur - (n - 1) / 2) * (img.slice || 5))} mm`, W - 12, 30); }
      ctx.textBaseline = 'bottom'; ctx.textAlign = 'left'; ctx.fillStyle = '#9fb3bb';
      if (!st.own) ctx.fillText(isCT(st.ser) ? `W ${Math.round(st.wl[1])}  L ${Math.round(st.wl[0])}` : `W ${st.wl[1].toFixed(2)}  L ${st.wl[0].toFixed(2)}`, 12, W - 10);
      // Maßstab
      if (!st.own) {
        const mmPerPx = reg.fov / W; const len = reg.fov > 300 ? 50 : reg.fov > 180 ? 20 : 10; const px = len / mmPerPx;
        ctx.strokeStyle = '#e9eef0'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(W - 14 - px, W - 16); ctx.lineTo(W - 14, W - 16); ctx.stroke();
        for (let i = 0; i <= (len >= 50 ? 5 : len / 10 * 2); i++) { const x = W - 14 - px + px * i / (len >= 50 ? 5 : len / 10 * 2); ctx.beginPath(); ctx.moveTo(x, W - 16); ctx.lineTo(x, W - 21); ctx.stroke(); }
        ctx.textAlign = 'right'; ctx.fillStyle = '#e9eef0'; ctx.fillText(len >= 10 ? (len / 10) + ' cm' : len + ' mm', W - 14, W - 24);
        const o = ORIENT[img.reg];
        if (o && !views) { ctx.font = '600 18px "IBM Plex Mono", monospace'; ctx.fillStyle = '#f2d675'; ctx.textBaseline = 'middle'; ctx.textAlign = 'left'; ctx.fillText(o[0], 10, W / 2); ctx.textAlign = 'right'; ctx.fillText(o[1], W - 10, W / 2); }
        if (views && img.reg !== 'xthorax') { ctx.font = '600 18px "IBM Plex Mono", monospace'; ctx.fillStyle = '#f2d675'; ctx.textBaseline = 'middle'; ctx.textAlign = 'left'; ctx.fillText(c.side === 'links' ? 'L' : c.side === 'rechts' ? 'R' : '', 10, 70); }
        if (views && img.reg === 'xthorax' && views[st.idx] === 'pa') { ctx.font = '600 18px "IBM Plex Mono", monospace'; ctx.fillStyle = '#f2d675'; ctx.textBaseline = 'middle'; ctx.textAlign = 'left'; ctx.fillText('R', 10, W / 2); ctx.textAlign = 'right'; ctx.fillText('L', W - 10, W / 2); }
        if (img.reg === 'lws') {
          const lev = (img.opt && img.opt.levels) || ['BWK 12', 'LWK 1', 'LWK 2', 'LWK 3', 'LWK 4', 'LWK 5', 'SWK 1'];
          ctx.font = '500 12px "IBM Plex Mono", monospace'; ctx.fillStyle = 'rgba(242,214,117,.85)'; ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
          lev.forEach((t, i) => { const y = (-1.02 + i * .33 + 1) / 2 * W; if (y > 50 && y < W - 40) ctx.fillText(t, 8, y); });
        }
      }
      // Messung
      if (st.meas && st.meas.b) {
        const { a, b } = st.meas; ctx.strokeStyle = '#f2d675'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
        [a, b].forEach(p => { ctx.beginPath(); ctx.arc(p.x, p.y, 3, 0, 7); ctx.fillStyle = '#f2d675'; ctx.fill(); });
        if (!st.own) { const mm = Math.hypot(b.x - a.x, b.y - a.y) * reg.fov / W; ctx.font = '600 15px "IBM Plex Mono", monospace'; ctx.textAlign = 'left'; ctx.textBaseline = 'bottom'; ctx.fillStyle = '#000'; const tx = (a.x + b.x) / 2 + 8, ty = (a.y + b.y) / 2 - 6; ctx.fillText(mm.toFixed(1).replace('.', ',') + ' mm', tx + 1, ty + 1); ctx.fillStyle = '#f2d675'; ctx.fillText(mm.toFixed(1).replace('.', ',') + ' mm', tx, ty); }
      }
      root.querySelector('#sl').value = cur; root.querySelector('#sl').max = total - 1;
      root.querySelector('#slv').textContent = `${cur + 1} / ${total}`;
    }
    function setIdx(i) {
      if (st.own) { st.ownIdx = Math.max(0, Math.min(st.own.length - 1, i)); if (st.onIdx) st.onIdx(); }
      else { st.idx = Math.max(0, Math.min(n - 1, i)); st.meas = null; }
      draw(); prefetch();
    }
    let pf = null;
    function prefetch() {
      if (st.own) return;
      clearTimeout(pf);
      pf = setTimeout(() => { for (const d of [1, -1, 2, -2, 3, -3]) { const j = st.idx + d; if (j >= 0 && j < n && !cache.has(st.ser + '|' + j)) { buf(st.ser, j); prefetch(); return; } } }, 30);
    }
    // Interaktion
    const pt = e => { const r = cv.getBoundingClientRect(); return { x: (e.clientX - r.left) * cv.width / r.width, y: (e.clientY - r.top) * cv.height / r.height }; };
    let drag = null;
    cv.addEventListener('pointerdown', e => { cv.setPointerCapture(e.pointerId); drag = { x: e.clientX, y: e.clientY, idx: st.own ? st.ownIdx : st.idx, wl: st.wl.slice(), filt: st.filt.slice(), p: pt(e) }; if (st.mode === 'measure') { st.meas = { a: drag.p, b: null }; } });
    cv.addEventListener('pointermove', e => {
      if (!drag) return;
      const dx = e.clientX - drag.x, dy = e.clientY - drag.y;
      if (st.mode === 'scroll') { const step = views ? 40 : 7; setIdx(drag.idx + Math.round(dy / step)); }
      else if (st.mode === 'window') {
        if (st.own) { st.filt = [Math.max(.2, drag.filt[0] - dy / 300), Math.max(.2, drag.filt[1] + dx / 300)]; }
        else if (isCT(st.ser)) { st.wl = [drag.wl[0] - dy * 2, Math.max(10, drag.wl[1] + dx * 4)]; }
        else { st.wl = [drag.wl[0] - dy / 300, Math.max(.05, drag.wl[1] + dx / 300)]; }
        draw();
      } else if (st.mode === 'measure' && st.meas) { st.meas.b = pt(e); draw(); }
    });
    const end = () => { drag = null; };
    cv.addEventListener('pointerup', end); cv.addEventListener('pointercancel', end);
    cv.addEventListener('wheel', e => { e.preventDefault(); setIdx((st.own ? st.ownIdx : st.idx) + (e.deltaY > 0 ? 1 : -1)); }, { passive: false });
    cv.addEventListener('keydown', e => { if (e.key === 'ArrowDown' || e.key === 'ArrowRight') { setIdx((st.own ? st.ownIdx : st.idx) + 1); e.preventDefault(); } if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') { setIdx((st.own ? st.ownIdx : st.idx) - 1); e.preventDefault(); } });
    root.querySelector('#sl').addEventListener('input', e => setIdx(+e.target.value));
    root.querySelectorAll('[data-ser]').forEach(b => b.onclick = () => { st.ser = b.dataset.ser; st.wl = E.defaultWL(img, st.ser); root.querySelectorAll('[data-ser]').forEach(x => x.setAttribute('aria-pressed', x === b)); drawWpre(); draw(); prefetch(); });
    root.querySelectorAll('[data-mode]').forEach(b => b.onclick = () => { st.mode = b.dataset.mode; cv.className = 'mode-' + st.mode; root.querySelectorAll('[data-mode]').forEach(x => x.setAttribute('aria-pressed', x === b)); if (st.mode !== 'measure') { st.meas = null; draw(); } });
    root.querySelector('#vreset').onclick = () => { st.wl = E.defaultWL(img, st.ser); st.filt = [1, 1]; st.meas = null; draw(); };
    const rpq = encodeURIComponent(c.rp);
    let realImgs = null;
    function note() {
      const n = root.querySelector('#vnote');
      const links = `<a href="https://radiopaedia.org/search?lang=us&scope=cases&q=${rpq}" target="_blank" rel="noopener">Radiopaedia-Fälle ↗</a> · <a href="https://duckduckgo.com/?q=${encodeURIComponent('site:radiologyassistant.nl ' + c.ra)}" target="_blank" rel="noopener">Radiology Assistant ↗</a>`;
      const cr = bundled && st.own && c.real ? c.real[st.ownIdx] : null;
      if (cr) { n.innerHTML = `<b style="color:#f2d675">Echtes Bild ${st.ownIdx + 1}/${c.real.length}</b>${cr.cap ? ' – ' + esc(cr.cap) : ''}<br>Quelle: ${esc(cr.credit || '')}, ${esc(cr.lic || '')} – <a href="${esc(cr.url)}" target="_blank" rel="noopener">Bildseite ↗</a>. Mehr Fälle: ${links}`; root.querySelector('#realtoggle').hidden = false; root.querySelector('#realdel').hidden = true; root.querySelector('#realtoggle').textContent = st.own ? 'Simulation zeigen' : 'Echte Bilder zeigen'; root.querySelector('#ownlbl').firstChild.textContent = 'Eigene Bilder ergänzen'; return; }
      n.innerHTML = realImgs ? `Echte Bilder (${realImgs.length}), auf diesem Gerät gespeichert. Quelle beim Speichern notieren (Radiopaedia: CC BY-NC-SA, nur privat). Weitere: ${links}` : `<b style="color:#f2d675">Noch keine echten Bilder für diesen Fall.</b> So geht's: ${links} öffnen → passenden Fall wählen → Bilder der Serie speichern (Bildschirmfotos genügen, in Reihenfolge benennen) → „Echte Bilder hinzufügen“. Sie bleiben dann für diesen Fall gespeichert. Bis dahin: schematische Simulation.`;
      root.querySelector('#realtoggle').hidden = !realImgs; root.querySelector('#realdel').hidden = !realImgs;
      root.querySelector('#realtoggle').textContent = st.own ? 'Simulation zeigen' : 'Echte Bilder zeigen';
      root.querySelector('#ownlbl').firstChild.textContent = realImgs ? 'Bilder ersetzen' : 'Echte Bilder hinzufügen';
    }
    const toImgs = blobs => Promise.all(blobs.map(b => new Promise(res => { const im = new Image(); im.onload = () => res(im); im.onerror = () => res(null); im.src = URL.createObjectURL(b); }))).then(a => a.filter(Boolean));
    let bundled = false;
    function showReal(ims, isBundled) { bundled = !!isBundled; realImgs = ims.length ? ims : null; st.own = realImgs; st.ownIdx = 0; st.meas = null; drawWpre(); draw(); note(); }
    function loadBundled() {
      if (!c.real || !c.real.length) { note(); return; }
      Promise.all(c.real.map(r => new Promise(res => { const im = new Image(); im.onload = () => res(im); im.onerror = () => res(null); im.src = r.src; }))).then(a => { const ok = a.filter(Boolean); if (ok.length) showReal(ok, true); else note(); });
    }
    st.onIdx = () => { if (bundled && st.own) note(); };
    root.querySelector('#realtoggle').onclick = () => { st.own = st.own ? null : realImgs; st.ownIdx = 0; st.meas = null; drawWpre(); draw(); note(); };
    root.querySelector('#realdel').onclick = e => {
      const b = e.currentTarget;
      if (b.dataset.confirm !== '1') { b.dataset.confirm = '1'; b.textContent = 'Wirklich entfernen?'; setTimeout(() => { if (document.body.contains(b)) { b.dataset.confirm = ''; b.textContent = 'Echte Bilder entfernen'; } }, 4000); return; }
      IDB.del(c.id).then(() => { REAL.delete(c.id); st.own = null; realImgs = null; drawWpre(); draw(); note(); toast('Echte Bilder entfernt'); });
    };
    IDB.get(c.id).then(rec => { if (rec && rec.blobs && rec.blobs.length) toImgs(rec.blobs).then(i => showReal(i, false)); else loadBundled(); });
    root.querySelector('#own').addEventListener('change', e => {
      const files = [...e.target.files].sort((a, b) => a.name.localeCompare(b.name, undefined, { numeric: true }));
      if (!files.length) return;
      toImgs(files).then(ims => { if (!ims.length) { toast('Keine lesbaren Bilder.'); return; } showReal(ims, false); IDB.set(c.id, { blobs: files, t: Date.now() }).then(() => { REAL.add(c.id); toast(ims.length + ' echte Bild(er) für diesen Fall gespeichert'); }); e.target.value = ''; });
    });
    drawWpre(); draw(); prefetch();
    return { destroy() { clearTimeout(pf); cache.clear(); } };
  }

  window.RT_evaluate = (id, t) => evaluate(BY[id], t);
  // ---------- Start ----------
  const cd = currentDay(); $('#topday').textContent = 'Tag ' + cd.d + '/30';
  route();
})();
