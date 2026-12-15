/* Service worker — punon edhe pa internet (cache-first).
 * Gjithçka (përfshirë fontet) është e ngjitur në aplikacion, pa CDN. */
const CACHE = "fjale-shqip-v6";
const ASSETS = [
  "index.html",
  "privacy.html",
  "css/fonts.css",
  "css/style.css",
  "css/theme.css",
  "fonts/nunito-latin-700-normal.woff2",
  "fonts/nunito-latin-800-normal.woff2",
  "fonts/nunito-latin-900-normal.woff2",
  "js/config.js",
  "js/native.js",
  "js/levels.js",
  "js/levels-gen.js",
  "js/wordlist-sq.js",
  "js/crossword.js",
  "js/ads.js",
  "js/game.js",
  "icons/icon.svg",
  "icons/icon-192.png",
  "icons/icon-512.png",
  "manifest.webmanifest",
  "images/scenes/home.webp",
  "images/scenes/home-card.webp",
  "images/scenes/butrinti.webp",
  "images/scenes/butrinti-card.webp",
  "images/scenes/shkodra.webp",
  "images/scenes/shkodra-card.webp",
  "images/scenes/kruja.webp",
  "images/scenes/kruja-card.webp",
  "images/scenes/saranda.webp",
  "images/scenes/saranda-card.webp",
  "images/scenes/tropoja.webp",
  "images/scenes/tropoja-card.webp",
  "images/scenes/berati.webp",
  "images/scenes/berati-card.webp",
  "images/scenes/durresi.webp",
  "images/scenes/durresi-card.webp",
  "images/scenes/vlora.webp",
  "images/scenes/vlora-card.webp",
  "images/scenes/korca.webp",
  "images/scenes/korca-card.webp",
  "images/scenes/gjirokastra.webp",
  "images/scenes/gjirokastra-card.webp",
  "images/scenes/tirana.webp",
  "images/scenes/tirana-card.webp",
];

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(ASSETS)));
  self.skipWaiting();
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener("fetch", (e) => {
  if (e.request.method !== "GET") return;
  e.respondWith(
    caches.match(e.request).then((hit) => hit || fetch(e.request))
  );
});
