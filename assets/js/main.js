/* Oscar Font — portfolio. Small, dependency-free behaviours. */

/* ---- Mobile / tablet menu ---- */
(function () {
  var nav = document.querySelector('.nav');
  var toggle = nav && nav.querySelector('.nav__toggle');
  if (!toggle) return;

  function setOpen(open) {
    nav.classList.toggle('is-open', open);
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  }
  toggle.addEventListener('click', function () {
    setOpen(!nav.classList.contains('is-open'));
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') setOpen(false);
  });
  window.addEventListener('resize', function () {
    if (window.innerWidth >= 1200) setOpen(false);
  });
})();

/* ---- Audio player (About page) ---- */
(function () {
  document.querySelectorAll('.player').forEach(function (player) {
    var audio = player.querySelector('audio');
    var toggle = player.querySelector('.player__toggle');
    var seek = player.querySelector('.player__seek');
    var current = player.querySelector('[data-current]');
    var total = player.querySelector('[data-total]');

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
})();

/* ---- Contact form ----
   The form posts to the URL in its `action` attribute (a form-to-email service).
   See README.md → "Contact form" for how to connect it. */
(function () {
  var form = document.querySelector('.contact-form');
  if (!form) return;
  var button = form.querySelector('.contact-form__submit');
  var status = form.querySelector('.contact-form__status');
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
})();
