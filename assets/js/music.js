/* =========================================================================
   MUSIK PROSESI — "Prosesi Wisuda VI"
   -------------------------------------------------------------------------
   Komposisi orisinal bernuansa upacara akbar (D mayor, 72 BPM), dibangkitkan
   langsung di browser memakai Web Audio API: tanpa file audio, bebas hak cipta.
   Instrumen: brass (melodi & fanfare), string, harpa, bass, timpani,
   lonceng, dan simbal — dengan gema aula (reverb) yang megah.
   ========================================================================= */
(function () {
  "use strict";

  const BPM = 72;
  const BEAT = 60 / BPM;
  const BAR = BEAT * 4;
  const INTRO = 2; // jumlah birama pembuka (hanya dimainkan sekali)
  const mtof = (m) => 440 * Math.pow(2, (m - 69) / 12);

  // Akor string (nomor nada MIDI)
  const CH = {
    D: [62, 66, 69, 74],
    "A/C#": [61, 64, 69, 73],
    Bm: [59, 62, 66, 71],
    G: [59, 62, 67, 71],
    "D/F#": [57, 62, 66, 69],
    Em7: [59, 62, 64, 67],
    A: [57, 61, 64, 69],
    Em: [59, 64, 67, 71],
    Asus4: [57, 62, 64, 69]
  };

  // Partitur 18 birama: c = akor, b = bass, m = melodi [nada, ketukan]
  const SCORE = [
    { c: ["D"], b: [50], m: [[69, 1.5], [69, 0.5], [74, 1], [78, 1]], timp: 38, stab: true },
    { c: ["A/C#"], b: [49], m: [[76, 2], [73, 1], [69, 1]] },
    { c: ["Bm"], b: [47], m: [[74, 1.5], [73, 0.5], [71, 1], [74, 1]] },
    { c: ["G"], b: [43], m: [[71, 3], [69, 1]] },
    { c: ["D/F#"], b: [42], m: [[69, 1.5], [69, 0.5], [74, 1], [78, 1]], timp: 38 },
    { c: ["G"], b: [43], m: [[79, 2], [78, 1], [76, 1]] },
    { c: ["Em7"], b: [40], m: [[76, 1.5], [74, 0.5], [71, 1], [74, 1]] },
    { c: ["A"], b: [45], m: [[73, 2], [76, 2]], timp: 33 },
    { c: ["G"], b: [43], m: [[74, 2], [71, 1], [74, 1]], timp: 38, stab: true },
    { c: ["D/F#"], b: [42], m: [[78, 2], [76, 1], [74, 1]] },
    { c: ["Em"], b: [40], m: [[79, 1.5], [78, 0.5], [76, 1], [71, 1]] },
    { c: ["D"], b: [38], m: [[74, 3], [69, 1]], timp: 38 },
    { c: ["G"], b: [43], m: [[71, 1.5], [73, 0.5], [74, 1], [79, 1]], stab: true },
    { c: ["A"], b: [45], m: [[76, 2], [81, 2]], timp: 33, stab: true },
    { c: ["Bm", "G"], b: [47, 43], m: [[78, 2], [79, 2]], timp: 38, stab: true },
    { c: ["Asus4", "A"], b: [45, 45], m: [[74, 2], [73, 2]], roll: 33, cym: true },
    { c: ["D"], b: [38], m: [[74, 4]], timp: 38, stab: true, bells: [74, 78, 81, 86] },
    { c: ["D"], b: [38], m: [], bells: [86, 93], soft: true }
  ];

  function impulse(ctx, sec, decay) {
    const rate = ctx.sampleRate;
    const len = Math.floor(rate * sec);
    const buf = ctx.createBuffer(2, len, rate);
    for (let ch = 0; ch < 2; ch++) {
      const d = buf.getChannelData(ch);
      for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, decay);
    }
    return buf;
  }

  function noise(ctx, sec) {
    const len = Math.floor(ctx.sampleRate * sec);
    const buf = ctx.createBuffer(1, len, ctx.sampleRate);
    const d = buf.getChannelData(0);
    for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
    return buf;
  }

  /* Membuat "orkestra" pada AudioContext (atau OfflineAudioContext) */
  function create(ctx, destination) {
    // Rantai master: kompresor lembut + gema aula
    const out = ctx.createGain();
    const comp = ctx.createDynamicsCompressor();
    comp.threshold.value = -18;
    comp.knee.value = 12;
    comp.ratio.value = 3.5;
    comp.attack.value = 0.01;
    comp.release.value = 0.3;
    out.connect(comp);
    comp.connect(destination);

    const dry = ctx.createGain();
    dry.gain.value = 0.85;
    dry.connect(out);
    const send = ctx.createGain();
    const pre = ctx.createDelay(0.2);
    pre.delayTime.value = 0.035;
    const rev = ctx.createConvolver();
    rev.buffer = impulse(ctx, 3, 2.8);
    const wet = ctx.createGain();
    wet.gain.value = 0.6;
    send.connect(pre);
    pre.connect(rev);
    rev.connect(wet);
    wet.connect(out);

    const noiseBuf = noise(ctx, 4);
    const bus = (level, reverb) => {
      const g = ctx.createGain();
      g.gain.value = level;
      g.connect(dry);
      const s = ctx.createGain();
      s.gain.value = reverb;
      g.connect(s);
      s.connect(send);
      return g;
    };
    const B = {
      brass: bus(0.9, 0.32),
      strings: bus(0.85, 0.5),
      harp: bus(0.7, 0.45),
      bass: bus(0.9, 0.12),
      timp: bus(0.85, 0.3),
      bells: bus(0.8, 0.6),
      cym: bus(0.55, 0.5)
    };

    // Satu LFO vibrato bersama untuk seluruh brass (hemat CPU)
    const vibLfo = ctx.createOscillator();
    vibLfo.frequency.value = 5.2;
    vibLfo.start(0);

    const oscAt = (type, f, t, stop, dest) => {
      const o = ctx.createOscillator();
      o.type = type;
      o.frequency.setValueAtTime(f, t);
      o.connect(dest);
      o.start(t);
      o.stop(stop);
      return o;
    };

    /* --- Brass: dua sawtooth + square, filter "terbuka" saat ditiup, vibrato --- */
    function brass(m, t, dur, vel) {
      const f = mtof(m);
      const a = 0.13 * vel;
      const hold = Math.max(t + dur, t + 0.33);
      const stop = hold + 0.45;
      const g = ctx.createGain();
      g.gain.setValueAtTime(0, t);
      g.gain.linearRampToValueAtTime(a, t + 0.06);
      g.gain.linearRampToValueAtTime(a * 0.75, t + 0.32);
      g.gain.setValueAtTime(a * 0.75, hold);
      g.gain.exponentialRampToValueAtTime(0.0001, hold + 0.3);
      const lp = ctx.createBiquadFilter();
      lp.type = "lowpass";
      lp.Q.value = 1.4;
      const peak = 900 + 2600 * vel;
      lp.frequency.setValueAtTime(300, t);
      lp.frequency.exponentialRampToValueAtTime(peak, t + 0.07);
      lp.frequency.exponentialRampToValueAtTime(peak * 0.55, t + 0.4);
      lp.connect(g);
      g.connect(B.brass);

      const vg = ctx.createGain();
      vg.gain.setValueAtTime(0, t);
      vg.gain.linearRampToValueAtTime(f * 0.005, t + Math.min(0.7, dur * 0.7));
      vibLfo.connect(vg);

      [-5, 6].forEach((dt, k) => {
        const o = ctx.createOscillator();
        o.type = "sawtooth";
        o.detune.value = dt;
        o.frequency.setValueAtTime(f * 0.97, t);
        o.frequency.exponentialRampToValueAtTime(f, t + 0.06);
        vg.connect(o.frequency);
        o.connect(lp);
        o.start(t);
        o.stop(stop);
        // Lepaskan vibrato bersama setelah nada selesai agar graf tidak menumpuk
        if (k === 0) o.onended = () => { try { vibLfo.disconnect(vg); } catch (_) { /* sudah lepas */ } };
      });
      const sg = ctx.createGain();
      sg.gain.value = 0.25;
      sg.connect(lp);
      oscAt("square", f, t, stop, sg);
    }

    /* --- String: 2 sawtooth per nada (ensemble), serangan lambat --- */
    function strings(notes, t, dur, vel) {
      const end = t + dur;
      const a = 0.038 * vel;
      const g = ctx.createGain();
      g.gain.setValueAtTime(0, t);
      g.gain.linearRampToValueAtTime(a, t + 0.55);
      g.gain.setValueAtTime(a, Math.max(end, t + 0.56));
      g.gain.linearRampToValueAtTime(0, Math.max(end, t + 0.56) + 1.1);
      const lp = ctx.createBiquadFilter();
      lp.type = "lowpass";
      lp.Q.value = 0.6;
      lp.frequency.setValueAtTime(900, t);
      lp.frequency.linearRampToValueAtTime(1300 + 900 * vel, t + 0.9);
      const hp = ctx.createBiquadFilter();
      hp.type = "highpass";
      hp.frequency.value = 140;
      lp.connect(hp);
      hp.connect(g);
      g.connect(B.strings);
      const stop = Math.max(end, t + 0.56) + 1.2;
      notes.forEach((m) => {
        const f = mtof(m);
        [-8, 7].forEach((dt) => {
          const o = oscAt("sawtooth", f, t, stop, lp);
          o.detune.value = dt + (Math.random() * 4 - 2);
        });
      });
    }

    /* --- Bass: sawtooth teredam + sine sub-oktaf --- */
    function bass(m, t, dur, vel) {
      const f = mtof(m);
      const a = 0.2 * vel;
      const hold = Math.max(t + 0.41, t + dur - 0.05);
      const g = ctx.createGain();
      g.gain.setValueAtTime(0, t);
      g.gain.linearRampToValueAtTime(a, t + 0.04);
      g.gain.linearRampToValueAtTime(a * 0.8, t + 0.4);
      g.gain.setValueAtTime(a * 0.8, hold);
      g.gain.linearRampToValueAtTime(0, hold + 0.35);
      g.connect(B.bass);
      const lp = ctx.createBiquadFilter();
      lp.type = "lowpass";
      lp.frequency.value = 520;
      lp.connect(g);
      oscAt("sawtooth", f, t, hold + 0.4, lp);
      const sub = ctx.createGain();
      sub.gain.value = 0.9;
      sub.connect(g);
      oscAt("sine", f / 2, t, hold + 0.4, sub);
    }

    /* --- Timpani: sine dengan pitch-drop + partial + pukulan --- */
    function timp(m, t, vel) {
      const f = mtof(m);
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(0.55 * vel, t + 0.008);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 2.4);
      g.connect(B.timp);
      const o = ctx.createOscillator();
      o.type = "sine";
      o.frequency.setValueAtTime(f * 1.1, t);
      o.frequency.exponentialRampToValueAtTime(f, t + 0.09);
      o.connect(g);
      o.start(t);
      o.stop(t + 2.5);

      const g2 = ctx.createGain();
      g2.gain.setValueAtTime(0.0001, t);
      g2.gain.exponentialRampToValueAtTime(0.18 * vel, t + 0.008);
      g2.gain.exponentialRampToValueAtTime(0.0001, t + 1.1);
      g2.connect(B.timp);
      oscAt("sine", f * 1.5, t, t + 1.2, g2);

      const n = ctx.createBufferSource();
      n.buffer = noiseBuf;
      const bp = ctx.createBiquadFilter();
      bp.type = "bandpass";
      bp.frequency.value = 180;
      bp.Q.value = 0.9;
      const ng = ctx.createGain();
      ng.gain.setValueAtTime(0.5 * vel, t);
      ng.gain.exponentialRampToValueAtTime(0.0001, t + 0.18);
      n.connect(bp);
      bp.connect(ng);
      ng.connect(B.timp);
      n.start(t, Math.random() * 3, 0.25);
    }

    function roll(m, t, dur) {
      const rate = 12;
      const n = Math.floor(dur * rate);
      for (let i = 0; i < n; i++) {
        const p = i / n;
        timp(m, t + i / rate + (Math.random() - 0.5) * 0.012, 0.12 + 0.5 * p * p);
      }
    }

    /* --- Lonceng: sintesis FM --- */
    function bell(m, t, vel) {
      const f = mtof(m);
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(0.07 * vel, t + 0.005);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 3.2);
      g.connect(B.bells);
      const car = oscAt("sine", f, t, t + 3.3, g);
      const mg = ctx.createGain();
      mg.gain.setValueAtTime(f * 1.6, t);
      mg.gain.exponentialRampToValueAtTime(f * 0.05, t + 1.6);
      mg.connect(car.frequency);
      oscAt("sine", f * 3.5, t, t + 3.3, mg);
    }

    /* --- Harpa: petikan lembut --- */
    function harp(m, t, vel) {
      const f = mtof(m);
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(0.05 * vel, t + 0.004);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 1.4);
      const lp = ctx.createBiquadFilter();
      lp.type = "lowpass";
      lp.frequency.value = 3200;
      lp.connect(g);
      g.connect(B.harp);
      oscAt("triangle", f, t, t + 1.5, lp);
      const h = ctx.createGain();
      h.gain.value = 0.3;
      h.connect(lp);
      oscAt("sine", f * 2, t, t + 1.5, h);
    }

    /* --- Simbal: desis yang membesar lalu pecah --- */
    function cymbal(t, dur) {
      const n = ctx.createBufferSource();
      n.buffer = noiseBuf;
      n.loop = true;
      const hp = ctx.createBiquadFilter();
      hp.type = "highpass";
      hp.frequency.value = 5500;
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(0.09, t + dur);
      g.gain.exponentialRampToValueAtTime(0.0001, t + dur + 2.2);
      n.connect(hp);
      hp.connect(g);
      g.connect(B.cym);
      n.start(t);
      n.stop(t + dur + 2.3);
    }

    /* --- Menjadwalkan satu birama ---
       i < 0  : birama pembuka
       loop   : putaran ke-berapa (putaran ke-2 dst. lebih penuh) */
    function scheduleBar(i, t, loop) {
      if (i < 0) {
        strings(CH.D, t, BAR, 0.7);
        bass(38, t, BAR, 0.8);
        if (i === -INTRO) {
          bell(86, t + 0.1, 0.7);
          bell(81, t + BEAT * 2, 0.5);
        }
        if (i === -1) {
          roll(33, t + BEAT * 1.5, BEAT * 2.5);
          cymbal(t + BEAT, BAR - BEAT);
        }
        return;
      }
      const bar = SCORE[i];
      const big = loop > 0;
      const seg = BAR / bar.c.length;

      bar.c.forEach((c, j) => {
        const st = t + j * seg;
        strings(CH[c], st, seg, bar.soft ? 0.6 : big ? 1 : 0.85);
        bass(bar.b[j], st, seg, bar.soft ? 0.6 : 1);
        if (!bar.bells) {
          const notes = CH[c].map((n) => n + 12);
          const pat = [0, 1, 2, 3, 2, 1, 2, 3];
          const steps = Math.round(seg / (BEAT / 2));
          for (let s = 0; s < steps; s++) harp(notes[pat[s % 8]], st + (s * BEAT) / 2, s % 4 === 0 ? 0.9 : 0.55);
        }
      });

      let pos = 0;
      bar.m.forEach(([m, beats]) => {
        const st = t + pos * BEAT;
        const d = beats * BEAT * 0.95;
        brass(m, st, d, big ? 0.95 : 0.8);
        if (big) brass(m - 12, st, d, 0.55);
        pos += beats;
      });

      if (bar.stab) CH[bar.c[0]].forEach((m) => brass(m - 12, t, BEAT * 1.4, 0.45));
      if (bar.timp) {
        timp(bar.timp, t, 1);
        if (big) timp(bar.timp, t + BEAT * 2, 0.5);
      }
      if (bar.roll) roll(bar.roll, t + BEAT * 2, BEAT * 2);
      if (bar.cym) cymbal(t, BAR);
      if (bar.bells) bar.bells.forEach((m, j) => bell(m, t + j * BEAT * 0.5, bar.soft ? 0.5 : 0.85));
    }

    return { scheduleBar };
  }

  window.ProsesiMusik = {
    judul: "Prosesi Wisuda VI",
    create,
    BAR,
    INTRO,
    LENGTH: SCORE.length
  };
})();
