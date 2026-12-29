// ============================================================================
// ScalpelIQ — General Surgery ABSITE Prep PWA Application Controller
// ============================================================================

import { DOMAINS, DOMAIN_MAP } from './domains.js';
import { QUESTIONS_PART_1 } from './questions-part1.js';
import { QUESTIONS_PART_2 } from './questions-part2.js';
import { QUESTIONS_ANATOMY_RADIOLOGY } from './questions-anatomy-radiology.js';
import { FLASHCARDS } from './flashcards.js';
import { getVisualPlate, renderVisualCardHTML } from './visuals.js';
import {
  loadState,
  saveState,
  createDefaultState,
  getCardRecord,
  previewGrades,
  recordReview,
  enrollMissedIntoSRS,
  toggleBookmark,
  isItemDue,
  isLeech,
  buildDailyDueQueue,
  get14DayForecast,
  computeStats,
  formatInterval,
  exportProgressJSON,
  importProgressJSON
} from './sm2.js';
import {
  PWA_PUBLIC_URL,
  isIOSDevice,
  isStandalonePWA,
  getNotificationCapability,
  requestNotificationPermission,
  triggerStudyNotification,
  syncAppBadge,
  startReminderWatcher,
  downloadStudyCalendarICS
} from './reminders.js';
import { renderToolsView } from './tools.js';

const LETTERS = ['A', 'B', 'C', 'D', 'E'];
const DAY_SHORT = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];

// Normalize unified study items (Questions + Flashcards)
const QUESTIONS = [
  ...QUESTIONS_PART_1,
  ...QUESTIONS_PART_2,
  ...QUESTIONS_ANATOMY_RADIOLOGY
].map((q) => ({
  ...q,
  kind: 'question'
}));

const VISUAL_QUESTIONS = QUESTIONS.filter((q) => Boolean(q.visualId));

const CARDS = FLASHCARDS.map((c) => ({
  ...c,
  kind: 'flashcard'
}));

const ALL_ITEMS = [...QUESTIONS, ...CARDS];
const ITEM_MAP = Object.fromEntries(ALL_ITEMS.map((it) => [it.id, it]));

// Application Runtime State
let state = loadState();
let currentTab = 'home';

// Quiz Builder & Active Session State
let quizBuilder = {
  mode: 'tutor', // 'tutor' | 'timed'
  domains: DOMAINS.map((d) => d.id),
  level: 'All',
  status: 'all', // 'all' | 'unseen' | 'due' | 'bookmarked'
  visualFilter: 'all', // 'all' | 'visual' | 'anatomy' | 'radiology'
  count: 10
};

let activeQuiz = null; // { mode, questions, index, answers, struck, flagged, sm2Rated, showNav, startedAt, timeLeftSec, timerId, finished, reviewIndex, visualLabels }

// Spaced Review & Flashcard Studio State
let cardsSubtab = 'due'; // 'due' | 'or' | 'browse'
let reviewSession = null; // { queue, index, revealed, selectedChoice, struck, ratedCount, againCount, label, showVisualLabels }
let orFilterDomain = 'all';
let orDueOnly = false;
let browseQuery = '';
let browseFilter = 'all'; // 'all' | 'visual' | 'anatomy' | 'radiology' | 'due' | 'new' | 'learning' | 'mastered' | 'leech' | 'bookmarked'

// Lightbox State
let lightboxState = { plateId: null, showLabels: false, canToggleLabels: false, onSyncLabels: null };

// Surgical Tools State
let toolState = {
  burnType: 'adult',
  burnWeight: 80,
  burnTbsa: 35,
  burnHours: 1,
  burnGiven: 1000,
  cp: { bili: 1, alb: 1, inr: 1, ascites: 1, enceph: 1 },
  tegId: 'r-high',
  refTab: 'melanoma'
};

// DOM References
const viewContainer = document.getElementById('view-container');
const topBarTitle = document.getElementById('top-bar-title');
const installModal = document.getElementById('install-modal');
const visualLightbox = document.getElementById('visual-lightbox');
const toastStack = document.getElementById('toast-stack');
const reminderBanner = document.getElementById('reminder-banner');

// ============================================================================
// Utilities
// ============================================================================

function esc(str = '') {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function showToast(msg) {
  const el = document.createElement('div');
  el.className = 'toast';
  el.textContent = msg;
  toastStack.appendChild(el);
  setTimeout(() => {
    el.style.opacity = '0';
    el.style.transition = 'opacity 0.25s';
    setTimeout(() => el.remove(), 260);
  }, 3000);
}

function formatClock(sec) {
  const s = Math.max(0, Math.floor(sec));
  const m = Math.floor(s / 60);
  const r = s % 60;
  return `${String(m).padStart(2, '0')}:${String(r).padStart(2, '0')}`;
}

function estimatePercentile(pct) {
  if (pct >= 88) return '90th–99th %ile (Chief-ready)';
  if (pct >= 78) return '75th–89th %ile (Strong pass)';
  if (pct >= 68) return '50th–74th %ile (On target)';
  if (pct >= 55) return '30th–49th %ile (Reinforce gaps)';
  return '<30th %ile (Prioritize SRS drills)';
}

function applyTheme(theme) {
  state.theme = theme;
  document.documentElement.setAttribute('data-theme', theme);
  const meta = document.getElementById('meta-theme-color');
  if (meta) {
    meta.setAttribute('content', theme === 'dark' ? '#11171F' : '#F7F8F6');
  }
  saveState(state);
}

function updateGlobalChrome() {
  const stats = computeStats(state, QUESTIONS, CARDS);
  const dueBadgeCount = stats.dueCount;

  // Update side rail & mobile due badges
  const railBadge = document.getElementById('rail-due-badge');
  const mobBadge = document.getElementById('mob-due-badge');
  if (railBadge) {
    railBadge.hidden = dueBadgeCount === 0;
    railBadge.textContent = dueBadgeCount > 99 ? '99+' : String(dueBadgeCount);
  }
  if (mobBadge) {
    mobBadge.hidden = dueBadgeCount === 0;
    mobBadge.textContent = dueBadgeCount > 99 ? '99+' : String(dueBadgeCount);
  }

  // Update exam countdown in rail
  const railDays = document.getElementById('rail-days-left');
  if (railDays) {
    railDays.textContent = `${stats.daysLeft} days`;
  }

  // Update active tab styling
  document.querySelectorAll('[data-tab]').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.tab === currentTab);
  });

  const titles = {
    home: 'ScalpelIQ',
    quiz: 'QBank & Quiz',
    cards: 'Spaced Review',
    tools: 'Tools & Pearls',
    plan: 'Reminders'
  };
  if (topBarTitle) topBarTitle.textContent = titles[currentTab] || 'ScalpelIQ';

  // Hide iPhone install pill when already running as standalone PWA
  const topInstall = document.getElementById('btn-install-top');
  if (topInstall) {
    topInstall.hidden = isStandalonePWA();
  }

  // Sync iOS / OS Home Screen App Badge
  syncAppBadge(state, dueBadgeCount);
}

function navigate(tab, opts = {}) {
  // Pause timer if navigating away from an active quiz (preserved so user can resume)
  if (currentTab === 'quiz' && tab !== 'quiz' && activeQuiz?.timerId) {
    clearInterval(activeQuiz.timerId);
    activeQuiz.timerId = null;
  }

  currentTab = tab;

  if (tab === 'cards' && opts.subtab) {
    cardsSubtab = opts.subtab;
  }
  if (tab === 'cards' && opts.startDue) {
    cardsSubtab = 'due';
    startDueReviewSession(opts.includeNew !== false);
  }
  if (tab === 'cards' && opts.startLeeches) {
    cardsSubtab = 'due';
    startLeechDrillSession();
  }
  if (tab === 'cards' && opts.startItem) {
    cardsSubtab = 'due';
    reviewSession = {
      queue: [opts.startItem],
      index: 0,
      revealed: false,
      selectedChoice: null,
      struck: new Set(),
      ratedCount: 0,
      againCount: 0,
      showVisualLabels: true,
      label: 'Targeted Item Review'
    };
  }
  if (tab === 'quiz' && opts.quickTimed) {
    launchQuiz({
      mode: 'timed',
      domains: DOMAINS.map((d) => d.id),
      level: state.settings.pgyLevel || 'All',
      status: 'all',
      visualFilter: 'all',
      count: opts.quickTimed
    });
  }
  if (tab === 'quiz' && opts.visualOnly) {
    launchQuiz({
      mode: 'tutor',
      domains: DOMAINS.map((d) => d.id),
      level: 'All',
      status: 'all',
      visualFilter: opts.visualOnly === true ? 'visual' : opts.visualOnly,
      count: 10
    });
  }
  if (tab === 'quiz' && opts.domainId) {
    quizBuilder.domains = [opts.domainId];
    quizBuilder.status = 'all';
    quizBuilder.visualFilter = 'all';
    activeQuiz = null;
  }

  // Resume timer if returning to an active unfinished quiz
  if (tab === 'quiz' && activeQuiz && !activeQuiz.finished && !activeQuiz.timerId) {
    startQuizTimer();
  }

  updateGlobalChrome();
  renderCurrentView();
  window.scrollTo({ top: 0, behavior: 'instant' });
}

function renderCurrentView() {
  switch (currentTab) {
    case 'home':
      renderHomeView();
      break;
    case 'quiz':
      renderQuizView();
      break;
    case 'cards':
      renderCardsView();
      break;
    case 'tools':
      renderToolsView(viewContainer, toolState, (patch) => {
        toolState = { ...toolState, ...patch };
        renderCurrentView();
      });
      break;
    case 'plan':
      renderPlanView();
      break;
    default:
      renderHomeView();
  }
}

// ============================================================================
// VIEW 1: TODAY / HOME
// ============================================================================

