/* Shared editorial footer — edit here for every page. */
(() => {
  'use strict';
  const mount = document.getElementById('site-footer');
  if (!mount) return;

  const year = new Date().getFullYear();
  const t = document.createElement('template');
  t.innerHTML = `
<footer class="site-footer">
  <div class="wrap">
    <div class="footer-grid">
      <div>
        <a class="footer-brand" href="/">
          <img src="/assets/life-science-academy-logo.webp" alt="" width="42" height="42" loading="lazy" decoding="async">
          <div>
            <strong>Life Science Academy</strong>
            <span>Learn · Understand · Master</span>
          </div>
        </a>
        <p class="footer-desc">Structured Android study companion for CSIR NET Life Sciences, Biotechnology, and All State SET examinations. Start with Unit 1 free.</p>
        <a class="footer-wa" href="https://wa.me/917999145352" target="_blank" rel="noopener noreferrer">
          <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="M21 11.5a8.5 8.5 0 0 1-12.7 7.4L3 20l1.2-4.6a8.5 8.5 0 1 1 16.8-3.9Z"/>
          </svg>
          WhatsApp Support · +91 79991 45352
        </a>
      </div>
      <div class="footer-col">
        <h3>Explore</h3>
        <ul>
          <li><a href="/">Home</a></li>
          <li><a href="/units/">14-Unit Curriculum</a></li>
          <li><a href="/#practice-quiz">Mini Practice Quiz</a></li>
          <li><a href="/download/">Download Android App</a></li>
          <li><a href="/blog/">Study Guides &amp; Blog</a></li>
        </ul>
      </div>
      <div class="footer-col">
        <h3>Academy</h3>
        <ul>
          <li><a href="/about/">About the Academy</a></li>
          <li><a href="/editorial-policy/">Editorial Policy</a></li>
          <li><a href="/contact/">Contact Support</a></li>
          <li><a href="/privacy-policy.html">Privacy Policy</a></li>
        </ul>
      </div>
    </div>
    <div class="footer-bottom">
      <p>© ${year} Life Science Academy · Independent educational platform.</p>
      <p>Not affiliated with CSIR, NTA, or any State SET authority.</p>
    </div>
  </div>
</footer>`;

  mount.replaceWith(t.content);
})();
