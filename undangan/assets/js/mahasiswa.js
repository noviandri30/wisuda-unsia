/* Generator undangan mahasiswa */
(function () {
  "use strict";
  const C = window.UNDANGAN;
  const $ = (s) => document.querySelector(s);
  const { esc, clean } = U;
  const base = new URL("index.html", location.href).href;
  const periode = C.periodeAktif;
  const KEY = "unsia_gen_mhs";
  const NAMES = ["Navy Constellation", "UNSIA Blue Orbit", "Teal Horizon"];
  $("#themes").innerHTML = NAMES.map((n, i) => `<label><input type="radio" name="tema" value="${i + 1}" ${i ? "" : "checked"}><span><i class="sw sw${i + 1}"></i>${n}</span></label>`).join("");
  const tema = () => document.querySelector('input[name="tema"]:checked').value;
  $("#themes").addEventListener("change", () => { document.documentElement.dataset.tema = tema(); });
  $("#mProdi").innerHTML = '<option value="">— Pilih Program Studi —</option>' + C.programStudi.map((p) => `<option>${esc(p)}</option>`).join("");
  $("#mNote").textContent = C.catatanMahasiswa;
  const pi = U.safeUrl(C.pusatInformasi);
  if (pi) $("#mBack").href = pi; else $("#mBack").hidden = true;

  // Ingat data wisudawan di perangkat ini agar mudah mengundang tamu berikutnya
  try {
    const s = JSON.parse(localStorage.getItem(KEY) || "null");
    if (s) { $("#mNama").value = s.n || ""; $("#mProdi").value = s.p || ""; $("#mWa").value = s.w || ""; }
  } catch (_) { /* abaikan */ }

  let edited = false;
  const template = () => `Dengan Hormat,\n\nKepada Yth. *${clean($("#mTamu").value, 80) || "Bapak/Ibu/Saudara/i"}*,\n\nDengan penuh rasa syukur, saya mengundang Bapak/Ibu/Saudara/i untuk menyaksikan perayaan hari kelulusan saya (*${clean($("#mNama").value, 60) || "Nama Anda"}*) pada Wisuda ke-${periode} Universitas Siber Asia, ${C.acara.hariTanggal}.\n\nUndangan digital:`;
  const refresh = () => { if (!edited) $("#mPesan").value = template(); };
  $("#mPesan").addEventListener("input", () => { edited = true; });
  ["#mNama", "#mTamu"].forEach((s) => $(s).addEventListener("input", refresh));
  refresh();

  $("#mhsForm").addEventListener("input", (e) => { const f = e.target.closest(".field"); if (f) f.classList.remove("bad"); });
  $("#mhsForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const n = clean($("#mNama").value, 60), p = $("#mProdi").value, t = clean($("#mTamu").value, 80), w = U.wa($("#mWa").value);
    const bad = [["#mNama", !n], ["#mProdi", !p], ["#mWa", !w], ["#mTamu", !t]];
    bad.forEach(([s, b]) => $(s).closest(".field").classList.toggle("bad", b));
    const first = bad.find((x) => x[1]);
    if (first) { $(first[0]).focus(); U.toast(first[0] === "#mWa" ? "Nomor WhatsApp belum valid." : "Lengkapi isian yang ditandai."); return; }
    const url = base + "?" + new URLSearchParams({ to: t, from: n, prodi: p, wa: w, periode, tema: tema() }).toString();
    $("#mLink").value = url;
    $("#mOpen").href = url;
    $("#mResult").hidden = false;
    $("#mResult").scrollIntoView({ behavior: "smooth", block: "nearest" });
    try { localStorage.setItem(KEY, JSON.stringify({ n, p, w: $("#mWa").value })); } catch (_) { /* abaikan */ }
  });
  // Perubahan isian membuat tautan lama tidak berlaku
  ["#mNama", "#mProdi", "#mWa", "#mTamu"].forEach((s) => $(s).addEventListener("input", () => { $("#mResult").hidden = true; }));
  $("#themes").addEventListener("change", () => { $("#mResult").hidden = true; });

  $("#mCopy").addEventListener("click", async () => U.toast((await U.copy($("#mLink").value)) ? "Tautan disalin." : "Gagal menyalin."));
  $("#mSend").addEventListener("click", () => {
    window.open("https://wa.me/?text=" + encodeURIComponent(`${$("#mPesan").value.trim()}\n${$("#mLink").value}`), "_blank", "noopener");
  });
})();
