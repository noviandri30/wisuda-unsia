/* Generator undangan formal (panitia) */
(function () {
  "use strict";
  const $ = (s) => document.querySelector(s);
  const { esc, clean } = U;
  const base = new URL("index.html", location.href).href;
  let type = "VIP";
  const NAMES = ["Navy Constellation", "UNSIA Blue Orbit", "Teal Horizon"];
  $("#themes").innerHTML = NAMES.map((n, i) => `<label><input type="radio" name="tema" value="${i + 1}" ${i ? "" : "checked"}><span><i class="sw sw${i + 1}"></i>${n}</span></label>`).join("");
  const tema = () => document.querySelector('input[name="tema"]:checked').value;
  $("#themes").addEventListener("change", () => { document.documentElement.dataset.tema = tema(); });
  const periode = () => String(Math.max(1, Math.min(12, parseInt($("#periode").value, 10) || +window.UNDANGAN.periodeAktif)));
  const normType = (t) => { const v = String(t || "").trim().toUpperCase(); return v === "VVIP" || v === "VIP" ? v : v ? "Undangan" : type; };

  function link(o) {
    const p = new URLSearchParams({ to: o.n, type: o.t, periode: periode(), tema: tema() });
    if (o.k) p.set("k", o.k);
    return base + "?" + p.toString();
  }

  $("#typeSeg").addEventListener("click", (e) => {
    const b = e.target.closest("button[data-v]");
    if (!b) return;
    type = b.dataset.v;
    $("#typeSeg").querySelectorAll("button").forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
    $("#oneResult").hidden = true;
  });
  const tabs = [[$("#tabOne"), $("#paneOne")], [$("#tabBulk"), $("#paneBulk")]];
  tabs.forEach(([t]) => t.addEventListener("click", () => tabs.forEach(([x, p]) => { x.setAttribute("aria-selected", String(x === t)); p.hidden = x !== t; })));

  $("#oneForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const n = clean($("#fNama").value, 80);
    $("#fNama").closest(".field").classList.toggle("bad", !n);
    if (!n) { U.toast("Isi nama tamu."); return; }
    const u = link({ n, t: type, k: clean($("#fKode").value, 30) });
    $("#oneLink").value = u;
    $("#oneOpen").href = u;
    $("#oneQr").innerHTML = U.qr(u, 3) || "QR tidak dapat dimuat";
    $("#oneResult").hidden = false;
    $("#oneResult").scrollIntoView({ behavior: "smooth", block: "nearest" });
  });
  $("#oneCopy").addEventListener("click", async () => U.toast((await U.copy($("#oneLink").value)) ? "Tautan disalin." : "Gagal menyalin."));
  $("#oneShare").addEventListener("click", () => {
    const msg = `Dengan hormat,\n\nKepada Yth. ${clean($("#fNama").value, 80)},\nkami mengundang Anda pada Wisuda ke-${periode()} Universitas Siber Asia.\n\nUndangan digital:\n${$("#oneLink").value}`;
    window.open("https://wa.me/?text=" + encodeURIComponent(msg), "_blank", "noopener");
  });

  let rows = [];
  $("#bulkGo").addEventListener("click", () => {
    rows = $("#bulkText").value.split(/\r?\n/).map((l) => l.trim()).filter(Boolean).slice(0, 500).map((l) => {
      const c = l.split(/;|\t/).map((x) => x.trim());
      const o = { n: clean(c[0], 80), t: normType(c[1]), k: clean(c[2], 30) };
      o.url = o.n ? link(o) : "";
      return o;
    }).filter((o) => o.n);
    $("#bulkBody").innerHTML = rows.map((o, i) => `<tr><td>${i + 1}</td><td>${esc(o.n)}</td><td>${esc(o.t)}</td><td><button class="btn btn-ghost" data-n="${i}" type="button">Salin</button> <a class="btn btn-ghost" href="${esc(o.url)}" target="_blank" rel="noopener">Buka</a></td></tr>`).join("");
    $("#bulkResult").hidden = !rows.length;
    if (!rows.length) U.toast("Isi minimal satu nama.");
  });
  $("#bulkBody").addEventListener("click", async (e) => {
    const b = e.target.closest("button[data-n]");
    if (b) U.toast((await U.copy(rows[+b.dataset.n].url)) ? "Tautan disalin." : "Gagal menyalin.");
  });
  $("#bulkAll").addEventListener("click", async () => U.toast((await U.copy(rows.map((o) => `${o.n}\t${o.url}`).join("\n"))) ? "Semua tautan disalin." : "Gagal menyalin."));
  $("#bulkCsv").addEventListener("click", () => {
    // awalan kutip mencegah isian dibaca sebagai rumus di Excel
    const q = (s) => `"${String(s || "").replace(/^[=+\-@]/, "'$&").replace(/"/g, '""')}"`;
    U.download("undangan-formal.csv", "﻿Nama,Jenis,Kode,Tautan\r\n" + rows.map((o) => [o.n, o.t, o.k, o.url].map(q).join(",")).join("\r\n"), "text/csv;charset=utf-8");
  });
})();
