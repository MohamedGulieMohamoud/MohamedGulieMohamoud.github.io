/* =========================================================================
   LANGUAGE SWITCH (EN | SO) — shared by every page.
   Load after i18n/en.js and i18n/so.js, at the end of <body>.
   - data-i18n="key"             plain text (textContent)
   - data-i18n-html="key"        text with HTML such as <strong>, <br/>, links, code
   - data-i18n-placeholder="key" input / textarea placeholder
   - data-i18n-alt="key"         image alt text
   - data-i18n-aria="key"        aria-label
   - data-i18n-title="key"       title attribute
   - data-i18n-content="key"     <meta> content (page description)
   translate="no" marks names that are the same in every language (Excel, SQL, your name...).
   An empty Somali value shows the English text. The choice is saved for all pages.
   ========================================================================= */
(function () {
  var DICTS = { en: window.I18N_EN || {}, so: window.I18N_SO || {} };
  var LANG_KEY = 'portfolio-lang';
  var current = 'en';

  // Text for a key in the current language; falls back to English, then to ''
  function t(key) {
    var v = DICTS[current][key];
    if (v) return v;
    v = DICTS.en[key];
    return v != null ? v : '';
  }

  var SETTERS = {
    'data-i18n':             function (el, v) { el.textContent = v; },
    'data-i18n-html':        function (el, v) { el.innerHTML = v; },
    'data-i18n-placeholder': function (el, v) { el.placeholder = v; },
    'data-i18n-alt':         function (el, v) { el.alt = v; },
    'data-i18n-aria':        function (el, v) { el.setAttribute('aria-label', v); },
    'data-i18n-title':       function (el, v) { el.title = v; },
    'data-i18n-content':     function (el, v) { el.setAttribute('content', v); }
  };

  function applyLanguage(lang) {
    if (!DICTS[lang]) lang = 'en';
    current = lang;
    document.documentElement.lang = lang;
    Object.keys(SETTERS).forEach(function (attr) {
      document.querySelectorAll('[' + attr + ']').forEach(function (el) {
        var v = t(el.getAttribute(attr));
        if (v !== '') SETTERS[attr](el, v); // unknown key: keep the text written in the HTML
      });
    });
    document.querySelectorAll('.lang-switch button').forEach(function (b) {
      b.setAttribute('aria-pressed', String(b.dataset.lang === lang));
    });
    try { localStorage.setItem(LANG_KEY, lang); } catch (e) {}
  }

  window.t = t;
  window.applyLanguage = applyLanguage;

  document.querySelectorAll('.lang-switch button').forEach(function (b) {
    b.addEventListener('click', function () { applyLanguage(b.dataset.lang); });
  });

  var saved = 'en';
  try { saved = localStorage.getItem(LANG_KEY) || 'en'; } catch (e) {}
  applyLanguage(saved);
})();
