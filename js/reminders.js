// ============================================================================
// ScalpelIQ — Multi-Layer Study Reminders (Web Push, App Badge & iPhone .ics)
// ============================================================================

import { todayKey, saveState } from './sm2.js';

export const PWA_PUBLIC_URL = 'https://alidaneshmand1984.github.io/absite-prep/';

export function isIOSDevice() {
  return /iPad|iPhone|iPod/.test(navigator.userAgent) ||
    (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
}

export function isStandalonePWA() {
  return Boolean(
    window.navigator.standalone ||
    window.matchMedia('(display-mode: standalone)').matches
  );
}

export function getNotificationCapability() {
  const supported = 'Notification' in window;
  const ios = isIOSDevice();
  const standalone = isStandalonePWA();

  if (ios && !standalone) {
    return {
      supported: false,
      permission: 'ios-browser',
      message: 'On iPhone, open this app from your Home Screen icon ("Add to Home Screen") to unlock native iOS Web Notifications — or download the recurring Apple Calendar (.ics) reminders below.'
    };
  }
  if (!supported) {
    return {
      supported: false,
      permission: 'unsupported',
      message: 'Browser notifications are unavailable here. Use the recurring Apple Calendar (.ics) export below for native lock-screen alerts.'
    };
  }
  return {
    supported: true,
    permission: Notification.permission,
    message:
      Notification.permission === 'granted'
        ? 'Notifications are active. Alerts will also appear in-app and update your icon badge.'
        : Notification.permission === 'denied'
          ? 'Notifications were blocked in browser/iOS settings. Re-enable them in Settings → Notifications → ScalpelIQ, or use the Apple Calendar (.ics) reminders.'
          : 'Enable notifications to get timed ABSITE spaced-repetition nudges.'
  };
}

export async function requestNotificationPermission(state) {
  if (!('Notification' in window)) {
    return { granted: false, reason: 'unsupported' };
  }
  try {
    const result = await Notification.requestPermission();
    state.settings.notificationsEnabled = result === 'granted';
    saveState(state);
    return { granted: result === 'granted', permission: result };
  } catch {
    return { granted: false, reason: 'error' };
  }
}

export async function triggerStudyNotification({ title, body, url = './?tab=cards&mode=due', onFallbackBanner }) {
  if (typeof onFallbackBanner === 'function') {
    onFallbackBanner(title, body);
  }

  if (!('Notification' in window) || Notification.permission !== 'granted') {
    return false;
  }

  const options = {
    body,
    icon: './icons/icon-192.png',
    badge: './icons/favicon-32.png',
    tag: 'scalpeliq-study-reminder',
    renotify: true,
    data: { url }
  };

  try {
    if ('serviceWorker' in navigator) {
      const reg = await navigator.serviceWorker.getRegistration();
      if (reg && reg.showNotification) {
        await reg.showNotification(title, options);
        return true;
      }
    }
    new Notification(title, options);
    return true;
  } catch {
    return false;
  }
}

export function syncAppBadge(state, dueCount) {
  if (!('setAppBadge' in navigator)) return;
  try {
    if (state.settings.badgeEnabled && dueCount > 0) {
      navigator.setAppBadge(dueCount).catch(() => {});
    } else if ('clearAppBadge' in navigator) {
      navigator.clearAppBadge().catch(() => {});
    }
  } catch {
    // Unsupported on current platform
  }
}

/**
 * Checks enabled reminder slots against current local clock & fires once per slot per day.
 */
export function startReminderWatcher(getState, getDueCount, onBanner) {
  function checkNow() {
    const state = getState();
    const now = new Date();
    const dayOfWeek = now.getDay();
    const today = todayKey(now);
    const nowMinutes = now.getHours() * 60 + now.getMinutes();
    const dueCount = getDueCount();

    let updated = false;
    for (const slot of state.settings.slots) {
      if (!slot.enabled) continue;
      if (!Array.isArray(slot.days) || !slot.days.includes(dayOfWeek)) continue;
      if (slot.lastFiredDate === today) continue;

      const [hh, mm] = (slot.time || '08:00').split(':').map(Number);
      const slotMinutes = hh * 60 + mm;

      // Trigger if within a 90-minute window past the scheduled slot time
      if (nowMinutes >= slotMinutes && nowMinutes <= slotMinutes + 90) {
        slot.lastFiredDate = today;
        updated = true;
        const body = dueCount > 0
          ? `You have ${dueCount} spaced-repetition item${dueCount === 1 ? '' : 's'} due. Knock out a 5-minute ABSITE sprint.`
          : `Time for "${slot.label}" — start a fresh 10-question ABSITE block or rapid-fire OR deck.`;

        triggerStudyNotification({
          title: `ScalpelIQ · ${slot.label}`,
          body,
          onFallbackBanner: onBanner
        });
        break;
      }
    }

    if (updated) {
      saveState(state);
    }
  }

  // Run shortly after boot, every 45s, and whenever the PWA returns to foreground
  const bootTimer = setTimeout(checkNow, 2500);
  const interval = setInterval(checkNow, 45000);
  const visHandler = () => {
    if (document.visibilityState === 'visible') checkNow();
  };
  document.addEventListener('visibilitychange', visHandler);

  return () => {
    clearTimeout(bootTimer);
    clearInterval(interval);
    document.removeEventListener('visibilitychange', visHandler);
  };
}

/**
 * Generates an RFC 5545 recurring iPhone Calendar (.ics) file with VALARM alerts
 * and deep-links straight back into ScalpelIQ's Due Spaced Repetition Queue.
 */
export function generateStudyCalendarICS(state) {
  const icsDays = ['SU', 'MO', 'TU', 'WE', 'TH', 'FR', 'SA'];
  const enabledSlots = (state.settings.slots || []).filter((s) => s.enabled && s.days?.length);

  if (enabledSlots.length === 0) {
    return null;
  }

  const now = new Date();
  const stamp = now.toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z';
  const examDate = state.settings.examDate || '';
  const untilStr = examDate
    ? examDate.replace(/-/g, '') + 'T235959Z'
    : '';

  const lines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//ScalpelIQ//ABSITE Study Reminders//EN',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    'X-WR-CALNAME:ScalpelIQ ABSITE Prep'
  ];

  enabledSlots.forEach((slot, idx) => {
    const [hh, mm] = (slot.time || '07:00').split(':').map((v) => String(v).padStart(2, '0'));
    const start = new Date();
    start.setHours(Number(hh), Number(mm), 0, 0);
    if (start.getTime() < Date.now() - 60000) {
      start.setDate(start.getDate() + 1);
    }
    const end = new Date(start.getTime() + 15 * 60 * 1000);

    const fmtLocal = (d) =>
      `${d.getFullYear()}${String(d.getMonth() + 1).padStart(2, '0')}${String(d.getDate()).padStart(2, '0')}T` +
      `${String(d.getHours()).padStart(2, '0')}${String(d.getMinutes()).padStart(2, '0')}00`;

    const byDay = slot.days.map((d) => icsDays[d]).join(',');
    const rrule = untilStr
      ? `RRULE:FREQ=WEEKLY;BYDAY=${byDay};UNTIL=${untilStr}`
      : `RRULE:FREQ=WEEKLY;BYDAY=${byDay}`;

    const deepLink = `${PWA_PUBLIC_URL}?tab=cards&mode=due`;

    lines.push(
      'BEGIN:VEVENT',
      `UID:scalpeliq-${slot.id}-${idx}@alidaneshmand1984.github.io`,
      `DTSTAMP:${stamp}`,
      `DTSTART:${fmtLocal(start)}`,
      `DTEND:${fmtLocal(end)}`,
      rrule,
      `SUMMARY:ScalpelIQ ABSITE: ${slot.label}`,
      `DESCRIPTION:Open your SM-2 spaced repetition queue & daily ABSITE sprint:\\n${deepLink}`,
      `URL:${deepLink}`,
      'BEGIN:VALARM',
      'ACTION:DISPLAY',
      `DESCRIPTION:ScalpelIQ ABSITE Review — ${slot.label}`,
      'TRIGGER:PT0M',
      'END:VALARM',
      'END:VEVENT'
    );
  });

  lines.push('END:VCALENDAR');
  return lines.join('\r\n');
}

export function downloadStudyCalendarICS(state) {
  const ics = generateStudyCalendarICS(state);
  if (!ics) return false;
  const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'scalpeliq-absite-reminders.ics';
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(url), 1500);
  return true;
}
