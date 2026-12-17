// ============================================================================
// ScalpelIQ — True SM-2 Spaced Repetition Engine & Progress Persistence
// ============================================================================

const STORAGE_KEY = 'scalpeliq_absite_state_v1';
const DAY_MS = 24 * 60 * 60 * 1000;
const MIN_MS = 60 * 1000;

export function todayKey(date = new Date()) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function defaultExamDate() {
  // Next ABSITE exam is typically the last Friday of January
  const now = new Date();
  let year = now.getFullYear();
  if (now.getMonth() > 0 || (now.getMonth() === 0 && now.getDate() > 25)) {
    year += 1;
  }
  // Find last Friday of January
  const lastJan = new Date(year, 0, 31);
  while (lastJan.getDay() !== 5) {
    lastJan.setDate(lastJan.getDate() - 1);
  }
  return todayKey(lastJan);
}

export function createDefaultState() {
  return {
    version: 1,
    theme: 'light',
    srs: {},          // itemId -> { easeFactor, interval, repetitions, lapses, dueAt, lastReviewed, lastGrade, attempts, correct, state }
    bookmarks: [],    // itemIds
    dailyLog: {},     // 'YYYY-MM-DD' -> { reviews, correct, newCards }
    quizHistory: [],  // [{ date, mode, total, correct, pct, durationSec, domains }]
    settings: {
      examDate: defaultExamDate(),
      pgyLevel: 'All',
      dailyGoal: 20,
      dailyNewLimit: 12,
      badgeEnabled: true,
      notificationsEnabled: false,
      slots: [
        { id: 'slot-am', label: 'Pre-Rounds Warmup', time: '06:15', days: [1, 2, 3, 4, 5], enabled: true, lastFiredDate: null },
        { id: 'slot-noon', label: 'Between-Cases Sprint', time: '12:30', days: [1, 2, 3, 4, 5, 6], enabled: true, lastFiredDate: null },
        { id: 'slot-pm', label: 'Evening Spaced Review', time: '20:00', days: [0, 1, 2, 3, 4, 5, 6], enabled: true, lastFiredDate: null }
      ]
    }
  };
}

export function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return createDefaultState();
    const parsed = JSON.parse(raw);
    const def = createDefaultState();
    return {
      ...def,
      ...parsed,
      settings: {
        ...def.settings,
        ...(parsed.settings || {}),
        slots: Array.isArray(parsed.settings?.slots) && parsed.settings.slots.length
          ? parsed.settings.slots
          : def.settings.slots
      },
      srs: parsed.srs || {},
      bookmarks: Array.isArray(parsed.bookmarks) ? parsed.bookmarks : [],
      dailyLog: parsed.dailyLog || {},
      quizHistory: Array.isArray(parsed.quizHistory) ? parsed.quizHistory : []
    };
  } catch {
    return createDefaultState();
  }
}

export function saveState(state) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Storage quota exceeded or private mode
  }
}

export function getCardRecord(state, itemId) {
  return state.srs[itemId] || {
    easeFactor: 2.5,
    interval: 0,       // in days (fractional for intraday learning steps)
    repetitions: 0,
    lapses: 0,
    dueAt: 0,
    lastReviewed: 0,
    lastGrade: null,
    attempts: 0,
    correct: 0,
    state: 'new'       // 'new' | 'learning' | 'review' | 'mastered'
  };
}

/**
 * Core SM-2 calculation for 4-grade recall:
 * 1 = Again (lapse/re-learn in 10 min)
 * 2 = Hard  (shortened interval, EF -0.15)
 * 3 = Good  (standard SM-2: 1d -> 6d -> interval * EF)
 * 4 = Easy  (boosted interval * 1.3, EF +0.15)
 */
