/* Life Science Academy — Homepage Interactions */
(() => {
  'use strict';

  /* ---------- 1. Unit Explorer: Category Filter, Search & Expand ---------- */
  const unitGrid = document.getElementById('unit-grid');
  const filterButtons = [...document.querySelectorAll('.filter-pill')];
  const searchInput = document.getElementById('unit-search');
  const toggleBtn = document.getElementById('toggle-all-units');
  const emptyState = document.getElementById('unit-empty');

  if (unitGrid) {
    const cards = [...unitGrid.querySelectorAll('.unit-card')];
    const INITIAL_COUNT = 6;
    let activeFilter = 'all';
    let expanded = false;

    function renderUnits() {
      const q = (searchInput ? searchInput.value : '').trim().toLowerCase();
      const isFiltering = activeFilter !== 'all' || q.length > 0;
      let matched = 0;

      cards.forEach((card) => {
        const cat = card.dataset.category || '';
        const text = card.textContent.toLowerCase();
        const catOk = activeFilter === 'all' || cat === activeFilter;
        const searchOk = !q || text.includes(q);
        const match = catOk && searchOk;

        if (!match) {
          card.classList.add('is-hidden');
          return;
        }
        matched++;
        const show = isFiltering || expanded || matched <= INITIAL_COUNT;
        card.classList.toggle('is-hidden', !show);
      });

      if (emptyState) emptyState.hidden = matched > 0;

      if (toggleBtn) {
        if (isFiltering || matched <= INITIAL_COUNT) {
          toggleBtn.hidden = true;
        } else {
          toggleBtn.hidden = false;
          toggleBtn.textContent = expanded
            ? 'Show fewer units'
            : `Show all ${matched} units`;
          toggleBtn.setAttribute('aria-expanded', String(expanded));
        }
      }
    }

    filterButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        activeFilter = btn.dataset.filter || 'all';
        filterButtons.forEach((b) => {
          const on = b === btn;
          b.classList.toggle('is-active', on);
          b.setAttribute('aria-pressed', String(on));
        });
        renderUnits();
      });
    });

    if (searchInput) {
      searchInput.addEventListener('input', renderUnits);
    }

    if (toggleBtn) {
      toggleBtn.addEventListener('click', () => {
        expanded = !expanded;
        renderUnits();
      });
    }

    renderUnits();
  }

  /* ---------- 2. Interactive CSIR NET Mini Quiz ---------- */
  const quizRoot = document.getElementById('quiz-widget');
  if (quizRoot) {
    const apkUrl = 'https://github.com/rahulthakurpatan/lifescienceacademyhost/releases/download/v4.5.1/Life-Science-Academy-4.5.1.apk';
    const questions = [
      {
        unit: 'Unit 01 · Molecules',
        q: 'In classical competitive enzyme inhibition, how do the apparent Km and Vmax change when inhibitor concentration increases?',
        options: [
          'Km decreases, Vmax remains unchanged',
          'Km increases, Vmax remains unchanged',
          'Km remains unchanged, Vmax decreases',
          'Both Km and Vmax decrease proportionally'
        ],
        answer: 1,
        explanation: 'A competitive inhibitor competes with the substrate at the active site, so more substrate is needed to reach half-maximal velocity (apparent Km increases), while saturating substrate can still reach the original Vmax.'
      },
      {
        unit: 'Unit 03 · Fundamental Processes',
        q: 'During E. coli DNA replication, which enzyme synthesizes the short RNA primers required for Okazaki fragment initiation on the lagging strand?',
        options: [
          'DNA polymerase I',
          'DNA gyrase (Topoisomerase II)',
          'Primase (DnaG)',
          'DNA ligase'
        ],
        answer: 2,
        explanation: 'DnaG primase is an RNA polymerase that lays down short ~10–12 nt RNA primers with a free 3′-OH group so DNA polymerase III can extend each Okazaki fragment.'
      },
      {
        unit: 'Unit 06 · Plant Physiology',
        q: 'In C4 plants, which enzyme carries out the initial atmospheric CO2 fixation inside mesophyll cells?',
        options: [
          'RuBisCO',
          'PEP carboxylase',
          'Pyruvate phosphate dikinase',
          'NADP-malic enzyme'
        ],
        answer: 1,
        explanation: 'PEP carboxylase fixes HCO3− onto phosphoenolpyruvate (PEP) to form oxaloacetate in mesophyll cells. It lacks oxygenase activity, suppressing photorespiration.'
      }
    ];

    let idx = 0;
    let score = 0;
    let answered = false;

    function renderQuestion() {
      const item = questions[idx];
      answered = false;
      const pct = ((idx + 1) / questions.length) * 100;
      const letters = ['A', 'B', 'C', 'D'];

      quizRoot.innerHTML = `
        <div class="quiz-top">
          <span>Question ${idx + 1} of ${questions.length}</span>
          <span class="quiz-tag">${item.unit}</span>
        </div>
        <div class="quiz-progress" aria-hidden="true">
          <div class="quiz-progress-bar" style="width:${pct}%"></div>
        </div>
        <p class="quiz-question">${item.q}</p>
        <div class="quiz-options" role="group" aria-label="Answer options">
          ${item.options
            .map(
              (opt, i) => `
            <button class="quiz-option" type="button" data-index="${i}">
              <span class="quiz-letter">${letters[i]}</span>
              <span>${opt}</span>
            </button>`
            )
            .join('')}
        </div>
        <div id="quiz-feedback-slot"></div>
        <div class="quiz-actions" id="quiz-actions-slot"></div>
      `;

      const optionBtns = [...quizRoot.querySelectorAll('.quiz-option')];
      optionBtns.forEach((btn) => {
        btn.addEventListener('click', () => handleAnswer(Number(btn.dataset.index), optionBtns));
      });
    }

    function handleAnswer(chosen, optionBtns) {
      if (answered) return;
      answered = true;
      const item = questions[idx];
      const isCorrect = chosen === item.answer;
      if (isCorrect) score++;

      optionBtns.forEach((btn, i) => {
        btn.disabled = true;
        if (i === item.answer) btn.classList.add('is-correct');
        else if (i === chosen && !isCorrect) btn.classList.add('is-wrong');
      });

      const fb = document.getElementById('quiz-feedback-slot');
      fb.innerHTML = `
        <div class="quiz-feedback" role="status">
          <strong>${isCorrect ? 'Correct!' : 'Not quite — here is why:'}</strong>
          ${item.explanation}
        </div>
      `;

      const actions = document.getElementById('quiz-actions-slot');
      const isLast = idx === questions.length - 1;
      actions.innerHTML = `
        <span style="font-size:13px;color:var(--muted);font-weight:600">Score: ${score}/${questions.length}</span>
        <button class="btn-primary btn-dark" type="button" id="quiz-next-btn">
          ${isLast ? 'See final score' : 'Next question →'}
        </button>
      `;

      document.getElementById('quiz-next-btn').addEventListener('click', () => {
        if (isLast) renderSummary();
        else {
          idx++;
          renderQuestion();
        }
      });
    }

    function renderSummary() {
      const msg =
        score === questions.length
          ? 'Sharp fundamentals! Try deeper Part B & C sets inside the app.'
          : score >= 2
            ? 'Solid start. Explore Unit 1 free notes and diagrams to lock in the concepts.'
            : 'Great warm-up! Build strong foundations with Unit 1 structured notes for free.';

      quizRoot.innerHTML = `
        <div class="quiz-summary">
          <div class="quiz-score-num">${score}/${questions.length}</div>
          <h3>${score === questions.length ? 'Perfect score!' : 'Quiz complete'}</h3>
          <p>${msg}</p>
          <div class="quiz-summary-btns">
            <a class="btn-primary" href="${apkUrl}">Practice more in the App</a>
            <button class="btn-secondary" type="button" id="quiz-retry-btn">Try again</button>
          </div>
        </div>
      `;

      document.getElementById('quiz-retry-btn').addEventListener('click', () => {
        idx = 0;
        score = 0;
        renderQuestion();
      });
    }

    renderQuestion();
  }

  /* ---------- 3. Copy SHA-256 Checksum ---------- */
  const copyBtn = document.getElementById('copy-hash-btn');
  const hashEl = document.getElementById('apk-hash-text');
  if (copyBtn && hashEl) {
    copyBtn.addEventListener('click', async () => {
      const text = hashEl.textContent.trim();
      try {
        await navigator.clipboard.writeText(text);
        copyBtn.textContent = 'Copied!';
        copyBtn.classList.add('is-copied');
        setTimeout(() => {
          copyBtn.textContent = 'Copy';
          copyBtn.classList.remove('is-copied');
        }, 1800);
      } catch {
        const range = document.createRange();
        range.selectNodeContents(hashEl);
        const sel = window.getSelection();
        sel.removeAllRanges();
        sel.addRange(range);
      }
    });
  }

  /* ---------- 4. Responsive Banner Manifest Swapper ---------- */
  const root = 'assets/redesign/';
  const wide = matchMedia('(min-width: 900px)');
  let manifest = {};
  const figures = [...document.querySelectorAll('figure[data-banner]')];

  const redesignFiles = new Set([
    'benefits-desktop.webp',
    'benefits-mobile.webp',
    'hero-mobile.webp',
    'study-mobile.webp',
    'syllabus-desktop.webp'
  ]);

  function applyBanner(fig) {
    const entry = manifest[fig.dataset.banner];
    if (!entry) return;
    const file = wide.matches ? entry.desktop : entry.mobile;
    if (typeof file !== 'string' || !/^[a-z0-9-]+\.webp$/.test(file)) return;
    const img = fig.querySelector('img');
    const link = fig.querySelector('a');
    const url = (redesignFiles.has(file) ? root : 'assets/') + file;
    if (!img || img.getAttribute('src') === url) return;
    const probe = new Image();
    probe.onload = () => {
      if ((wide.matches ? entry.desktop : entry.mobile) !== file) return;
      img.width = probe.naturalWidth;
      img.height = probe.naturalHeight;
      img.src = url;
      if (link) link.href = url;
    };
    probe.src = url;
  }

  if (figures.length) {
    fetch(root + 'manifest.json')
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (!data || typeof data !== 'object') return;
        manifest = data;
        if ('IntersectionObserver' in window) {
          const obs = new IntersectionObserver(
            (entries) => {
              for (const e of entries) {
                if (e.isIntersecting) {
                  applyBanner(e.target);
                  obs.unobserve(e.target);
                }
              }
            },
            { rootMargin: '250px' }
          );
          figures.forEach((f) => obs.observe(f));
        } else {
          figures.forEach(applyBanner);
        }
      })
      .catch(() => {});

    if (wide.addEventListener) {
      wide.addEventListener('change', () => figures.forEach(applyBanner));
    }
  }

  /* ---------- 5. Subtle Scroll Reveal ---------- */
  const reveals = [...document.querySelectorAll('.reveal')];
  if (reveals.length && 'IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const ro = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.classList.add('is-visible');
            ro.unobserve(e.target);
          }
        }
      },
      { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
    );
    reveals.forEach((el) => ro.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add('is-visible'));
  }

  /* ---------- 6. Sticky Mobile Bottom Download CTA ---------- */
  const stickyBar = document.getElementById('mobile-sticky-cta');
  const heroSection = document.querySelector('.hero');
  if (stickyBar && heroSection && 'IntersectionObserver' in window) {
    const so = new IntersectionObserver(
      ([entry]) => {
        stickyBar.classList.toggle('is-visible', !entry.isIntersecting);
      },
      { threshold: 0 }
    );
    so.observe(heroSection);
  }
})();
