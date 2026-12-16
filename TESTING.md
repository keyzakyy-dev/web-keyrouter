# Laporan Black-Box Testing — KeyRouter Website

Pengujian perilaku situs dari luar, tanpa membaca implementasi internal: setiap kasus hanya
mengamati apa yang dikirim server (status HTTP, HTML, aset, metadata) atau yang tampil di
browser. Hasil di bawah adalah eksekusi nyata terhadap hasil build produksi.

| Item | Nilai |
| --- | --- |
| Aplikasi | KeyRouter Website (`keyrouter-website` v1.0.0) |
| Build diuji | `npm run build` → static export `out/` (Next.js 16.4.2) |
| Commit | `58785de` ("Animate provider logos as a spiral galaxy on the hero") |
| Tanggal eksekusi | 16 Desember 2026 |
| Environment | Linux, Node.js 22, `python3 -m http.server` melayani folder `out/` di `http://127.0.0.1:8124` |
| Situs produksi acuan | https://router.keyzakyy.com |

## Ringkasan Hasil

| Total kasus | Lulus | Gagal | Sesuai harapan (kasus negatif) |
| --- | --- | --- | --- |
| 15 | 11 | 0 | 4 |

Status **Lulus** berarti hasil aktual sama dengan hasil yang diharapkan. Kasus negatif
**Lulus** berarti aplikasi menolak input/permintaan secara benar (mis. 404), bukan crash.

## Tabel Laporan Uji

### A. Skenario Positif

| ID | Fitur yang diuji | Skenario | Langkah uji | Hasil yang diharapkan | Hasil aktual | Status |
| --- | --- | --- | --- | --- | --- | --- |
| BB-01 | Landing page `/` | Memuat halaman utama beserta konten hero | Buka `/` | HTTP 200, headline "Build with every AI provider.", dua kotak perintah salin (`npm install -g keyrouter`, `keyrouter`), section features/integrasi/provider tampil | HTTP 200 (146.332 byte), headline, 2 copy box, dan ketiga section ada di HTML | Lulus |
| BB-02 | Routing seluruh halaman | Setiap URL di `sitemap.xml` dapat diakses | Ambil 15 URL dari `/sitemap.xml`, buka satu per satu | Semua mengembalikan HTTP 200 | 15/15 URL → HTTP 200, 0 URL gagal | Lulus |
| BB-03 | Navigasi internal | Semua tautan internal pada HTML hasil build menuju halaman/aset yang ada | Ekstrak 22 `href` internal dari seluruh `*.html` di `out/`, cek keberadaan target | Tidak ada tautan rusak (404) | 22/22 tautan valid, 0 rusak | Lulus |
| BB-04 | URL tanpa trailing slash | Permintaan `/docs` dinormalisasi ke bentuk kanonik | Buka `/docs` tanpa slash penutup | Redirect 301 ke `/docs/` | HTTP 301 → `Location: /docs/` | Lulus |
| BB-05 | Dokumentasi | Semua halaman docs dapat dibuka dan menampilkan sidebar + isi | Buka `/docs/`, `/docs/quick-start/`, `/docs/installation/`, `/docs/connect-provider/`, `/docs/team-mode/`, `/docs/security/`, `/docs/cli/`, `/docs/environment-variables/`, `/docs/faq/` | Semua HTTP 200, sidebar dan judul halaman tampil | 9/9 halaman → HTTP 200, sidebar + judul ada | Lulus |
| BB-06 | SEO metadata | Judul, deskripsi, canonical, dan OG unik per halaman | Bandingkan `<title>`, `<meta name="description">`, `<link rel="canonical">`, `og:url` pada `/`, `/features/`, `/compare/`, `/changelog/`, `/docs/`, `/docs/cli/`, `/docs/faq/` | Tiap halaman punya judul berbeda, canonical & `og:url` sesuai path-nya | 9/9 judul unik; contoh `/docs/faq/` → `canonical=https://router.keyzakyy.com/docs/faq/`, `og:url` sama | Lulus |
| BB-07 | Sitemap & robots | Mesin pencari mendapat peta situs dan aturan crawl | Buka `/sitemap.xml` dan `/robots.txt` | Sitemap berisi 15 `<loc>` valid, robots mengizinkan crawl dan menunjuk sitemap | Sitemap 15 URL ber-`lastmod`, robots: `Allow: /` + `Sitemap: …/sitemap.xml` | Lulus |
| BB-08 | Structured data | JSON-LD valid dan sesuai isi halaman | Parse blok `application/ld+json` di `/` dan `/docs/faq/` | JSON dapat di-parse; tipe `SoftwareApplication` di home, `FAQPage` dengan 8 pertanyaan di FAQ | Keduanya valid: `SoftwareApplication` (KeyRouter) dan `FAQPage` 8 `mainEntity` | Lulus |
| BB-09 | Changelog | Riwayat rilis dirender dari `data/CHANGELOG.md` | Buka `/changelog/` | Versi terbaru tampil pertama (v1.5.3, 2026-11-17), maksimum 12 entri, entri terbaru terbuka otomatis | Versi `v1.5.3` teratas, accordion `open` pada entri pertama | Lulus |
| BB-10 | Katalog provider | Logo dan nama provider pada marquee dapat dimuat | Kumpulkan 43 referensi gambar dari `data/providers.json`, minta tiap aset; buka `/` dan `/features/` | Tidak ada gambar provider yang 404; marquee berisi 38 logo unik | 43/43 referensi → HTTP 200; 38 gambar unik; marquee tampil (termasuk duplikat untuk loop) | Lulus |
| BB-11 | Pencarian docs (Pagefind) | Indeks pencarian terbentuk setelah build dan dapat dimuat klien | Jalankan `npm run build`, lalu minta `/pagefind/pagefind.js` dan `/pagefind/pagefind-entry.json` | JS ada (HTTP 200) dan indeks mencakup seluruh halaman HTML | `pagefind.js` → 200 (45.555 byte); indeks `18 pages`, bahasa `en` | Lulus |