export function computeNextSM2(record, grade, now = Date.now()) {
  let { easeFactor, interval, repetitions, lapses } = record;
  easeFactor = typeof easeFactor === 'number' ? easeFactor : 2.5;
  interval = typeof interval === 'number' ? interval : 0;
  repetitions = typeof repetitions === 'number' ? repetitions : 0;
  lapses = typeof lapses === 'number' ? lapses : 0;

  let nextIntervalDays = 1;
  let dueAt = now;
  let nextState = 'learning';

  if (grade === 1) {
    // Again: reset repetitions, record lapse if previously graduated
    if (repetitions > 0 || record.attempts > 0) {
      lapses += 1;
    }
    repetitions = 0;
    easeFactor = Math.max(1.3, Number((easeFactor - 0.20).toFixed(2)));
    nextIntervalDays = 10 / (24 * 60); // 10 minutes
    dueAt = now + 10 * MIN_MS;
    nextState = 'learning';
  } else if (grade === 2) {
    // Hard
    easeFactor = Math.max(1.3, Number((easeFactor - 0.15).toFixed(2)));
    if (repetitions === 0) {
      nextIntervalDays = 0.5; // 12 hours
      dueAt = now + 12 * 60 * MIN_MS;
      nextState = 'learning';
    } else if (repetitions === 1) {
      nextIntervalDays = 3;
      dueAt = now + 3 * DAY_MS;
      nextState = 'review';
    } else {
      nextIntervalDays = Math.max(1, Math.round(interval * 1.2));
      dueAt = now + nextIntervalDays * DAY_MS;
      nextState = nextIntervalDays >= 21 ? 'mastered' : 'review';
    }
    repetitions += 1;
  } else if (grade === 3) {
    // Good (classic SM-2 progression)
    if (repetitions === 0) {
      nextIntervalDays = 1;
    } else if (repetitions === 1) {
      nextIntervalDays = 6;
    } else {
      nextIntervalDays = Math.max(interval + 1, Math.round(interval * easeFactor));
    }
    repetitions += 1;
    dueAt = now + nextIntervalDays * DAY_MS;
    nextState = nextIntervalDays >= 21 ? 'mastered' : 'review';
  } else {
    // Easy (grade 4)
    easeFactor = Math.min(3.2, Number((easeFactor + 0.15).toFixed(2)));
    if (repetitions === 0) {
      nextIntervalDays = 4;
    } else if (repetitions === 1) {
      nextIntervalDays = 10;
    } else {
      nextIntervalDays = Math.max(interval + 2, Math.round(interval * easeFactor * 1.3));
    }
    repetitions += 1;
    dueAt = now + nextIntervalDays * DAY_MS;
    nextState = nextIntervalDays >= 21 ? 'mastered' : 'review';
  }

  return {
    ...record,
    easeFactor,
    interval: nextIntervalDays,
    repetitions,
    lapses,
    dueAt,
    lastReviewed: now,
    lastGrade: grade,
    attempts: (record.attempts || 0) + 1,
    correct: (record.correct || 0) + (grade >= 3 ? 1 : 0),
    state: nextState
  };
}

export function formatInterval(days) {
  if (days < 1 / 24) {
    const mins = Math.max(1, Math.round(days * 24 * 60));
    return `${mins}m`;
  }
  if (days < 1) {
    const hrs = Math.max(1, Math.round(days * 24));
    return `${hrs}h`;
  }
  if (days < 30) {
    const d = Math.round(days);
    return `${d}d`;
  }
  if (days < 365) {
    const mo = (days / 30).toFixed(1).replace(/\.0$/, '');
    return `${mo}mo`;
  }
  const yr = (days / 365).toFixed(1).replace(/\.0$/, '');
  return `${yr}y`;
}

export function previewGrades(state, itemId) {
  const rec = getCardRecord(state, itemId);
  return {
    1: formatInterval(computeNextSM2(rec, 1).interval),
    2: formatInterval(computeNextSM2(rec, 2).interval),
    3: formatInterval(computeNextSM2(rec, 3).interval),
    4: formatInterval(computeNextSM2(rec, 4).interval)
  };
}

export function recordReview(state, itemId, grade, now = Date.now()) {
  const prev = getCardRecord(state, itemId);
  const wasNew = prev.state === 'new';
  const next = computeNextSM2(prev, grade, now);
  state.srs[itemId] = next;

  const key = todayKey(new Date(now));
  if (!state.dailyLog[key]) {
    state.dailyLog[key] = { reviews: 0, correct: 0, newCards: 0 };
  }
  state.dailyLog[key].reviews += 1;
  if (grade >= 3) state.dailyLog[key].correct += 1;
  if (wasNew) state.dailyLog[key].newCards += 1;

  saveState(state);
  return next;
}

export function enrollMissedIntoSRS(state, itemIds) {
  const now = Date.now();
  let added = 0;
  for (const id of itemIds) {
    const rec = getCardRecord(state, id);
    state.srs[id] = {
      ...rec,
      repetitions: 0,
      lapses: rec.lapses + (rec.attempts > 0 ? 1 : 0),
      easeFactor: Math.max(1.3, Number((rec.easeFactor - 0.15).toFixed(2))),
      interval: 10 / (24 * 60),
      dueAt: now, // Due immediately!
      lastReviewed: now,
      lastGrade: 1,
      attempts: rec.attempts + 1,
      state: 'learning'
    };
    added++;
  }
  saveState(state);
  return added;
}

export function toggleBookmark(state, itemId) {
  const idx = state.bookmarks.indexOf(itemId);
  if (idx >= 0) {
    state.bookmarks.splice(idx, 1);
  } else {
    state.bookmarks.push(itemId);
  }
  saveState(state);
  return idx < 0;
}

export function isItemDue(state, itemId, now = Date.now()) {
  const rec = state.srs[itemId];
  if (!rec || rec.state === 'new') return false;
  return rec.dueAt <= now;
}

export function isLeech(state, itemId) {
  const rec = state.srs[itemId];
  return Boolean(rec && rec.lapses >= 3);
}

/**
 * Builds today's prioritized spaced repetition queue:
 * 1. Overdue / due learning & review items (most overdue first)
 * 2. Up to remaining dailyNewLimit unseen items (balanced across domains)
 */