function renderHomeView() {
  const stats = computeStats(state, QUESTIONS, CARDS);
  const dailyGoal = state.settings.dailyGoal || 20;
  const pctGoal = Math.min(100, Math.round((stats.todayReviews / dailyGoal) * 100));
  const ringRadius = 46;
  const circumference = 2 * Math.PI * ringRadius;
  const dashOffset = circumference * (1 - pctGoal / 100);

  const dailyQueue = buildDailyDueQueue(state, ALL_ITEMS, true);
  const forecast = get14DayForecast(state, ALL_ITEMS);
  const maxForecast = Math.max(4, ...forecast.map((f) => f.count));

  const heroTitle =
    stats.dueCount > 0
      ? `${stats.dueCount} spaced-repetition item${stats.dueCount === 1 ? '' : 's'} ready for review`
      : stats.seenCount === 0
        ? 'Start your ABSITE spaced-repetition sprint'
        : 'All due reviews cleared for now';

  const heroCopy =
    stats.dueCount > 0
      ? `Interleaved clinical vignettes and rapid-fire OR cards scheduled by SM-2 forgetting curves — plus ${Math.max(0, dailyQueue.length - stats.dueCount)} new high-yield items queued.`
      : `Your SM-2 queue is caught up. Pull ${dailyQueue.length} fresh SCORE-weighted items or launch a timed ABSITE exam block.`;

  const primaryCtaLabel =
    stats.dueCount > 0
      ? `Start Spaced Review (${dailyQueue.length})`
      : dailyQueue.length > 0
        ? `Study ${dailyQueue.length} New Items`
        : 'Launch 10-Q Timed Block';

  viewContainer.innerHTML = `
    <div class="page-header">
      <div>
        <div class="eyebrow">General Surgery ABSITE · SCORE Blueprint</div>
        <h1 class="page-title">Today&rsquo;s Study Briefing</h1>
      </div>
      <div style="display:flex;gap:8px;flex-wrap:wrap;">
        <span class="tag tag-teal mono">${stats.daysLeft}d to ABSITE</span>
        <span class="tag tag-amber mono">${stats.streak}d streak</span>
      </div>
    </div>

    <!-- Primary Daily Action Hero -->
    <section class="hero-study-card">
      <div>
        <div class="hero-meta-row">
          <span class="tag tag-teal">${stats.dueCount} Due Now</span>
          <span class="tag">${stats.newCount} Unseen in Bank</span>
          ${stats.leechCount > 0 ? `<span class="tag tag-crimson">${stats.leechCount} Weak Spots</span>` : ''}
        </div>
        <h2 class="hero-headline">${heroTitle}</h2>
        <p class="hero-copy">${heroCopy}</p>
        <div class="hero-cta-row">
          <button class="btn btn-primary btn-lg" id="home-btn-srs">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="6 4 20 12 6 20 6 4"/></svg>
            ${primaryCtaLabel}
          </button>
          <button class="btn btn-secondary btn-lg" id="home-btn-timed">
            10-Q Timed Exam
          </button>
        </div>
      </div>

      <div class="ring-widget" aria-label="Daily review goal progress">
        <div class="ring-wrap">
          <svg class="ring-svg" viewBox="0 0 112 112">
            <circle class="ring-track" cx="56" cy="56" r="${ringRadius}"></circle>
            <circle class="ring-fill" cx="56" cy="56" r="${ringRadius}"
              stroke-dasharray="${circumference.toFixed(1)}"
              stroke-dashoffset="${dashOffset.toFixed(1)}"></circle>
          </svg>
          <div class="ring-center">
            <div class="ring-num">${stats.todayReviews}/${dailyGoal}</div>
            <div class="ring-sub">today</div>
          </div>
        </div>
        <div class="ring-caption">Daily Goal · ${pctGoal}%</div>
      </div>
    </section>

    <!-- Metrics Strip -->
    <section class="metrics-strip">
      <div class="metric-cell">
        <div class="metric-label">Bank Coverage</div>
        <div class="metric-val">${stats.seenCount}<span style="font-size:0.85rem;color:var(--ink-muted);">/${stats.totalItems}</span></div>
        <div class="metric-hint">${QUESTIONS.length} vignettes · ${CARDS.length} OR cards</div>
      </div>
      <div class="metric-cell">
        <div class="metric-label">Mastered (≥21d)</div>
        <div class="metric-val">${stats.masteredCount}</div>
        <div class="metric-hint">${Math.round((stats.masteredCount / stats.totalItems) * 100)}% long-term retained</div>
      </div>
      <div class="metric-cell">
        <div class="metric-label">Recall Accuracy</div>
        <div class="metric-val">${stats.accuracy !== null ? `${stats.accuracy}%` : '—'}</div>
        <div class="metric-hint">${stats.accuracy !== null ? estimatePercentile(stats.accuracy).split(' ')[0] + ' est.' : 'Answer items to track'}</div>
      </div>
      <div class="metric-cell" ${stats.leechCount > 0 ? 'id="metric-leech-jump" style="cursor:pointer;"' : ''}>
        <div class="metric-label">Weak Spots (Leeches)</div>
        <div class="metric-val" style="${stats.leechCount > 0 ? 'color:var(--crimson);' : ''}">${stats.leechCount}</div>
        <div class="metric-hint">${stats.leechCount > 0 ? 'Tap to drill ≥3 lapses' : 'None flagged'}</div>
      </div>
    </section>

    <!-- Focused Study Modes -->
    <div class="section-heading">
      <h2>Study Modes</h2>
      <span>Pick a focused sprint between cases</span>
    </div>
    <section class="action-list">
      <button class="action-tile" id="tile-visual-drill">
        <div class="action-tile-top">
          <span class="tag tag-teal">Anatomy &amp; Imaging</span>
          <span class="mono" style="font-size:0.78rem;color:var(--ink-muted);">${VISUAL_QUESTIONS.length} Plates</span>
        </div>
        <div class="action-tile-title">Anatomy &amp; Radiology Visuals</div>
        <div class="action-tile-desc">Unlabeled surgical anatomy &amp; CT/CXR/AXR exam plates with zoom and post-answer landmark overlays.</div>
      </button>

      <button class="action-tile" id="tile-timed-quiz">
        <div class="action-tile-top">
          <span class="tag">72s / Question</span>
          <span class="mono" style="font-size:0.78rem;color:var(--ink-muted);">${QUESTIONS.length} Qs</span>
        </div>
        <div class="action-tile-title">ABSITE Exam Simulator</div>
        <div class="action-tile-desc">Timed or Tutor blocks with NBME-style distractor strikethrough, flagging, and SCORE breakdown.</div>
      </button>

      <button class="action-tile" id="tile-or-cards">
        <div class="action-tile-top">
          <span class="tag tag-amber">2-Min Sprint</span>
          <span class="mono" style="font-size:0.78rem;color:var(--ink-muted);">${CARDS.length} Cards</span>
        </div>
        <div class="action-tile-title">OR Rapid-Fire Pimping</div>
        <div class="action-tile-desc">Active-recall buzzwords, margins, nerve injuries, radiologic signs, and staging cutoffs.</div>
      </button>
    </section>

    <!-- Insights: Domain Mastery + 14-Day SM-2 Forecast -->
    <div class="section-heading">
      <h2>SCORE Blueprint &amp; Retention Forecast</h2>
      <span>Tap any domain to launch a targeted quiz</span>
    </div>
    <section class="insights-grid">
      <div class="surface surface-pad">
        <div class="vignette-meta" style="margin-bottom:10px;">
          <h3 style="font-size:0.95rem;">Domain Mastery (10 SCORE Categories)</h3>
          <span class="mono" style="font-size:0.74rem;color:var(--ink-muted);">Exam Weight %</span>
        </div>
        <div class="domain-list">
          ${DOMAINS.map((d) => {
            const items = ALL_ITEMS.filter((it) => it.domain === d.id);
            const seen = items.filter((it) => state.srs[it.id] && state.srs[it.id].state !== 'new');
            const correctTotal = seen.reduce((acc, it) => acc + (state.srs[it.id].correct || 0), 0);
            const attemptTotal = seen.reduce((acc, it) => acc + (state.srs[it.id].attempts || 0), 0);
            const accPct = attemptTotal > 0 ? Math.round((correctTotal / attemptTotal) * 100) : null;
            const covPct = Math.round((seen.length / items.length) * 100);
            return `
              <div class="domain-row" data-domain-jump="${d.id}" role="button" tabindex="0">
                <div class="domain-name">
                  <span>${esc(d.short)}</span>
                  <span class="domain-weight">${d.weight}%</span>
                </div>
                <div class="domain-stat">
                  ${seen.length}/${items.length}${accPct !== null ? ` · ${accPct}%` : ''}
                </div>
                <div class="progress-bar">
                  <div class="progress-fill" style="width:${covPct}%;"></div>
                </div>
              </div>
            `;
          }).join('')}
        </div>
      </div>

      <div style="display:flex;flex-direction:column;gap:16px;">
        <div class="surface surface-pad">
          <div class="vignette-meta" style="margin-bottom:6px;">
            <h3 style="font-size:0.95rem;">14-Day SM-2 Review Load</h3>
            <span class="tag tag-teal">Spaced Schedule</span>
          </div>
          <p style="font-size:0.8rem;color:var(--ink-muted);">Scheduled reviews due per day based on your recall intervals.</p>
          <div class="forecast-bars">
            ${forecast.map((f, i) => {
              const hPct = f.count === 0 ? 5 : Math.max(12, Math.round((f.count / maxForecast) * 100));
              const cls = i === 0 ? 'today' : f.count > 0 ? 'has-load' : '';
              return `
                <div class="forecast-col" title="${f.dateKey}: ${f.count} due">
                  <span class="forecast-count">${f.count > 0 ? f.count : ''}</span>
                  <div class="forecast-bar ${cls}" style="height:${hPct}%;"></div>
                  <span class="forecast-day">${i === 0 ? 'Now' : (i % 2 === 0 ? f.label.slice(0, 2) : '')}</span>
                </div>
              `;
            }).join('')}
          </div>
        </div>

        <div class="surface surface-pad">
          <div class="vignette-meta" style="margin-bottom:10px;">
            <h3 style="font-size:0.95rem;">Recent Quiz Blocks</h3>
            <span class="mono" style="font-size:0.74rem;color:var(--ink-muted);">${state.quizHistory.length} completed</span>
          </div>
          ${state.quizHistory.length === 0
            ? `<p style="font-size:0.84rem;color:var(--ink-secondary);">No completed quiz blocks yet. Start a 10-question Timed or Tutor block to log your estimated ABSITE percentile.</p>`
            : `<div style="display:flex;flex-direction:column;gap:8px;">
                ${state.quizHistory.slice(-4).reverse().map((h) => `
                  <div style="display:flex;justify-content:space-between;align-items:center;padding:9px 11px;border-radius:var(--radius-sm);background:var(--bg-subtle);font-size:0.83rem;">
                    <div>
                      <strong>${h.mode === 'timed' ? 'Timed ABSITE' : 'Tutor Block'}</strong>
                      <span style="color:var(--ink-muted);margin-left:6px;">${h.correct}/${h.total} · ${new Date(h.date).toLocaleDateString()}</span>
                    </div>
                    <span class="tag ${h.pct >= 75 ? 'tag-vital' : h.pct >= 60 ? 'tag-amber' : 'tag-crimson'} mono">${h.pct}%</span>
                  </div>
                `).join('')}
              </div>`
          }
        </div>
      </div>
    </section>
  `;

  // Bind home actions
  viewContainer.querySelector('#home-btn-srs')?.addEventListener('click', () => {
    if (dailyQueue.length > 0) {
      navigate('cards', { startDue: true, includeNew: true });
    } else {
      navigate('quiz', { quickTimed: 10 });
    }
  });
  viewContainer.querySelector('#home-btn-timed')?.addEventListener('click', () => {
    navigate('quiz', { quickTimed: 10 });
  });
  viewContainer.querySelector('#tile-visual-drill')?.addEventListener('click', () => {
    navigate('quiz', { visualOnly: 'visual' });
  });
  viewContainer.querySelector('#tile-timed-quiz')?.addEventListener('click', () => navigate('quiz'));
  viewContainer.querySelector('#tile-or-cards')?.addEventListener('click', () => {
    cardsSubtab = 'or';
    navigate('cards');
  });
  viewContainer.querySelector('#metric-leech-jump')?.addEventListener('click', () => {
    navigate('cards', { startLeeches: true });
  });
  viewContainer.querySelectorAll('[data-domain-jump]').forEach((el) => {
    el.addEventListener('click', () => navigate('quiz', { domainId: el.dataset.domainJump }));
  });
}

// ============================================================================
// VIEW 2: QBANK & QUIZ SIMULATOR
// ============================================================================

function getFilteredQuestions(cfg) {
  const now = Date.now();
  return QUESTIONS.filter((q) => {
    if (!cfg.domains.includes(q.domain)) return false;
    if (cfg.level !== 'All' && q.level !== cfg.level) return false;
    if (cfg.visualFilter === 'visual' && !q.visualId) return false;
    if (cfg.visualFilter === 'anatomy' && q.visualCategory !== 'anatomy') return false;
    if (cfg.visualFilter === 'radiology' && q.visualCategory !== 'radiology') return false;
    const rec = state.srs[q.id];
    if (cfg.status === 'unseen') return !rec || rec.state === 'new';
    if (cfg.status === 'due') return Boolean(rec && (rec.dueAt <= now || rec.lastGrade === 1 || rec.lapses > 0));
    if (cfg.status === 'bookmarked') return state.bookmarks.includes(q.id);
    return true;
  });
}