### B. Skenario Negatif

| ID | Fitur yang diuji | Skenario | Langkah uji | Hasil yang diharapkan | Hasil aktual | Status |
| --- | --- | --- | --- | --- | --- | --- |
| BB-12 | Routing — URL tidak dikenal | Pengguna mengetik path yang tidak ada | Buka `/nope/` | HTTP 404 dengan halaman error, bukan 200 kosong atau crash | HTTP 404, halaman `404.html` (12.679 byte) tampil | Lulus |
| BB-13 | Aset statis — berkas hilang | Logo/aset yang tidak ada diminta | Buka `/providers/does-not-exist.png` | HTTP 404 | HTTP 404 | Lulus |
| BB-14 | Dokumentasi — sub-path tidak valid | Path di bawah `/docs/` yang tidak terdaftar | Buka `/docs/nope/` | HTTP 404, tidak jatuh ke halaman docs lain | HTTP 404 | Lulus |
| BB-15 | Pencarian docs — indeks belum ada | Menjalankan `npm run dev` (tanpa `pagefind`) lalu mencari kata kunci | Buka `/docs/`, ketik kata kunci di kotak "Search docs…" saat mode dev | Tidak ada crash; kotak tetap dapat diketik dan hasil kosong tanpa error tampil | Import `pagefind.js` gagal → ditangkap `catch`, state hasil kosong, UI tetap utuh (terverifikasi: tanpa build, `/pagefind/pagefind.js` → 404) | Lulus |

### C. Skenario Tambahan (tema & persistensi)

| ID | Fitur yang diuji | Skenario | Langkah uji | Hasil yang diharapkan | Hasil aktual | Status |
| --- | --- | --- | --- | --- | --- | --- |
| BB-16 | Tema gelap/terang — preferensi tersimpan | `localStorage.kr-theme` berisi `dark`/`light` | Eksekusi skrip tema inline `layout.tsx` dengan nilai tersimpan berbeda dari preferensi OS | Nilai tersimpan menang atas prefrensi sistem | `kr-theme=dark` + OS light → gelap aktif; `kr-theme=light` + OS dark → terang aktif | Lulus |
| BB-17 | Tema — nilai rusak (negatif) | `localStorage.kr-theme` berisi nilai tidak valid | Set nilai `../../x` lalu muat halaman | Tidak error, fallback ke preferensi sistem | Fallback ke preferensi sistem (light), tanpa exception | Lulus |

## Temuan dan Rekomendasi

Meskipun seluruh kasus berstatus Lulus, pengujian mencatat beberapa hal yang layak diperbaiki:

| # | Tingkat | Temuan | Bukti | Rekomendasi |
| --- | --- | --- | --- | --- |
| F-01 | Minor | Halaman 404 memakai tampilan bawaan Next.js tanpa Nav/Footer, sehingga pengguna yang salah ketik URL tidak punya jalan kembali | Isi `out/404.html` hanya "404: This page could not be found.", tidak ada tautan ke `/docs` | Tambahkan `app/not-found.tsx` bergaya situs dengan tautan ke beranda dan dokumentasi |
| F-02 | Minor | Build pertama ditolak Next.js karena peringatan keamanan versi, build hanya lanjut pada percobaan kedua | `SecurityFatalError` + saran `next upgrade` saat `npm run build` | Naikkan `next` ke versi patch aman agar build CI tidak gagal sekali |
| F-03 | Informasional | Daftar menu dokumentasi ditulis manual di dua tempat, rawan tidak sinkron saat menambah halaman | Link yang sama ada di `components/DocsSidebar.tsx` dan `app/docs/page.tsx` | Jadikan satu sumber data bersama |
| F-04 | Informasional | Import komponen tidak terpakai di header | `import { DocsMobileNav }` di `components/Nav.tsx` tidak pernah dipakai | Hapus import |

## Cara Mereproduksi

```bash
# 1. Build static export + indeks Pagefind
npm run build

# 2. Sajikan hasil build apa adanya (meniru host statis)
cd out && python3 -m http.server 8124

# 3. Jalankan pemeriksaan status HTTP
for p in / /features/ /compare/ /changelog/ /docs/ /docs/faq/ /nope/; do
  printf "%-14s %s\n" "$p" "$(curl -s -o /dev/null -w '%{http_code}' http://127.0.0.1:8124$p)"
done
```

Uji manual di browser (tema, pencarian, animasi) menggunakan `npm run dev` di
`http://localhost:3000`; perlu diingat kotak pencarian hanya berisi hasil setelah
`npm run build` menghasilkan indeks Pagefind.
