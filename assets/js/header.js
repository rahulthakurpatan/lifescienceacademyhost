/* Shared single-row sticky header & announcement bar — edit here for every page. */
(() => {
  'use strict';
  const mount = document.getElementById('site-header');
  if (!mount) return;

  const apkUrl = 'https://github.com/rahulthakurpatan/lifescienceacademyhost/releases/download/v4.5.1/Life-Science-Academy-4.5.1.apk';
  const t = document.createElement('template');
  t.innerHTML = `
<div class="announce-bar" role="note" aria-label="Latest release">
  <div class="announce-bar-inner">
    <span><strong>v4.5.1 Live</strong> · Signed Android APK · Explore Unit 1 free without sign-in</span>
    <a href="/download/">Release notes →</a>
  </div>
</div>
<header class="site-nav-shell" id="site-nav-shell">
  <nav class="wrap site-nav-inner" aria-label="Main navigation">
    <a class="nav-brand" href="/">
      <img src="/assets/life-science-academy-logo.webp" alt="" width="40" height="40" decoding="async">
      <span class="nav-brand-text">
        <span class="nav-brand-name">Life Science Academy</span>
        <span class="nav-brand-sub">CSIR NET &amp; All State SETs</span>
      </span>
    </a>
    <div class="nav-links" id="nav-links">
      <a href="/#unit-roadmap">Curriculum</a>
      <a href="/units/">14 Units</a>
      <a href="/#practice-quiz">Mini Quiz</a>
      <a href="/#features">Features</a>
      <a href="/blog/">Blog</a>
      <a href="/#faq">FAQ</a>
    </div>
    <div class="nav-actions">
      <a class="nav-cta" href="${apkUrl}">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <path d="M12 3v12m-5-5 5 5 5-5M4 17v4h16v-4"/>
        </svg>
        <span class="nav-cta-label-full">Download App</span>
        <span class="nav-cta-label-short" hidden>App</span>
      </a>
      <button class="menu-toggle" type="button" aria-expanded="false" aria-controls="nav-links" aria-label="Toggle navigation menu">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true">
          <path d="M4 7h16M4 12h16M4 17h16"/>
        </svg>
      </button>
    </div>
  </nav>
</header>`;

  mount.replaceWith(t.content);

  const shell = document.getElementById('site-nav-shell');
  const nav = document.querySelector('.site-nav-inner');
  const toggle = document.querySelector('.menu-toggle');
  const links = document.querySelector('.nav-links');
  const shortLabel = document.querySelector('.nav-cta-label-short');
  const mq = matchMedia('(max-width: 820px)');

  const syncCtaLabel = () => {
    if (shortLabel) shortLabel.hidden = !mq.matches;
  };
  syncCtaLabel();
  if (mq.addEventListener) mq.addEventListener('change', syncCtaLabel);

  nav.classList.add('is-enhanced');

  function setMenu(open) {
    links.classList.toggle('open', open);
    toggle.setAttribute('aria-expanded', String(open));
    toggle.innerHTML = open
      ? '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg>'
      : '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg>';
  }

  toggle.addEventListener('click', () => setMenu(!links.classList.contains('open')));
  links.addEventListener('click', (e) => {
    if (e.target.closest('a') && links.classList.contains('open')) setMenu(false);
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && links.classList.contains('open')) {
      setMenu(false);
      toggle.focus();
    }
  });

  const onScroll = () => {
    shell.classList.toggle('is-scrolled', window.scrollY > 12);
  };
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  if (location.pathname.startsWith('/blog/')) {
    const el = links.querySelector('a[href="/blog/"]');
    if (el) el.setAttribute('aria-current', 'page');
  }
  if (location.pathname.startsWith('/units/')) {
    const el = links.querySelector('a[href="/units/"]');
    if (el) el.setAttribute('aria-current', 'page');
  }
})();