function shuffleArray(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function launchQuiz(cfg) {
  const pool = getFilteredQuestions(cfg);
  if (pool.length === 0) {
    showToast('No questions match those filters — try broadening domains or status.');
    return;
  }
  const picked = shuffleArray(pool).slice(0, cfg.count === 'all' ? pool.length : Number(cfg.count));
  if (activeQuiz?.timerId) clearInterval(activeQuiz.timerId);

  activeQuiz = {
    mode: cfg.mode,
    questions: picked,
    index: 0,
    answers: {},      // qIndex -> choiceIndex
    struck: {},       // qIndex -> Set of choiceIndices
    flagged: new Set(),
    sm2Rated: {},     // qIndex -> grade
    visualLabels: {}, // qIndex -> boolean (defaults to true once answered)
    showNav: false,
    startedAt: Date.now(),
    elapsedSec: 0,
    timeLeftSec: cfg.mode === 'timed' ? picked.length * 72 : 0,
    timerId: null,
    finished: false,
    reviewIndex: null,
    reportLabelsOn: true
  };

  startQuizTimer();
  renderQuizView();
}

function startQuizTimer() {
  if (!activeQuiz || activeQuiz.finished) return;
  if (activeQuiz.timerId) clearInterval(activeQuiz.timerId);

  activeQuiz.timerId = setInterval(() => {
    if (!activeQuiz || activeQuiz.finished) {
      clearInterval(activeQuiz?.timerId);
      return;
    }
    activeQuiz.elapsedSec += 1;
    if (activeQuiz.mode === 'timed') {
      activeQuiz.timeLeftSec = Math.max(0, activeQuiz.timeLeftSec - 1);
      if (activeQuiz.timeLeftSec === 0) {
        finishActiveQuiz();
        return;
      }
    }
    const clockEl = document.getElementById('quiz-clock-display');
    if (clockEl) {
      clockEl.textContent = activeQuiz.mode === 'timed'
        ? formatClock(activeQuiz.timeLeftSec)
        : formatClock(activeQuiz.elapsedSec);
      if (activeQuiz.mode === 'timed' && activeQuiz.timeLeftSec <= 120) {
        clockEl.classList.add('tag-crimson');
      }
    }
  }, 1000);
}

function finishActiveQuiz() {
  if (!activeQuiz || activeQuiz.finished) return;
  if (activeQuiz.timerId) {
    clearInterval(activeQuiz.timerId);
    activeQuiz.timerId = null;
  }

  let correctCount = 0;
  activeQuiz.questions.forEach((q, idx) => {
    const ans = activeQuiz.answers[idx];
    const isCorrect = ans === q.correctIndex;
    if (isCorrect) correctCount++;

    if (ans !== undefined && !activeQuiz.sm2Rated[idx]) {
      const autoGrade = isCorrect ? (activeQuiz.flagged.has(idx) ? 2 : 3) : 1;
      recordReview(state, q.id, autoGrade);
      activeQuiz.sm2Rated[idx] = autoGrade;
    }
  });

  const total = activeQuiz.questions.length;
  const pct = Math.round((correctCount / total) * 100);
  state.quizHistory.push({
    date: Date.now(),
    mode: activeQuiz.mode,
    total,
    correct: correctCount,
    pct,
    durationSec: activeQuiz.elapsedSec
  });
  if (state.quizHistory.length > 30) state.quizHistory = state.quizHistory.slice(-30);
  saveState(state);

  activeQuiz.finished = true;
  activeQuiz.correctCount = correctCount;
  activeQuiz.pct = pct;
  updateGlobalChrome();
  renderQuizView();
}

function renderQuizView() {
  if (!activeQuiz) {
    renderQuizBuilder();
  } else if (activeQuiz.finished) {
    renderQuizReport();
  } else {
    renderActiveQuestion();
  }
}

function renderQuizBuilder() {
  const matching = getFilteredQuestions(quizBuilder);
  const anatCount = QUESTIONS.filter((q) => q.visualCategory === 'anatomy').length;
  const radCount = QUESTIONS.filter((q) => q.visualCategory === 'radiology').length;

  viewContainer.innerHTML = `
    <div class="page-header">
      <div>
        <div class="eyebrow">ABSITE Clinical Vignette Bank</div>
        <h1 class="page-title">Build a Quiz Block</h1>
        <p class="page-lead">${QUESTIONS.length} SCORE-aligned General Surgery vignettes — including ${VISUAL_QUESTIONS.length} interactive Anatomy &amp; Radiology visual plates with post-answer landmark overlays.</p>
      </div>
    </div>

    <div class="builder-grid">
      <!-- Domain Selector -->
      <section class="surface surface-pad">
        <div class="vignette-meta">
          <h2 style="font-size:1rem;">SCORE Blueprint Domains</h2>
          <div style="display:flex;gap:8px;">
            <button class="btn btn-ghost btn-sm" id="qb-select-all">Select All</button>
            <button class="btn btn-ghost btn-sm" id="qb-clear-all">Clear</button>
          </div>
        </div>
        <div class="domain-chips">
          ${DOMAINS.map((d) => {
            const selected = quizBuilder.domains.includes(d.id);
            const domCount = QUESTIONS.filter((q) => q.domain === d.id).length;
            return `
              <button class="chip ${selected ? 'selected' : ''}" data-qb-domain="${d.id}">
                <span>${esc(d.short)}</span>
                <span class="chip-count">${domCount}</span>
              </button>
            `;
          }).join('')}
        </div>

        <div style="margin-top:20px;padding-top:16px;border-top:1px solid var(--border-hairline);">
          <span class="form-label" style="display:block;margin-bottom:8px;">Case Format &amp; Visual Exhibits</span>
          <div class="domain-chips" style="margin-top:0;">
            <button class="chip ${quizBuilder.visualFilter === 'all' ? 'selected' : ''}" data-qb-vfilter="all">All Cases <span class="chip-count">${QUESTIONS.length}</span></button>
            <button class="chip ${quizBuilder.visualFilter === 'visual' ? 'selected' : ''}" data-qb-vfilter="visual">All Visual Plates <span class="chip-count">${VISUAL_QUESTIONS.length}</span></button>
            <button class="chip ${quizBuilder.visualFilter === 'anatomy' ? 'selected' : ''}" data-qb-vfilter="anatomy">Surgical Anatomy <span class="chip-count">${anatCount}</span></button>
            <button class="chip ${quizBuilder.visualFilter === 'radiology' ? 'selected' : ''}" data-qb-vfilter="radiology">Radiology / PACS <span class="chip-count">${radCount}</span></button>
          </div>
        </div>
      </section>

      <!-- Quiz Settings -->
      <section class="surface surface-pad">
        <div class="form-group">
          <span class="form-label">Exam Mode</span>
          <div class="segmented" style="width:100%;">
            <button class="seg-btn ${quizBuilder.mode === 'tutor' ? 'active' : ''}" data-qb-mode="tutor" style="flex:1;">Tutor + SM-2</button>
            <button class="seg-btn ${quizBuilder.mode === 'timed' ? 'active' : ''}" data-qb-mode="timed" style="flex:1;">Timed ABSITE (72s/Q)</button>
          </div>
        </div>

        <div class="form-group">
          <label class="form-label" for="qb-status">Question Pool</label>
          <select id="qb-status" class="select-input">
            <option value="all" ${quizBuilder.status === 'all' ? 'selected' : ''}>All Questions</option>
            <option value="unseen" ${quizBuilder.status === 'unseen' ? 'selected' : ''}>Unseen Only</option>
            <option value="due" ${quizBuilder.status === 'due' ? 'selected' : ''}>Due / Previously Missed</option>
            <option value="bookmarked" ${quizBuilder.status === 'bookmarked' ? 'selected' : ''}>Bookmarked Only</option>
          </select>
        </div>

        <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;">
          <div class="form-group">
            <label class="form-label" for="qb-level">PGY Tier</label>
            <select id="qb-level" class="select-input">
              <option value="All" ${quizBuilder.level === 'All' ? 'selected' : ''}>All Levels</option>
              <option value="Junior" ${quizBuilder.level === 'Junior' ? 'selected' : ''}>Junior (PGY 1–2)</option>
              <option value="Senior" ${quizBuilder.level === 'Senior' ? 'selected' : ''}>Senior (PGY 3–5)</option>
            </select>
          </div>

          <div class="form-group">
            <label class="form-label" for="qb-count">Block Length</label>
            <select id="qb-count" class="select-input">
              <option value="5" ${quizBuilder.count === 5 ? 'selected' : ''}>5 Questions</option>
              <option value="10" ${quizBuilder.count === 10 ? 'selected' : ''}>10 Questions</option>
              <option value="20" ${quizBuilder.count === 20 ? 'selected' : ''}>20 Questions</option>
              <option value="40" ${quizBuilder.count === 40 ? 'selected' : ''}>40 Questions</option>
              <option value="all" ${quizBuilder.count === 'all' ? 'selected' : ''}>Full Matching Set</option>
            </select>
          </div>
        </div>

        <div style="padding:12px 14px;border-radius:var(--radius-sm);background:var(--bg-subtle);margin-bottom:14px;display:flex;justify-content:space-between;align-items:center;">
          <span style="font-size:0.84rem;color:var(--ink-secondary);">Matching Questions</span>
          <strong class="mono" style="font-size:1rem;">${matching.length} available</strong>
        </div>

        <button class="btn btn-primary btn-lg" id="qb-launch" style="width:100%;" ${matching.length === 0 ? 'disabled' : ''}>
          Start ${Math.min(matching.length, quizBuilder.count === 'all' ? matching.length : Number(quizBuilder.count))}-Question ${quizBuilder.mode === 'timed' ? 'Timed Block' : 'Tutor Block'}
        </button>
      </section>
    </div>
  `;

  viewContainer.querySelectorAll('[data-qb-domain]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.qbDomain;
      if (quizBuilder.domains.includes(id)) {
        quizBuilder.domains = quizBuilder.domains.filter((d) => d !== id);
      } else {
        quizBuilder.domains = [...quizBuilder.domains, id];
      }
      renderQuizBuilder();
    });
  });
  viewContainer.querySelectorAll('[data-qb-vfilter]').forEach((btn) => {
    btn.addEventListener('click', () => {
      quizBuilder.visualFilter = btn.dataset.qbVfilter;
      renderQuizBuilder();
    });
  });
  viewContainer.querySelector('#qb-select-all')?.addEventListener('click', () => {
    quizBuilder.domains = DOMAINS.map((d) => d.id);
    renderQuizBuilder();
  });
  viewContainer.querySelector('#qb-clear-all')?.addEventListener('click', () => {
    quizBuilder.domains = [];
    renderQuizBuilder();
  });
  viewContainer.querySelectorAll('[data-qb-mode]').forEach((btn) => {
    btn.addEventListener('click', () => {
      quizBuilder.mode = btn.dataset.qbMode;
      renderQuizBuilder();
    });
  });
  viewContainer.querySelector('#qb-status')?.addEventListener('change', (e) => {
    quizBuilder.status = e.target.value;
    renderQuizBuilder();
  });
  viewContainer.querySelector('#qb-level')?.addEventListener('change', (e) => {
    quizBuilder.level = e.target.value;
    renderQuizBuilder();
  });
  viewContainer.querySelector('#qb-count')?.addEventListener('change', (e) => {
    quizBuilder.count = e.target.value === 'all' ? 'all' : Number(e.target.value);
    renderQuizBuilder();
  });
  viewContainer.querySelector('#qb-launch')?.addEventListener('click', () => launchQuiz(quizBuilder));
}

