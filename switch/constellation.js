/* Digital Constellation: node terhubung di tepi layar + satu hero object (constellation sphere). */
(function () {
  "use strict";
  var reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  var bg = document.createElement("canvas");
  bg.id = "dc-bg"; bg.setAttribute("aria-hidden", "true");
  document.body.insertBefore(bg, document.body.firstChild);
  var host = document.querySelector(".hero") || document.querySelector(".cover");
  var sp = null;
  if (host) {
    sp = document.createElement("canvas");
    sp.id = "dc-sphere"; sp.setAttribute("aria-hidden", "true");
    var before = host.querySelector(".hero-inner, .cover-inner");
    host.insertBefore(sp, before);
  }
  var ctx = bg.getContext("2d"), w, h, nodes = [];
  function node() {
    // lebih padat di sisi kiri/kanan agar area teks tetap tenang
    var x = Math.pow(Math.random(), 2.2) * w * .5;
    if (Math.random() < .5) x = w - x;
    return { x: x, y: Math.random() * h, vx: (Math.random() - .5) * .16, vy: (Math.random() - .5) * .16, r: Math.random() * 1.6 + .6, g: Math.random() < .07 };
  }
  function size() {
    var d = Math.min(devicePixelRatio || 1, 2);
    w = innerWidth; h = innerHeight; bg.width = w * d; bg.height = h * d; ctx.setTransform(d, 0, 0, d, 0, 0);
    nodes = []; for (var i = 0, n = Math.max(28, Math.min(70, w * h / 18000)); i < n; i++) nodes.push(node());
  }
  function drawBg() {
    ctx.clearRect(0, 0, w, h);
    var max = Math.min(150, w * .24);
    for (var i = 0; i < nodes.length; i++) {
      var a = nodes[i];
      if (!reduce) { a.x += a.vx; a.y += a.vy; if (a.x < 0 || a.x > w) a.vx *= -1; if (a.y < 0 || a.y > h) a.vy *= -1; }
      for (var j = i + 1; j < nodes.length; j++) {
        var b = nodes[j], dist = Math.hypot(a.x - b.x, a.y - b.y);
        if (dist < max) { ctx.strokeStyle = "rgba(24,182,210," + (.2 * (1 - dist / max)).toFixed(3) + ")"; ctx.lineWidth = .8; ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke(); }
      }
      ctx.fillStyle = a.g ? "rgba(245,197,27,.8)" : "rgba(24,182,210,.55)";
      ctx.beginPath(); ctx.arc(a.x, a.y, a.r, 0, 6.283); ctx.fill();
    }
  }
  var pts = [], N = 130;
  for (var k = 0; k < N; k++) { var y = 1 - 2 * (k + .5) / N, rr = Math.sqrt(1 - y * y), th = k * 2.39996; pts.push([Math.cos(th) * rr, y, Math.sin(th) * rr]); }
  var links = [];
  for (var p = 0; p < N; p++) for (var q = p + 1; q < N; q++) if (Math.hypot(pts[p][0] - pts[q][0], pts[p][1] - pts[q][1], pts[p][2] - pts[q][2]) < .36) links.push([p, q]);
  var ang = 0;
  function drawSphere() {
    if (!sp || !sp.clientWidth) return;
    var s = sp.clientWidth;
    if (sp.width !== s) { sp.width = s; sp.height = s; }
    var c = sp.getContext("2d"), R = s * .44, cos = Math.cos(ang), sin = Math.sin(ang);
    c.clearRect(0, 0, s, s);
    var v = pts.map(function (o) { return [s / 2 + (o[0] * cos - o[2] * sin) * R, s / 2 + o[1] * R, o[0] * sin + o[2] * cos]; });
    links.forEach(function (l) { var a = v[l[0]], b = v[l[1]]; c.strokeStyle = "rgba(24,182,210," + (.16 + .2 * (a[2] + 1)).toFixed(3) + ")"; c.lineWidth = 1; c.beginPath(); c.moveTo(a[0], a[1]); c.lineTo(b[0], b[1]); c.stroke(); });
    v.forEach(function (a) { c.fillStyle = "rgba(24,182,210," + (.35 + .3 * (a[2] + 1)).toFixed(3) + ")"; c.beginPath(); c.arc(a[0], a[1], 1.3 + a[2] * .8 + .8, 0, 6.283); c.fill(); });
    if (!reduce) ang += .0016;
  }
  size(); addEventListener("resize", size);
  (function loop() { drawBg(); drawSphere(); if (reduce) return; if (document.hidden) setTimeout(loop, 600); else requestAnimationFrame(loop); })();
})();
