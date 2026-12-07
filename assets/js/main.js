/* =========================================================================
   Wisuda ke-6 Universitas Siber Asia — Interaksi & Animasi
   Data acara dibaca dari assets/js/data.js (window.WISUDA)
   ========================================================================= */
(() => {
  "use strict";

  const D = window.WISUDA || {};
  const A = D.acara || {};
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => Array.from(c.querySelectorAll(s));
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  /* ---------------------------------------------------------------------
     Ikon (garis, 24×24)
     --------------------------------------------------------------------- */
  const ICONS = {
    calendar: '<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>',
    calendarPlus: '<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18M12 14v5M9.5 16.5h5"/>',
    pin: '<path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/>',
    broadcast: '<path d="M4.9 19.1C1 15.2 1 8.8 4.9 4.9M7.8 16.2c-2.3-2.3-2.3-6.1 0-8.5M16.2 7.8c2.3 2.3 2.3 6.1 0 8.5M19.1 4.9C23 8.8 23 15.1 19.1 19"/><circle cx="12" cy="12" r="2"/>',
    play: '<path d="M7 4.5v15a1 1 0 0 0 1.5.86l12.5-7.5a1 1 0 0 0 0-1.72L8.5 3.64A1 1 0 0 0 7 4.5Z" fill="currentColor" stroke="none"/>',
    arrowDown: '<path d="M12 5v14M19 12l-7 7-7-7"/>',
    arrowUp: '<path d="m5 12 7-7 7 7M12 19V5"/>',
    arrow: '<path d="M5 12h14M12 5l7 7-7 7"/>',
    chevron: '<path d="m6 9 6 6 6-6"/>',
    clock: '<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',
    download: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3"/>',
    building: '<rect x="4" y="2" width="16" height="20" rx="2"/><path d="M9 22v-4h6v4M8 6h.01M16 6h.01M12 6h.01M12 10h.01M12 14h.01M16 10h.01M16 14h.01M8 10h.01M8 14h.01"/>',
    monitor: '<rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8M12 17v4"/>',
    clipboard: '<rect x="8" y="2" width="8" height="4" rx="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2M12 11h4M12 16h4M8 11h.01M8 16h.01"/>',
    shirt: '<path d="M20.38 3.46 16 2a4 4 0 0 1-8 0L3.62 3.46a2 2 0 0 0-1.34 2.23l.58 3.47a1 1 0 0 0 .99.84H6v10c0 1.1.9 2 2 2h8a2 2 0 0 0 2-2V10h2.15a1 1 0 0 0 .99-.84l.58-3.47a2 2 0 0 0-1.34-2.23Z"/>',
    ticket: '<path d="M2 9a3 3 0 0 1 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-2a3 3 0 0 1 0-6V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z"/><path d="M13 5v2M13 17v2M13 11v2"/>',
    users: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/>',
    link: '<path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>',
    list: '<path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/>',
    cap: '<path d="M22 10 12 5 2 10l10 5 10-5Z"/><path d="M6 12v5c3 3 9 3 12 0v-5M22 10v6"/>',
    award: '<circle cx="12" cy="8" r="6"/><path d="M15.48 12.89 17 22l-5-3-5 3 1.52-9.11"/>',
    camera: '<path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3Z"/><circle cx="12" cy="13" r="3"/>',
    door: '<path d="M13 4h3a2 2 0 0 1 2 2v14M2 20h3M13 20h9M10 12v.01M13 4.56v16.157a.5.5 0 0 1-.596.49l-7-1.4A.5.5 0 0 1 5 19.317V5.433a1 1 0 0 1 .804-.98l6-1.2A1 1 0 0 1 13 4.56Z"/>',
    car: '<path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2"/><circle cx="7" cy="17" r="2"/><path d="M9 17h6"/><circle cx="17" cy="17" r="2"/>',
    bus: '<path d="M8 6v6M15 6v6M2 12h19.6M18 18h3s.5-1.7.8-2.8c.1-.4.2-.8.2-1.2 0-.4-.1-.8-.2-1.2l-1.4-5C20.1 6.8 19.1 6 18 6H4a2 2 0 0 0-2 2v10h3"/><circle cx="7" cy="18" r="2"/><path d="M9 18h5"/><circle cx="16" cy="18" r="2"/>',
    nav: '<path d="m3 11 19-9-9 19-2-8-8-2z"/>',
    copy: '<rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>',
    cursor: '<path d="m4 4 7.07 17 2.51-7.39L21 11.07z"/>',
    heart: '<path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/>',
    sparkle: '<path d="M12 3l1.9 5.8L20 10.7l-6.1 1.9L12 18.5l-1.9-5.9L4 10.7l6.1-1.9Z"/><path d="M19 3v4M17 5h4"/>',
    send: '<path d="m22 2-7 20-4-9-9-4Z"/><path d="M22 2 11 13"/>',
    share: '<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="m8.59 13.51 6.83 3.98M15.41 6.51l-6.82 3.98"/>',
    mail: '<rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-10 6L2 7"/>',
    chat: '<path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"/>',
    globe: '<circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>',
    instagram: '<rect x="2" y="2" width="20" height="20" rx="5"/><circle cx="12" cy="12" r="4"/><path d="M17.5 6.5h.01"/>',
    youtube: '<path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17"/><path d="m10 15 5-3-5-3z"/>',
    home: '<path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1Z"/>',
    music: '<path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/>',
    bell: '<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/>',
    close: '<path d="M18 6 6 18M6 6l12 12"/>',
    chevL: '<path d="m15 18-6-6 6-6"/>',
    chevR: '<path d="m9 18 6-6-6-6"/>',
    image: '<rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.1-3.1a2 2 0 0 0-2.8 0L6 21"/>',
    check: '<path d="M20 6 9 17l-5-5"/>',
    info: '<circle cx="12" cy="12" r="10"/><path d="M12 16v-4M12 8h.01"/>',
    alert: '<circle cx="12" cy="12" r="10"/><path d="M12 8v4M12 16h.01"/>'
  };
  const icon = (name) =>
    `<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[name] || ICONS.sparkle}</svg>`;
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const soon = (t = "Menyusul") => `<span class="badge-soon">${t}</span>`;
  const pad = (n) => String(n).padStart(2, "0");
  const clamp = (v, a, b) => Math.min(Math.max(v, a), b);
  const safeUrl = (u) => (/^(https?:|mailto:|tel:)/i.test(String(u || "")) ? u : null);

  /* ---------------------------------------------------------------------
     Waktu acara (WIB, UTC+7)
     --------------------------------------------------------------------- */
  const TZ = "+07:00";
  const START = new Date(`${A.tanggal}T${A.jamMulai || "00:00"}:00${TZ}`);
  const END = new Date(`${A.tanggal}T${A.jamSelesai ? A.jamSelesai + ":00" : "23:59:59"}${TZ}`);
  const phase = () => {
    const now = Date.now();
    return now < START.getTime() ? "before" : now <= END.getTime() ? "live" : "after";
  };

  /* ---------------------------------------------------------------------
     Render konten dari data.js
     --------------------------------------------------------------------- */
  function renderDetailList(el, items) {
    if (!el || !items) return;
    el.innerHTML = items.map((it) => `
      <li>
        <span class="dl-icon">${icon(it.ikon)}</span>
        <span class="dl-text"><strong>${esc(it.label)}</strong><span>${it.isi ? esc(it.isi) : "Informasi akan diumumkan"}</span></span>
        ${it.isi ? "" : soon()}
      </li>`).join("");
  }

  function renderContent() {
    renderDetailList($("#onsiteList"), D.onsite);
    renderDetailList($("#onlineList"), D.online);
    renderDetailList($("#locList"), D.lokasi);

    // Jam pelaksanaan
    if (A.jamMulai) {
      $("#jamInfo").textContent = `${A.jamMulai.replace(":", ".")}${A.jamSelesai ? "–" + A.jamSelesai.replace(":", ".") : " WIB – selesai"}${A.jamSelesai ? " WIB" : ""}`;
    }

    // Rundown
    const rl = $("#rundownList");
    if (rl) {
      rl.innerHTML = (D.rundown || []).map((r, i) => `
        <li class="tl-item">
          <span class="tl-dot" aria-hidden="true">${pad(i + 1)}</span>
          <div class="reveal ${i % 2 ? "from-right" : "from-left"}">
            <div class="tl-card">
              <span class="tl-time">${r.waktu ? icon("clock") + esc(r.waktu) + " WIB" : soon("Waktu menyusul")}</span>
              <h3>${esc(r.judul)}</h3>
              ${r.ket ? `<p>${esc(r.ket)}</p>` : ""}
            </div>
          </div>
        </li>`).join("");
    }

    // Pengumuman
    const ng = $("#noticeGrid");
    if (ng) {
      ng.innerHTML = (D.pengumuman || []).map((n, i) => {
        const url = safeUrl(n.url);
        return `
        <div class="reveal" style="--d:${i % 4}">
          <article class="notice tilt glow-border">
            <div class="n-top"><span class="n-icon">${icon(n.ikon)}</span><span class="n-num" aria-hidden="true">${pad(i + 1)}</span></div>
            <h3>${esc(n.judul)}</h3>
            <p>${esc(n.isi || n.desk)}</p>
            ${n.isi ? "" : '<div class="skel" aria-hidden="true"><i></i><i></i></div>'}
            <div class="n-foot">
              ${n.isi || url ? '<span class="badge-ok">Tersedia</span>' : soon()}
              ${url ? `<a class="n-link" href="${esc(url)}" target="_blank" rel="noopener">Buka ${icon("arrow")}</a>` : ""}
            </div>
          </article>
        </div>`;
      }).join("");
    }

    // FAQ
    const fl = $("#faqList");
    if (fl) {
      fl.innerHTML = (D.faq || []).map((f, i) => `
        <div class="reveal" style="--d:${Math.min(i, 4)}">
          <div class="faq-item">
            <h3 style="margin:0">
              <button class="faq-q" id="faq-q-${i}" aria-expanded="false" aria-controls="faq-a-${i}">
                <span>${esc(f.t)}</span><span class="pm" aria-hidden="true"></span>
              </button>
            </h3>
            <div class="faq-a" id="faq-a-${i}" role="region" aria-labelledby="faq-q-${i}">
              <div><p>${f.j ? esc(f.j) : "Informasi ini akan diumumkan menyusul. Pantau terus halaman ini untuk pembaruan terbaru." + soon()}</p></div>
            </div>
          </div>
        </div>`).join("");
    }

    // Kontak & sosial
    const cl = $("#contactList");
    if (cl) {
      cl.innerHTML = (D.kontak || []).map((k) => {
        const url = safeUrl(k.url);
        const val = k.isi ? (url ? `<a href="${esc(url)}" target="_blank" rel="noopener">${esc(k.isi)}</a>` : esc(k.isi)) : soon();
        return `<li><span class="fc-icon">${icon(k.ikon)}</span><span class="fc-text"><strong>${esc(k.label)}</strong><span class="fc-val">${val}</span></span></li>`;
      }).join("");
    }
    const so = $("#socials");
    if (so) {
      const items = D.sosial || [];
      so.innerHTML = items.map((s) => {
        const url = safeUrl(s.url);
        return url
          ? `<a href="${esc(url)}" target="_blank" rel="noopener" aria-label="${esc(s.label)}" title="${esc(s.label)}">${icon(s.ikon)}</a>`
          : `<span class="is-disabled" role="img" aria-label="${esc(s.label)} (menyusul)" title="${esc(s.label)} — menyusul">${icon(s.ikon)}</span>`;
      }).join("");
      if (items.some((s) => !safeUrl(s.url))) {
        so.insertAdjacentHTML("afterend", '<p class="socials-note">Akun media sosial resmi panitia akan diumumkan menyusul.</p>');
      }
    }

    // Siaran
    const S = D.siaran || {};
    if (S.platform) $("#livePlatform").textContent = S.platform;
  }

  function hydrateIcons(root = document) {
    $$("[data-icon]", root).forEach((el) => {
      if (!el.firstElementChild) el.innerHTML = icon(el.dataset.icon);
    });
  }

  /* ---------------------------------------------------------------------
     Toast
     --------------------------------------------------------------------- */
  function toast(msg, type = "info") {
    const wrap = $("#toasts");
    if (!wrap) return;
    const el = document.createElement("div");
    el.className = `toast is-${type}`;
    el.innerHTML = `${icon(type === "ok" ? "check" : type === "warn" ? "alert" : "info")}<span></span>`;
    el.lastElementChild.textContent = msg;
    wrap.appendChild(el);
    setTimeout(() => {
      el.classList.add("out");
      el.addEventListener("animationend", () => el.remove(), { once: true });
      setTimeout(() => el.remove(), 600);
    }, 3200);
  }

  /* ---------------------------------------------------------------------
     Confetti emas
     --------------------------------------------------------------------- */
  const confetti = (() => {
    const c = $("#confetti");
    if (!c || reduce) return { burst() {} };
    const ctx = c.getContext("2d");
    const colors = ["#f3dfa2", "#d4af37", "#b8902c", "#fff6d8", "#ffffff", "#e6c77a"];
    let pieces = [];
    let raf = null;
    let dpr = 1;

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      c.width = innerWidth * dpr;
      c.height = innerHeight * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    function loop() {
      ctx.clearRect(0, 0, innerWidth, innerHeight);
      pieces = pieces.filter((p) => p.y < innerHeight + 40 && p.life < 420);
      for (const p of pieces) {
        p.life++;
        p.vy += 0.28;
        p.vx *= 0.985;
        p.vy *= 0.985;
        p.x += p.vx + Math.sin(p.life * 0.05 + p.seed) * 0.6;
        p.y += p.vy;
        p.rot += p.vr;
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.scale(1, Math.cos(p.life * 0.12 + p.seed));
        ctx.fillStyle = p.color;
        ctx.globalAlpha = clamp(1 - p.life / 420, 0, 1);
        if (p.round) {
          ctx.beginPath();
          ctx.arc(0, 0, p.w / 2.4, 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
        }
        ctx.restore();
      }
      if (pieces.length) raf = requestAnimationFrame(loop);
      else {
        raf = null;
        ctx.clearRect(0, 0, innerWidth, innerHeight);
      }
    }

    function burst(x = innerWidth / 2, y = innerHeight / 2, n = 150) {
      if (!raf) resize();
      for (let i = 0; i < n; i++) {
        const ang = Math.random() * Math.PI * 2;
        const spd = Math.random() * 11 + 4;
        pieces.push({
          x, y,
          vx: Math.cos(ang) * spd,
          vy: Math.sin(ang) * spd - 7,
          w: Math.random() * 7 + 5,
          h: Math.random() * 10 + 6,
          rot: Math.random() * Math.PI,
          vr: (Math.random() - 0.5) * 0.3,
          color: colors[(Math.random() * colors.length) | 0],
          round: Math.random() < 0.28,
          seed: Math.random() * 10,
          life: 0
        });
      }
      if (!raf) raf = requestAnimationFrame(loop);
    }
    window.addEventListener("resize", () => raf && resize());
    return { burst };
  })();

  /* ---------------------------------------------------------------------
     Preloader & animasi pembuka hero
     --------------------------------------------------------------------- */
  function setupIntro() {
    $$(".split").forEach((el) => {
      const text = el.textContent.trim();
      el.innerHTML = [...text].map((ch, i) => `<span class="ch" style="--i:${i}">${ch === " " ? "&nbsp;" : esc(ch)}</span>`).join("");
    });

    const pre = $("#preloader");
    const t0 = performance.now();
    let done = false;
    const finish = () => {
      if (done) return;
      done = true;
      const wait = reduce ? 0 : Math.max(0, 4300 - (performance.now() - t0));
      setTimeout(() => {
        pre && pre.classList.add("is-done");
        document.body.classList.add("is-loaded");
      }, wait);
    };
    if (document.readyState === "complete") finish();
    else window.addEventListener("load", finish, { once: true });
    setTimeout(finish, 4500);
    // ketuk layar untuk melewati animasi pembuka
    pre && pre.addEventListener("click", () => { done = true; pre.classList.add("is-done"); document.body.classList.add("is-loaded"); }, { once: true });
  }

  /* ---------------------------------------------------------------------
     Partikel emas di hero
     --------------------------------------------------------------------- */
  function setupParticles() {
    const canvas = $("#particles");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    let w = 0, h = 0, parts = [], raf = null, visible = true;

    const make = (init) => ({
      x: Math.random() * w,
      y: init ? Math.random() * h : h + 10,
      r: Math.random() * 1.7 + 0.4,
      vy: -(Math.random() * 0.35 + 0.08),
      vx: (Math.random() - 0.5) * 0.14,
      a: Math.random() * 0.55 + 0.2,
      t: Math.random() * Math.PI * 2,
      ts: Math.random() * 0.03 + 0.008
    });

    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const n = Math.round(clamp((w * h) / 13000, 30, 120));
      parts = Array.from({ length: n }, () => make(true));
      if (reduce) draw(true);
    }

    function draw(once) {
      ctx.clearRect(0, 0, w, h);
      ctx.shadowBlur = 8;
      ctx.shadowColor = "rgba(212,175,55,.85)";
      for (const p of parts) {
        if (!once) {
          p.x += p.vx;
          p.y += p.vy;
          p.t += p.ts;
          if (p.y < -10) Object.assign(p, make(false));
        }
        const al = p.a * (0.55 + 0.45 * Math.sin(p.t));
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(240,212,140,${al.toFixed(3)})`;
        ctx.fill();
      }
    }

    function loop() {
      draw(false);
      raf = visible ? requestAnimationFrame(loop) : null;
    }

    resize();
    let rT;
    window.addEventListener("resize", () => {
      clearTimeout(rT);
      rT = setTimeout(resize, 150);
    });
    if (reduce) return;
    new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible && !raf) raf = requestAnimationFrame(loop);
    }).observe(canvas);
    raf = requestAnimationFrame(loop);
  }

  /* ---------------------------------------------------------------------
     Parallax & sorotan kursor di hero
     --------------------------------------------------------------------- */
  function setupParallax() {
    if (!finePointer || reduce) return;
    const hero = $(".hero");
    const layers = $$("[data-depth]", hero);
    let tx = 0, ty = 0, cx = 0, cy = 0, raf = null;

    function loop() {
      cx += (tx - cx) * 0.07;
      cy += (ty - cy) * 0.07;
      layers.forEach((l) => {
        const d = parseFloat(l.dataset.depth) * 100;
        l.style.translate = `${(-cx * d).toFixed(2)}px ${(-cy * d).toFixed(2)}px`;
      });
      raf = Math.abs(tx - cx) > 0.0005 || Math.abs(ty - cy) > 0.0005 ? requestAnimationFrame(loop) : null;
    }
    hero.addEventListener("pointermove", (e) => {
      const r = hero.getBoundingClientRect();
      tx = (e.clientX - r.left) / r.width - 0.5;
      ty = (e.clientY - r.top) / r.height - 0.5;
      hero.style.setProperty("--mx", `${e.clientX - r.left}px`);
      hero.style.setProperty("--my", `${e.clientY - r.top}px`);
      if (!raf) raf = requestAnimationFrame(loop);
    });
    hero.addEventListener("pointerleave", () => {
      tx = 0;
      ty = 0;
      if (!raf) raf = requestAnimationFrame(loop);
    });
  }

  /* ---------------------------------------------------------------------
     Efek tilt 3D pada kartu
     --------------------------------------------------------------------- */
  function setupTilt() {
    if (!finePointer || reduce) return;
    $$(".tilt").forEach((card) => {
      card.addEventListener("pointermove", (e) => {
        const r = card.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width;
        const y = (e.clientY - r.top) / r.height;
        card.classList.add("is-tilting");
        card.style.transform = `perspective(900px) rotateX(${((0.5 - y) * 7).toFixed(2)}deg) rotateY(${((x - 0.5) * 7).toFixed(2)}deg) translateY(-4px)`;
        card.style.setProperty("--gx", `${(x * 100).toFixed(1)}%`);
        card.style.setProperty("--gy", `${(y * 100).toFixed(1)}%`);
      });
      card.addEventListener("pointerleave", () => {
        card.classList.remove("is-tilting");
        card.style.transform = "";
      });
    });
  }

  /* ---------------------------------------------------------------------
     Hitung mundur
     --------------------------------------------------------------------- */
  function setupCountdown() {
    const C = 2 * Math.PI * 54;
    const units = {};
    ["d", "h", "m", "s"].forEach((k) => {
      const u = $(`.cd-unit[data-unit="${k}"]`);
      if (u) units[k] = { num: $(".cd-num", u), bar: $(".cd-bar", u) };
    });
    const status = $("#cdStatus");
    let lastPhase = null;

    function set(k, val, frac) {
      const u = units[k];
      if (!u) return;
      const str = pad(val);
      if (u.num.textContent !== str) {
        u.num.textContent = str;
        if (!reduce) {
          u.num.classList.remove("flip");
          void u.num.offsetWidth;
          u.num.classList.add("flip");
        }
      }
      u.bar.style.strokeDashoffset = (C * (1 - clamp(frac, 0, 1))).toFixed(2);
    }

    function tick() {
      const diff = Math.max(0, START.getTime() - Date.now());
      const d = Math.floor(diff / 864e5);
      const h = Math.floor((diff % 864e5) / 36e5);
      const m = Math.floor((diff % 36e5) / 6e4);
      const s = Math.floor((diff % 6e4) / 1e3);
      set("d", d, d / 365);
      set("h", h, h / 24);
      set("m", m, m / 60);
      set("s", s, s / 60);

      const p = phase();
      if (p !== lastPhase && status) {
        lastPhase = p;
        if (p === "before") {
          status.innerHTML = `menuju <strong>${esc(A.hariTanggal)}</strong>${A.jamMulai ? ` · pukul ${esc(A.jamMulai.replace(":", "."))} WIB` : ""}`;
        } else if (p === "live") {
          status.innerHTML = "✦ Hari ini adalah hari wisuda — <strong>selamat kepada para wisudawan!</strong> ✦";
          setTimeout(() => confetti.burst(innerWidth / 2, innerHeight / 3, 200), 1800);
        } else {
          status.innerHTML = "Wisuda ke-6 telah terlaksana. <strong>Terima kasih</strong> & selamat kepada seluruh wisudawan.";
        }
      }
    }
    tick();
    setInterval(tick, 1000);
  }

  /* ---------------------------------------------------------------------
     Simpan ke kalender (Google / .ics)
     --------------------------------------------------------------------- */
  function setupCalendar() {
    const btn = $("#calBtn");
    const menu = $("#calMenu");
    if (!btn || !menu) return;

    const title = A.nama || "Wisuda ke-6 Universitas Siber Asia";
    const loc = `${A.tempat}, ${A.alamat}`;
    const pageUrl = /^https?:/.test(location.href) ? location.href.split("#")[0] : "";
    const desc = `${title}\nPelaksanaan: ${A.pelaksanaan}${A.jamMulai ? "" : "\nWaktu pelaksanaan: menyusul"}${pageUrl ? "\nInfo lengkap: " + pageUrl : ""}`;
    const timed = !!A.jamMulai;
    const ymd = String(A.tanggal).replace(/-/g, "");
    const nextDay = new Date(Date.parse(`${A.tanggal}T00:00:00Z`) + 864e5).toISOString().slice(0, 10).replace(/-/g, "");
    const utc = (d) => d.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
    const endTimed = A.jamSelesai ? END : new Date(START.getTime() + 5 * 36e5);

    const gcal = new URLSearchParams({
      action: "TEMPLATE",
      text: title,
      dates: timed ? `${utc(START)}/${utc(endTimed)}` : `${ymd}/${nextDay}`,
      details: desc,
      location: loc
    });
    $("#calGoogle").href = `https://calendar.google.com/calendar/render?${gcal.toString()}`;

    const icsEsc = (s) => String(s).replace(/\\/g, "\\\\").replace(/\n/g, "\\n").replace(/,/g, "\\,").replace(/;/g, "\\;");
    $("#calIcs").addEventListener("click", () => {
      const lines = [
        "BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Universitas Siber Asia//Wisuda ke-6//ID",
        "CALSCALE:GREGORIAN", "METHOD:PUBLISH", "BEGIN:VEVENT",
        `UID:wisuda-6-unsia-${ymd}@unsia.ac.id`,
        `DTSTAMP:${utc(new Date())}`,
        ...(timed ? [`DTSTART:${utc(START)}`, `DTEND:${utc(endTimed)}`] : [`DTSTART;VALUE=DATE:${ymd}`, `DTEND;VALUE=DATE:${nextDay}`]),
        `SUMMARY:${icsEsc(title)}`,
        `LOCATION:${icsEsc(loc)}`,
        `DESCRIPTION:${icsEsc(desc)}`,
        "BEGIN:VALARM", "TRIGGER:-P1D", "ACTION:DISPLAY", `DESCRIPTION:${icsEsc("Besok: " + title)}`, "END:VALARM",
        "END:VEVENT", "END:VCALENDAR"
      ];
      const blob = new Blob([lines.join("\r\n")], { type: "text/calendar;charset=utf-8" });
      const a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = "wisuda-ke-6-unsia.ics";
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(a.href), 1000);
      toggle(false);
      toast("File kalender (.ics) berhasil diunduh.", "ok");
    });

    const toggle = (open) => {
      btn.setAttribute("aria-expanded", String(open));
      menu.classList.toggle("is-open", open);
    };
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      toggle(btn.getAttribute("aria-expanded") !== "true");
    });
    $("#calGoogle").addEventListener("click", () => toggle(false));
    document.addEventListener("click", (e) => {
      if (!menu.contains(e.target) && e.target !== btn) toggle(false);
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && menu.classList.contains("is-open")) {
        toggle(false);
        btn.focus();
      }
    });
  }

  /* ---------------------------------------------------------------------
     Tab Onsite / Online
     --------------------------------------------------------------------- */
  function setupTabs() {
    const wrap = $(".tabs");
    if (!wrap) return;
    const btns = $$('[role="tab"]', wrap);
    const activate = (b, focus) => {
      btns.forEach((x) => {
        const on = x === b;
        x.setAttribute("aria-selected", String(on));
        x.tabIndex = on ? 0 : -1;
        const p = document.getElementById(x.getAttribute("aria-controls"));
        p.hidden = !on;
        p.classList.toggle("is-active", on);
      });
      wrap.dataset.active = b.dataset.tab;
      if (focus) b.focus();
    };
    btns.forEach((b, i) => {
      b.addEventListener("click", () => activate(b));
      b.addEventListener("keydown", (e) => {
        if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
        e.preventDefault();
        const dir = e.key === "ArrowRight" ? 1 : -1;
        activate(btns[(i + dir + btns.length) % btns.length], true);
      });
    });
  }

  /* ---------------------------------------------------------------------
     FAQ accordion
     --------------------------------------------------------------------- */
  function setupFaq() {
    $$(".faq-q").forEach((q) => {
      q.addEventListener("click", () => {
        const item = q.closest(".faq-item");
        const open = q.getAttribute("aria-expanded") !== "true";
        q.setAttribute("aria-expanded", String(open));
        item.classList.toggle("is-open", open);
      });
    });
  }

  /* ---------------------------------------------------------------------
     Navigasi, progress scroll, timeline, kembali ke atas
     --------------------------------------------------------------------- */
  function setupNav() {
    const nav = $("#nav");
    const toggleBtn = $("#navToggle");
    const menu = $("#mobileMenu");

    const setMenu = (open) => {
      toggleBtn.setAttribute("aria-expanded", String(open));
      toggleBtn.setAttribute("aria-label", open ? "Tutup menu" : "Buka menu");
      menu.classList.toggle("is-open", open);
      menu.setAttribute("aria-hidden", String(!open));
      if (open) menu.removeAttribute("inert");
      else menu.setAttribute("inert", "");
      document.body.classList.toggle("is-locked", open);
    };
    toggleBtn.addEventListener("click", () => setMenu(toggleBtn.getAttribute("aria-expanded") !== "true"));
    $$("a", menu).forEach((a) => a.addEventListener("click", () => setMenu(false)));
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && menu.classList.contains("is-open")) {
        setMenu(false);
        toggleBtn.focus();
      }
    });
    window.addEventListener("resize", () => {
      if (innerWidth > 1100 && menu.classList.contains("is-open")) setMenu(false);
    });

    // Tautan aktif sesuai section
    const links = $$(".nav-links a, .mobile-menu nav a");
    const bnLinks = $$(".bottom-nav a");
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        const key = e.target.dataset.nav || e.target.id;
        links.forEach((a) => a.classList.toggle("is-active", a.getAttribute("href") === `#${key}`));
        bnLinks.forEach((a) => {
          const on = (a.dataset.keys || "").split(",").includes(key);
          a.classList.toggle("is-active", on);
          if (on) a.setAttribute("aria-current", "location");
          else a.removeAttribute("aria-current");
        });
      });
    }, { rootMargin: "-45% 0px -50% 0px" });

    // Sembunyikan navigasi bawah saat keyboard ponsel terbuka (mengetik)
    document.addEventListener("focusin", (e) => {
      if (e.target.matches("input, textarea")) document.body.classList.add("is-typing");
    });
    document.addEventListener("focusout", (e) => {
      if (e.target.matches("input, textarea")) document.body.classList.remove("is-typing");
    });
    $$("main section[id], footer[id]").forEach((s) => io.observe(s));

    // Scroll handler (rAF)
    const bar = $("#scrollProgress");
    const toTop = $("#toTop");
    const tl = $("#timeline");
    const tlItems = tl ? $$(".tl-item", tl) : [];
    let ticking = false;

    const update = () => {
      const y = scrollY;
      const max = document.documentElement.scrollHeight - innerHeight;
      const p = max > 0 ? clamp(y / max, 0, 1) : 0;
      bar.style.setProperty("--p", p.toFixed(4));
      toTop.style.setProperty("--p", p.toFixed(4));
      toTop.classList.toggle("is-visible", y > 640);
      nav.classList.toggle("is-scrolled", y > 40);

      if (tl) {
        const r = tl.getBoundingClientRect();
        const mark = innerHeight * 0.58;
        tl.style.setProperty("--tl", clamp((mark - r.top) / r.height, 0, 1).toFixed(4));
        tlItems.forEach((it) => {
          const d = it.firstElementChild.getBoundingClientRect();
          it.classList.toggle("is-active", d.top + d.height / 2 < mark);
        });
      }
      ticking = false;
    };
    window.addEventListener("scroll", () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    }, { passive: true });
    window.addEventListener("resize", update);
    update();

    toTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" }));
  }

  /* ---------------------------------------------------------------------
     Animasi muncul saat scroll
     --------------------------------------------------------------------- */
  function setupReveal() {
    const els = $$(".reveal");
    if (!("IntersectionObserver" in window)) {
      els.forEach((el) => el.classList.add("is-visible"));
      return;
    }
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add("is-visible");
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });
    els.forEach((el) => io.observe(el));
  }

  /* ---------------------------------------------------------------------
     Salin teks, bagikan, confetti tombol
     --------------------------------------------------------------------- */
  async function copyText(text) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch (_) {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.setAttribute("readonly", "");
      ta.style.cssText = "position:fixed;opacity:0;top:0;left:0";
      document.body.appendChild(ta);
      ta.select();
      let ok = false;
      try { ok = document.execCommand("copy"); } catch (_e) { ok = false; }
      ta.remove();
      return ok;
    }
  }

  function setupActions() {
    const copyBtn = $("#copyAddr");
    copyBtn && copyBtn.addEventListener("click", async () => {
      const ok = await copyText(`${A.tempat}, ${A.alamat}`);
      toast(ok ? "Alamat berhasil disalin." : "Gagal menyalin alamat.", ok ? "ok" : "warn");
    });

    const shareBtn = $("#shareBtn");
    shareBtn && shareBtn.addEventListener("click", async () => {
      const url = location.href.split("#")[0];
      const text = `${A.nama} — ${A.hariTanggal} di ${A.tempat}, TMII Jakarta. ${A.pelaksanaan}.`;
      if (navigator.share && /^https?:/.test(url)) {
        try { await navigator.share({ title: A.nama, text, url }); } catch (_) { /* dibatalkan */ }
      } else {
        const ok = await copyText(/^https?:/.test(url) ? `${text}\n${url}` : text);
        toast(ok ? "Teks undangan disalin — tinggal tempel & bagikan." : "Gagal menyalin undangan.", ok ? "ok" : "warn");
      }
    });

    $$("[data-confetti]").forEach((el) => {
      el.addEventListener("click", (e) => {
        const r = el.getBoundingClientRect();
        const x = e.clientX || r.left + r.width / 2;
        const y = e.clientY || r.top + r.height / 2;
        confetti.burst(x, y, 110);
      });
    });
  }

  /* ---------------------------------------------------------------------
     Musik prosesi
     Hanya berbunyi setelah pengunjung menekan tombol musik (tidak autoplay).
     Pilihan "nyala" diingat; pada kunjungan berikutnya musik mulai saat
     pengunjung pertama kali mengklik/menekan tombol di halaman.
     --------------------------------------------------------------------- */
  const music = { playing: false, pause() {} };

  function setupMusic() {
    const btn = $("#musicBtn");
    const label = $("#musicState");
    if (!btn) return;
    const M = D.musik || {};
    const VOL = clamp(Number(M.volume) || 0.6, 0.05, 1);
    const KEY = "wisuda6_unsia_musik";
    const store = (v) => { try { localStorage.setItem(KEY, v); } catch (_) { /* abaikan */ } };
    const stored = () => { try { return localStorage.getItem(KEY); } catch (_) { return null; } };
    let engine = null;
    let hiddenPaused = false;
    if (M.judul) btn.title = `Musik Prosesi — ${M.judul}`;

    // Mode file: rekaman MP3 milik panitia
    function fileEngine(src) {
      const a = new Audio(src);
      a.loop = true;
      a.preload = "none";
      a.volume = 0;
      let fade = null;
      const fadeTo = (v, ms, done) => {
        clearInterval(fade);
        const from = a.volume;
        const t0 = performance.now();
        fade = setInterval(() => {
          const p = Math.min(1, (performance.now() - t0) / ms);
          a.volume = from + (v - from) * p;
          if (p >= 1) { clearInterval(fade); if (done) done(); }
        }, 40);
      };
      return {
        play() { const p = a.play(); fadeTo(VOL, 1500); return p; },
        pause() { fadeTo(0, 500, () => a.pause()); }
      };
    }

    // Mode sintesis: komposisi orisinal dari music.js
    function synthEngine() {
      const AC = window.AudioContext || window.webkitAudioContext;
      const P = window.ProsesiMusik;
      if (!AC || !P) return null;
      const ctx = new AC();
      const master = ctx.createGain();
      master.gain.value = 0;
      master.connect(ctx.destination);
      const orch = P.create(ctx, master);
      let started = false;
      let on = false;
      let bar = -P.INTRO;
      let loop = 0;
      let nextT = 0;
      const tick = () => {
        if (ctx.state !== "running") return;
        while (nextT < ctx.currentTime + 1.5) {
          orch.scheduleBar(bar, nextT, loop);
          nextT += P.BAR;
          bar++;
          if (bar >= P.LENGTH) { bar = 0; loop++; }
        }
      };
      const ramp = (v, s) => {
        const n = ctx.currentTime;
        master.gain.cancelScheduledValues(n);
        master.gain.setValueAtTime(master.gain.value, n);
        master.gain.linearRampToValueAtTime(v, n + s);
      };
      return {
        play() {
          on = true;
          return ctx.resume().then(() => {
            if (!started) {
              started = true;
              nextT = ctx.currentTime + 0.12;
              setInterval(tick, 250);
            }
            tick();
            ramp(VOL, 2.2);
          });
        },
        pause() {
          on = false;
          ramp(0, 0.6);
          setTimeout(() => { if (!on) ctx.suspend(); }, 700);
        }
      };
    }

    function setUI(on) {
      music.playing = on;
      btn.classList.toggle("is-playing", on);
      btn.setAttribute("aria-pressed", String(on));
      btn.setAttribute("aria-label", on ? "Jeda musik prosesi" : "Putar musik prosesi");
      label.textContent = on ? "Sedang diputar" : "Putar musik";
    }

    function play() {
      try {
        if (!engine) engine = M.src ? fileEngine(M.src) : synthEngine();
        if (!engine) throw new Error("tidak didukung");
        const p = engine.play();
        setUI(true);
        store("on");
        if (p && typeof p.catch === "function") {
          p.catch(() => {
            setUI(false);
            toast("Musik belum dapat diputar. Coba ketuk tombol musik sekali lagi.", "warn");
          });
        }
      } catch (_) {
        setUI(false);
        toast("Browser ini belum mendukung pemutaran musik.", "warn");
      }
    }

    function pause(remember) {
      if (engine) engine.pause();
      setUI(false);
      if (remember) store("off");
    }

    music.pause = () => { if (music.playing) pause(false); };

    btn.addEventListener("click", () => {
      btn.classList.remove("is-inviting");
      if (music.playing) pause(true);
      else play();
    });

    // Ajakan halus untuk menyalakan musik
    setTimeout(() => { if (!music.playing) btn.classList.add("is-inviting"); }, 3400);
    setTimeout(() => btn.classList.remove("is-inviting"), 15000);

    // Pengunjung yang pernah menyalakan musik: mulai lagi pada interaksi pertama
    if (stored() === "on") {
      const arm = (e) => {
        removeEventListener("click", arm, true);
        removeEventListener("keydown", arm, true);
        const onBtn = e.target && e.target.closest && e.target.closest("#musicBtn");
        if (!music.playing && !onBtn) play();
      };
      addEventListener("click", arm, true);
      addEventListener("keydown", arm, true);
    }

    // Jeda saat tab tidak dilihat, lanjut saat kembali
    document.addEventListener("visibilitychange", () => {
      if (!engine) return;
      if (document.hidden && music.playing) {
        engine.pause();
        hiddenPaused = true;
      } else if (!document.hidden && hiddenPaused) {
        hiddenPaused = false;
        if (music.playing) engine.play();
      }
    });
  }

  /* ---------------------------------------------------------------------
     Panduan, tata tertib & akomodasi
     --------------------------------------------------------------------- */
  function setupGuide() {
    const kats = D.panduanKategori || [];
    const items = D.panduan || [];
    const grid = $("#guideGrid");
    const filt = $("#guideFilter");
    if (grid && filt) {
      let cur = "all";
      const chips = [{ id: "all", label: "Semua Panduan" }, ...kats];
      filt.innerHTML = chips.map((c, i) =>
        `<button type="button" role="tab" class="g-chip" data-id="${esc(c.id)}" aria-selected="${i === 0}">${esc(c.label)}</button>`).join("");
      const render = () => {
        grid.innerHTML = items.filter((g) => cur === "all" || g.kat === cur).map((g) => {
          const kat = kats.find((k) => k.id === g.kat);
          const steps = Array.isArray(g.langkah) && g.langkah.length;
          return `<article class="guide-card">
            <div class="gc-top"><span class="n-icon">${icon(g.ikon || "list")}</span><small>${esc(kat ? kat.label : "")}</small></div>
            <h3>${esc(g.judul)}</h3>
            <p>${esc(g.ringkas || "")}</p>
            ${steps ? `<ol>${g.langkah.map((s) => `<li>${esc(s)}</li>`).join("")}</ol>` : `<div class="gc-soon">${soon("Detail menyusul")}</div>`}
          </article>`;
        }).join("");
      };
      render();
      filt.addEventListener("click", (e) => {
        const b = e.target.closest(".g-chip");
        if (!b) return;
        cur = b.dataset.id;
        $$(".g-chip", filt).forEach((x) => x.setAttribute("aria-selected", String(x === b)));
        render();
      });
    }

    const rules = (id, list) => {
      const el = $(id);
      if (!el) return;
      el.innerHTML = list && list.length
        ? list.map((r) => `<li>${icon("check")}<span>${esc(r)}</span></li>`).join("")
        : `<li class="rule-soon">${soon("Tata tertib menyusul")}</li>`;
    };
    const T = D.tataTertib || {};
    rules("#rulesOnsite", T.onsite);
    rules("#rulesOnline", T.online);

    const hg = $("#hotelGrid");
    if (hg) {
      const list = D.akomodasi || [];
      hg.innerHTML = list.length
        ? list.map((a) => {
            const u = safeUrl(a.url);
            return `<article class="hotel-card"><span class="n-icon">${icon("building")}</span><h3>${esc(a.nama)}</h3>
              <p>${esc([a.jarak, a.alamat].filter(Boolean).join(" · "))}</p>
              ${a.harga ? `<b class="hc-price">${esc(a.harga)}</b>` : ""}
              ${u ? `<a class="n-link" href="${esc(u)}" target="_blank" rel="noopener">Lihat ${icon("arrow")}</a>` : ""}</article>`;
          }).join("")
        : [1, 2, 3].map(() => `<article class="hotel-card is-ph"><span class="n-icon">${icon("building")}</span><h3>Rekomendasi hotel</h3><p>Daftar penginapan di sekitar TMII akan diumumkan.</p>${soon()}</article>`).join("");
    }
  }

  /* ---------------------------------------------------------------------
     Galeri wisuda sebelumnya (filter per angkatan + lightbox)
     --------------------------------------------------------------------- */
  function setupGallery() {
    const G = D.galeri || {};
    const edisi = G.edisi || [];
    const safeSrc = (u) => !!u && !/^\s*(javascript|data):/i.test(u);
    const foto = (G.foto || []).filter((f) => safeSrc(f.src));
    const grid = $("#galleryGrid");
    const filt = $("#galleryFilter");
    const note = $("#galleryNote");
    if (!grid || !filt) return;
    let cur = "all";
    let list = [];
    let idx = 0;

    const chips = [{ id: "all", label: "Semua" }, ...edisi];
    filt.innerHTML = chips.map((c, i) =>
      `<button type="button" role="tab" class="g-chip" data-id="${esc(c.id)}" aria-selected="${i === 0}">${esc(c.label)}</button>`).join("");

    function render() {
      list = foto.filter((f) => cur === "all" || String(f.edisi) === cur);
      if (!foto.length) {
        const sel = cur === "all" ? edisi.slice(0, 6) : edisi.filter((e) => e.id === cur);
        const tiles = cur === "all" ? sel : [sel[0], sel[0], sel[0]];
        grid.innerHTML = tiles.filter(Boolean).map((e, i) => `
          <div class="g-item g-ph g-s${i % 6}">
            <span class="g-ph-ico">${icon(i % 2 ? "cap" : "image")}</span>
            <b>${esc(e.label)}</b>
            <span class="badge-soon">Foto menyusul</span>
          </div>`).join("");
        note.textContent = "Dokumentasi wisuda sebelumnya akan ditampilkan di sini.";
        return;
      }
      if (!list.length) {
        grid.innerHTML = '<p class="g-empty">Belum ada foto untuk wisuda ini.</p>';
        note.textContent = "";
        return;
      }
      grid.innerHTML = list.map((f, i) => {
        const e = edisi.find((x) => String(x.id) === String(f.edisi));
        return `<button type="button" class="g-item g-s${i % 6}" data-i="${i}" aria-label="Buka foto: ${esc(f.caption || (e ? e.label : "Galeri wisuda"))}">
          <img src="${esc(f.thumb || f.src)}" alt="${esc(f.caption || "Dokumentasi wisuda")}" loading="lazy" decoding="async">
          <span class="g-cap"><small>${esc(e ? e.label : "")}</small>${f.caption ? esc(f.caption) : ""}</span>
        </button>`;
      }).join("");
      note.textContent = `${list.length} foto`;
    }
    render();

    filt.addEventListener("click", (e) => {
      const b = e.target.closest(".g-chip");
      if (!b) return;
      cur = b.dataset.id;
      $$(".g-chip", filt).forEach((x) => x.setAttribute("aria-selected", String(x === b)));
      render();
    });

    // Lightbox
    const lb = $("#lightbox");
    const img = $("#lbImg");
    const cap = $("#lbCap");
    let opener = null;
    const show = (i) => {
      idx = (i + list.length) % list.length;
      const f = list[idx];
      const e = edisi.find((x) => String(x.id) === String(f.edisi));
      img.src = f.src;
      img.alt = f.caption || "Dokumentasi wisuda";
      cap.textContent = [e ? e.label : "", f.caption || ""].filter(Boolean).join(" · ") + `  (${idx + 1}/${list.length})`;
      const multi = list.length > 1;
      $("#lbPrev").hidden = !multi;
      $("#lbNext").hidden = !multi;
    };
    const open = (i, from) => {
      opener = from;
      show(i);
      lb.hidden = false;
      document.body.classList.add("is-locked");
      $("#lbClose").focus();
    };
    const close = () => {
      lb.hidden = true;
      img.removeAttribute("src");
      document.body.classList.remove("is-locked");
      if (opener) opener.focus();
    };
    grid.addEventListener("click", (e) => {
      const b = e.target.closest(".g-item[data-i]");
      if (b) open(+b.dataset.i, b);
    });
    $("#lbClose").addEventListener("click", close);
    $("#lbPrev").addEventListener("click", () => show(idx - 1));
    $("#lbNext").addEventListener("click", () => show(idx + 1));
    lb.addEventListener("click", (e) => { if (e.target === lb || e.target.classList.contains("lb-fig")) close(); });
    document.addEventListener("keydown", (e) => {
      if (lb.hidden) return;
      if (e.key === "Escape") close();
      else if (e.key === "ArrowLeft") show(idx - 1);
      else if (e.key === "ArrowRight") show(idx + 1);
    });
    let x0 = null;
    lb.addEventListener("touchstart", (e) => { x0 = e.touches[0].clientX; }, { passive: true });
    lb.addEventListener("touchend", (e) => {
      if (x0 === null) return;
      const dx = e.changedTouches[0].clientX - x0;
      if (Math.abs(dx) > 50 && list.length > 1) show(idx + (dx < 0 ? 1 : -1));
      x0 = null;
    }, { passive: true });
  }

  /* ---------------------------------------------------------------------
     Siaran langsung
     --------------------------------------------------------------------- */
  function setupLive() {
    const S = D.siaran || {};
    const chip = $("#liveChip");
    const txt = $("#liveText");
    const note = $("#liveNote");
    const screen = $("#playerScreen");
    const embed = safeUrl(S.embed);
    const url = safeUrl(S.url);

    const update = () => {
      const p = phase();
      chip.classList.toggle("is-live", p === "live");
      $$(".bn-center").forEach((b) => b.classList.toggle("is-live", p === "live"));
      txt.textContent = p === "before" ? "Belum Dimulai" : p === "live" ? "Sedang Berlangsung" : "Telah Selesai";
      if (embed || url) {
        note.textContent = p === "live"
          ? "Klik tombol putar untuk menyaksikan siaran langsung."
          : p === "before" ? "Siaran dapat disaksikan pada hari pelaksanaan." : "Klik tombol putar untuk menonton tayangan ulang.";
      }
    };
    update();
    setInterval(update, 30000);

    $("#playBtn").addEventListener("click", () => {
      if (embed) {
        music.pause();
        const f = document.createElement("iframe");
        f.src = embed + (embed.includes("?") ? "&" : "?") + "autoplay=1";
        f.title = "Siaran langsung Wisuda ke-6 Universitas Siber Asia";
        f.allow = "autoplay; encrypted-media; picture-in-picture; fullscreen";
        f.allowFullscreen = true;
        screen.appendChild(f);
        screen.classList.add("has-video");
      } else if (url) {
        window.open(url, "_blank", "noopener");
      } else {
        toast("Tautan siaran langsung akan diumumkan menyusul.", "info");
      }
    });
  }

  /* ---------------------------------------------------------------------
     Dinding ucapan
     Catatan: ucapan disimpan di browser pengunjung (localStorage), sehingga
     hanya terlihat oleh pengirimnya. Untuk dinding ucapan bersama, hubungkan
     ke backend/database (mis. Google Sheets, Firebase, atau API kampus).
     --------------------------------------------------------------------- */
  function setupWishes() {
    const KEY = "wisuda6_unsia_ucapan";
    const form = $("#wishForm");
    const r1 = $("#wallRow1");
    const r2 = $("#wallRow2");
    const count = $("#wishCount");
    if (!form || !r1 || !r2) return;

    const load = () => {
      try {
        const v = JSON.parse(localStorage.getItem(KEY) || "[]");
        return Array.isArray(v) ? v : [];
      } catch (_) { return []; }
    };
    const save = (list) => {
      try { localStorage.setItem(KEY, JSON.stringify(list.slice(0, 30))); } catch (_) { /* penyimpanan tidak tersedia */ }
    };
    const initials = (n) => String(n).trim().split(/\s+/).filter(Boolean).slice(0, 2).map((s) => s[0]).join("").toUpperCase() || "✦";
    const card = (w, isNew) => `
      <figure class="wish${isNew ? " is-new" : ""}">
        <blockquote>“${esc(w.pesan)}”</blockquote>
        <figcaption><span class="avatar" aria-hidden="true">${esc(initials(w.nama))}</span><span>${esc(w.nama)}</span>${icon("heart")}</figcaption>
      </figure>`;

    const fill = (row, items, highlightFirst) => {
      const html = items.map((w, i) => card(w, highlightFirst && i === 0)).join("");
      row.innerHTML = `<div class="wall-group">${html}</div><div class="wall-group" aria-hidden="true">${html}</div>`;
      row.style.setProperty("--dur", `${Math.max(36, items.length * 9)}s`);
      row.style.animation = "none";
      void row.offsetWidth;
      row.style.animation = "";
    };

    function render(highlight) {
      const all = [...load(), ...(D.ucapanContoh || [])];
      if (!all.length) {
        r1.innerHTML = '<p class="wall-empty">Jadilah yang pertama mengirim ucapan ✦</p>';
        r2.innerHTML = "";
        return;
      }
      let list = all.slice();
      while (list.length < 10) list = list.concat(all);
      fill(r1, list.filter((_, i) => i % 2 === 0), highlight);
      fill(r2, list.filter((_, i) => i % 2 === 1), false);
    }
    render(false);

    const pesan = form.elements.pesan;
    const nama = form.elements.nama;
    pesan.addEventListener("input", () => { count.textContent = `${pesan.value.length}/200`; });
    [nama, pesan].forEach((f) => f.addEventListener("input", () => f.closest(".field").classList.remove("is-invalid")));

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const n = nama.value.trim();
      const p = pesan.value.trim();
      nama.closest(".field").classList.toggle("is-invalid", !n);
      pesan.closest(".field").classList.toggle("is-invalid", !p);
      if (!n || !p) {
        toast("Mohon lengkapi nama dan ucapan Anda.", "warn");
        (!n ? nama : pesan).focus();
        return;
      }
      const list = load();
      list.unshift({ nama: n.slice(0, 40), pesan: p.slice(0, 200), t: Date.now() });
      save(list);
      render(true);
      form.reset();
      count.textContent = "0/200";
      const b = form.querySelector('button[type="submit"]').getBoundingClientRect();
      confetti.burst(b.left + b.width / 2, b.top, 160);
      toast("Terima kasih! Ucapan Anda telah ditambahkan.", "ok");
    });
  }


  /* Tautan jangkar (#bagian): geser halus ke bagian tujuan; juga untuk footer */
  function setupAnchors() {
    document.addEventListener("click", (e) => {
      const a = e.target.closest && e.target.closest('a[href^="#"]');
      if (!a || e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.button > 0) return;
      const id = a.getAttribute("href").slice(1);
      const target = id ? document.getElementById(id) : null;
      if (!target) return;
      e.preventDefault();
      const top = target.getBoundingClientRect().top + window.scrollY - (id === "beranda" ? 0 : 76);
      window.scrollTo({ top: Math.max(0, top), behavior: reduce ? "auto" : "smooth" });
      try { history.replaceState(null, "", "#" + id); } catch (_) { /* abaikan */ }
    });
  }

  /* ---------------------------------------------------------------------
     Inisialisasi
     --------------------------------------------------------------------- */
  renderContent();
  hydrateIcons();
  setupIntro();
  setupParticles();
  setupParallax();
  setupTilt();
  setupCountdown();
  setupCalendar();
  setupTabs();
  setupFaq();
  setupNav();
  setupReveal();
  setupActions();
  setupMusic();
  setupLive();
  setupGallery();
  setupGuide();
  setupAnchors();
  setupWishes();
})();
