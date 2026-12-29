PWA PORTOFOLIO AJAR - WACHID HASYIM
====================================

STRUKTUR FILE (upload semuanya, jangan dipisah)
------------------------------------------------
index.html              <- file HTML utama (sudah di-rename dari wachid-portofolio-single-file.html)
manifest.webmanifest    <- identitas aplikasi (nama, warna, icon, shortcut)
sw.js                   <- service worker (mode offline)
icons/
  icon-192.png
  icon-512.png
  maskable-512.png
  apple-touch-icon.png
assets/                 <- folder foto kamu yang lama (foto.jpg, galeri/) taruh di sini juga

SYARAT SUPAYA BISA DI-INSTALL DI ANDROID
----------------------------------------
1. Harus diakses lewat HTTPS (GitHub Pages, Netlify, Vercel, atau hosting kampus).
   Membuka file langsung dari folder Download / WhatsApp (file://) TIDAK bisa install.
2. Semua file di atas harus satu folder di server.
3. Buka alamatnya di Chrome Android.
4. Tombol "Install" akan muncul di menu atas / footer.
   Kalau belum muncul: menu titik tiga Chrome -> "Install app" /
   "Tambahkan ke layar utama".
5. Setelah terinstall, aplikasi terbuka layar penuh (tanpa address bar)
   dan tetap bisa dibuka saat offline.

CATATAN
-------
- Admin tetap di alamat:  .../#/adminku   (password awal: admin123)
- Data admin tersimpan di localStorage HP/browser masing-masing,
  bukan ikut ter-upload ke server.
- Setiap update isi index.html, naikkan versi cache di sw.js
  ("wachid-portofolio-v1" -> "v2", dst) supaya HP mengambil versi baru.
- Shortcut tekan-lama icon aplikasi: Ajar, BKD, Kontak.
