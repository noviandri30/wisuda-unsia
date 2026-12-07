/* Bilah pemilih 3 situs (prototype). Setel SHOW = false untuk menyembunyikannya saat online. */
(function () {
  "use strict";
  var SHOW = true;
  var me = document.currentScript;
  var root = new URL("../", me.src);
  var here = location.pathname;
  var guest = new URLSearchParams(location.search).has("to") || new URLSearchParams(location.search).has("n");
  if (!SHOW || guest) return;   // tamu undangan tidak melihat menu panitia

  var sites = [
    { href: "index.html", full: "Pusat Informasi", short: "Informasi", on: !/\/undangan\//.test(here) },
    { href: "undangan/generator.html", full: "Undangan VIP / VVIP", short: "VIP / VVIP", on: /\/undangan\/(generator\.html|index\.html)?$/.test(here) },
    { href: "undangan/mahasiswa.html", full: "Undangan Mahasiswa", short: "Mahasiswa", on: /\/undangan\/mahasiswa\.html$/.test(here) }
  ];
  var css = document.createElement("link");
  css.rel = "stylesheet";
  css.href = new URL("switch.css", me.src).href;
  document.head.appendChild(css);
  var nav = document.createElement("nav");
  nav.className = "site-switch";
  nav.setAttribute("aria-label", "Pilih situs");
  sites.forEach(function (s) {
    var a = document.createElement("a");
    a.href = new URL(s.href, root).href;
    a.innerHTML = '<span class="f">' + s.full + '</span><span class="s">' + s.short + "</span>";
    if (s.on) a.setAttribute("aria-current", "page");
    nav.appendChild(a);
  });
  document.documentElement.classList.add("has-switch");
  document.body.insertBefore(nav, document.body.firstChild);
})();