export function buildDailyDueQueue(state, allItems, includeNew = true, now = Date.now()) {
  const dueItems = [];
  const newItems = [];

  for (const item of allItems) {
    const rec = state.srs[item.id];
    if (!rec || rec.state === 'new') {
      newItems.push(item);
    } else if (rec.dueAt <= now) {
      dueItems.push({ item, dueAt: rec.dueAt, lapses: rec.lapses || 0 });
    }
  }

  // Sort due items: learning/lapsed & most overdue first
  dueItems.sort((a, b) => a.dueAt - b.dueAt);
  const queue = dueItems.map((d) => d.item);

  if (includeNew) {
    const today = state.dailyLog[todayKey(new Date(now))] || { newCards: 0 };
    const remainingNew = Math.max(0, (state.settings.dailyNewLimit || 12) - today.newCards);
    if (remainingNew > 0 && newItems.length > 0) {
      // Interleave across domains so each daily session covers multiple ABSITE topics
      const byDomain = {};
      for (const it of newItems) {
        if (!byDomain[it.domain]) byDomain[it.domain] = [];
        byDomain[it.domain].push(it);
      }
      const domainKeys = Object.keys(byDomain);
      let added = 0;
      let round = 0;
      while (added < remainingNew && round < 200) {
        let progressed = false;
        for (const dk of domainKeys) {
          if (added >= remainingNew) break;
          if (byDomain[dk].length > 0) {
            queue.push(byDomain[dk].shift());
            added++;
            progressed = true;
          }
        }
        if (!progressed) break;
        round++;
      }
    }
  }

  return queue;
}

export function computeStreak(state) {
  let streak = 0;
  const cursor = new Date();
  cursor.setHours(12, 0, 0, 0);

  // If no review yet today, start counting from yesterday so streak doesn't appear broken at 7 AM
  const todayReviews = state.dailyLog[todayKey(cursor)]?.reviews || 0;
  if (todayReviews === 0) {
    cursor.setDate(cursor.getDate() - 1);
  }

  while (true) {
    const k = todayKey(cursor);
    if (state.dailyLog[k] && state.dailyLog[k].reviews > 0) {
      streak++;
      cursor.setDate(cursor.getDate() - 1);
    } else {
      break;
    }
  }
  return streak;
}

export function daysUntilExam(examDateStr) {
  if (!examDateStr) return 0;
  const target = new Date(`${examDateStr}T08:00:00`);
  const now = new Date();
  const diff = Math.ceil((target.getTime() - now.getTime()) / DAY_MS);
  return Math.max(0, diff);
}

export function get14DayForecast(state, allItems) {
  const now = new Date();
  const startOfToday = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime();
  const days = [];
  const dayLabels = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  for (let i = 0; i < 14; i++) {
    const d = new Date(startOfToday + i * DAY_MS);
    days.push({
      offset: i,
      label: i === 0 ? 'Now' : dayLabels[d.getDay()],
      dateKey: todayKey(d),
      count: 0
    });
  }

  for (const item of allItems) {
    const rec = state.srs[item.id];
    if (!rec || rec.state === 'new') continue;
    const diffDays = Math.floor((rec.dueAt - startOfToday) / DAY_MS);
    if (diffDays <= 0) {
      days[0].count += 1;
    } else if (diffDays < 14) {
      days[diffDays].count += 1;
    }
  }

  return days;
}

export function computeStats(state, questions, flashcards) {
  const now = Date.now();
  const allItems = [...questions, ...flashcards];
  let dueCount = 0;
  let learningCount = 0;
  let masteredCount = 0;
  let seenCount = 0;
  let leechCount = 0;
  let totalAttempts = 0;
  let totalCorrect = 0;

  for (const item of allItems) {
    const rec = state.srs[item.id];
    if (!rec || rec.state === 'new') continue;
    seenCount++;
    totalAttempts += rec.attempts || 0;
    totalCorrect += rec.correct || 0;
    if (rec.dueAt <= now) dueCount++;
    if (rec.state === 'learning') learningCount++;
    if (rec.state === 'mastered') masteredCount++;
    if (rec.lapses >= 3) leechCount++;
  }

  const todayStats = state.dailyLog[todayKey()] || { reviews: 0, correct: 0, newCards: 0 };
  const accuracy = totalAttempts > 0 ? Math.round((totalCorrect / totalAttempts) * 100) : null;

  return {
    totalItems: allItems.length,
    seenCount,
    newCount: allItems.length - seenCount,
    dueCount,
    learningCount,
    masteredCount,
    leechCount,
    accuracy,
    todayReviews: todayStats.reviews,
    todayNew: todayStats.newCards,
    streak: computeStreak(state),
    daysLeft: daysUntilExam(state.settings.examDate)
  };
}

export function exportProgressJSON(state) {
  return JSON.stringify(state, null, 2);
}

export function importProgressJSON(rawStr) {
  const parsed = JSON.parse(rawStr);
  if (!parsed || typeof parsed !== 'object' || typeof parsed.srs !== 'object') {
    throw new Error('Invalid ScalpelIQ backup file.');
  }
  const merged = {
    ...createDefaultState(),
    ...parsed,
    settings: {
      ...createDefaultState().settings,
      ...(parsed.settings || {})
    }
  };
  saveState(merged);
  return merged;
}
