"""Erzeugt app.html (eigenständige PWA-Seite) und sw.js aus index.html. Nach Änderungen erneut ausführen."""
import glob, hashlib, os
os.chdir(os.path.dirname(os.path.abspath(__file__)))
src = open("index.html", encoding="utf-8").read()
cut = src.index("<header")
head, body = src[:cut], src[cut:]
reset = "<style>:root{padding-top:env(safe-area-inset-top,0px);padding-bottom:env(safe-area-inset-bottom,0px)}body{margin:0}img{max-width:100%}[hidden]{display:none!important}</style>"
meta = ('<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">'
        '<link rel="manifest" href="manifest.webmanifest"><meta name="theme-color" content="#0c1215">'
        '<link rel="apple-touch-icon" href="icons/apple-touch-icon.png"><meta name="apple-mobile-web-app-capable" content="yes">'
        '<meta name="mobile-web-app-capable" content="yes"><meta name="apple-mobile-web-app-status-bar-style" content="black-translucent">'
        '<meta name="apple-mobile-web-app-title" content="Diktat-Trainer">')
reg = "<script>if('serviceWorker' in navigator){addEventListener('load',()=>navigator.serviceWorker.register('sw.js').catch(()=>{}));}</script>"
html = "<!doctype html><html lang=\"de\"><head>" + meta + reset + head + "</head><body>" + body + reg + "</body></html>\n"
open("app.html", "w", encoding="utf-8").write(html)
files = ["app.html", "manifest.webmanifest"] + sorted(glob.glob("*.js")) + sorted(glob.glob("real/*.jpg")) + sorted(glob.glob("icons/*.png"))
files = [f for f in files if f != "sw.js"]
h = hashlib.sha1("".join(open(f, "rb").read().hex()[:64] + str(os.path.getsize(f)) for f in files).encode()).hexdigest()[:10]
sw = """const CACHE = 'diktat-trainer-%s';
const FILES = %s;
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES.map(f => './' + f))).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(caches.match(e.request, { ignoreSearch: true }).then(r => r || fetch(e.request).then(res => {
    if (res.ok && new URL(e.request.url).origin === location.origin) { const cp = res.clone(); caches.open(CACHE).then(c => c.put(e.request, cp)); }
    return res;
  }).catch(() => caches.match('./app.html'))));
});
""" % (h, repr(files).replace("'", '"'))
open("sw.js", "w", encoding="utf-8").write(sw)
print("app.html + sw.js:", len(files), "Dateien im Offline-Cache, Version", h)
