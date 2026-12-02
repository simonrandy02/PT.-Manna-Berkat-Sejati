# Rafel-ATK

Situs profil perusahaan **PT. Rafel Karya Mandiri** — supplier alat tulis kantor (ATK), perlengkapan kantor, dan mesin kantor untuk retail, grosir, perusahaan, sekolah, dan instansi pemerintah. Kantor Jakarta dengan cabang Bekasi.

Situs statis tanpa build step: cukup HTML, CSS, dan JavaScript vanilla.

## Struktur

```
index.html                     Halaman utama (hero, produk, layanan, cara pesan, lokasi, kontak)
assets/styles.css              Seluruh gaya, termasuk animasi reveal dan layout responsif
assets/app.js                  Interaksi: header saat scroll, menu mobile, toast, dsb.
.github/workflows/pages.yml    Workflow deploy otomatis ke GitHub Pages
```

## Menjalankan secara lokal

Buka `index.html` langsung di browser, atau jalankan server statis sederhana:

```bash
python3 -m http.server 8000
```

Lalu buka <http://localhost:8000>.

## Deploy ke GitHub Pages

Situs ini otomatis ter-deploy setiap kali ada push ke branch `main` lewat workflow `.github/workflows/pages.yml`.

Aktifkan sekali di repo GitHub:

1. Buka **Settings → Pages**.
2. Pada **Build and deployment → Source**, pilih **GitHub Actions**.
3. Push ke `main` (atau jalankan workflow manual dari tab **Actions → Deploy ke GitHub Pages → Run workflow**).

Situs akan tersedia di <https://simonrandy02.github.io/Rafel-ATK/>.

## Teknologi

- HTML5 semantik dengan ikon SVG inline (sprite `<symbol>`)
- CSS kustom dengan variabel warna, tanpa framework
- JavaScript vanilla (IIFE, tanpa dependensi)
- Font: Fraunces dan Plus Jakarta Sans dari Google Fonts

## Lisensi

Hak cipta PT. Rafel Karya Mandiri.
