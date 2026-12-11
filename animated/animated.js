/* Study Hub · animated edition — motion layer. CSS does the heavy lifting;
   this file adds particles, cursor-reactive cards, ripples and page transitions. */
(function () {
  'use strict';

  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
  var fine = window.matchMedia('(hover: hover) and (pointer: fine)');
  var reduced = reduce.matches;

  /* ---------- floating particles ---------- */
  var canvas = document.getElementById('particles');
  var ctx = canvas && canvas.getContext ? canvas.getContext('2d') : null;
  var parts = [];
  var raf = null;
  var dpr = Math.min(window.devicePixelRatio || 1, 2);

  function sizeCanvas() {
    if (!ctx) return;
    var w = canvas.clientWidth || window.innerWidth;
    var h = canvas.clientHeight || window.innerHeight;
    canvas.width = Math.floor(w * dpr);
    canvas.height = Math.floor(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function seed() {
    var w = canvas.clientWidth || window.innerWidth;
    var h = canvas.clientHeight || window.innerHeight;
    var n = w < 620 ? 26 : 54;
    parts = [];
    for (var i = 0; i < n; i++) {
      parts.push({
        x: Math.random() * w,
        y: Math.random() * h,
        r: 0.6 + Math.random() * 1.7,
        vx: (Math.random() - 0.5) * 0.14,
        vy: -0.06 - Math.random() * 0.22,
        a: 0.15 + Math.random() * 0.45,
        tw: Math.random() * Math.PI * 2,
        tws: 0.004 + Math.random() * 0.012,
        hue: Math.random() < 0.5 ? '94,231,247' : (Math.random() < 0.5 ? '167,139,250' : '122,167,255')
      });
    }
  }

  function tick() {
    var w = canvas.clientWidth || window.innerWidth;
    var h = canvas.clientHeight || window.innerHeight;
    ctx.clearRect(0, 0, w, h);
    for (var i = 0; i < parts.length; i++) {
      var p = parts[i];
      p.x += p.vx; p.y += p.vy; p.tw += p.tws;
      if (p.y < -12) { p.y = h + 10; p.x = Math.random() * w; }
      if (p.x < -12) p.x = w + 10;
      if (p.x > w + 12) p.x = -10;
      var alpha = p.a * (0.55 + 0.45 * Math.sin(p.tw));
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(' + p.hue + ',' + alpha.toFixed(3) + ')';
      ctx.fill();
    }
    raf = requestAnimationFrame(tick);
  }

  function startParticles() {
    if (!ctx || reduced) return;
    sizeCanvas(); seed();
    if (raf) cancelAnimationFrame(raf);
    raf = requestAnimationFrame(tick);
  }
  function stopParticles() {
    if (raf) cancelAnimationFrame(raf);
    raf = null;
    if (ctx) ctx.clearRect(0, 0, canvas.width, canvas.height);
  }

  if (ctx) {
    startParticles();
    var rz;
    window.addEventListener('resize', function () {
      clearTimeout(rz);
      rz = setTimeout(function () { sizeCanvas(); seed(); }, 160);
    }, { passive: true });
    document.addEventListener('visibilitychange', function () {
      if (document.hidden) stopParticles(); else startParticles();
    });
  }

  /* ---------- card effect layers ---------- */
  var cards = Array.prototype.slice.call(document.querySelectorAll('.course'));
  cards.forEach(function (card) {
    if (reduced) return;
    var edge = document.createElement('span');
    edge.className = 'fx edge';
    edge.setAttribute('aria-hidden', 'true');
    edge.innerHTML = '<i></i><i class="b"></i>';

    var spot = document.createElement('span');
    spot.className = 'fx spot';
    spot.setAttribute('aria-hidden', 'true');

    var breathe = document.createElement('span');
    breathe.className = 'fx breathe';
    breathe.setAttribute('aria-hidden', 'true');

    card.insertBefore(breathe, card.firstChild);
    card.appendChild(spot);
    card.appendChild(edge);
  });

  /* ---------- cursor-reactive tilt, magnet, spotlight ---------- */
  var MAX_TILT = 5.5;
  var MAX_MAG = 5;

  cards.forEach(function (card) {
    var pending = false;
    var px = 0, py = 0;

    function apply() {
      pending = false;
      var rect = card.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      var nx = Math.min(Math.max((px - rect.left) / rect.width, 0), 1);
      var ny = Math.min(Math.max((py - rect.top) / rect.height, 0), 1);
      var cx = nx - 0.5, cy = ny - 0.5;
      card.style.setProperty('--rx', (cy * -2 * MAX_TILT).toFixed(2) + 'deg');
      card.style.setProperty('--ry', (cx * 2 * MAX_TILT).toFixed(2) + 'deg');
      card.style.setProperty('--mgx', (cx * 2 * MAX_MAG).toFixed(2) + 'px');
      card.style.setProperty('--mgy', (cy * 2 * MAX_MAG).toFixed(2) + 'px');
      card.style.setProperty('--mx', (nx * 100).toFixed(1) + '%');
      card.style.setProperty('--my', (ny * 100).toFixed(1) + '%');
    }

    function reset() {
      card.style.setProperty('--rx', '0deg');
      card.style.setProperty('--ry', '0deg');
      card.style.setProperty('--mgx', '0px');
      card.style.setProperty('--mgy', '0px');
    }

    card.addEventListener('pointermove', function (e) {
      if (reduced || !fine.matches || e.pointerType === 'touch') return;
      px = e.clientX; py = e.clientY;
      if (!pending) { pending = true; requestAnimationFrame(apply); }
    }, { passive: true });

    card.addEventListener('pointerleave', reset, { passive: true });
    card.addEventListener('blur', reset);
  });

  /* ---------- header reacts to the pointer ---------- */
  var topBar = document.querySelector('.top');
  var topWrap = topBar && topBar.querySelector('.wrap');
  if (topBar && topWrap && !reduced) {
    var hPending = false, hx = 0;
    topBar.addEventListener('pointermove', function (e) {
      if (!fine.matches) return;
      hx = e.clientX;
      if (hPending) return;
      hPending = true;
      requestAnimationFrame(function () {
        hPending = false;
        var w = window.innerWidth || 1;
        var off = ((hx / w) - 0.5) * 10; /* max ~5px each way */
        topWrap.style.setProperty('--hx', off.toFixed(2));
      });
    }, { passive: true });
    topBar.addEventListener('pointerleave', function () {
      topWrap.style.setProperty('--hx', '0');
    }, { passive: true });
  }

  /* ---------- click ripple + page transition ---------- */
  cards.forEach(function (card) {
    card.addEventListener('pointerdown', function (e) {
      if (reduced) return;
      var rect = card.getBoundingClientRect();
      var d = Math.max(rect.width, rect.height) * 2.1;
      var r = document.createElement('span');
      r.className = 'ripple';
      r.setAttribute('aria-hidden', 'true');
      r.style.width = d + 'px';
      r.style.height = d + 'px';
      r.style.left = (e.clientX - rect.left - d / 2) + 'px';
      r.style.top = (e.clientY - rect.top - d / 2) + 'px';
      card.appendChild(r);
      setTimeout(function () { if (r.parentNode) r.parentNode.removeChild(r); }, 760);
    }, { passive: true });

    card.addEventListener('click', function (e) {
      if (reduced) return;
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
      var href = card.getAttribute('href');
      if (!href) return;
      e.preventDefault();
      document.body.classList.add('leaving');
      setTimeout(function () { window.location.href = href; }, 320);
    });
  });

  /* ---------- react to a motion-preference change ---------- */
  function onPrefChange() {
    reduced = reduce.matches;
    if (reduced) stopParticles(); else startParticles();
  }
  if (reduce.addEventListener) reduce.addEventListener('change', onPrefChange);
  else if (reduce.addListener) reduce.addListener(onPrefChange);
})();
