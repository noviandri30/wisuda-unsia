/* =========================================================================
   DATA ACARA — Wisuda ke-6 Universitas Siber Asia
   -------------------------------------------------------------------------
   Perbarui informasi website cukup dari file ini.
   • Isi bernilai `null` otomatis tampil sebagai badge "Menyusul".
   • Begitu diisi (teks), badge berubah dan informasinya langsung tampil.
   ========================================================================= */
window.WISUDA = {
  acara: {
    nama: "Wisuda ke-6 Universitas Siber Asia",
    tanggal: "2027-01-23",            // format YYYY-MM-DD
    hariTanggal: "Sabtu, 23 Januari 2027",
    jamMulai: "08:00",                // WIB — null = menyusul
    hadirSebelum: 30,                 // menit; diharapkan hadir maks. sekian menit sebelumnya
    periode: "Periode I Tahun Akademik 2025/2026",
    tema: "Empowering Digital Talents for a Sustainable Tomorrow",
    subtema: "Sinergi Kampus Siber dalam Membangun SDM Unggul Menuju Indonesia Emas",
    jamSelesai: null,                 // contoh: "13:00"  (WIB)
    tempat: "The Krakatau Grand Ballroom",
    alamat: "Jl. Taman Mini Indonesia Indah Pintu 1 TMII, Ceger, Cipayung, Jakarta",
    kataKunciPeta: "The Krakatau Grand Ballroom TMII",
    petaUrl: "https://maps.app.goo.gl/m9fvFqg7Jd1LRZiu5",
    pelaksanaan: "Onsite dan Online"
  },

  /* Siaran langsung (untuk peserta online & keluarga) */
  siaran: {
    platform: null,                   // contoh: "YouTube Universitas Siber Asia"
    url: null,                        // contoh: "https://www.youtube.com/live/xxxxxxxx"
    embed: null                       // contoh: "https://www.youtube.com/embed/xxxxxxxx"
  },

  /* Musik latar — tombol "Musik Prosesi" di pojok kiri bawah
     • src: null → memutar "Prosesi Wisuda VI", komposisi orisinal yang
                   dibangkitkan langsung di browser (tanpa file, bebas hak cipta).
     • src: "assets/audio/nama-file.mp3" → memutar rekaman sendiri
                   (pastikan memiliki lisensi/izin penggunaannya). */
  musik: {
    judul: "Prosesi Wisuda VI",
    src: null,
    volume: 0.6                       // 0.1 – 1
  },

  /* Galeri wisuda sebelumnya
     • edisi: daftar wisuda (id dipakai oleh foto). Tambah/ubah sesuai kebutuhan.
     • foto : isi dengan foto asli. Contoh:
         { edisi: "5", src: "assets/gallery/w5-01.jpg", thumb: "assets/gallery/w5-01-kecil.jpg", caption: "Prosesi pengukuhan" }
       thumb boleh dikosongkan (memakai src). Simpan foto di folder assets/gallery/.
     Selama foto kosong, tampil kotak "Foto menyusul". */
  galeri: {
    edisi: [
      { id: "5", label: "Wisuda ke-5", tahun: null },
      { id: "4", label: "Wisuda ke-4", tahun: null },
      { id: "3", label: "Wisuda ke-3", tahun: null },
      { id: "2", label: "Wisuda ke-2", tahun: null },
      { id: "1", label: "Wisuda ke-1", tahun: null }
    ],
    foto: []
  },

  /* Panduan wisuda — kat: tiket | onsite | pendamping | online
     langkah: daftar teks (null = menyusul). Contoh:
       langkah: ["Hadir pukul 06.30 WIB", "Tunjukkan QR undangan di pintu masuk"] */
  panduanKategori: [
    { id: "tiket",      label: "Akses & Tiket TMII" },
    { id: "onsite",     label: "Wisudawan Onsite" },
    { id: "pendamping", label: "Keluarga Pendamping" },
    { id: "online",     label: "Wisudawan Online" }
  ],
  panduan: [
    { kat: "tiket",      ikon: "ticket",  judul: "Masuk Kawasan TMII",            ringkas: "Ketentuan tiket masuk kawasan Taman Mini Indonesia Indah bagi wisudawan dan pendamping.", langkah: null },
    { kat: "tiket",      ikon: "list",    judul: "Pembelian Tiket Tambahan",      ringkas: "Cara membeli tiket tambahan bagi pendamping di luar kuota.",                              langkah: null },
    { kat: "onsite",     ikon: "clipboard", judul: "Petunjuk Masuk Wisudawan Onsite", ringkas: "Jam kehadiran, registrasi, dan hal yang perlu dibawa wisudawan.",                     langkah: null },
    { kat: "pendamping", ikon: "users",   judul: "Petunjuk Masuk Keluarga Pendamping", ringkas: "Alur kedatangan, pintu masuk, dan aturan bagi keluarga pendamping.",               langkah: null },
    { kat: "online",     ikon: "monitor", judul: "Petunjuk Wisudawan Online",     ringkas: "Cara bergabung, presensi, dan tata cara mengikuti prosesi secara daring.",               langkah: null }
  ],

  /* Tata tertib — daftar teks; kosong = menyusul */
  tataTertib: {
    onsite: [],
    online: []
  },

  /* Akomodasi — { nama, jarak, alamat, harga, url } (isi sesuai kebutuhan; kosong = menyusul) */
  akomodasi: [],

  /* Detail mode pelaksanaan — tab Onsite / Online */
  onsite: [
    { ikon: "clipboard", label: "Registrasi Ulang Wisudawan", isi: null },
    { ikon: "clock",     label: "Jadwal Gladi Bersih",       isi: null },
    { ikon: "shirt",     label: "Dress Code Wisudawan",      isi: null },
    { ikon: "ticket",    label: "Undangan & Kuota Pendamping", isi: null }
  ],
  online: [
    { ikon: "monitor",   label: "Platform Siaran",            isi: null },
    { ikon: "link",      label: "Tautan Akses Wisudawan Online", isi: null },
    { ikon: "list",      label: "Ketentuan Wisudawan Online", isi: null },
    { ikon: "users",     label: "Siaran untuk Keluarga & Kerabat", isi: null }
  ],

  /* Susunan acara (sementara) — isi `waktu` jika sudah pasti, contoh "08.00" */
  rundown: [
    { waktu: null, judul: "Registrasi Wisudawan & Tamu",     ket: "Daftar ulang kehadiran wisudawan onsite beserta pendamping." },
    { waktu: null, judul: "Prosesi Masuk Senat Universitas", ket: "Iring-iringan Rektor dan Senat Universitas memasuki ballroom." },
    { waktu: null, judul: "Pembukaan Sidang Terbuka Senat",  ket: "Sidang dibuka secara resmi, dilanjutkan menyanyikan lagu Indonesia Raya." },
    { waktu: null, judul: "Laporan & Sambutan Rektor",       ket: "Laporan akademik serta pesan Rektor untuk para wisudawan." },
    { waktu: null, judul: "Orasi Ilmiah",                    ket: "Pidato ilmiah sebagai bekal wisudawan memasuki dunia profesional." },
    { waktu: null, judul: "Prosesi Pengukuhan Wisudawan",    ket: "Pemindahan tali toga dan penyerahan ijazah secara simbolis." },
    { waktu: null, judul: "Penghargaan Wisudawan Terbaik",   ket: "Apresiasi bagi wisudawan dengan capaian akademik terbaik." },
    { waktu: null, judul: "Penutupan & Sesi Dokumentasi",    ket: "Sidang ditutup, dilanjutkan foto bersama keluarga dan kerabat." }
  ],

  /* Lokasi — informasi tambahan */
  lokasi: [
    { ikon: "door", label: "Akses Masuk",       isi: "Melalui Pintu 1 TMII" },
    { ikon: "car",  label: "Area Parkir",       isi: null },
    { ikon: "bus",  label: "Transportasi Umum", isi: null }
  ],

  /* Pengumuman penting — `isi` = teks pengumuman, `url` = tautan (opsional) */
  pengumuman: [
    { ikon: "clipboard", judul: "Pendaftaran Wisuda",    desk: "Jadwal, syarat, dan tata cara pendaftaran wisuda.",          isi: null, url: null },
    { ikon: "list",      judul: "Daftar Wisudawan",      desk: "Daftar nama wisudawan per fakultas dan program studi.",       isi: null, url: null },
    { ikon: "cap",       judul: "Pengambilan Toga",      desk: "Jadwal dan lokasi pengambilan toga wisudawan onsite.",         isi: null, url: null },
    { ikon: "clock",     judul: "Gladi Bersih",          desk: "Waktu dan ketentuan gladi bersih sebelum hari pelaksanaan.",   isi: null, url: null },
    { ikon: "shirt",     judul: "Dress Code",            desk: "Ketentuan busana untuk wisudawan dan pendamping.",            isi: null, url: null },
    { ikon: "ticket",    judul: "Undangan Pendamping",   desk: "Kuota, undangan, dan aturan kehadiran pendamping.",           isi: null, url: null },
    { ikon: "award",     judul: "Wisudawan Terbaik",     desk: "Pengumuman wisudawan dengan predikat dan capaian terbaik.",   isi: null, url: null },
    { ikon: "camera",    judul: "Foto & Dokumentasi",    desk: "Informasi foto resmi, galeri, dan dokumentasi acara.",         isi: null, url: null }
  ],

  /* FAQ — `j` = jawaban; null = menyusul */
  faq: [
    { t: "Kapan dan di mana Wisuda ke-6 dilaksanakan?",
      j: "Wisuda ke-6 Universitas Siber Asia dilaksanakan pada Sabtu, 23 Januari 2027 di The Krakatau Grand Ballroom, Jl. Taman Mini Indonesia Indah Pintu 1 TMII, Ceger, Cipayung, Jakarta." },
    { t: "Apakah wisuda dapat diikuti secara online?",
      j: "Ya. Wisuda ke-6 dilaksanakan secara onsite dan online. Ketentuan teknis bagi wisudawan online akan diumumkan menyusul." },
    { t: "Bagaimana cara mendaftar sebagai peserta wisuda?", j: null },
    { t: "Berapa banyak pendamping yang boleh hadir di lokasi?", j: null },
    { t: "Apa dress code untuk wisudawan dan pendamping?", j: null },
    { t: "Kapan jadwal gladi bersih dan pengambilan toga?", j: null },
    { t: "Di mana keluarga dapat menyaksikan siaran langsungnya?",
      j: "Tautan siaran langsung akan dipublikasikan di halaman ini (bagian Live) menjelang hari pelaksanaan." }
  ],

  /* Kontak panitia & media sosial */
  kontak: [
    { ikon: "mail",  label: "Email Panitia",    isi: null, url: null },
    { ikon: "chat",  label: "WhatsApp Panitia", isi: null, url: null },
    { ikon: "globe", label: "Website Resmi",    isi: "unsia.ac.id", url: "https://unsia.ac.id" }
  ],
  sosial: [
    { ikon: "instagram", label: "Instagram", url: null },
    { ikon: "youtube",   label: "YouTube",   url: null },
    { ikon: "globe",     label: "Website",   url: "https://unsia.ac.id" }
  ],

  /* Ucapan awal di Dinding Ucapan (boleh dihapus/diganti) */
  ucapanContoh: [
    { nama: "Panitia Wisuda ke-6", pesan: "Selamat dan sukses untuk seluruh wisudawan! Teruslah melangkah dan berkarya." },
    { nama: "Panitia Wisuda ke-6", pesan: "Hari ini adalah buah dari kerja keras kalian. Selamat menempuh babak baru!" },
    { nama: "Panitia Wisuda ke-6", pesan: "Ilmu yang diraih semoga menjadi manfaat bagi keluarga, bangsa, dan sesama." },
    { nama: "Panitia Wisuda ke-6", pesan: "Terima kasih atas dedikasi kalian. Masa depan menanti — melangkahlah dengan bangga." }
  ]
};