function renderActiveQuestion() {
  const qIdx = activeQuiz.index;
  const q = activeQuiz.questions[qIdx];
  const total = activeQuiz.questions.length;
  const chosen = activeQuiz.answers[qIdx];
  const isAnswered = chosen !== undefined;
  const showExplanation = activeQuiz.mode === 'tutor' && isAnswered;
  const showLabels = showExplanation && activeQuiz.visualLabels[qIdx] !== false;
  const struckSet = activeQuiz.struck[qIdx] || new Set();
  const isFlagged = activeQuiz.flagged.has(qIdx);
  const isBookmarked = state.bookmarks.includes(q.id);
  const dom = DOMAIN_MAP[q.domain];
  const progressPct = Math.round(((qIdx + 1) / total) * 100);
  const previews = previewGrades(state, q.id);
  const suggestedGrade = isAnswered ? (chosen === q.correctIndex ? (isFlagged ? 2 : 3) : 1) : 3;

  viewContainer.innerHTML = `
    <div class="quiz-topbar">
      <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
        <span class="tag tag-teal mono">Q ${qIdx + 1} / ${total}</span>
        <span class="tag">${activeQuiz.mode === 'timed' ? 'Timed ABSITE' : 'Tutor Mode'}</span>
        <span class="tag mono ${activeQuiz.mode === 'timed' && activeQuiz.timeLeftSec <= 120 ? 'tag-crimson' : ''}" id="quiz-clock-display">
          ${activeQuiz.mode === 'timed' ? formatClock(activeQuiz.timeLeftSec) : formatClock(activeQuiz.elapsedSec)}
        </span>
      </div>
      <div style="display:flex;gap:6px;flex-wrap:wrap;">
        <button class="btn btn-secondary btn-sm" id="q-toggle-nav">${activeQuiz.showNav ? 'Hide Map' : 'Map'}</button>
        <button class="btn btn-secondary btn-sm" id="q-finish-now">${activeQuiz.mode === 'timed' ? 'Submit Exam' : 'End Block'}</button>
      </div>
    </div>

    <div class="quiz-progress-track">
      <div class="quiz-progress-fill" style="width:${progressPct}%;"></div>
    </div>

    ${activeQuiz.showNav ? `
      <div class="surface surface-pad" style="margin-bottom:16px;padding:14px 16px;">
        <div style="font-size:0.78rem;font-weight:700;color:var(--ink-muted);text-transform:uppercase;letter-spacing:0.05em;">Question Navigator (Amber dot = flagged)</div>
        <div class="q-nav-grid">
          ${activeQuiz.questions.map((item, idx) => {
            const ans = activeQuiz.answers[idx];
            let cls = '';
            if (idx === qIdx) cls += ' current';
            if (ans !== undefined) {
              if (activeQuiz.mode === 'tutor') {
                cls += ans === item.correctIndex ? ' correct' : ' wrong';
              } else {
                cls += ' answered';
              }
            }
            if (activeQuiz.flagged.has(idx)) cls += ' flagged';
            return `<button class="q-nav-cell${cls}" data-jump-q="${idx}">${idx + 1}</button>`;
          }).join('')}
        </div>
      </div>
    ` : ''}

    <article class="vignette-card">
      <div class="vignette-meta">
        <div class="vignette-tags">
          <span class="tag tag-teal">${esc(dom?.short || q.domain)}</span>
          ${q.visualCategory ? `<span class="tag tag-amber">${q.visualCategory === 'anatomy' ? 'Anatomy Plate' : 'Radiology Plate'}</span>` : ''}
          <span class="tag">${esc(q.subtopic)}</span>
          <span class="tag">${esc(q.level)}</span>
        </div>
        <div class="vignette-actions">
          <button class="btn btn-sm ${isFlagged ? 'btn-soft' : 'btn-ghost'}" id="q-btn-flag" title="Flag for review">
            ${isFlagged ? 'Flagged' : 'Flag'}
          </button>
          <button class="btn btn-sm ${isBookmarked ? 'btn-soft' : 'btn-ghost'}" id="q-btn-bookmark" title="Bookmark question">
            ${isBookmarked ? 'Saved' : 'Save'}
          </button>
        </div>
      </div>

      ${Array.isArray(q.vitals) && q.vitals.length ? `
        <div class="vitals-bar" aria-label="Clinical vitals and labs">
          ${q.vitals.map((v) => `<span class="vital-chip ${v.abnormal ? 'abnormal' : ''}">${esc(v.label)}</span>`).join('')}
        </div>
      ` : ''}

      ${q.visualId ? renderVisualCardHTML(q.visualId, { showLabels, canToggleLabels: showExplanation }) : ''}

      <div class="vignette-stem">
        ${esc(q.stem)}
        <span class="vignette-question">${esc(q.question)}</span>
      </div>

      <div class="choices-list" role="radiogroup" aria-label="Answer choices">
        ${q.choices.map((choiceText, idx) => {
          const isStruck = struckSet.has(idx);
          let btnCls = 'choice-btn';
          if (isStruck) btnCls += ' struck';
          if (showExplanation) {
            if (idx === q.correctIndex) btnCls += ' correct';
            else if (idx === chosen) btnCls += ' incorrect';
          } else if (idx === chosen) {
            btnCls += ' selected';
          }
          return `
            <div class="choice-row">
              <button class="${btnCls}" data-choice="${idx}" ${showExplanation ? 'disabled' : ''}>
                <span class="choice-letter">${LETTERS[idx]}</span>
                <span class="choice-text">${esc(choiceText)}</span>
              </button>
              ${!showExplanation ? `
                <button class="strike-btn ${isStruck ? 'active' : ''}" data-strike="${idx}" title="Strike out distractor ${LETTERS[idx]}" aria-label="Strike out option ${LETTERS[idx]}">
                  <s>${LETTERS[idx]}</s>
                </button>
              ` : ''}
            </div>
          `;
        }).join('')}
      </div>

      ${showExplanation ? `
        <div class="explanation-box">
          <div class="bottom-line-callout">
            <div class="bottom-line-label">${chosen === q.correctIndex ? 'Correct · ABSITE Bottom Line' : `Incorrect (Correct: ${LETTERS[q.correctIndex]}) · ABSITE Bottom Line`}</div>
            <div class="bottom-line-text">${esc(q.bottomLine)}</div>
          </div>

          <div class="rationale-block">
            <strong>Explanation:</strong> ${esc(q.explanation)}
          </div>

          <div class="distractor-list">
            ${q.distractors.map((d) => `<div class="distractor-item">${esc(d)}</div>`).join('')}
          </div>

          ${q.pearl ? `<div class="pearl-box"><strong>High-Yield Pearl:</strong> ${esc(q.pearl)}</div>` : ''}

          <div class="sm2-dock">
            <div class="sm2-dock-header">
              <span>Schedule in Spaced Repetition (SM-2)</span>
              <span class="mono">${activeQuiz.sm2Rated[qIdx] ? 'Saved to SRS' : 'Tap confidence level'}</span>
            </div>
            <div class="sm2-grid">
              ${[
                { g: 1, label: 'Again', sub: previews[1] },
                { g: 2, label: 'Hard', sub: previews[2] },
                { g: 3, label: 'Good', sub: previews[3] },
                { g: 4, label: 'Easy', sub: previews[4] }
              ].map((b) => `
                <button class="sm2-btn ${suggestedGrade === b.g && !activeQuiz.sm2Rated[qIdx] ? 'suggested' : ''} ${activeQuiz.sm2Rated[qIdx] === b.g ? 'chosen' : ''}" data-q-sm2="${b.g}" data-grade="${b.g}">
                  <span class="sm2-label">${b.label}</span>
                  <span class="sm2-interval">${b.sub}</span>
                </button>
              `).join('')}
            </div>
          </div>
        </div>
      ` : ''}
    </article>

    <div class="quiz-footer">
      <button class="btn btn-secondary" id="q-prev" ${qIdx === 0 ? 'disabled' : ''}>Previous</button>
      ${qIdx < total - 1
        ? `<button class="btn btn-primary" id="q-next">${showExplanation ? 'Next Question' : 'Next'}</button>`
        : `<button class="btn btn-primary" id="q-submit-end">Finish &amp; Score Report</button>`
      }
    </div>
  `;

  // Bind visual exhibit controls (zoom + label toggle)
  bindVisualExhibits(viewContainer, {
    showLabels,
    canToggleLabels: showExplanation,
    onToggleLabels: (nextVal) => {
      activeQuiz.visualLabels[qIdx] = nextVal;
      renderActiveQuestion();
    }
  });

  // Bind question interactions
  viewContainer.querySelector('#q-toggle-nav')?.addEventListener('click', () => {
    activeQuiz.showNav = !activeQuiz.showNav;
    renderActiveQuestion();
  });
  viewContainer.querySelector('#q-finish-now')?.addEventListener('click', () => finishActiveQuiz());
  viewContainer.querySelectorAll('[data-jump-q]').forEach((b) => {
    b.addEventListener('click', () => {
      activeQuiz.index = Number(b.dataset.jumpQ);
      renderActiveQuestion();
    });
  });
  viewContainer.querySelector('#q-btn-flag')?.addEventListener('click', () => {
    if (activeQuiz.flagged.has(qIdx)) activeQuiz.flagged.delete(qIdx);
    else activeQuiz.flagged.add(qIdx);
    renderActiveQuestion();
  });
  viewContainer.querySelector('#q-btn-bookmark')?.addEventListener('click', () => {
    const added = toggleBookmark(state, q.id);
    showToast(added ? 'Question bookmarked' : 'Removed from bookmarks');
    renderActiveQuestion();
  });

  viewContainer.querySelectorAll('[data-choice]').forEach((btn) => {
    btn.addEventListener('click', () => {
      activeQuiz.answers[qIdx] = Number(btn.dataset.choice);
      renderActiveQuestion();
    });
  });
  viewContainer.querySelectorAll('[data-strike]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const cIdx = Number(btn.dataset.strike);
      if (!activeQuiz.struck[qIdx]) activeQuiz.struck[qIdx] = new Set();
      if (activeQuiz.struck[qIdx].has(cIdx)) activeQuiz.struck[qIdx].delete(cIdx);
      else activeQuiz.struck[qIdx].add(cIdx);
      renderActiveQuestion();
    });
  });

  viewContainer.querySelectorAll('[data-q-sm2]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const grade = Number(btn.dataset.qSm2);
      const next = recordReview(state, q.id, grade);
      activeQuiz.sm2Rated[qIdx] = grade;
      updateGlobalChrome();
      showToast(`Scheduled next review in ${formatInterval(next.interval)}`);
      renderActiveQuestion();
    });
  });

  const autoSaveTutorGrade = () => {
    if (activeQuiz.mode === 'tutor' && isAnswered && !activeQuiz.sm2Rated[qIdx]) {
      recordReview(state, q.id, suggestedGrade);
      activeQuiz.sm2Rated[qIdx] = suggestedGrade;
      updateGlobalChrome();
    }
  };

  viewContainer.querySelector('#q-prev')?.addEventListener('click', () => {
    autoSaveTutorGrade();
    if (activeQuiz.index > 0) {
      activeQuiz.index -= 1;
      renderActiveQuestion();
    }
  });
  viewContainer.querySelector('#q-next')?.addEventListener('click', () => {
    autoSaveTutorGrade();
    if (activeQuiz.index < total - 1) {
      activeQuiz.index += 1;
      renderActiveQuestion();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  });
  viewContainer.querySelector('#q-submit-end')?.addEventListener('click', () => {
    autoSaveTutorGrade();
    finishActiveQuiz();
  });
}

