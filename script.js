(function () {
  'use strict';

  var html = document.documentElement;
  var toggle = document.getElementById('langToggle');
  var STORAGE_KEY = 'amrhany-lang';

  var meta = {
    ar: {
      title: 'عمرو هاني فوزي — أنظمة ومواقع صغيرة',
      description: 'عمرو هاني فوزي: محاسب مبيعات يبني أنظمة ومواقع صغيرة لأصحاب الأعمال الصغيرة، ودفاتر عمل Excel، ومحتوى عربي.',
      toggle: 'Switch to English',
      nav: 'التنقل',
      close: 'إغلاق'
    },
    en: {
      title: 'Amr Hany Fawzy — small systems and websites',
      description: 'Amr Hany Fawzy: a sales accountant who builds small systems and websites for small businesses, Excel workbooks, and Arabic content.',
      toggle: 'التبديل إلى العربية',
      nav: 'Main navigation',
      close: 'Close'
    }
  };

  function applyLang(lang, remember) {
    var copy = meta[lang] || meta.ar;
    html.lang = lang;
    html.dir = lang === 'ar' ? 'rtl' : 'ltr';

    document.querySelectorAll('[data-ar][data-en]').forEach(function (el) {
      el.textContent = el.getAttribute('data-' + lang);
    });

    document.title = copy.title;
    var desc = document.querySelector('meta[name="description"]');
    if (desc) desc.setAttribute('content', copy.description);

    var nav = document.querySelector('.nav');
    if (nav) nav.setAttribute('aria-label', copy.nav);
    if (toggle) toggle.setAttribute('aria-label', copy.toggle);

    var closeBtn = document.querySelector('.lightbox-close');
    if (closeBtn) closeBtn.setAttribute('aria-label', copy.close);

    if (remember) {
      try { localStorage.setItem(STORAGE_KEY, lang); } catch (e) {}
    }
  }

  var saved = null;
  try { saved = localStorage.getItem(STORAGE_KEY); } catch (e) {}
  var fromUrl = null;
  try {
    var q = new URLSearchParams(window.location.search).get('lang');
    if (q === 'ar' || q === 'en') fromUrl = q;
  } catch (e) {}
  applyLang(fromUrl || (saved === 'en' ? 'en' : 'ar'), false);
  if (fromUrl) {
    try { localStorage.setItem(STORAGE_KEY, fromUrl); } catch (e) {}
  }

  if (toggle) {
    toggle.addEventListener('click', function () {
      applyLang(html.lang === 'ar' ? 'en' : 'ar', true);
    });
  }

  /* header hairline once the page scrolls */
  var header = document.querySelector('.site-header');
  if (header) {
    var onScroll = function () {
      header.classList.toggle('is-stuck', window.scrollY > 8);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  /* light reveal on scroll */
  var items = document.querySelectorAll('.project, .service, .section-head, .contact-panel');
  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!reduced && 'IntersectionObserver' in window) {
    items.forEach(function (el) { el.classList.add('reveal'); });
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    items.forEach(function (el) { io.observe(el); });
  }

  /* gallery lightbox */
  var box = document.getElementById('lightbox');
  var boxImg = box ? box.querySelector('img') : null;
  var boxCap = box ? box.querySelector('.lightbox-caption') : null;
  var lastFocus = null;

  function openBox(src, caption) {
    if (!box) return;
    lastFocus = document.activeElement;
    boxImg.src = src;
    boxImg.alt = caption || '';
    boxCap.textContent = caption || '';
    box.hidden = false;
    document.body.style.overflow = 'hidden';
    var close = box.querySelector('.lightbox-close');
    if (close) close.focus();
  }

  function closeBox() {
    if (!box || box.hidden) return;
    box.hidden = true;
    boxImg.removeAttribute('src');
    document.body.style.overflow = '';
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }

  document.querySelectorAll('.shot-btn').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var lang = html.lang === 'en' ? 'en' : 'ar';
      var caption = btn.getAttribute('data-caption-' + lang) || '';
      openBox(btn.getAttribute('data-full'), caption);
    });
  });

  if (box) {
    box.addEventListener('click', function (event) {
      if (event.target === box || event.target.classList.contains('lightbox-close')) closeBox();
    });
    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') closeBox();
    });
  }
})();
