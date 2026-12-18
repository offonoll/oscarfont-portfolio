/* Oscar Font — "Editorial Live" concept (Editorial + line field + scripted ask panel + dark theme). Dependency-free behaviours.

   1  Line splitting      display headings → masked lines
   2  Reveals             one IntersectionObserver adds .is-in (CSS does the motion)
   3  Text scramble       mono labels resolve from random glyphs
   4  Work stage          docked plate that trails the pointer on the home index
   5  Article             reading progress + sticky section index
   6  Menu, clock, audio player, contact form
   7  Theme               light / dark, remembered
   8  Line field          canvas behind the home header
   9  Ask the portfolio   scripted demo in the home header

   If this file never runs, the inline script in <head> removes the `.js` class
   after a few seconds and every piece of content is simply visible. */

(function () {
  'use strict';

  var root = document.documentElement;
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
  var $ = function (sel, ctx) { return (ctx || document).querySelector(sel); };
  var $$ = function (sel, ctx) { return Array.prototype.slice.call((ctx || document).querySelectorAll(sel)); };

  /* ---- 1. Line splitting ------------------------------------------------
     Wraps each rendered line of a [data-reveal="lines"] element in
     <span class="line"><span class="line-in">…</span></span> so CSS can slide
     the line up from behind a mask. Re-run whenever the width or fonts change. */
  var splitTargets = $$('[data-reveal="lines"]');

  function splitLines(el) {
    if (el._html == null) el._html = el.innerHTML;
    el.innerHTML = el._html;

    // a) every word becomes a measurable inline-block; remember its styled parent (em, .sans, .dim…)
    var words = [];
    (function walk(node, wrapper) {
      Array.prototype.slice.call(node.childNodes).forEach(function (n) {
        if (n.nodeType === 3) {
          var frag = document.createDocumentFragment();
          n.textContent.split(/([ \n\t]+)/).forEach(function (part) {
            if (!part) return;
            if (/^[ \n\t]+$/.test(part)) { frag.appendChild(document.createTextNode(' ')); return; }
            var s = document.createElement('span');
            s.style.display = 'inline-block';
            s.textContent = part;
            s._wrapper = wrapper;
            frag.appendChild(s);
            words.push(s);
          });
          n.parentNode.replaceChild(frag, n);
        } else if (n.nodeType === 1) {
          walk(n, n);
        }
      });
    })(el, null);

    // b) group words by the line they landed on
    var lines = [];
    var bottom = -Infinity;
    words.forEach(function (w) {
      var r = w.getBoundingClientRect();
      if (!lines.length || r.top > bottom - r.height * 0.5) { lines.push([]); bottom = r.bottom; }
      bottom = Math.max(bottom, r.bottom);
      lines[lines.length - 1].push(w);
    });

    // c) rebuild as masked lines
    el.textContent = '';
    lines.forEach(function (ws, i) {
      var line = document.createElement('span');
      var inner = document.createElement('span');
      line.className = 'line';
      inner.className = 'line-in';
      inner.style.setProperty('--i', i);
      var run = null, runOf = null;
      ws.forEach(function (w, j) {
        var sameRun = w._wrapper && w._wrapper === runOf;
        if (j) (sameRun ? run : inner).appendChild(document.createTextNode(' '));
        if (w._wrapper) {
          if (!sameRun) { run = w._wrapper.cloneNode(false); runOf = w._wrapper; inner.appendChild(run); }
          run.appendChild(document.createTextNode(w.textContent));
        } else {
          runOf = null;
          inner.appendChild(document.createTextNode(w.textContent));
        }
      });
      line.appendChild(inner);
      el.appendChild(line);
    });
    el.classList.add('is-split');
  }

  function splitAll() { splitTargets.forEach(splitLines); }

  /* ---- 2. Reveals -------------------------------------------------------- */
  function initReveals() {
    var targets = $$('[data-reveal]');
    if (!('IntersectionObserver' in window)) {
      targets.forEach(function (el) { el.classList.add('is-in'); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        // also catch things already scrolled past (deep links, restored scroll position)
        if (!entry.isIntersecting && entry.boundingClientRect.bottom > 0) return;
        var el = entry.target;
        (el._revealFor || [el]).forEach(function (t) { t.classList.add('is-in'); });
        io.unobserve(el);
      });
    }, { rootMargin: '0px 0px -7% 0px', threshold: 0 });

    targets.forEach(function (el) {
      // a rule scaled to zero width has no box to observe — watch its parent instead
      if (el.getAttribute('data-reveal') === 'rule') {
        var p = el.parentElement;
        p._revealFor = (p._revealFor || []).concat(el);
        if (p.hasAttribute('data-reveal')) p._revealFor.push(p);
        io.observe(p);
      } else if (!el._revealFor) {
        io.observe(el);
      }
    });
  }

  /* ---- 3. Text scramble ---------------------------------------------------
     The real text stays in a visually-hidden span (and aria-label); only an
     aria-hidden twin is animated, so assistive tech never hears the noise. */
  var GLYPHS = 'ABCDEFGHJKLMNOPQRSTUVWXYZ0123456789#/+=';

  function prepScramble(el) {
    var text = el.textContent.replace(/\s+/g, ' ').trim();
    el._text = text;
    el.setAttribute('aria-label', text);
    el.innerHTML = '<span class="sr"></span><span aria-hidden="true"></span>';
    el.firstChild.textContent = text;
    el.lastChild.textContent = text;
    el._out = el.lastChild;
  }

  function scramble(el) {
    if (el._busy || reduce.matches) return;
    el._busy = true;
    var text = el._text, out = el._out;
    var total = Math.min(26, 9 + text.length);   // frames, ~35ms each → at most ~0.9s
    var frame = 0;
    (function tick() {
      var done = (frame / total) * text.length;
      var s = '';
      for (var i = 0; i < text.length; i++) {
        var c = text[i];
        if (i < done || c === ' ' || c === '.' || c === ',' || c === '°') s += c;
        else if (/[0-9]/.test(c)) s += String(Math.floor(Math.random() * 10));
        else s += GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
      }
      out.textContent = s;
      if (frame++ < total) setTimeout(tick, 35);
      else { out.textContent = text; el._busy = false; }
    })();
  }

  function initScramble() {
    var els = $$('[data-scramble]');
    els.forEach(prepScramble);
    if (reduce.matches) return;
    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          var el = entry.target;
          setTimeout(function () { scramble(el); }, root.classList.contains('first-load') && window.scrollY < 10 ? 500 : 120);
          io.unobserve(el);
        });
      }, { rootMargin: '0px 0px -5% 0px' });
      els.forEach(function (el) { io.observe(el); });
    }
    // replay on hover of the label itself or the link/row it lives in
    els.forEach(function (el) {
      var host = el.closest('a, button') || el;
      host.addEventListener('mouseenter', function () { scramble(el); });
    });
  }

  /* ---- 4. Work stage (home) -----------------------------------------------
     On desktop with a fine pointer, a single plate sits beside the index. It
     swaps to the hovered / focused project behind a double curtain and trails
     the pointer with eased lag. Elsewhere the plates are shown inline (CSS). */
  function initWorkStage() {
    var body = $('.work__body');
    if (!body) return;
    var list = $('.work-list', body);
    var stage = $('.work-stage', body);
    var items = $$('.work-item', list);
    var imgs = $$('.work-stage__frame img', stage);
    var capFig = $('.work-stage__fig', stage);
    var capName = $('.work-stage__name', stage);
    var mq = window.matchMedia('(min-width: 1000px) and (hover: hover) and (pointer: fine)');
    var active = 0, x = 0, y = 0, tx = 0, ty = 0, raf = 0;

    function maxY() { return Math.max(0, list.offsetHeight - stage.offsetHeight); }
    function rowY(i) { return Math.min(maxY(), items[i].offsetTop); }

    function show(i) {
      if (i === active) return;
      var prev = imgs[active], next = imgs[i], frame = next.parentNode;
      // double curtain: restart it on every swap, even mid-way through the last one
      imgs.forEach(function (im) { clearTimeout(im._t); if (im !== prev) im.classList.remove('is-leaving'); });
      prev.classList.remove('is-active');
      prev.classList.add('is-leaving');
      prev._t = setTimeout(function () { prev.classList.remove('is-leaving'); }, 500);
      next.classList.add('is-active');
      frame.classList.remove('is-swap');
      void frame.offsetWidth;
      frame.classList.add('is-swap');
      active = i;
      capFig.textContent = 'Plate 0' + (i + 1);
      capName.textContent = items[i].getAttribute('data-caption');
    }

    function loop() {
      raf = 0;
      if (reduce.matches) { x = tx; y = ty; }
      else { x += (tx - x) * 0.11; y += (ty - y) * 0.11; }
      stage.style.transform = 'translate3d(' + x.toFixed(2) + 'px,' + y.toFixed(2) + 'px,0)';
      if (Math.abs(tx - x) > 0.2 || Math.abs(ty - y) > 0.2) raf = requestAnimationFrame(loop);
    }
    function go() { if (!raf) raf = requestAnimationFrame(loop); }

    var pointerIn = false, lastY = 0, lastX = 0;

    // keep the plate inside the list and, where possible, inside the viewport
    function clampY(v) {
      var r = list.getBoundingClientRect();
      var lo = Math.max(0, 72 - r.top);
      var hi = Math.min(maxY(), window.innerHeight - 16 - stage.offsetHeight - r.top);
      return Math.max(0, Math.min(maxY(), Math.max(lo, Math.min(hi, v))));
    }
    function follow() {
      var r = list.getBoundingClientRect();
      ty = clampY(lastY - r.top - stage.offsetHeight / 2);
      tx = ((lastX - r.left) / r.width - 0.5) * 28;
      go();
    }
    // the stage images are lazy in the markup so phones never fetch them twice
    function wake() { if (mq.matches) imgs.forEach(function (im) { im.loading = 'eager'; }); }
    wake();
    list.addEventListener('pointermove', function (e) {
      if (!mq.matches || e.pointerType === 'touch') return;
      pointerIn = true; lastY = e.clientY; lastX = e.clientX;
      follow();
    });
    list.addEventListener('pointerleave', function () {
      pointerIn = false;
      if (!mq.matches) return;
      ty = clampY(rowY(active)); tx = 0; go();
    });
    items.forEach(function (li, i) {
      li.addEventListener('pointerenter', function (e) { if (mq.matches && e.pointerType !== 'touch') show(i); });
      li.addEventListener('focusin', function () {
        if (!mq.matches) return;
        show(i);
        if (!pointerIn) { ty = clampY(rowY(i)); tx = 0; go(); }
      });
    });

    // With the pointer elsewhere, the plate keeps pace with the row being read.
    var ticking = false;
    function onScroll() {
      ticking = false;
      if (!mq.matches) return;
      if (pointerIn) { follow(); return; }
      var mid = window.innerHeight * 0.45, idx = active;
      items.forEach(function (li, i) {
        var r = li.getBoundingClientRect();
        if (r.top <= mid && r.bottom > mid) idx = i;
      });
      show(idx);
      ty = clampY(rowY(idx)); tx = 0; go();
    }
    window.addEventListener('scroll', function () {
      if (!ticking) { ticking = true; requestAnimationFrame(onScroll); }
    }, { passive: true });

    function reset() {
      if (!mq.matches) { stage.style.transform = ''; x = y = tx = ty = 0; return; }
      wake(); ty = clampY(ty); go();
    }
    window.addEventListener('resize', reset);
    if (mq.addEventListener) mq.addEventListener('change', reset);
  }

  /* ---- 5. Article: reading progress + section index ------------------------ */
  function initArticle() {
    var bar = $('.progress span');
    var links = $$('.article__index ol a');
    var sections = links.map(function (a) { return document.getElementById(a.getAttribute('href').slice(1)); });
    if (!bar && !links.length) return;
    var ticking = false, current = -1;

    function update() {
      ticking = false;
      var max = document.documentElement.scrollHeight - window.innerHeight;
      if (bar) bar.style.transform = 'scaleX(' + (max > 0 ? Math.min(1, window.scrollY / max) : 0) + ')';
      if (!links.length) return;
      var line = window.innerHeight * 0.38;
      var idx = -1;
      for (var i = 0; i < sections.length; i++) {
        if (sections[i] && sections[i].getBoundingClientRect().top <= line) idx = i;
      }
      if (idx !== current) {
        if (links[current]) links[current].removeAttribute('aria-current');
        if (links[idx]) links[idx].setAttribute('aria-current', 'true');
        current = idx;
      }
    }
    window.addEventListener('scroll', function () {
      if (!ticking) { ticking = true; requestAnimationFrame(update); }
    }, { passive: true });
    window.addEventListener('resize', update);
    update();
  }

  /* ---- 6a. Menu (phone) ------------------------------------------------------ */
  function initMenu() {
    var toggle = $('.mast__toggle');
    var nav = $('#menu');
    if (!toggle || !nav) return;
    function setOpen(open) {
      root.classList.toggle('menu-open', open);
      toggle.setAttribute('aria-expanded', String(open));
    }
    toggle.addEventListener('click', function () { setOpen(!root.classList.contains('menu-open')); });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && root.classList.contains('menu-open')) { setOpen(false); toggle.focus(); }
    });
    nav.addEventListener('click', function (e) { if (e.target.closest('a')) setOpen(false); });
    window.addEventListener('resize', function () { if (window.innerWidth >= 760) setOpen(false); });
  }

  /* ---- 6b. Local time in Austin for the folio -------------------------------- */
  function initClock() {
    var els = $$('[data-clock]');
    if (!els.length || !window.Intl) return;
    var fmt;
    try {
      fmt = new Intl.DateTimeFormat('en-US', { timeZone: 'America/Chicago', hour: '2-digit', minute: '2-digit', hour12: false });
    } catch (e) { return; }
    function tick() {
      var t = fmt.format(new Date()).replace(/^24/, '00');
      els.forEach(function (el) { el.textContent = '· ' + t + ' CT'; });
    }
    tick();
    setInterval(tick, 20000);
  }

  /* ---- 6c. Audio player (About) ----------------------------------------------- */
  function initPlayer() {
    $$('.player').forEach(function (player) {
      var audio = $('audio', player);
      var toggle = $('.player__toggle', player);
      var seek = $('.player__seek', player);
      var current = $('[data-current]', player);
      var total = $('[data-total]', player);

      function fmt(s) {
        if (!isFinite(s)) return '0:00';
        var m = Math.floor(s / 60);
        var sec = Math.floor(s % 60);
        return m + ':' + (sec < 10 ? '0' : '') + sec;
      }
      function render() {
        var pct = audio.duration ? (audio.currentTime / audio.duration) * 100 : 0;
        seek.value = pct;
        seek.style.setProperty('--progress', pct + '%');
        current.textContent = fmt(audio.currentTime);
      }

      audio.addEventListener('loadedmetadata', function () { total.textContent = fmt(audio.duration); });
      audio.addEventListener('timeupdate', render);
      audio.addEventListener('play', function () { player.classList.add('is-playing'); toggle.setAttribute('aria-label', 'Pause'); });
      audio.addEventListener('pause', function () { player.classList.remove('is-playing'); toggle.setAttribute('aria-label', 'Play'); });
      audio.addEventListener('ended', function () { audio.currentTime = 0; render(); });

      toggle.addEventListener('click', function () {
        if (audio.paused) audio.play(); else audio.pause();
      });
      seek.addEventListener('input', function () {
        if (audio.duration) audio.currentTime = (seek.value / 100) * audio.duration;
        seek.style.setProperty('--progress', seek.value + '%');
      });
    });
  }

  /* ---- 6d. Contact form ---------------------------------------------------------
     Posts JSON to the URL in the form's `action` (a form-to-email service). */
  function initForm() {
    var form = $('.contact-form');
    if (!form) return;
    var button = $('.contact-form__submit', form);
    var status = $('.contact-form__status', form);
    var label = button.textContent;

    function say(text, state) {
      status.textContent = text;
      status.dataset.state = state || '';
    }

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var key = form.querySelector('[name="access_key"]');
      if (!key || !key.value || key.value.indexOf('YOUR_') === 0) {
        say('This form is not connected yet. Please use “Book a Call” or LinkedIn for now.', 'error');
        return;
      }
      var data = {};
      new FormData(form).forEach(function (value, name) { data[name] = value; });
      // Honeypot: real visitors never see this field, so a value means a bot.
      if (data.botcheck) { form.reset(); say('Message sent. I’ll get back to you soon.', 'success'); return; }

      button.disabled = true;
      button.textContent = 'Sending…';
      say('');

      fetch(form.action, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(data)
      })
        .then(function (res) { return res.json().then(function (json) { return { ok: res.ok && String(json.success) !== 'false', json: json }; }); })
        .then(function (result) {
          if (!result.ok) throw new Error((result.json && result.json.message) || 'Request failed');
          form.reset();
          button.textContent = 'Thank you';
          say('Message sent. I’ll get back to you soon.', 'success');
          setTimeout(function () { button.textContent = label; button.disabled = false; }, 4000);
        })
        .catch(function () {
          button.textContent = label;
          button.disabled = false;
          say('Something went wrong. Please try again, or reach me on LinkedIn.', 'error');
        });
    });
  }

  /* ---- 7. Theme (light / dark) ------------------------------------------------
     Follows the system until the visitor picks one; the choice is remembered. */
  var themeListeners = [];
  function currentTheme() {
    var t = root.getAttribute('data-theme');
    if (t === 'dark' || t === 'light') return t;
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }
  function initTheme() {
    var buttons = $$('[data-theme-toggle]');
    var meta = $('meta[name="theme-color"]');
    function paint() {
      var t = currentTheme(), other = t === 'dark' ? 'light' : 'dark';
      buttons.forEach(function (b) {
        b.setAttribute('aria-label', 'Switch to ' + other + ' theme');
        var l = $('[data-theme-label]', b);
        if (l) l.textContent = other.charAt(0).toUpperCase() + other.slice(1);
      });
      if (meta) meta.setAttribute('content', getComputedStyle(root).getPropertyValue('--paper').trim());
      themeListeners.forEach(function (fn) { fn(t); });
    }
    buttons.forEach(function (b) {
      b.addEventListener('click', function () {
        var next = currentTheme() === 'dark' ? 'light' : 'dark';
        root.classList.add('theme-switching');
        root.setAttribute('data-theme', next);
        try { localStorage.setItem('edl-theme', next); } catch (e) {}
        paint();
        setTimeout(function () { root.classList.remove('theme-switching'); }, 450);
      });
    });
    var mq = window.matchMedia('(prefers-color-scheme: dark)');
    if (mq.addEventListener) mq.addEventListener('change', paint);
    paint();
  }

  /* ---- 8. Line field (home header background) -----------------------------------
     A wireframe surface in perspective, drawn in the page's ink. A vermilion scan
     line sweeps toward the reader and leaves a fading track. The pointer lifts the
     surface and sends out ripples; each ripple carries a band of light. */
  function initField() {
    var canvas = $('[data-field]');
    if (!canvas) return;
    var ctx = canvas.getContext && canvas.getContext('2d');
    if (!ctx) return;
    var host = canvas.closest('[data-field-host]') || canvas;
    var W = 0, H = 0, dpr = 1, cols = 0, rows = 0, sxs, sys, lum;
    var ptr = { x: -9999, y: -9999, on: false, nx: 0.5, ny: 0.5, sx: 0.5, sy: 0.5, lx: 0, ly: 0, glow: 0 };
    var ripples = [], running = false, visible = true, raf = 0, t0 = performance.now(), lastAmbient = 0;
    var LIFE = 2.8;                 // seconds a ripple lives
    var SWEEP = 3.4;                // seconds for the scan to cross the surface
    var TRAIL = 15;                 // rows the track takes to fade out
    var col = { line: '20,19,15', accent: '196,56,26', glow: '255,140,90', k: 0.4, blend: 'source-over', lift: 0.5 };

    function readColors() {
      var cs = getComputedStyle(root);
      var v = function (n, d) { var x = cs.getPropertyValue(n).trim(); return x || d; };
      col.line = v('--field-line', col.line);
      col.accent = v('--field-accent', col.accent);
      col.glow = v('--field-glow', col.glow);
      col.k = parseFloat(v('--field-k', '0.4'));
      col.lift = parseFloat(v('--field-lift', '0.5'));
      col.blend = v('--field-blend', 'source-over');
      if (!running) draw(performance.now());
    }

    function resize() {
      W = canvas.clientWidth; H = canvas.clientHeight;
      if (!W || !H) return;
      dpr = Math.min(window.devicePixelRatio || 1, 1.75);
      canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      cols = W < 700 ? 30 : W < 1100 ? 46 : 64;
      rows = W < 700 ? 34 : 38;
      sxs = new Float32Array(cols * rows); sys = new Float32Array(cols * rows); lum = new Float32Array(cols * rows);
      if (!running) draw(performance.now());
    }

    function draw(now) {
      if (!W || !H) return;
      var still = reduce.matches;
      var t = still ? 8.4 : (now - t0) / 1000;
      ptr.sx += (ptr.nx - ptr.sx) * 0.06; ptr.sy += (ptr.ny - ptr.sy) * 0.06;
      ptr.glow += ((ptr.on ? 1 : 0) - ptr.glow) * 0.08;
      ctx.clearRect(0, 0, W, H);

      var f = H * 0.9;
      var cx = W / 2 - (ptr.sx - 0.5) * W * 0.04;
      var horizon = H * 0.1 - (ptr.sy - 0.5) * H * 0.04;
      var camY = 1.05, near = 0.95, far = 15;
      var b = (W / 2) / f * 1.08, a = 1.1;
      var i, j, k, n;

      for (k = ripples.length - 1; k >= 0; k--) { if (t - ripples[k].t > LIFE) ripples.splice(k, 1); }
      if (!still && t - lastAmbient > 3.2) {   // an ambient pulse keeps the surface alive without a pointer
        lastAmbient = t;
        ripples.push({ x: W * (0.15 + Math.random() * 0.7), y: H * (0.3 + Math.random() * 0.5), t: t, amp: 0.55 });
      }

      for (j = 0; j < rows; j++) {
        var v = j / (rows - 1);
        var Z = near * Math.pow(far / near, 1 - v);   // j = 0 is far, the last row is nearest
        var persp = f / Z;
        for (i = 0; i < cols; i++) {
          var u = (i / (cols - 1)) * 2 - 1;
          var X = u * (a + b * Z);
          var h = 0.2 * Math.sin(X * 0.8 + t * 0.55 + Z * 0.45) * Math.cos(Z * 0.62 - t * 0.38)
                + 0.11 * Math.sin(X * 1.9 - t * 0.8 + Z * 1.25)
                + 0.3 * Math.exp(-Math.pow((Z - 6.5) / 3.2, 2)) * Math.sin(X * 0.42 + t * 0.21);
          var x = cx + X * persp;
          var y = horizon + (camY - h) * persp;
          var L = 0;
          // pointer swell
          var dx = x - ptr.x, dy = y - ptr.y, d2 = dx * dx + dy * dy;
          if (ptr.glow > 0.01 && d2 < 90000) {
            var sw = Math.exp(-d2 / 16000) * ptr.glow;
            y -= 34 * sw * Math.min(1.4, 2.2 / Z + 0.35);
            L += sw * 0.28;
          }
          // ripples: rings in screen space, squashed so they lie on the plane
          for (k = 0; k < ripples.length; k++) {
            var rp = ripples[k], age = t - rp.t;
            var rdx = x - rp.x, rdy = (y - rp.y) * 1.9;
            var d = Math.sqrt(rdx * rdx + rdy * rdy) - age * 330;
            if (d > -170 && d < 170) {
              var env = Math.exp(-(d * d) / 5200) * rp.amp * (1 - age / LIFE);
              y += Math.sin(d / 26) * env * 13;
              L += env * 0.4;                       // the crest catches the light
            }
          }
          n = j * cols + i; sxs[n] = x; sys[n] = y; lum[n] = L;
        }
      }

      // light carried by each ripple, and a soft pool under the pointer
      ctx.globalCompositeOperation = col.blend;
      for (k = 0; k < ripples.length; k++) {
        var r0 = ripples[k], ag = t - r0.t, rad = ag * 330, fade = (1 - ag / LIFE) * r0.amp;
        ctx.save();
        ctx.translate(r0.x, r0.y); ctx.scale(1, 1 / 1.9);
        var g = ctx.createRadialGradient(0, 0, Math.max(0, rad - 120), 0, 0, rad + 70);
        g.addColorStop(0, 'rgba(' + col.glow + ',0)');
        g.addColorStop(0.68, 'rgba(' + col.glow + ',' + (0.08 * col.lift * fade).toFixed(3) + ')');
        g.addColorStop(1, 'rgba(' + col.glow + ',0)');
        ctx.fillStyle = g;
        ctx.beginPath(); ctx.arc(0, 0, rad + 70, 0, 6.2832); ctx.fill();
        ctx.restore();
      }
      if (ptr.glow > 0.01) {
        var pg = ctx.createRadialGradient(ptr.x, ptr.y, 0, ptr.x, ptr.y, 260);
        pg.addColorStop(0, 'rgba(' + col.glow + ',' + (0.09 * col.lift * ptr.glow).toFixed(3) + ')');
        pg.addColorStop(1, 'rgba(' + col.glow + ',0)');
        ctx.fillStyle = pg; ctx.fillRect(ptr.x - 260, ptr.y - 260, 520, 520);
      }
      ctx.globalCompositeOperation = 'source-over';

      // rows, far to near
      ctx.lineJoin = 'round'; ctx.lineWidth = 1;
      for (j = 0; j < rows; j++) {
        var vv = j / (rows - 1);
        var alpha = (0.1 + 0.5 * Math.sin(Math.PI * Math.pow(vv, 0.8)) * (0.45 + 0.55 * vv)) * col.k;
        ctx.beginPath();
        for (i = 0; i < cols; i++) { n = j * cols + i; if (i === 0) ctx.moveTo(sxs[n], sys[n]); else ctx.lineTo(sxs[n], sys[n]); }
        ctx.strokeStyle = 'rgba(' + col.line + ',' + alpha.toFixed(3) + ')';
        ctx.stroke();
      }
      // columns (fainter, makes it a wireframe)
      ctx.strokeStyle = 'rgba(' + col.line + ',' + (0.085 * col.k * 1.6).toFixed(3) + ')';
      ctx.beginPath();
      for (i = 0; i < cols; i += 2) {
        for (j = 0; j < rows; j++) { n = j * cols + i; if (j === 0) ctx.moveTo(sxs[n], sys[n]); else ctx.lineTo(sxs[n], sys[n]); }
      }
      ctx.stroke();

      // lit segments: wherever a crest or the pointer lifts the surface
      ctx.globalCompositeOperation = col.blend;
      for (j = 0; j < rows; j++) {
        for (i = 0; i < cols - 1; i++) {
          n = j * cols + i;
          var l = (lum[n] + lum[n + 1]) * 0.5;
          if (l < 0.05) continue;
          if (l > 1) l = 1;
          ctx.strokeStyle = 'rgba(' + col.glow + ',' + (l * 0.8).toFixed(3) + ')';
          ctx.lineWidth = 1 + l * 0.8;
          ctx.beginPath(); ctx.moveTo(sxs[n], sys[n]); ctx.lineTo(sxs[n + 1], sys[n + 1]); ctx.stroke();
        }
      }
      ctx.globalCompositeOperation = 'source-over';

      // scan: a continuous sweep toward the reader, with a track that fades behind it
      var span = rows - 1 + TRAIL;
      var pos = still ? rows * 0.62 : ((t / SWEEP) % 1) * span;
      var jMin = Math.max(0, Math.ceil(pos - TRAIL)), jMax = Math.min(rows - 1, Math.floor(pos));
      for (j = jMin; j <= jMax; j++) {
        var fall = 1 - (pos - j) / TRAIL;
        ctx.strokeStyle = 'rgba(' + col.accent + ',' + (0.6 * fall * fall).toFixed(3) + ')';
        ctx.lineWidth = 1 + 0.5 * fall;
        ctx.beginPath();
        for (i = 0; i < cols; i++) { n = j * cols + i; if (i === 0) ctx.moveTo(sxs[n], sys[n]); else ctx.lineTo(sxs[n], sys[n]); }
        ctx.stroke();
      }
      var j0 = Math.floor(pos);
      if (j0 < rows - 1) {            // the head glides between rows instead of jumping
        var fr = pos - j0, n0, n1, hx, hy;
        for (var pass = 0; pass < 2; pass++) {
          ctx.strokeStyle = 'rgba(' + col.accent + ',' + (pass ? 0.98 : 0.16) + ')';
          ctx.lineWidth = pass ? 1.7 : 7;
          ctx.beginPath();
          for (i = 0; i < cols; i++) {
            n0 = j0 * cols + i; n1 = n0 + cols;
            hx = sxs[n0] + (sxs[n1] - sxs[n0]) * fr; hy = sys[n0] + (sys[n1] - sys[n0]) * fr;
            if (i === 0) ctx.moveTo(hx, hy); else ctx.lineTo(hx, hy);
          }
          ctx.stroke();
        }
        ctx.fillStyle = 'rgba(' + col.accent + ',1)';
        for (i = 0; i < cols; i += 4) {
          n0 = j0 * cols + i; n1 = n0 + cols;
          ctx.fillRect(sxs[n0] + (sxs[n1] - sxs[n0]) * fr - 2, sys[n0] + (sys[n1] - sys[n0]) * fr - 2, 4, 4);
        }
      }

      // accent points gather around the pointer
      if (ptr.glow > 0.01) {
        ctx.fillStyle = 'rgba(' + col.accent + ',1)';
        for (n = 0; n < cols * rows; n++) {
          var ddx = sxs[n] - ptr.x, ddy = sys[n] - ptr.y, dd = ddx * ddx + ddy * ddy;
          if (dd < 30000) {
            var s = 1 + 2.6 * (1 - dd / 30000);
            ctx.globalAlpha = (0.25 + 0.75 * (1 - dd / 30000)) * ptr.glow;
            ctx.fillRect(sxs[n] - s / 2, sys[n] - s / 2, s, s);
          }
        }
        ctx.globalAlpha = 1;
      }
    }

    function loop(now) { draw(now); raf = requestAnimationFrame(loop); }
    function start() { if (running || reduce.matches || !visible || document.hidden) return; running = true; raf = requestAnimationFrame(loop); }
    function stop() { running = false; cancelAnimationFrame(raf); }
    function local(e) { var r = canvas.getBoundingClientRect(); return { x: (e.clientX - r.left) / r.width * W, y: (e.clientY - r.top) / r.height * H }; }

    host.addEventListener('pointermove', function (e) {
      if (e.pointerType === 'touch') return;
      var p = local(e);
      ptr.x = p.x; ptr.y = p.y; ptr.nx = p.x / W; ptr.ny = p.y / H; ptr.on = true;
      var mx = p.x - ptr.lx, my = p.y - ptr.ly;
      if (mx * mx + my * my > 110 * 110 && ripples.length < 6) {
        ptr.lx = p.x; ptr.ly = p.y;
        ripples.push({ x: p.x, y: p.y, t: (performance.now() - t0) / 1000, amp: 1 });
      }
    }, { passive: true });
    host.addEventListener('pointerdown', function (e) {
      var p = local(e);
      ripples.push({ x: p.x, y: p.y, t: (performance.now() - t0) / 1000, amp: 1.7 });
      if (ripples.length > 7) ripples.shift();
    }, { passive: true });
    host.addEventListener('pointerleave', function () { ptr.on = false; ptr.nx = 0.5; ptr.ny = 0.5; });

    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (en) { visible = en[0].isIntersecting; if (visible) start(); else stop(); }).observe(canvas);
    }
    if ('ResizeObserver' in window) new ResizeObserver(resize).observe(canvas);
    else window.addEventListener('resize', resize);
    document.addEventListener('visibilitychange', function () { if (document.hidden) stop(); else start(); });
    themeListeners.push(readColors);
    readColors(); resize(); start();
  }

  /* ---- 9. "Ask the portfolio" (home header) --------------------------------------
     A scripted demo, not a chatbot: four fixed questions, each answered with text
     that is already on this site, typed and streamed word by word. */
  function initDemo() {
    var demo = $('[data-demo]');
    if (!demo) return;
    var promptEl = $('[data-demo-prompt]', demo), chips = $$('.chip', demo), answers = $$('.ans', demo);
    var countEl = $('[data-demo-count]', demo), toggle = $('[data-demo-toggle]', demo), thread = $('.ask__thread', demo);
    var questions = chips.map(function (c) { return c.textContent; });
    var run = 0, current = 0, auto = true, userPaused = false, inView = true;

    // every word of [data-stream] text becomes a span so it can appear token by token
    $$('[data-stream]', demo).forEach(function (el) {
      var walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT), nodes = [], n;
      while ((n = walker.nextNode())) nodes.push(n);
      nodes.forEach(function (node) {
        var frag = document.createDocumentFragment();
        node.nodeValue.split(/(\s+)/).forEach(function (part) {
          if (!part) return;
          if (/^\s+$/.test(part)) { frag.appendChild(document.createTextNode(' ')); return; }
          var s = document.createElement('span'); s.className = 'w'; s.textContent = part; frag.appendChild(s);
        });
        node.parentNode.replaceChild(frag, node);
      });
    });

    // reserve the height of the tallest answer so the header never jumps
    function reserve() {
      var max = 0;
      thread.style.minHeight = '';
      answers.forEach(function (a) { var was = a.hidden; a.hidden = false; max = Math.max(max, a.offsetHeight); a.hidden = was; });
      thread.style.minHeight = max + 'px';
    }
    reserve();
    window.addEventListener('resize', reserve);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(reserve);
    window.addEventListener('load', reserve);

    function mark(i) {
      current = i;
      chips.forEach(function (c, k) { c.setAttribute('aria-pressed', k === i); });
      if (countEl) countEl.textContent = (i + 1) + ' / ' + questions.length;
    }
    function showOnly(i, hideUnits) {
      answers.forEach(function (a, k) {
        a.hidden = k !== i;
        $$('.w, [data-item]', a).forEach(function (u) { u.classList.toggle('off', !!hideUnits && k === i); });
      });
    }
    function setPaused(p) {
      userPaused = p;
      toggle.setAttribute('aria-pressed', p);
      toggle.setAttribute('aria-label', p ? 'Play demo' : 'Pause demo');
      toggle.textContent = p ? 'Play' : 'Pause';
    }
    // a sleep that only counts time while the demo is visible and not paused
    function wait(ms, id, ignorePause) {
      return new Promise(function (resolve, reject) {
        var left = ms, last = performance.now();
        (function tick(now) {
          if (id !== run) return reject(new Error('cancelled'));
          if (inView && !document.hidden && (ignorePause || !userPaused)) left -= Math.min(now - last, 64);
          last = now;
          if (left <= 0) resolve(); else requestAnimationFrame(tick);
        })(last);
      });
    }
    function stream(i, id) {
      var units = $$('.w, [data-item]', answers[i]), chain = Promise.resolve(), prevItem = false;
      units.forEach(function (u) {
        var item = u.hasAttribute('data-item');
        var delay = item ? (prevItem ? 80 : 200) : 26;
        prevItem = item;
        chain = chain.then(function () { return wait(delay, id, true); }).then(function () { u.classList.remove('off'); });
      });
      return chain;
    }
    function type(text, id) {
      promptEl.textContent = '';
      var chain = wait(260, id), k = 0;
      text.split('').forEach(function (ch) {
        chain = chain.then(function () { return wait(22 + (k++ % 3) * 10, id); }).then(function () { promptEl.textContent += ch; });
      });
      return chain;
    }
    function play(i, typed) {
      var id = ++run;
      mark(i);
      var p = typed ? type(questions[i], id).then(function () { return wait(320, id); }) : (promptEl.textContent = questions[i], Promise.resolve());
      p.then(function () { showOnly(i, true); return stream(i, id); })
        .then(function () { return wait(4200, id); })
        .then(function () { if (auto) play((i + 1) % questions.length, true); })
        .catch(function () { /* cancelled by a newer run */ });
    }

    if (reduce.matches) {
      // final state immediately; the chips just swap answers
      toggle.hidden = true;
      chips.forEach(function (c, i) { c.addEventListener('click', function () { mark(i); promptEl.textContent = questions[i]; showOnly(i, false); }); });
      return;
    }
    chips.forEach(function (c, i) {
      c.addEventListener('click', function () { auto = false; setPaused(true); play(i, false); });
    });
    toggle.addEventListener('click', function () {
      if (userPaused) { setPaused(false); if (!auto) { auto = true; play((current + 1) % questions.length, true); } }
      else setPaused(true);
    });
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (es) { inView = es[0].isIntersecting; }, { threshold: 0.2 }).observe(demo);
    }
    showOnly(0, true);
    promptEl.textContent = '';
    wait(root.classList.contains('first-load') ? 1500 : 700, run, true).then(function () { play(0, true); }, function () {});
  }

  /* ---- Boot ----------------------------------------------------------------------- */
  function boot() {
    window.__editorialReady = true;
    initMenu();
    initTheme();
    initField();
    initDemo();
    initClock();
    initPlayer();
    initForm();
    initScramble();
    initWorkStage();
    initArticle();

    // Split headings once the webfonts are in (or after a short grace period), then start revealing.
    var started = false;
    function start() {
      if (started) return;
      started = true;
      splitAll();
      initReveals();
    }
    var fontsReady = document.fonts && document.fonts.ready;
    if (fontsReady) {
      fontsReady.then(function () { if (started) splitAll(); else start(); });
      setTimeout(start, 700);
    } else {
      start();
    }

    var lastW = window.innerWidth, timer;
    window.addEventListener('resize', function () {
      if (window.innerWidth === lastW) return;
      lastW = window.innerWidth;
      clearTimeout(timer);
      timer = setTimeout(splitAll, 120);
    });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
