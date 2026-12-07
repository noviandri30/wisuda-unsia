# Website Wisuda UNSIA — satu situs, tiga bagian
| Bagian | Alamat |
|---|---|
| Pusat Informasi | `index.html` |
| Undangan Formal (VVIP/VIP, panitia) | `undangan/generator.html` |
| Undangan Mahasiswa | `undangan/mahasiswa.html` |

Bilah pemilih di atas ada di `switch/`. Ia tidak muncul pada undangan yang dibuka tamu (tautan ber-`to=`).
**Saat online:** halaman panitia harus dilindungi login oleh backend; bilah bisa dimatikan dengan `SHOW = false` di `switch/switch.js`.
Rincian undangan: `undangan/README.md`.

---

# Website Wisuda ke-6 Universitas Siber Asia

Situs statis (HTML + CSS + JavaScript murni, tanpa build). Cukup unggah seluruh folder ke hosting.

```
index.html            → struktur halaman
assets/css/style.css  → tampilan & animasi
assets/js/data.js     → SEMUA informasi acara (edit di sini)
assets/gallery/       → foto galeri wisuda sebelumnya
assets/js/music.js    → musik prosesi (Web Audio)
assets/js/main.js     → interaksi
```

## Memperbarui informasi "Menyusul"
Buka `assets/js/data.js`. Setiap isian bernilai `null` tampil sebagai badge **Menyusul**.
Ganti dengan teks, simpan, lalu muat ulang halaman. Contoh:

```js
jamMulai: "08:00",                 // hitung mundur & kalender otomatis mengikuti
siaran: { platform: "YouTube UNSIA", url: "https://...", embed: "https://www.youtube.com/embed/..." },
rundown: [{ waktu: "07.00", judul: "Registrasi Wisudawan & Tamu", ket: "..." }, ...],
pengumuman: [{ judul: "Pendaftaran Wisuda", isi: "Dibuka 1–20 Desember 2026", url: "https://..." }, ...]
```

## Galeri wisuda sebelumnya
Section **Galeri** (menu: Galeri) menampilkan foto per angkatan dengan filter dan lightbox (geser/panah/Esc).
1. Simpan foto di `assets/gallery/` (disarankan lebar maks 1600 px, JPG/WebP; buat versi kecil ~600 px untuk `thumb`).
2. Daftarkan di `assets/js/data.js` bagian `galeri.foto`:

```js
{ edisi: "5", src: "assets/gallery/w5-01.jpg", thumb: "assets/gallery/w5-01-kecil.jpg", caption: "Prosesi pengukuhan" }
```
`edisi` mengacu ke `id` pada `galeri.edisi` (ubah label/tambah angkatan di sana). Selama `foto` kosong, tampil kotak "Foto menyusul".

## Musik prosesi
Tombol **Musik Prosesi** (kiri bawah) memutar *Prosesi Wisuda VI*, yaitu komposisi orisinal bernuansa upacara
(brass, string, harpa, timpani, lonceng) yang dibangkitkan langsung di browser oleh `assets/js/music.js`,
sehingga tidak ada file audio dan bebas hak cipta. Musik hanya berbunyi setelah pengunjung menekan tombol.

Untuk memakai rekaman sendiri, simpan MP3 berlisensi di `assets/audio/` lalu isi di `data.js`:

```js
musik: { judul: "Judul Lagu", src: "assets/audio/prosesi.mp3", volume: 0.6 }
```

## Ikon aplikasi (layar utama HP)
Saat website disimpan lewat **Tambahkan ke Layar Utama** (Android/iPhone) atau di-install dari Chrome/Edge,
ikon yang dipakai adalah medali emas berisi logo UNSIA di `assets/icons/`, diatur oleh `site.webmanifest`:

| File | Kegunaan |
|---|---|
| `icon-192.png`, `icon-512.png` | Ikon aplikasi Android / Chrome / Edge |
| `icon-maskable-512.png` | Ikon adaptif Android (bentuk bulat/kotak mengikuti HP) |
| `apple-touch-icon.png` | Ikon layar utama iPhone/iPad |
| `favicon-32.png`, `favicon-48.png` | Ikon tab browser |

Nama di bawah ikon: **Wisuda UNSIA**. Fitur install hanya muncul jika website dibuka lewat `https://` (atau `localhost`).

## Catatan
- **Logo**: logo resmi UNSIA ada di `assets/img/logo-unsia.jpg` (logo asli, tidak diubah) dan ditampilkan dalam bingkai medali emas. File saat ini berukuran 187×148 px; untuk hasil lebih tajam di layar retina, ganti dengan versi PNG/SVG beresolusi tinggi bernama sama.
- **Dinding Ucapan** saat ini tersimpan di browser masing-masing pengunjung (localStorage). Agar ucapan terlihat oleh semua orang, perlu dihubungkan ke backend (mis. Google Sheets, Firebase, atau API kampus).
- Menjalankan lokal: `python -m http.server 5517` lalu buka `http://localhost:5517`.