function renderQuizReport() {
  const { questions, answers, correctCount, pct, elapsedSec, mode, reviewIndex } = activeQuiz;
  const total = questions.length;
  const missedQs = questions.filter((q, idx) => answers[idx] !== q.correctIndex);
  const avgSec = Math.round(elapsedSec / Math.max(1, total));

  // Domain breakdown
  const domMap = {};
  questions.forEach((q, idx) => {
    if (!domMap[q.domain]) domMap[q.domain] = { total: 0, correct: 0 };
    domMap[q.domain].total += 1;
    if (answers[idx] === q.correctIndex) domMap[q.domain].correct += 1;
  });

  const reviewedQ = reviewIndex !== null ? questions[reviewIndex] : null;
  const reviewedAns = reviewIndex !== null ? answers[reviewIndex] : undefined;
  const reportLabelsOn = activeQuiz.reportLabelsOn !== false;

  viewContainer.innerHTML = `
    <div class="page-header">
      <div>
        <div class="eyebrow">${mode === 'timed' ? 'Timed ABSITE Exam Report' : 'Tutor Block Summary'}</div>
        <h1 class="page-title">${pct}% &mdash; ${correctCount} of ${total} Correct</h1>
        <p class="page-lead">${estimatePercentile(pct)} · Avg pace ${avgSec}s/question (ABSITE target ≤72s).</p>
      </div>
      <div style="display:flex;gap:8px;flex-wrap:wrap;">
        ${missedQs.length > 0 ? `<button class="btn btn-primary" id="rep-queue-missed">Queue ${missedQs.length} Missed in SRS</button>` : ''}
        <button class="btn btn-secondary" id="rep-new-quiz">New Quiz Block</button>
      </div>
    </div>

    <div class="insights-grid" style="margin-bottom:18px;">
      <section class="surface surface-pad">
        <h2 style="font-size:1rem;margin-bottom:12px;">Performance by SCORE Domain</h2>
        <div class="domain-list">
          ${Object.entries(domMap).map(([domId, s]) => {
            const dPct = Math.round((s.correct / s.total) * 100);
            return `
              <div class="domain-row" style="cursor:default;">
                <div class="domain-name">${esc(DOMAIN_MAP[domId]?.short || domId)}</div>
                <div class="domain-stat">${s.correct}/${s.total} · ${dPct}%</div>
                <div class="progress-bar">
                  <div class="progress-fill" style="width:${dPct}%;background:${dPct >= 75 ? 'var(--vital)' : dPct >= 50 ? 'var(--amber)' : 'var(--crimson)'};"></div>
                </div>
              </div>
            `;
          }).join('')}
        </div>
      </section>

      <section class="surface surface-pad">
        <h2 style="font-size:1rem;margin-bottom:12px;">Item-by-Item Review</h2>
        <p style="font-size:0.82rem;color:var(--ink-muted);margin-bottom:10px;">Tap any question number below to read the full ABSITE explanation and annotated visual exhibit.</p>
        <div class="q-nav-grid">
          ${questions.map((q, idx) => {
            const ok = answers[idx] === q.correctIndex;
            return `<button class="q-nav-cell ${ok ? 'correct' : 'wrong'} ${reviewIndex === idx ? 'current' : ''}" data-rep-q="${idx}">${idx + 1}</button>`;
          }).join('')}
        </div>
      </section>
    </div>

    ${reviewedQ ? `
      <article class="vignette-card">
        <div class="vignette-meta">
          <div class="vignette-tags">
            <span class="tag tag-teal">Q ${reviewIndex + 1}</span>
            <span class="tag">${esc(DOMAIN_MAP[reviewedQ.domain]?.short)}</span>
            ${reviewedQ.visualCategory ? `<span class="tag tag-amber">${reviewedQ.visualCategory === 'anatomy' ? 'Anatomy Plate' : 'Radiology Plate'}</span>` : ''}
            <span class="tag">${esc(reviewedQ.subtopic)}</span>
          </div>
          <span class="tag ${reviewedAns === reviewedQ.correctIndex ? 'tag-vital' : 'tag-crimson'}">
            ${reviewedAns === reviewedQ.correctIndex ? 'Answered Correctly' : reviewedAns === undefined ? 'Unanswered' : `You chose ${LETTERS[reviewedAns]} · Correct: ${LETTERS[reviewedQ.correctIndex]}`}
          </span>
        </div>
        ${reviewedQ.visualId ? renderVisualCardHTML(reviewedQ.visualId, { showLabels: reportLabelsOn, canToggleLabels: true }) : ''}
        <div class="vignette-stem">
          ${esc(reviewedQ.stem)}
          <span class="vignette-question">${esc(reviewedQ.question)}</span>
        </div>
        <div class="choices-list" style="margin-bottom:16px;">
          ${reviewedQ.choices.map((c, idx) => {
            let cls = 'choice-btn';
            if (idx === reviewedQ.correctIndex) cls += ' correct';
            else if (idx === reviewedAns) cls += ' incorrect';
            return `<div class="${cls}"><span class="choice-letter">${LETTERS[idx]}</span><span>${esc(c)}</span></div>`;
          }).join('')}
        </div>
        <div class="bottom-line-callout">
          <div class="bottom-line-label">ABSITE Bottom Line</div>
          <div class="bottom-line-text">${esc(reviewedQ.bottomLine)}</div>
        </div>
        <div class="rationale-block">${esc(reviewedQ.explanation)}</div>
        <div class="distractor-list">
          ${reviewedQ.distractors.map((d) => `<div class="distractor-item">${esc(d)}</div>`).join('')}
        </div>
        ${reviewedQ.pearl ? `<div class="pearl-box"><strong>High-Yield Pearl:</strong> ${esc(reviewedQ.pearl)}</div>` : ''}
      </article>
    ` : ''}
  `;

  if (reviewedQ?.visualId) {
    bindVisualExhibits(viewContainer, {
      showLabels: reportLabelsOn,
      canToggleLabels: true,
      onToggleLabels: (nextVal) => {
        activeQuiz.reportLabelsOn = nextVal;
        renderQuizReport();
      }
    });
  }

  viewContainer.querySelector('#rep-new-quiz')?.addEventListener('click', () => {
    activeQuiz = null;
    renderQuizView();
  });
  viewContainer.querySelector('#rep-queue-missed')?.addEventListener('click', () => {
    const ids = missedQs.map((q) => q.id);
    enrollMissedIntoSRS(state, ids);
    updateGlobalChrome();
    showToast(`Queued ${ids.length} missed question${ids.length === 1 ? '' : 's'} into Due Spaced Review!`);
    navigate('cards', { startDue: true, includeNew: false });
  });
  viewContainer.querySelectorAll('[data-rep-q]').forEach((btn) => {
    btn.addEventListener('click', () => {
      activeQuiz.reviewIndex = Number(btn.dataset.repQ);
      activeQuiz.reportLabelsOn = true;
      renderQuizReport();
    });
  });
}

// ============================================================================
// VIEW 3: SPACED REVIEW & OR RAPID-FIRE FLASHCARDS
// ============================================================================

function startDueReviewSession(includeNew = true) {
  const queue = buildDailyDueQueue(state, ALL_ITEMS, includeNew);
  reviewSession = {
    queue,
    index: 0,
    revealed: false,
    selectedChoice: null,
    struck: new Set(),
    ratedCount: 0,
    againCount: 0,
    showVisualLabels: true,
    label: 'Daily SM-2 Spaced Review'
  };
}

function startLeechDrillSession() {
  const leeches = ALL_ITEMS.filter((it) => isLeech(state, it.id));
  reviewSession = {
    queue: leeches,
    index: 0,
    revealed: false,
    selectedChoice: null,
    struck: new Set(),
    ratedCount: 0,
    againCount: 0,
    showVisualLabels: true,
    label: 'Weak-Spot (Leech) Repair Drill'
  };
}

function startORFlashcardSession() {
  const now = Date.now();
  let pool = CARDS.filter((c) => orFilterDomain === 'all' || c.domain === orFilterDomain);
  if (orDueOnly) {
    pool = pool.filter((c) => {
      const rec = state.srs[c.id];
      return !rec || rec.state === 'new' || rec.dueAt <= now;
    });
  }
  reviewSession = {
    queue: pool,
    index: 0,
    revealed: false,
    selectedChoice: null,
    struck: new Set(),
    ratedCount: 0,
    againCount: 0,
    showVisualLabels: true,
    label: orFilterDomain === 'all' ? 'OR Rapid-Fire Pimping Deck' : `OR Cards · ${DOMAIN_MAP[orFilterDomain]?.short}`
  };
}

function renderCardsView() {
  const stats = computeStats(state, QUESTIONS, CARDS);

  viewContainer.innerHTML = `
    <div class="page-header">
      <div>
        <div class="eyebrow">SM-2 Spaced Repetition Studio</div>
        <h1 class="page-title">Active Recall &amp; OR Flashcards</h1>
      </div>
      <div class="segmented" role="tablist">
        <button class="seg-btn ${cardsSubtab === 'due' ? 'active' : ''}" data-csub="due">Due Queue (${stats.dueCount})</button>
        <button class="seg-btn ${cardsSubtab === 'or' ? 'active' : ''}" data-csub="or">OR Cards (${CARDS.length})</button>
        <button class="seg-btn ${cardsSubtab === 'browse' ? 'active' : ''}" data-csub="browse">Deck Browser</button>
      </div>
    </div>
    <div id="cards-subview"></div>
  `;

  viewContainer.querySelectorAll('[data-csub]').forEach((btn) => {
    btn.addEventListener('click', () => {
      cardsSubtab = btn.dataset.csub;
      if (cardsSubtab === 'due' && (!reviewSession || reviewSession.index >= reviewSession.queue.length)) {
        startDueReviewSession(true);
      } else if (cardsSubtab === 'or') {
        startORFlashcardSession();
      }
      renderCardsView();
    });
  });

  const host = viewContainer.querySelector('#cards-subview');
  if (cardsSubtab === 'browse') {
    renderDeckBrowser(host);
  } else {
    if (!reviewSession) {
      if (cardsSubtab === 'or') startORFlashcardSession();
      else startDueReviewSession(true);
    }
    renderReviewStage(host);
  }
}

