/* =========================================================================
   Pengaturan Undangan Wisuda UNSIA — ubah informasi di sini.
   Nilai null / daftar kosong tampil sebagai "Menyusul".
   ========================================================================= */
window.UNDANGAN = {
  periodeAktif: "6",
  acara: {
    nama: "Wisuda ke-6 Universitas Siber Asia",
    tanggal: "2027-01-23",              // YYYY-MM-DD
    hariTanggal: "Sabtu, 23 Januari 2027",
    jamMulai: "07:00",                  // WIB
    jamSelesai: null,
    periode: "Periode II Tahun Akademik 2025/2026",
    tema: "Empowering Digital Talents for a Sustainable Future",
    subtema: "Sinergi Kampus Siber dalam Membangun SDM Unggul Menuju Indonesia Emas",
    tempat: "The Krakatau Grand Ballroom",
    alamat: "Jl. Taman Mini Indonesia Indah Pintu 1 TMII, Ceger, Cipayung, Jakarta",
    peta: "https://maps.app.goo.gl/m9fvFqg7Jd1LRZiu5",
    petaEmbed: "https://maps.google.com/maps?q=The%20Krakatau%20Grand%20Ballroom%20TMII&z=16&output=embed",
    pelaksanaan: "Onsite (Pagi) dan Online (Siang)"
  },
  pusatInformasi: "../index.html",
  /* Konfirmasi kehadiran (RSVP): batas akhir & narahubung. wa: "62812..." bila sudah ada */
  rsvp: {
    batas: "8 Januari 2027",
    kontak: [
      { nama: "Desnita", wa: "6281110017512" },
      { nama: "Bu Adinda", wa: "6281284252414" }
    ]
  },
  waPanitia: null,                      // format 62812xxxxxxx
  linkOnline: null,
  /* Rangkaian acara (sesuai undangan cetak): { waktu: "07.00", judul: "..." } — isi waktu hanya jika sudah resmi */
  upacara: [
    { waktu: null, judul: "Pembukaan" },
    { waktu: null, judul: "Doa dan Laporan Ketua Wisuda" },
    { waktu: null, judul: "Pidato Rektor" },
    { waktu: null, judul: "Sambutan Ketua YMIK" },
    { waktu: null, judul: "Sambutan Kepala LLDIKTI Wilayah III" },
    { waktu: null, judul: "Pembekalan Wisudawan/wati" },
    { waktu: null, judul: "Pelantikan Wisudawan/wati" },
    { waktu: null, judul: "Penutupan" }
  ],
  /* Narasumber/tokoh: { nama, jabatan, foto: "assets/tokoh/nama.jpg" | null } */
  tokoh: [],
  programStudi: ["PJJ Sistem Informasi", "PJJ Informatika", "PJJ Akuntansi", "PJJ Manajemen", "PJJ Komunikasi"],
  /* Label jenis undangan formal (parameter ?type=) */
  jenis: {
    vvip: { label: "VVIP", pesan: "Dengan penuh hormat, kami mengundang Bapak/Ibu untuk hadir sebagai tamu undangan istimewa pada Wisuda ke-6 Universitas Siber Asia." },
    vip: { label: "VIP", pesan: "Dengan penuh hormat, kami mengundang Bapak/Ibu untuk hadir sebagai tamu undangan istimewa pada Wisuda ke-6 Universitas Siber Asia." },
    formal: { label: "Undangan", pesan: "Dengan hormat, kami mengundang Bapak/Ibu/Saudara/i untuk hadir dan memberikan doa restu pada Wisuda ke-6 Universitas Siber Asia." },
    mahasiswa: { label: "Tamu Mahasiswa", pesan: "Dengan penuh rasa syukur, saya mengundang Bapak/Ibu/Saudara/i untuk menyaksikan hari bahagia kelulusan saya pada Wisuda ke-6 Universitas Siber Asia." }
  },
  /* Ketentuan khusus tamu mahasiswa */
  catatanMahasiswa: "Tamu dari undangan mahasiswa berstatus Tamu Mahasiswa dan hanya dapat menyaksikan acara melalui layar streaming di luar area gedung prosesi utama.",
  catatan: []
};
