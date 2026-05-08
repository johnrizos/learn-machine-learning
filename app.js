// App: navigation, lesson rendering, progress tracking, quizzes.

const STORAGE_KEY = 'ml_academy_progress';

const state = {
  current: 0,
  done: new Set()
};

function loadProgress() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const data = JSON.parse(raw);
      state.current = data.current || 0;
      state.done = new Set(data.done || []);
    }
  } catch (e) { /* ignore */ }
}

function saveProgress() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({
      current: state.current,
      done: [...state.done]
    }));
  } catch (e) { /* ignore */ }
}

function renderNav() {
  const nav = document.getElementById('nav');
  nav.innerHTML = '';
  LESSONS.forEach((lesson, i) => {
    const item = document.createElement('div');
    item.className = 'nav-item' + (i === state.current ? ' active' : '') + (state.done.has(i) ? ' done' : '');
    item.innerHTML = `
      <span class="num">${state.done.has(i) ? '✓' : i + 1}</span>
      <span>${lesson.title}</span>
    `;
    item.addEventListener('click', () => goTo(i));
    nav.appendChild(item);
  });
}

function renderProgress() {
  const total = LESSONS.length;
  const done = state.done.size;
  const pct = Math.round((done / total) * 100);
  document.getElementById('progress-text').textContent = pct + '%';
  document.getElementById('progress-fill').style.width = pct + '%';
}

function renderLesson() {
  const lesson = LESSONS[state.current];
  const container = document.getElementById('lesson');
  container.innerHTML = `
    <h1>${lesson.title}</h1>
    <p class="subtitle">${lesson.subtitle}</p>
    ${lesson.content}
  `;

  // Wire up quizzes
  container.querySelectorAll('[data-quiz]').forEach(quizDiv => {
    const data = JSON.parse(quizDiv.getAttribute('data-quiz'));
    quizDiv.classList.add('quiz');
    quizDiv.innerHTML = `
      <div class="quiz-q">❓ ${data.q}</div>
      <div class="quiz-options">
        ${data.options.map((opt, i) => `<div class="quiz-opt" data-i="${i}">${opt}</div>`).join('')}
      </div>
      <div class="quiz-feedback"></div>
    `;
    const feedback = quizDiv.querySelector('.quiz-feedback');
    quizDiv.querySelectorAll('.quiz-opt').forEach(opt => {
      opt.addEventListener('click', () => {
        if (quizDiv.dataset.answered) return;
        quizDiv.dataset.answered = '1';
        const chosen = +opt.dataset.i;
        const correctOpt = quizDiv.querySelector(`.quiz-opt[data-i="${data.answer}"]`);
        if (chosen === data.answer) {
          opt.classList.add('correct');
          feedback.innerHTML = `<span style="color:var(--green)">✓ Σωστό!</span> ${data.explain}`;
        } else {
          opt.classList.add('wrong');
          correctOpt.classList.add('correct');
          feedback.innerHTML = `<span style="color:var(--red)">✗ Λάθος.</span> ${data.explain}`;
        }
      });
    });
  });

  // Mount lesson-specific interactivity
  if (typeof lesson.onMount === 'function') {
    try { lesson.onMount(); } catch (e) { console.error(e); }
  }

  // Update buttons
  document.getElementById('prev-btn').disabled = state.current === 0;
  document.getElementById('next-btn').disabled = state.current === LESSONS.length - 1;
  updateMarkBtn();

  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function updateMarkBtn() {
  const btn = document.getElementById('mark-btn');
  if (!btn) return;
  if (state.done.has(state.current)) {
    btn.textContent = '✓ Ολοκληρωμένο';
    btn.classList.add('completed');
  } else {
    btn.textContent = '○ Επισήμανση ως ολοκληρωμένο';
    btn.classList.remove('completed');
  }
}

function toggleMark() {
  if (state.done.has(state.current)) {
    state.done.delete(state.current);
  } else {
    state.done.add(state.current);
  }
  saveProgress();
  renderNav();
  renderProgress();
  updateMarkBtn();
}

function resetProgress() {
  if (!confirm('Είσαι σίγουρος; Θα χαθεί η πρόοδός σου σε όλα τα μαθήματα.')) return;
  state.done = new Set();
  state.current = 0;
  saveProgress();
  renderNav();
  renderProgress();
  renderLesson();
}

function isMobile() { return window.innerWidth <= 900; }

function toggleSidebar() {
  if (isMobile()) {
    document.body.classList.toggle('sidebar-open');
  } else {
    document.body.classList.toggle('sidebar-collapsed');
    try {
      localStorage.setItem('ml_sidebar_collapsed',
        document.body.classList.contains('sidebar-collapsed') ? '1' : '0');
    } catch (e) { /* ignore */ }
  }
}

function initSidebar() {
  if (!isMobile()) {
    try {
      if (localStorage.getItem('ml_sidebar_collapsed') === '1') {
        document.body.classList.add('sidebar-collapsed');
      }
    } catch (e) { /* ignore */ }
  }
}

function goTo(i) {
  if (i < 0 || i >= LESSONS.length) return;
  state.current = i;
  saveProgress();
  renderNav();
  renderProgress();
  renderLesson();
  if (isMobile()) document.body.classList.remove('sidebar-open');
}

document.getElementById('prev-btn').addEventListener('click', () => goTo(state.current - 1));
document.getElementById('next-btn').addEventListener('click', () => goTo(state.current + 1));
document.getElementById('mark-btn').addEventListener('click', toggleMark);
document.getElementById('reset-btn').addEventListener('click', resetProgress);
document.getElementById('sidebar-toggle').addEventListener('click', toggleSidebar);
document.getElementById('sidebar-close').addEventListener('click', toggleSidebar);
document.getElementById('sidebar-overlay').addEventListener('click', () => {
  document.body.classList.remove('sidebar-open');
});

window.addEventListener('resize', () => {
  if (isMobile()) {
    document.body.classList.remove('sidebar-collapsed');
  } else {
    document.body.classList.remove('sidebar-open');
  }
});

// Boot
loadProgress();
initSidebar();
renderNav();
renderProgress();
renderLesson();