function renderReviewStage(host) {
  const isOR = cardsSubtab === 'or';

  const filterBarHTML = isOR ? `
    <div class="surface" style="padding:13px 16px;margin-bottom:16px;display:flex;flex-wrap:wrap;gap:10px;align-items:center;justify-content:space-between;">
      <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;flex:1;">
        <select id="or-domain-select" class="select-input" style="max-width:285px;min-height:38px;">
          <option value="all" ${orFilterDomain === 'all' ? 'selected' : ''}>All 10 Domains (${CARDS.length} cards)</option>
          ${DOMAINS.map((d) => {
            const cnt = CARDS.filter((c) => c.domain === d.id).length;
            return `<option value="${d.id}" ${orFilterDomain === d.id ? 'selected' : ''}>${esc(d.short)} (${cnt} cards)</option>`;
          }).join('')}
        </select>
        <label style="display:inline-flex;align-items:center;gap:7px;font-size:0.84rem;color:var(--ink-secondary);cursor:pointer;">
          <input type="checkbox" id="or-due-only" ${orDueOnly ? 'checked' : ''}> Due &amp; New Only
        </label>
      </div>
      <span class="mono" style="font-size:0.78rem;color:var(--ink-muted);">Space = Reveal · 1–4 = Rate</span>
    </div>
  ` : '';

  if (!reviewSession || reviewSession.queue.length === 0 || reviewSession.index >= reviewSession.queue.length) {
    host.innerHTML = `
      ${filterBarHTML}
      <section class="surface empty-state">
        <h3>${reviewSession && reviewSession.ratedCount > 0 ? 'Session Complete!' : 'Queue Clear'}</h3>
        <p>${reviewSession && reviewSession.ratedCount > 0
          ? `You completed ${reviewSession.ratedCount} spaced-repetition reviews${reviewSession.againCount ? ` (${reviewSession.againCount} re-queued for reinforcement)` : ''}. Your forgetting curves have been updated.`
          : 'No cards are currently due in this queue. Pull additional unseen items or launch an ABSITE timed quiz.'}</p>
        <div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap;">
          <button class="btn btn-primary" id="srs-pull-more">Pull 10 Fresh Items</button>
          <button class="btn btn-secondary" id="srs-go-quiz">Open Timed QBank</button>
        </div>
      </section>
    `;

    bindORFilterControls(host);
    host.querySelector('#srs-pull-more')?.addEventListener('click', () => {
      const unseen = ALL_ITEMS.filter((it) => !state.srs[it.id] || state.srs[it.id].state === 'new').slice(0, 10);
      const pool = unseen.length > 0 ? unseen : shuffleArray(ALL_ITEMS).slice(0, 10);
      reviewSession = {
        queue: pool,
        index: 0,
        revealed: false,
        selectedChoice: null,
        struck: new Set(),
        ratedCount: 0,
        againCount: 0,
        showVisualLabels: true,
        label: 'Extra Spaced Repetition Sprint'
      };
      renderCardsView();
    });
    host.querySelector('#srs-go-quiz')?.addEventListener('click', () => navigate('quiz'));
    return;
  }

  const item = reviewSession.queue[reviewSession.index];
  const remaining = reviewSession.queue.length - reviewSession.index;
  const rec = getCardRecord(state, item.id);
  const previews = previewGrades(state, item.id);
  const dom = DOMAIN_MAP[item.domain];
  const isBookmarked = state.bookmarks.includes(item.id);

  if (item.kind === 'flashcard') {
    host.innerHTML = `
      ${filterBarHTML}
      <div class="flashcard-stage">
        <div class="quiz-topbar">
          <div style="display:flex;gap:7px;align-items:center;flex-wrap:wrap;">
            <span class="tag tag-teal mono">${remaining} left</span>
            <span class="tag">${esc(reviewSession.label)}</span>
            ${rec.lapses >= 3 ? `<span class="tag tag-crimson">Weak Spot (${rec.lapses} lapses)</span>` : ''}
          </div>
          <button class="btn btn-ghost btn-sm" id="fc-bookmark">${isBookmarked ? 'Saved' : 'Save'}</button>
        </div>

        <div class="flashcard">
          <div>
            <div class="vignette-tags">
              <span class="tag tag-teal">${esc(dom?.short || item.domain)}</span>
              <span class="tag">${esc(item.tag)}</span>
              <span class="tag mono">${rec.state === 'new' ? 'New' : `EF ${rec.easeFactor.toFixed(2)} · Int ${formatInterval(rec.interval)}`}</span>
            </div>

            <div class="flashcard-prompt">${esc(item.front)}</div>

            ${reviewSession.revealed ? `
              <div class="flashcard-answer-reveal">
                <div class="bottom-line-label" style="margin-bottom:6px;">Active Recall Answer</div>
                <div class="flashcard-answer-main">${esc(item.back)}</div>
                ${item.pearl ? `<div class="flashcard-pearl"><strong>Surgical Pearl:</strong> ${esc(item.pearl)}</div>` : ''}
              </div>
            ` : ''}
          </div>

          <div style="margin-top:22px;">
            ${!reviewSession.revealed ? `
              <button class="btn btn-primary btn-lg" id="fc-reveal-btn" style="width:100%;">
                Reveal Answer
              </button>
            ` : `
              <div class="sm2-dock" style="margin-top:0;">
                <div class="sm2-dock-header">
                  <span>How well did you recall this?</span>
                  <span class="mono">SM-2 Interval</span>
                </div>
                <div class="sm2-grid">
                  ${[
                    { g: 1, label: 'Again', sub: previews[1] },
                    { g: 2, label: 'Hard', sub: previews[2] },
                    { g: 3, label: 'Good', sub: previews[3] },
                    { g: 4, label: 'Easy', sub: previews[4] }
                  ].map((b) => `
                    <button class="sm2-btn" data-srs-rate="${b.g}" data-grade="${b.g}">
                      <span class="sm2-label">${b.label}</span>
                      <span class="sm2-interval">${b.sub}</span>
                    </button>
                  `).join('')}
                </div>
              </div>
            `}
          </div>
        </div>
      </div>
    `;

    bindORFilterControls(host);
    host.querySelector('#fc-bookmark')?.addEventListener('click', () => {
      toggleBookmark(state, item.id);
      renderCardsView();
    });
    host.querySelector('#fc-reveal-btn')?.addEventListener('click', () => {
      reviewSession.revealed = true;
      renderReviewStage(host);
    });
    host.querySelectorAll('[data-srs-rate]').forEach((btn) => {
      btn.addEventListener('click', () => applySRSGradeAndAdvance(Number(btn.dataset.srsRate), host));
    });
  } else {
    // Question Vignette inside Due Spaced Review Queue
    const chosen = reviewSession.selectedChoice;
    const answered = chosen !== null;
    const suggested = answered ? (chosen === item.correctIndex ? 3 : 1) : 3;
    const showLabels = answered && reviewSession.showVisualLabels !== false;

    host.innerHTML = `
      ${filterBarHTML}
      <div class="quiz-topbar">
        <div style="display:flex;gap:7px;align-items:center;flex-wrap:wrap;">
          <span class="tag tag-teal mono">${remaining} left</span>
          <span class="tag">Clinical Vignette · SM-2</span>
          ${rec.lapses >= 3 ? `<span class="tag tag-crimson">Weak Spot</span>` : ''}
        </div>
        <button class="btn btn-ghost btn-sm" id="fc-bookmark">${isBookmarked ? 'Saved' : 'Save'}</button>
      </div>

      <article class="vignette-card">
        <div class="vignette-meta">
          <div class="vignette-tags">
            <span class="tag tag-teal">${esc(dom?.short || item.domain)}</span>
            ${item.visualCategory ? `<span class="tag tag-amber">${item.visualCategory === 'anatomy' ? 'Anatomy Plate' : 'Radiology Plate'}</span>` : ''}
            <span class="tag">${esc(item.subtopic)}</span>
            <span class="tag">${esc(item.level)}</span>
          </div>
          <span class="tag mono">${rec.state === 'new' ? 'New' : `Int ${formatInterval(rec.interval)}`}</span>
        </div>

        ${Array.isArray(item.vitals) && item.vitals.length ? `
          <div class="vitals-bar">
            ${item.vitals.map((v) => `<span class="vital-chip ${v.abnormal ? 'abnormal' : ''}">${esc(v.label)}</span>`).join('')}
          </div>
        ` : ''}

        ${item.visualId ? renderVisualCardHTML(item.visualId, { showLabels, canToggleLabels: answered }) : ''}

        <div class="vignette-stem">
          ${esc(item.stem)}
          <span class="vignette-question">${esc(item.question)}</span>
        </div>

        <div class="choices-list">
          ${item.choices.map((c, idx) => {
            const isStruck = reviewSession.struck.has(idx);
            let cls = 'choice-btn';
            if (isStruck) cls += ' struck';
            if (answered) {
              if (idx === item.correctIndex) cls += ' correct';
              else if (idx === chosen) cls += ' incorrect';
            }
            return `
              <div class="choice-row">
                <button class="${cls}" data-srs-choice="${idx}" ${answered ? 'disabled' : ''}>
                  <span class="choice-letter">${LETTERS[idx]}</span>
                  <span class="choice-text">${esc(c)}</span>
                </button>
                ${!answered ? `<button class="strike-btn ${isStruck ? 'active' : ''}" data-srs-strike="${idx}"><s>${LETTERS[idx]}</s></button>` : ''}
              </div>
            `;
          }).join('')}
        </div>

        ${answered ? `
          <div class="explanation-box">
            <div class="bottom-line-callout">
              <div class="bottom-line-label">${chosen === item.correctIndex ? 'Correct · ABSITE Bottom Line' : `Incorrect (Correct: ${LETTERS[item.correctIndex]}) · ABSITE Bottom Line`}</div>
              <div class="bottom-line-text">${esc(item.bottomLine)}</div>
            </div>
            <div class="rationale-block">${esc(item.explanation)}</div>
            <div class="distractor-list">
              ${item.distractors.map((d) => `<div class="distractor-item">${esc(d)}</div>`).join('')}
            </div>
            ${item.pearl ? `<div class="pearl-box"><strong>High-Yield Pearl:</strong> ${esc(item.pearl)}</div>` : ''}

            <div class="sm2-dock">
              <div class="sm2-dock-header">
                <span>Rate recall to schedule next SM-2 review</span>
                <span class="mono">Suggested highlighted</span>
              </div>
              <div class="sm2-grid">
                ${[
                  { g: 1, label: 'Again', sub: previews[1] },
                  { g: 2, label: 'Hard', sub: previews[2] },
                  { g: 3, label: 'Good', sub: previews[3] },
                  { g: 4, label: 'Easy', sub: previews[4] }
                ].map((b) => `
                  <button class="sm2-btn ${suggested === b.g ? 'suggested' : ''}" data-srs-rate="${b.g}" data-grade="${b.g}">
                    <span class="sm2-label">${b.label}</span>
                    <span class="sm2-interval">${b.sub}</span>
                  </button>
                `).join('')}
              </div>
            </div>
          </div>
        ` : ''}
      </article>
    `;

    if (item.visualId) {
      bindVisualExhibits(host, {
        showLabels,
        canToggleLabels: answered,
        onToggleLabels: (nextVal) => {
          reviewSession.showVisualLabels = nextVal;
          renderReviewStage(host);
        }
      });
    }

    host.querySelector('#fc-bookmark')?.addEventListener('click', () => {
      toggleBookmark(state, item.id);
      renderCardsView();
    });
    host.querySelectorAll('[data-srs-choice]').forEach((btn) => {
      btn.addEventListener('click', () => {
        reviewSession.selectedChoice = Number(btn.dataset.srsChoice);
        reviewSession.revealed = true;
        reviewSession.showVisualLabels = true;
        renderReviewStage(host);
      });
    });
    host.querySelectorAll('[data-srs-strike]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.dataset.srsStrike);
        if (reviewSession.struck.has(idx)) reviewSession.struck.delete(idx);
        else reviewSession.struck.add(idx);
        renderReviewStage(host);
      });
    });
    host.querySelectorAll('[data-srs-rate]').forEach((btn) => {
      btn.addEventListener('click', () => applySRSGradeAndAdvance(Number(btn.dataset.srsRate), host));
    });
  }
}

function bindORFilterControls(host) {
  host.querySelector('#or-domain-select')?.addEventListener('change', (e) => {
    orFilterDomain = e.target.value;
    startORFlashcardSession();
    renderReviewStage(host);
  });
  host.querySelector('#or-due-only')?.addEventListener('change', (e) => {
    orDueOnly = e.target.checked;
    startORFlashcardSession();
    renderReviewStage(host);
  });
}

