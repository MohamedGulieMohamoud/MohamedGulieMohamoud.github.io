/* =========================================================================
   LIGHT SWITCH (night | morning) — shared by every page.
   Night is the default: the light is off (only the spotlight on the photo).
   Clicking the switch turns the light on: a sunrise sweeps down and the page
   changes to the morning colours. Clicking again turns it off (night).
   The choice is saved for all pages. The <head> of each page applies a saved
   "morning" before the first paint, so the page never flashes dark.
   Load after i18n/i18n.js (the button's label uses t()).
   ========================================================================= */
(function () {
  var KEY = 'portfolio-theme';
  var COLORS = { dark: '#1E1E1C', light: '#F4EFE6' };   // browser bar colour on phones
  var root = document.documentElement;
  var buttons = document.querySelectorAll('.theme-switch');
  var meta = document.querySelector('meta[name="theme-color"]');
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var animTimer = null;

  function isLight() { return root.getAttribute('data-theme') === 'light'; }

  // Label says what a click will do. The data-i18n-* keys let EN | SO update it too.
  function updateLabel() {
    var key = isLight() ? 'themeToNight' : 'themeToMorning';
    buttons.forEach(function (b) {
      b.setAttribute('data-i18n-aria', key);
      b.setAttribute('data-i18n-title', key);
      var text = window.t ? window.t(key) : '';
      if (text) { b.setAttribute('aria-label', text); b.title = text; }
    });
  }

  function apply(mode) {
    if (mode === 'light') root.setAttribute('data-theme', 'light');
    else root.removeAttribute('data-theme');
    if (meta) meta.setAttribute('content', COLORS[mode]);
    updateLabel();
  }

  // Sunrise (to morning) or dusk (to night): a soft glow that sweeps over the page once
  function playSky(mode) {
    var fx = document.createElement('div');
    fx.className = 'sky-fx ' + (mode === 'light' ? 'sunrise' : 'dusk');
    fx.setAttribute('aria-hidden', 'true');
    document.body.appendChild(fx);
    setTimeout(function () { fx.remove(); }, 1400);
  }

  function toggle() {
    var mode = isLight() ? 'dark' : 'light';
    // The home page intro has finished by now: drop its animations so they never restart
    if (root.classList.contains('intro-on')) {
      root.classList.remove('intro-on');
      root.classList.add('intro-done');
    }
    if (!reduceMotion) {
      clearTimeout(animTimer);
      root.classList.add('theme-anim');                 // colours fade instead of jumping
      root.classList.remove('lamp-on', 'lamp-off');
      void root.offsetWidth;                            // lets the lamp animation play again
      root.classList.add(mode === 'light' ? 'lamp-off' : 'lamp-on');
      playSky(mode);
      animTimer = setTimeout(function () { root.classList.remove('theme-anim'); }, 1000);
    }
    apply(mode);
    try { localStorage.setItem(KEY, mode); } catch (e) {}
  }

  buttons.forEach(function (b) { b.addEventListener('click', toggle); });
  apply(isLight() ? 'light' : 'dark');
})();
