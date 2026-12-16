/* Halaman undangan.
   Formal    : ?to=Nama&type=VVIP|VIP|Undangan&periode=6&tema=1|2|3[&k=kode]
   Mahasiswa : ?to=Nama&from=Nama Wisudawan&prodi=..&wa=62..&periode=6&tema=1|2|3 */
(function () {
  "use strict";
  const C = window.UNDANGAN;
  const A = C.acara;
  const $ = (s) => document.querySelector(s);
  const $$ = (s) => Array.from(document.querySelectorAll(s));
  const { icon, esc, soon, pad, clean } = U;
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const q = new URLSearchParams(location.search);

  const from = clean(q.get("from"), 60);
  const isMhs = !!from;
  const rawType = clean(q.get("type") || q.get("j"), 12).toLowerCase();
  const key = isMhs ? "mahasiswa" : rawType === "vvip" ? "vvip" : rawType === "vip" ? "vip" : "formal";
  const J = C.jenis[key];
  const to = clean(q.get("to") || q.get("n"), 80);
  const demo = !to;
  const nama = to || "Nama Tamu Undangan";
  const periode = /^\d{1,2}$/.test(q.get("periode") || "") ? q.get("periode") : C.periodeAktif;
  const aktif = periode === C.periodeAktif;
  const prodi = clean(q.get("prodi"), 60);
  const kode = clean(q.get("k"), 30);
  const waMhs = isMhs ? U.wa(q.get("wa")) : "";
  const roman = U.roman(periode);

  document.documentElement.classList.add("js");
  document.title = `Undangan Wisuda ${roman} · ${to || "Universitas Siber Asia"}`;
  U.icons();
  if (isMhs) document.documentElement.classList.add("is-mhs");
  U.dust($("#dust"));

  /* ---------- Tema ---------- */
  const themer = $("#themer");
  const KEY = "unsia_undangan_tema";
  const setTema = (t) => {
    document.documentElement.dataset.tema = t;
    $$("#themerMenu button").forEach((b) => b.setAttribute("aria-checked", String(b.dataset.t === t)));
    const bg = getComputedStyle(document.documentElement).getPropertyValue("--bg").trim();
    const meta = $('meta[name="theme-color"]');
    if (meta && bg) meta.content = bg;
  };
  let saved = null;
  try { saved = localStorage.getItem(KEY); } catch (_) { /* abaikan */ }
  const fromUrl = q.get("tema");
  setTema(["1", "2", "3"].includes(fromUrl) ? fromUrl : ["1", "2", "3"].includes(saved) ? saved : "1");
  $("#themerBtn").addEventListener("click", (e) => {
    e.stopPropagation();
    $("#themerBtn").setAttribute("aria-expanded", String(themer.classList.toggle("is-open")));
  });
  $("#themerMenu").addEventListener("click", (e) => {
    const b = e.target.closest("button[data-t]");
    if (!b) return;
    setTema(b.dataset.t);
    try { localStorage.setItem(KEY, b.dataset.t); } catch (_) { /* abaikan */ }
    themer.classList.remove("is-open");
    // tampilkan lagi sampul agar animasi pembuka tema baru bisa dicoba
    if ($("#cover").hidden) showCover();
  });
  document.addEventListener("click", (e) => { if (!themer.contains(e.target)) themer.classList.remove("is-open"); });

  /* ---------- Sampul ---------- */
  const cover = $("#cover");
  const tagHtml = key === "vvip" || key === "vip" ? `<span class="tag">${esc(J.label)}</span>` : `<span class="tag is-soft">${esc(J.label)}</span>`;
  const periodeText = aktif ? A.periode : `Wisuda ke-${periode}`;
  $("#cvRoman").textContent = roman;
  $("#hRoman").textContent = roman;
  $("#cvPeriode").textContent = periodeText;
  $("#cvWho").textContent = nama;
  $("#cvType").innerHTML = tagHtml;
  if (isMhs) {
    $("#cvToLabel").textContent = "Kepada Yth.";
    $("#cvFrom").hidden = false;
    $("#cvFrom").innerHTML = `Diundang oleh wisudawan<b>${esc(from)}</b>${prodi ? esc(prodi) : ""}`;
  }
  const tgl = A.tanggal.split("-").reverse().join(" · ");
  $("#cvHari").textContent = aktif ? A.hariTanggal.split(",")[0] : "Jadwal";
  $("#cvTgl").textContent = aktif ? tgl : "menyusul";

  function showCover() {
    cover.classList.remove("is-open");
    cover.hidden = false;
    document.body.classList.add("is-locked");
    $("#dock").classList.remove("show");
    window.scrollTo({ top: 0, behavior: "instant" });
  }
  let opening = false;
  function openCover() {
    if (opening) return;
    opening = true;
    cover.classList.add("is-open");
    window.scrollTo({ top: 0, behavior: "instant" });
    setTimeout(() => {
      cover.hidden = true;
      opening = false;
      document.body.classList.remove("is-locked");
      reveal();
      setTimeout(() => $("#dock").classList.add("show"), reduce ? 0 : 2200);
    }, reduce ? 50 : 2400);
  }
  document.body.classList.add("is-locked");
  $("#openBtn").addEventListener("click", openCover);
  $("#seal").addEventListener("click", openCover);

  // Medali mengikuti gerak kursor
  if (!reduce && matchMedia("(hover: hover)").matches) {
    cover.addEventListener("pointermove", (e) => {
      const x = e.clientX / innerWidth - .5, y = e.clientY / innerHeight - .5;
      $("#cvMedal").style.transform = `perspective(500px) rotateY(${x * 30}deg) rotateX(${-y * 30}deg)`;
    });
  }

  /* ---------- Isi ---------- */
  $("#hPeriode").textContent = periodeText;
  $("#hTema").textContent = aktif ? A.tema : "";
  $("#hSub").textContent = aktif ? A.subtema : "";
  $("#gDear").textContent = isMhs ? "Kepada Yth." : "Kepada Yth. Bapak/Ibu/Saudara/i";
  $("#gName").textContent = nama;
  $("#gType").innerHTML = tagHtml;
  $("#gMsg").textContent = J.pesan.replace("ke-6", "ke-" + periode);
  if (isMhs) {
    $("#gSign").hidden = false;
    $("#gSign").innerHTML = `Hormat saya,<b>${esc(from)}</b>${prodi ? esc(prodi) : ""}`;
    $("#noteStream").hidden = false;
    $("#noteStreamText").textContent = C.catatanMahasiswa;
  }
  $("#demoNote").hidden = !demo;

  const jam = A.jamMulai ? `${A.jamMulai.replace(":", ".")}${A.jamSelesai ? "–" + A.jamSelesai.replace(":", ".") + " WIB" : " WIB – selesai"}` : null;
  $("#dTanggal").innerHTML = aktif ? esc(A.hariTanggal) : soon();
  $("#dJam").innerHTML = aktif && jam ? esc(jam) : soon();
  $("#dMode").textContent = A.pelaksanaan;
  const online = U.safeUrl(C.linkOnline);
  $("#dModeSm").innerHTML = online ? `<a href="${esc(online)}" target="_blank" rel="noopener">Buka siaran langsung</a>` : "Tautan siaran " + soon();

  const { start } = U.times(A);
  const tick = () => {
    const d = aktif ? Math.max(0, start - Date.now()) : 0;
    $("#cdD").textContent = pad(Math.floor(d / 864e5));
    $("#cdH").textContent = pad(Math.floor(d % 864e5 / 36e5));
    $("#cdM").textContent = pad(Math.floor(d % 36e5 / 6e4));
    $("#cdS").textContent = pad(Math.floor(d % 6e4 / 1e3));
  };
  tick(); setInterval(tick, 1000);

  const cal = U.calendar(A, `${A.nama}\nUndangan untuk: ${nama} (${J.label})`);
  $("#calGoogle").href = cal.google;
  $("#calIcs").addEventListener("click", () => { U.download("wisuda-unsia.ics", cal.ics, "text/calendar;charset=utf-8"); U.toast("File kalender diunduh."); });

  $("#flow").innerHTML = (C.upacara || []).map((u) => `<li class="rv"><time>${u.waktu ? esc(u.waktu) + " WIB" : soon("Waktu menyusul")}</time><b>${esc(u.judul)}</b>${u.ket ? `<span class="d">${esc(u.ket)}</span>` : ""}</li>`).join("");

  const tokoh = C.tokoh || [];
  const avatar = (t) => t && t.foto && !/^\s*(javascript|data):/i.test(t.foto) ? `<img src="${esc(t.foto)}" alt="${esc(t.nama)}">` : `<span>${icon("user")}</span>`;
  $("#people").innerHTML = (tokoh.length ? tokoh : [null, null]).map((t) => `<article class="person rv"><div class="avatar">${avatar(t)}</div><b>${t ? esc(t.nama) : "Narasumber"}</b>${t ? `<small>${esc(t.jabatan)}</small>` : soon("Diumumkan segera")}</article>`).join("");

  $("#lTitle").textContent = A.tempat;
  $("#lAddr").textContent = A.alamat;
  $("#mapFrame").src = A.petaEmbed;
  $("#mapBtn").href = A.peta;

  // Tiket QR hanya untuk undangan formal (tamu mahasiswa menyaksikan di area streaming)
  if (isMhs) $("#passBlock").hidden = true;
  else {
    $("#pType").textContent = J.label;
    $("#pName").textContent = nama;
    $("#pKode").textContent = kode || "—";
    $("#pPer").textContent = "Wisuda " + roman;
    const svg = U.qr(`UNSIA-W${periode}|${key}|${kode || "-"}|${nama}`, 4);
    if (svg) $("#qr").innerHTML = svg; else $("#qr").textContent = "QR tidak dapat dimuat";
  }

  /* ---------- Buku tamu & RSVP ---------- */
  const STORE = `unsia_rsvp_${periode}_${isMhs ? from : "panitia"}`;
  const load = () => { try { const v = JSON.parse(localStorage.getItem(STORE) || "[]"); return Array.isArray(v) ? v : []; } catch (_) { return []; } };
  const draw = () => {
    $("#wishes").innerHTML = load().map((w) => `<li><b>${esc(w.n)}</b><small>${esc(w.h)}${w.a ? " · " + esc(w.a) : ""}</small>${w.p ? `<p>“${esc(w.p)}”</p>` : ""}</li>`).join("");
  };
  draw();
  $("#rNama").value = to;
  if (!isMhs && C.rsvp) {
    const box = $("#rsvpInfo");
    const orang = (key === "vip" || key === "vvip" ? C.rsvp.kontak || [] : []).map((k) => {
      const w = U.wa(k.wa);
      return w ? `<a class="btn btn-ghost" href="https://wa.me/${w}" target="_blank" rel="noopener">${icon("chat")}${esc(k.nama)}</a>` : `<span class="pill">${esc(k.nama)}</span>`;
    }).join("");
    box.innerHTML = `${C.rsvp.batas ? `<p>Batas akhir konfirmasi<b>${esc(C.rsvp.batas)}</b></p>` : ""}${orang ? `<p>Narahubung RSVP</p><div class="rsvp-orang">${orang}</div>` : ""}`;
    box.hidden = !box.innerHTML;
  }
  const waTujuan = isMhs ? waMhs : U.wa(C.waPanitia);
  $("#rsvpNote").textContent = waTujuan
    ? `Konfirmasi dikirim lewat WhatsApp ke ${isMhs ? from : "panitia"}.`
    : "Nomor WhatsApp tujuan belum tersedia; konfirmasi hanya tersimpan di perangkat ini.";
  // Akomodasi: hanya untuk tamu VVIP
  const isVvip = key === "vvip";
  const jmlInap = () => Math.max(1, Math.min(10, parseInt($("#inapJml").value, 10) || 1));
  const perluInap = () => isVvip && $("#rsvpForm").elements.inap.value === "Ya" && $("#rsvpForm").elements.hadir.value !== "Tidak hadir";
  const syncInap = () => {
    $("#akomBox").hidden = !isVvip || $("#rsvpForm").elements.hadir.value === "Tidak hadir";
    $("#inapJmlBox").hidden = $("#rsvpForm").elements.inap.value !== "Ya";
  };
  $("#rsvpForm").addEventListener("change", syncInap);
  $("#inapJml").addEventListener("change", () => { $("#inapJml").value = jmlInap(); });
  $("#inapJmlBox").addEventListener("click", (e) => {
    const b = e.target.closest("button[data-step]");
    if (b) $("#inapJml").value = Math.max(1, Math.min(10, jmlInap() + Number(b.dataset.step)));
  });
  syncInap();
  $("#rsvpForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const n = clean($("#rNama").value, 60);
    $("#rNama").closest(".field").classList.toggle("bad", !n);
    if (!n) { U.toast("Mohon isi nama Anda."); return; }
    const h = e.target.elements.hadir.value;
    const p = clean($("#rPesan").value, 220);
    const inap = !isVvip || h === "Tidak hadir" ? "" : perluInap() ? `Penginapan untuk ${jmlInap()} orang` : "Tanpa penginapan";
    try { localStorage.setItem(STORE, JSON.stringify([{ n, h, p, a: inap }, ...load()].slice(0, 20))); } catch (_) { /* abaikan */ }
    draw();
    $("#rPesan").value = "";
    if (waTujuan) {
      const msg = `Konfirmasi kehadiran Wisuda ${roman} UNSIA\nNama: ${n}\nJenis tamu: ${J.label}\nKehadiran: ${h}${inap ? "\nAkomodasi: " + inap : ""}${p ? "\nUcapan: " + p : ""}`;
      window.open(`https://wa.me/${waTujuan}?text=${encodeURIComponent(msg)}`, "_blank", "noopener");
    }
    U.toast("Terima kasih atas konfirmasi Anda.");
  });

  $("#copyBtn").addEventListener("click", async () => U.toast((await U.copy(location.href)) ? "Tautan undangan disalin." : "Gagal menyalin."));
  const pi = U.safeUrl(C.pusatInformasi);
  if (pi) $("#infoBtn").href = pi; else $("#infoBtn").hidden = true;
  $("#ftPeriode").textContent = `Wisuda ${roman} · ${periodeText}`;

  /* ---------- Muncul saat digulir & menu bawah ---------- */
  function reveal() {
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { threshold: .1 });
    let urut = 0;
    $$(".rv:not(.in)").forEach((el) => {
      // bagian paling atas tampil satu per satu
      if (el.closest("#undangan")) el.style.transitionDelay = (urut++ * 0.38 + 0.2).toFixed(2) + "s";
      io.observe(el);
    });
  }
  const links = $$("#dock a");
  const spy = new IntersectionObserver((es) => es.forEach((e) => {
    if (e.isIntersecting) links.forEach((a) => a.classList.toggle("on", a.getAttribute("href") === "#" + e.target.id));
  }), { rootMargin: "-45% 0px -50% 0px" });
  $$("main section[id]").forEach((s) => spy.observe(s));
})();