function applySRSGradeAndAdvance(grade, host) {
  const item = reviewSession.queue[reviewSession.index];
  const next = recordReview(state, item.id, grade);
  reviewSession.ratedCount += 1;

  if (grade === 1) {
    reviewSession.againCount += 1;
    const reinsertAt = Math.min(reviewSession.queue.length, reviewSession.index + 4);
    reviewSession.queue.splice(reinsertAt, 0, item);
    showToast('Re-queued in this session (Again · 10m)');
  } else {
    showToast(`Next review in ${formatInterval(next.interval)}`);
  }

  reviewSession.index += 1;
  reviewSession.revealed = false;
  reviewSession.selectedChoice = null;
  reviewSession.struck = new Set();
  reviewSession.showVisualLabels = true;

  updateGlobalChrome();
  renderReviewStage(host);
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function renderDeckBrowser(host) {
  const anatCount = QUESTIONS.filter((q) => q.visualCategory === 'anatomy').length;
  const radCount = QUESTIONS.filter((q) => q.visualCategory === 'radiology').length;

  host.innerHTML = `
    <div class="browser-controls">
      <input type="search" id="browse-search" class="text-input" placeholder="Search ABSITE topics (e.g., Replaced RHA, Rigler, Swirl, Cantlie, Parkland)..." value="${esc(browseQuery)}">
      <select id="browse-filter" class="select-input" style="max-width:235px;">
        <option value="all" ${browseFilter === 'all' ? 'selected' : ''}>All Items (${ALL_ITEMS.length})</option>
        <option value="visual" ${browseFilter === 'visual' ? 'selected' : ''}>Visual Vignettes (${VISUAL_QUESTIONS.length})</option>
        <option value="anatomy" ${browseFilter === 'anatomy' ? 'selected' : ''}>Anatomy Plates (${anatCount})</option>
        <option value="radiology" ${browseFilter === 'radiology' ? 'selected' : ''}>Radiology Plates (${radCount})</option>
        <option value="due" ${browseFilter === 'due' ? 'selected' : ''}>Due Now</option>
        <option value="new" ${browseFilter === 'new' ? 'selected' : ''}>Unseen / New</option>
        <option value="learning" ${browseFilter === 'learning' ? 'selected' : ''}>Learning</option>
        <option value="mastered" ${browseFilter === 'mastered' ? 'selected' : ''}>Mastered (≥21d)</option>
        <option value="leech" ${browseFilter === 'leech' ? 'selected' : ''}>Weak Spots (Leeches)</option>
        <option value="bookmarked" ${browseFilter === 'bookmarked' ? 'selected' : ''}>Bookmarked</option>
      </select>
    </div>
    <div id="deck-count-line" style="font-size:0.8rem;color:var(--ink-muted);margin-bottom:10px;"></div>
    <div id="deck-item-list" class="deck-item-list"></div>
  `;

  const updateList = () => {
    const qLower = browseQuery.trim().toLowerCase();
    const filtered = ALL_ITEMS.filter((it) => {
      const rec = state.srs[it.id];
      if (browseFilter === 'visual' && !it.visualId) return false;
      if (browseFilter === 'anatomy' && it.visualCategory !== 'anatomy') return false;
      if (browseFilter === 'radiology' && it.visualCategory !== 'radiology') return false;
      if (browseFilter === 'due' && !isItemDue(state, it.id)) return false;
      if (browseFilter === 'new' && rec && rec.state !== 'new') return false;
      if (browseFilter === 'learning' && (!rec || rec.state !== 'learning')) return false;
      if (browseFilter === 'mastered' && (!rec || rec.state !== 'mastered')) return false;
      if (browseFilter === 'leech' && !isLeech(state, it.id)) return false;
      if (browseFilter === 'bookmarked' && !state.bookmarks.includes(it.id)) return false;

      if (qLower) {
        const hay = it.kind === 'question'
          ? `${it.subtopic} ${it.stem} ${it.bottomLine} ${it.visualCategory || ''} ${DOMAIN_MAP[it.domain]?.name}`.toLowerCase()
          : `${it.tag} ${it.front} ${it.back} ${DOMAIN_MAP[it.domain]?.name}`.toLowerCase();
        if (!hay.includes(qLower)) return false;
      }
      return true;
    });

    const countEl = host.querySelector('#deck-count-line');
    const listEl = host.querySelector('#deck-item-list');
    if (countEl) {
      countEl.innerHTML = `Showing <strong>${filtered.length}</strong> items · Tap any card or vignette to review immediately.`;
    }
    if (listEl) {
      listEl.innerHTML = filtered.length === 0
        ? `<div class="surface empty-state"><h3>No Matching Items</h3><p>Adjust your search keyword or status filter.</p></div>`
        : filtered.map((it) => {
            const rec = state.srs[it.id];
            const statusTag = !rec || rec.state === 'new'
              ? '<span class="tag">New</span>'
              : isLeech(state, it.id)
                ? `<span class="tag tag-crimson">Leech (${rec.lapses})</span>`
                : isItemDue(state, it.id)
                  ? '<span class="tag tag-amber">Due</span>'
                  : rec.state === 'mastered'
                    ? `<span class="tag tag-vital">Mastered · ${formatInterval(rec.interval)}</span>`
                    : `<span class="tag tag-teal">Int ${formatInterval(rec.interval)}</span>`;

            const title = it.kind === 'question' ? it.subtopic : it.front;
            const kindLabel = it.visualCategory === 'anatomy'
              ? 'Anatomy Visual'
              : it.visualCategory === 'radiology'
                ? 'Radiology Visual'
                : it.kind === 'question'
                  ? 'Vignette Q'
                  : 'OR Card';
            return `
              <div class="deck-item" data-open-item="${it.id}" role="button" tabindex="0">
                <div style="min-width:0;">
                  <div class="deck-item-title">${esc(title)}</div>
                  <div class="deck-item-meta">
                    <span>${kindLabel}</span>
                    <span>·</span>
                    <span>${esc(DOMAIN_MAP[it.domain]?.short)}</span>
                    ${rec && rec.attempts > 0 ? `<span>·</span><span class="mono">EF ${rec.easeFactor.toFixed(2)}</span>` : ''}
                  </div>
                </div>
                <div style="flex-shrink:0;">${statusTag}</div>
              </div>
            `;
          }).join('');

      listEl.querySelectorAll('[data-open-item]').forEach((row) => {
        row.addEventListener('click', () => {
          const it = ITEM_MAP[row.dataset.openItem];
          if (it) navigate('cards', { startItem: it });
        });
      });
    }
  };

  updateList();

  host.querySelector('#browse-search')?.addEventListener('input', (e) => {
    browseQuery = e.target.value;
    updateList();
  });
  host.querySelector('#browse-filter')?.addEventListener('change', (e) => {
    browseFilter = e.target.value;
    updateList();
  });
}

// ============================================================================
// VIEW 5: REMINDERS, STUDY PLAN & IPHONE PWA SETTINGS
// ============================================================================

function renderPlanView() {
  const stats = computeStats(state, QUESTIONS, CARDS);
  const notifCap = getNotificationCapability();
  const s = state.settings;
  const recommendedDailyNew = stats.daysLeft > 0
    ? Math.max(2, Math.ceil(stats.newCount / Math.max(1, Math.min(stats.daysLeft - 7, 45))))
    : 10;

  viewContainer.innerHTML = `
    <div class="page-header">
      <div>
        <div class="eyebrow">iPhone PWA Notifications &amp; Cadence</div>
        <h1 class="page-title">Reminders &amp; Study Plan</h1>
        <p class="page-lead">Configure daily spaced-repetition nudges, Apple Calendar recurring alarms, and your ABSITE exam countdown.</p>
      </div>
    </div>

    <div class="plan-grid">
      <!-- Left Column: Reminder Schedule & iPhone Alerts -->
      <div style="display:flex;flex-direction:column;gap:16px;">
        <section class="surface surface-pad">
          <div class="vignette-meta">
            <div>
              <h2 style="font-size:1.05rem;">Daily Study Reminder Slots</h2>
              <p style="font-size:0.82rem;color:var(--ink-secondary);margin-top:2px;">Matched to surgical residency schedules (pre-rounds, OR turnovers, evening lock-in).</p>
            </div>
          </div>

          <div class="reminder-slot-list">
            ${s.slots.map((slot, idx) => `
              <div class="reminder-slot">
                <div style="flex:1;min-width:0;">
                  <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;margin-bottom:6px;">
                    <input type="time" class="text-input mono" data-slot-time="${idx}" value="${esc(slot.time)}" style="width:116px;min-height:36px;padding:4px 8px;">
                    <input type="text" class="text-input" data-slot-label="${idx}" value="${esc(slot.label)}" style="flex:1;min-width:130px;min-height:36px;padding:4px 10px;font-weight:600;">
                  </div>
                  <div class="day-pills">
                    ${DAY_SHORT.map((lbl, dIdx) => `
                      <button class="day-pill ${slot.days.includes(dIdx) ? 'active' : ''}" data-slot-day="${idx}:${dIdx}" aria-label="Toggle day ${lbl}">${lbl}</button>
                    `).join('')}
                    ${s.slots.length > 1 ? `<button class="btn btn-ghost btn-sm" data-slot-del="${idx}" style="margin-left:auto;color:var(--crimson);">Remove</button>` : ''}
                  </div>
                </div>
                <label class="switch" title="Enable reminder slot">
                  <input type="checkbox" data-slot-toggle="${idx}" ${slot.enabled ? 'checked' : ''}>
                  <span class="slider"></span>
                </label>
              </div>
            `).join('')}
          </div>

          <button class="btn btn-secondary btn-sm" id="btn-add-slot" style="margin-top:12px;">+ Add Reminder Time</button>
        </section>

        <!-- Native iPhone Calendar .ics Export -->
        <section class="surface surface-pad">
          <div class="vignette-meta">
            <h2 style="font-size:1.05rem;">Zero-Miss iPhone Lock-Screen Reminders</h2>
            <span class="tag tag-teal">iOS Recommended</span>
          </div>
          <p style="font-size:0.85rem;color:var(--ink-secondary);line-height:1.55;margin-bottom:14px;">
            Because iOS pauses background web scripts when Safari PWAs are closed, exporting your schedule to <strong>Apple Calendar (.ics)</strong> gives you guaranteed native iPhone lock-screen alarms with a direct 1-tap deep link straight into your Due Review Queue.
          </p>
          <div style="display:flex;gap:10px;flex-wrap:wrap;margin-bottom:16px;">
            <button class="btn btn-primary" id="btn-download-ics">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/></svg>
              Download Apple Calendar (.ics)
            </button>
            <button class="btn btn-secondary" id="btn-copy-deeplink">Copy Deep-Link URL</button>
          </div>

          <div style="padding:12px 14px;border-radius:var(--radius-sm);background:var(--bg-subtle);font-size:0.81rem;color:var(--ink-secondary);line-height:1.5;">
            <strong style="color:var(--ink-primary);display:block;margin-bottom:3px;">Optional: iPhone Shortcuts Automation</strong>
            Open Apple <em>Shortcuts</em> → <em>Automation</em> → <em>Time of Day</em> → Add Action <em>&ldquo;Open URLs&rdquo;</em> → paste <span class="mono" style="word-break:break-all;">${PWA_PUBLIC_URL}?tab=cards&amp;mode=due</span>.
          </div>
        </section>
      </div>

      <!-- Right Column: Web Push, Exam Countdown & Backup -->
      <div style="display:flex;flex-direction:column;gap:16px;">
        <section class="surface surface-pad">
          <div class="vignette-meta">
            <h2 style="font-size:1.05rem;">Browser / PWA Notifications</h2>
            <span class="tag ${notifCap.permission === 'granted' ? 'tag-vital' : 'tag-amber'}">${notifCap.permission === 'granted' ? 'Active' : notifCap.permission === 'ios-browser' ? 'Add to Home Screen' : 'Off'}</span>
          </div>
          <p style="font-size:0.84rem;color:var(--ink-secondary);margin-bottom:14px;line-height:1.5;">${esc(notifCap.message)}</p>
          <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:14px;">
            <button class="btn btn-primary btn-sm" id="btn-req-notif" ${!notifCap.supported || notifCap.permission === 'granted' ? 'disabled' : ''}>
              ${notifCap.permission === 'granted' ? 'Notifications Enabled' : 'Enable Notifications'}
            </button>
            <button class="btn btn-secondary btn-sm" id="btn-test-notif">Send Test Alert</button>
          </div>
          <label style="display:flex;align-items:center;justify-content:space-between;gap:10px;padding-top:12px;border-top:1px solid var(--border-hairline);font-size:0.86rem;">
            <span>Show Due Count on App Icon Badge</span>
            <span class="switch">
              <input type="checkbox" id="toggle-badge" ${s.badgeEnabled ? 'checked' : ''}>
              <span class="slider"></span>
            </span>
          </label>
        </section>

        <section class="surface surface-pad">
          <div class="vignette-meta">
            <h2 style="font-size:1.05rem;">ABSITE Exam Target</h2>
            <span class="tag tag-teal mono">${stats.daysLeft} days left</span>
          </div>
          <div class="form-group">
            <label class="form-label" for="plan-exam-date">ABSITE Exam Date</label>
            <input type="date" id="plan-exam-date" class="text-input mono" value="${esc(s.examDate)}">
          </div>
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;">
            <div class="form-group">
              <label class="form-label" for="plan-daily-goal">Daily Review Goal</label>
              <input type="number" id="plan-daily-goal" min="5" max="150" class="text-input mono" value="${s.dailyGoal}">
            </div>
            <div class="form-group">
              <label class="form-label" for="plan-daily-new">New Items / Day</label>
              <input type="number" id="plan-daily-new" min="1" max="50" class="text-input mono" value="${s.dailyNewLimit}">
            </div>
          </div>
          <div style="font-size:0.81rem;color:var(--ink-secondary);background:var(--bg-subtle);padding:10px 12px;border-radius:var(--radius-sm);">
            Recommended pace: <strong>${recommendedDailyNew} new items/day</strong> to finish all unseen ABSITE questions &amp; OR cards with buffer before exam week.
          </div>
        </section>

        <section class="surface surface-pad">
          <h2 style="font-size:1.05rem;margin-bottom:12px;">Appearance, iPhone Setup &amp; Backup</h2>
          <div style="display:flex;flex-direction:column;gap:10px;">
            <button class="btn btn-secondary" id="btn-plan-theme">
              Switch to ${state.theme === 'dark' ? 'Daylight Clinical Mode' : 'Night Float Dark Mode'}
            </button>
            <button class="btn btn-soft" id="btn-plan-install">iPhone &ldquo;Add to Home Screen&rdquo; Guide</button>
            <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;">
              <button class="btn btn-secondary btn-sm" id="btn-export-json">Export Backup (.json)</button>
              <label class="btn btn-secondary btn-sm" style="cursor:pointer;">
                Import Backup
                <input type="file" id="input-import-json" accept="application/json" hidden>
              </label>
            </div>
            <button class="btn btn-danger btn-sm" id="btn-reset-all">Reset All Study Progress</button>
          </div>
        </section>
      </div>
    </div>
  `;

  // Slot bindings
  viewContainer.querySelectorAll('[data-slot-time]').forEach((inp) => {
    inp.addEventListener('change', () => {
      const idx = Number(inp.dataset.slotTime);
      state.settings.slots[idx].time = inp.value;
      state.settings.slots[idx].lastFiredDate = null;
      saveState(state);
      showToast('Reminder time saved');
    });
  });
  viewContainer.querySelectorAll('[data-slot-label]').forEach((inp) => {
    inp.addEventListener('change', () => {
      const idx = Number(inp.dataset.slotLabel);
      state.settings.slots[idx].label = inp.value.trim() || 'Study Sprint';
      saveState(state);
    });
  });
  viewContainer.querySelectorAll('[data-slot-toggle]').forEach((cb) => {
    cb.addEventListener('change', () => {
      const idx = Number(cb.dataset.slotToggle);
      state.settings.slots[idx].enabled = cb.checked;
      saveState(state);
    });
  });
  viewContainer.querySelectorAll('[data-slot-day]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const [sIdx, dIdx] = btn.dataset.slotDay.split(':').map(Number);
      const days = state.settings.slots[sIdx].days;
      if (days.includes(dIdx)) {
        state.settings.slots[sIdx].days = days.filter((d) => d !== dIdx);
      } else {
        state.settings.slots[sIdx].days = [...days, dIdx].sort();
      }
      saveState(state);
      renderPlanView();
    });
  });
  viewContainer.querySelectorAll('[data-slot-del]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const idx = Number(btn.dataset.slotDel);
      state.settings.slots.splice(idx, 1);
      saveState(state);
      renderPlanView();
    });
  });
  viewContainer.querySelector('#btn-add-slot')?.addEventListener('click', () => {
    state.settings.slots.push({
      id: `slot-${Date.now()}`,
      label: 'Post-Call Quick Review',
      time: '17:30',
      days: [1, 2, 3, 4, 5],
      enabled: true,
      lastFiredDate: null
    });
    saveState(state);
    renderPlanView();
  });

  // Calendar .ics & Deep Link
  viewContainer.querySelector('#btn-download-ics')?.addEventListener('click', () => {
    const ok = downloadStudyCalendarICS(state);
    showToast(ok ? 'Downloaded scalpeliq-absite-reminders.ics — open to add to Apple Calendar!' : 'Enable at least one reminder slot first.');
  });
  viewContainer.querySelector('#btn-copy-deeplink')?.addEventListener('click', async () => {
    const link = `${PWA_PUBLIC_URL}?tab=cards&mode=due`;
    try {
      await navigator.clipboard.writeText(link);
      showToast('Copied Due Queue deep-link URL!');
    } catch {
      showToast(link);
    }
  });

  // Web Notifications & Badge
  viewContainer.querySelector('#btn-req-notif')?.addEventListener('click', async () => {
    const res = await requestNotificationPermission(state);
    showToast(res.granted ? 'Notifications enabled!' : 'Permission not granted.');
    renderPlanView();
  });
  viewContainer.querySelector('#btn-test-notif')?.addEventListener('click', () => {
    const st = computeStats(state, QUESTIONS, CARDS);
    triggerStudyNotification({
      title: 'ScalpelIQ · Test ABSITE Reminder',
      body: st.dueCount > 0
        ? `You have ${st.dueCount} spaced-repetition items ready for review.`
        : 'Your ABSITE reminder channel is working cleanly!',
      onFallbackBanner: showReminderBanner
    });
    showToast('Test reminder dispatched');
  });
  viewContainer.querySelector('#toggle-badge')?.addEventListener('change', (e) => {
    state.settings.badgeEnabled = e.target.checked;
    saveState(state);
    updateGlobalChrome();
  });

  // Exam target settings
  viewContainer.querySelector('#plan-exam-date')?.addEventListener('change', (e) => {
    state.settings.examDate = e.target.value;
    saveState(state);
    updateGlobalChrome();
    renderPlanView();
  });
  viewContainer.querySelector('#plan-daily-goal')?.addEventListener('change', (e) => {
    state.settings.dailyGoal = Math.max(5, Math.min(150, Number(e.target.value) || 20));
    saveState(state);
  });
  viewContainer.querySelector('#plan-daily-new')?.addEventListener('change', (e) => {
    state.settings.dailyNewLimit = Math.max(1, Math.min(50, Number(e.target.value) || 12));
    saveState(state);
  });

  // Appearance, Install, Export/Import, Reset
  viewContainer.querySelector('#btn-plan-theme')?.addEventListener('click', () => {
    applyTheme(state.theme === 'dark' ? 'light' : 'dark');
    renderPlanView();
  });
  viewContainer.querySelector('#btn-plan-install')?.addEventListener('click', openInstallModal);

  viewContainer.querySelector('#btn-export-json')?.addEventListener('click', () => {
    const blob = new Blob([exportProgressJSON(state)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `scalpeliq-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    showToast('Exported study progress backup');
  });
  viewContainer.querySelector('#input-import-json')?.addEventListener('change', (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        state = importProgressJSON(String(reader.result));
        applyTheme(state.theme || 'light');
        updateGlobalChrome();
        renderPlanView();
        showToast('Imported study progress successfully!');
      } catch {
        showToast('Could not import file — invalid JSON backup.');
      }
    };
    reader.readAsText(file);
  });

  let resetArmed = false;
  viewContainer.querySelector('#btn-reset-all')?.addEventListener('click', (e) => {
    if (!resetArmed) {
      resetArmed = true;
      e.target.textContent = 'Tap Again to Permanently Erase All Progress';
      return;
    }
    state = createDefaultState();
    saveState(state);
    activeQuiz = null;
    reviewSession = null;
    applyTheme('light');
    updateGlobalChrome();
    renderPlanView();
    showToast('All study progress reset');
  });
}

// ============================================================================
// MODALS, BANNERS, KEYBOARD SHORTCUTS & BOOTSTRAP
// ============================================================================

function showReminderBanner(title, text) {
  const titleEl = document.getElementById('reminder-banner-title');
  const textEl = document.getElementById('reminder-banner-text');
  if (titleEl) titleEl.textContent = title;
  if (textEl) textEl.textContent = text;
  if (reminderBanner) reminderBanner.hidden = false;
}

function openInstallModal() {
  const noteEl = document.getElementById('install-status-note');
  if (noteEl) {
    if (isStandalonePWA()) {
      noteEl.textContent = 'Installed! You are running ScalpelIQ in standalone Home Screen app mode with full offline caching.';
    } else if (isIOSDevice()) {
      noteEl.textContent = 'iPhone / iPad detected — follow the 4 Safari steps below to add ScalpelIQ to your Home Screen.';
    } else {
      noteEl.textContent = 'Copy or open this link in Safari on your iPhone, then tap Share → Add to Home Screen.';
    }
  }
  installModal.hidden = false;
}

function closeInstallModal() {
  installModal.hidden = true;
}

function renderVisualLightbox() {
  const plate = getVisualPlate(lightboxState.plateId);
  if (!plate || !visualLightbox) return;
  const titleEl = document.getElementById('lightbox-title');
  const capEl = document.getElementById('lightbox-caption');
  const stageEl = document.getElementById('lightbox-stage');
  const lblBtn = document.getElementById('btn-lightbox-labels');

  if (titleEl) titleEl.textContent = plate.modality;
  if (capEl) capEl.textContent = plate.caption;
  if (stageEl) stageEl.innerHTML = plate.render(lightboxState.showLabels);
  if (lblBtn) {
    lblBtn.hidden = !lightboxState.canToggleLabels;
    lblBtn.textContent = lightboxState.showLabels ? 'Labels: On' : 'Labels: Off';
    lblBtn.classList.toggle('active', lightboxState.showLabels);
  }
}

function openVisualLightbox({ plateId, showLabels, canToggleLabels, onSyncLabels }) {
  if (!getVisualPlate(plateId) || !visualLightbox) return;
  lightboxState = { plateId, showLabels, canToggleLabels, onSyncLabels };
  renderVisualLightbox();
  visualLightbox.hidden = false;
}

function closeVisualLightbox() {
  if (visualLightbox) visualLightbox.hidden = true;
}

function bindVisualExhibits(root, { showLabels, canToggleLabels, onToggleLabels }) {
  root.querySelectorAll('[data-visual-toggle-labels]').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      if (typeof onToggleLabels === 'function') onToggleLabels(!showLabels);
    });
  });

  root.querySelectorAll('[data-visual-zoom]').forEach((el) => {
    el.addEventListener('click', () => {
      openVisualLightbox({
        plateId: el.dataset.visualZoom,
        showLabels,
        canToggleLabels,
        onSyncLabels: onToggleLabels
      });
    });
  });
}

function bindGlobalListeners() {
  // Navigation tabs (rail + mobile bottom bar)
  document.querySelectorAll('[data-tab]').forEach((btn) => {
    btn.addEventListener('click', () => navigate(btn.dataset.tab));
  });

  // Theme toggles
  const toggleTheme = () => {
    applyTheme(state.theme === 'dark' ? 'light' : 'dark');
    showToast(state.theme === 'dark' ? 'Night Float dark mode active' : 'Daylight clinical mode active');
    if (currentTab === 'plan') renderPlanView();
  };
  document.getElementById('btn-theme-rail')?.addEventListener('click', toggleTheme);
  document.getElementById('btn-theme-top')?.addEventListener('click', toggleTheme);

  // Install modal triggers
  document.getElementById('btn-install-rail')?.addEventListener('click', openInstallModal);
  document.getElementById('btn-install-top')?.addEventListener('click', openInstallModal);
  document.getElementById('btn-close-install')?.addEventListener('click', closeInstallModal);
  installModal?.addEventListener('click', (e) => {
    if (e.target === installModal) closeInstallModal();
  });

  // Visual Lightbox modal triggers
  document.getElementById('btn-close-lightbox')?.addEventListener('click', closeVisualLightbox);
  visualLightbox?.addEventListener('click', (e) => {
    if (e.target === visualLightbox) closeVisualLightbox();
  });
  document.getElementById('btn-lightbox-labels')?.addEventListener('click', () => {
    if (!lightboxState.canToggleLabels) return;
    lightboxState.showLabels = !lightboxState.showLabels;
    renderVisualLightbox();
    if (typeof lightboxState.onSyncLabels === 'function') {
      lightboxState.onSyncLabels(lightboxState.showLabels);
    }
  });

  document.getElementById('btn-copy-pwa-url')?.addEventListener('click', async () => {
    const inp = document.getElementById('pwa-share-url');
    try {
      await navigator.clipboard.writeText(inp.value);
      showToast('iPhone PWA link copied!');
    } catch {
      inp.select();
      showToast('Select and copy the link above');
    }
  });

  // Reminder Banner Actions
  document.getElementById('btn-banner-start')?.addEventListener('click', () => {
    reminderBanner.hidden = true;
    navigate('cards', { startDue: true, includeNew: true });
  });
  document.getElementById('btn-banner-dismiss')?.addEventListener('click', () => {
    reminderBanner.hidden = true;
  });

  // Offline / Online badge
  const syncOnline = () => {
    const ind = document.getElementById('offline-indicator');
    if (ind) ind.hidden = navigator.onLine;
  };
  window.addEventListener('online', syncOnline);
  window.addEventListener('offline', syncOnline);
  syncOnline();

  // Keyboard shortcuts (Escape closes modals; Space/1-4 for flashcards)
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (visualLightbox && !visualLightbox.hidden) {
        closeVisualLightbox();
        return;
      }
      if (installModal && !installModal.hidden) {
        closeInstallModal();
        return;
      }
    }
    if (['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement?.tagName)) return;
    if (currentTab === 'cards' && cardsSubtab !== 'browse' && reviewSession) {
      const item = reviewSession.queue[reviewSession.index];
      if (!item) return;
      const host = viewContainer.querySelector('#cards-subview');
      if (item.kind === 'flashcard' && !reviewSession.revealed && e.code === 'Space') {
        e.preventDefault();
        reviewSession.revealed = true;
        renderReviewStage(host);
      } else if (reviewSession.revealed && ['1', '2', '3', '4'].includes(e.key)) {
        e.preventDefault();
        applySRSGradeAndAdvance(Number(e.key), host);
      }
    }
  });
}

function registerServiceWorker() {
  if (!('serviceWorker' in navigator)) return;
  navigator.serviceWorker.register('./sw.js').catch(() => {});
  navigator.serviceWorker.addEventListener('message', (event) => {
    if (event.data?.type === 'OPEN_DUE_QUEUE') {
      navigate('cards', { startDue: true, includeNew: true });
    }
  });
}

function boot() {
  applyTheme(state.theme || 'light');
  bindGlobalListeners();
  registerServiceWorker();

  // Handle URL deep-links (from PWA shortcuts or Apple Calendar .ics alarms)
  const params = new URLSearchParams(window.location.search);
  const tabParam = params.get('tab');
  const modeParam = params.get('mode');

  if (tabParam === 'cards' || tabParam === 'review') {
    navigate('cards', { startDue: modeParam === 'due' || tabParam === 'review', includeNew: true });
  } else if (tabParam && ['home', 'quiz', 'tools', 'plan'].includes(tabParam)) {
    navigate(tabParam);
  } else {
    navigate('home');
  }

  // Start reminder scheduler
  startReminderWatcher(
    () => state,
    () => computeStats(state, QUESTIONS, CARDS).dueCount,
    showReminderBanner
  );
}

boot();
