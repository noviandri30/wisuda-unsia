# Website Undangan Wisuda UNSIA (prototype)

| Halaman | Untuk | Fungsi |
|---|---|---|
| `generator.html` | Panitia | Undangan formal **VVIP / VIP / Formal**, satuan atau massal (CSV) |
| `mahasiswa.html` | Mahasiswa | Undang keluarga/kerabat: Salin Link atau Kirim ke WA |
| `index.html` | Tamu | Sampul "Buka Undangan", Acara, Tokoh, Lokasi, RSVP/Buku Tamu |

## Format tautan
- Formal: `index.html?to=Nama&type=VVIP&periode=6&tema=1` (opsional `k=kode`)
- Mahasiswa: `index.html?to=NamaTamu&from=NamaWisudawan&prodi=..&wa=62..&periode=6&tema=1`

## 3 tema (bisa diganti tamu lewat tombol palet, atau lewat `tema=`)
1. Navy Royale: gerbang terbelah
2. Emerald Mahkota: amplop bersegel
3. Burgundy Prestise: tirai panggung

## Isi di `assets/js/config.js`
Acara, `upacara`, `tokoh` (foto di `assets/tokoh/`), `waPanitia`, `linkOnline`, `programStudi`, teks per jenis undangan, ketentuan Tamu Mahasiswa, `pusatInformasi`.

## Yang harus ditangani backend
- RSVP/buku tamu hanya tersimpan di perangkat tamu (dan dikirim via WhatsApp bila nomor tersedia).
- Data tamu ada di URL, siapa pun yang punya tautan bisa membuka atau mengubahnya (termasuk label VVIP). Produksi: pakai kode unik dari database.
- Nomor WhatsApp mahasiswa tercantum di tautan.
- QR berisi teks sederhana, belum bisa diverifikasi.
- Ganti alamat `localhost` dengan domain asli.

Lokal: `python -m http.server 5518`
