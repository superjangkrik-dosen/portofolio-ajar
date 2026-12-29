/* =========================================================
   Service Worker — Portofolio Ajar Wachid Hasyim (PWA)
   Naikkan angka versi CACHE setiap kali update isi website,
   supaya HP pengguna mengambil versi terbaru.
   Contoh: "wachid-portofolio-v1" -> "wachid-portofolio-v2"
   ========================================================= */
const CACHE = "wachid-portofolio-v1";

/* File inti yang disimpan untuk mode offline.
   assets/foto.jpg & assets/galeri/* ikut tersimpan otomatis
   saat pertama kali dibuka (runtime cache di bawah). */
const APP_SHELL = [
  "./",
  "./index.html",
  "./manifest.webmanifest",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./icons/maskable-512.png",
  "./icons/apple-touch-icon.png"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE)
      .then((cache) =>
        /* allSettled: satu file gagal (mis. index.html belum ada)
           tidak menggagalkan seluruh instalasi */
        Promise.allSettled(APP_SHELL.map((url) => cache.add(url)))
      )
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) =>
        Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k)))
      )
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;

  const url = new URL(req.url);
  const isFont =
    url.hostname === "fonts.googleapis.com" ||
    url.hostname === "fonts.gstatic.com";
  const isSameOrigin = url.origin === self.location.origin;

  /* Buka halaman: utamakan jaringan (selalu versi terbaru),
     kalau offline pakai salinan tersimpan. */
  if (req.mode === "navigate") {
    event.respondWith(
      fetch(req)
        .then((res) => {
          const copy = res.clone();
          caches.open(CACHE).then((cache) => cache.put("./index.html", copy));
          return res;
        })
        .catch(async () =>
          (await caches.match(req, { ignoreSearch: true })) ||
          (await caches.match("./index.html")) ||
          (await caches.match("./"))
        )
    );
    return;
  }

  /* File sendiri + font Google: tampilkan dari cache dulu (cepat &
     bisa offline), sambil diam-diam perbarui dari jaringan. */
  if (isSameOrigin || isFont) {
    event.respondWith(
      caches.match(req).then((cached) => {
        const network = fetch(req)
          .then((res) => {
            if (res && (res.ok || res.type === "opaque")) {
              const copy = res.clone();
              caches.open(CACHE).then((cache) => cache.put(req, copy));
            }
            return res;
          })
          .catch(() => cached);
        return cached || network;
      })
    );
  }
  /* Domain lain (link PPTX Drive, Scholar, dll): langsung ke jaringan */
});
