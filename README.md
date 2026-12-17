# ScalpelIQ — General Surgery ABSITE Prep PWA

An interactive, offline-first Progressive Web App (PWA) for General Surgery residents preparing for the **ABSITE (American Board of Surgery In-Training Examination)**, built for fast daily sprints on iPhone, iPad, and desktop.

**Live iPhone PWA Link:** https://alidaneshmand1984.github.io/absite-prep/

---

## Install on iPhone (Safari PWA)

1. Open **https://alidaneshmand1984.github.io/absite-prep/** in **Apple Safari** on your iPhone.
2. Tap the **Share** button (square with upward arrow).
3. Scroll down and tap **Add to Home Screen**, then tap **Add**.
4. Launch **ScalpelIQ** from your Home Screen icon for full-screen offline use in the hospital/OR, Home Screen due-count badges, and iOS Web Notifications.

---

## Core Features

- **SCORE-Aligned Clinical Vignette Bank (60 Questions):** Covers all 10 ABSITE domains (Trauma & SCC, Foregut & Small Bowel, Colorectal & Anorectal, HPB, Endocrine, Breast/Melanoma/Sarcoma, Vascular, Hernia & Soft Tissue, Pediatric & Thoracic, Perioperative/Fluids/Biostatistics) with realistic vitals/labs, NBME-style distractor strikethrough, option-by-option rationales, ABSITE bottom lines, and high-yield clinical pearls.
- **Timed ABSITE & Tutor Quiz Modes:** Practice at realistic exam pace (72 sec/question) with question flagging, navigator grid, SCORE domain breakdown, estimated percentile band, and 1-click **"Queue Missed in Spaced Repetition"**.
- **True SM-2 Spaced Repetition Engine:** 4-grade recall (`Again`, `Hard`, `Good`, `Easy`) with live interval previews, automatic ease-factor tuning, intraday re-queuing on lapses, 14-day workload forecast, daily streak tracking, and automatic **Weak-Spot (Leech)** detection for items missed ≥3 times.
- **OR Rapid-Fire Pimping Flashcards (50 Cards):** High-yield surgical margins, nerve injuries, staging cutoffs, and board buzzwords built for 2-minute sprints between cases.
- **Multi-Layer iPhone Study Reminders:**
  - Customizable multi-slot daily schedules (Pre-Rounds, Between-Cases, Evening Review) with day-of-week toggles.
  - Web Notifications API + Home Screen App Icon Badges (`navigator.setAppBadge`) when installed as an iOS PWA.
  - **1-Tap Recurring Apple Calendar (`.ics`) Export** with native `VALARM` alerts and deep links (`?tab=cards&mode=due`) straight into your Due Review Queue for zero-miss iPhone lock-screen reminders.
- **Surgical Calculators & Rapid Reference Tables:** Interactive Parkland/ABA Burn Resuscitation calculator, Child-Pugh surgical mortality estimator, TEG-guided transfusion matrix, and ABSITE classification tables (Melanoma margins, Hinchey, Strasberg BDI, Shock hemodynamics, Neck zones).
- **Daylight Clinical & Night Float Dark Mode:** High-legibility surgical typography (`Instrument Serif`, `Plus Jakarta Sans`, `JetBrains Mono`), 100% offline Service Worker caching, and JSON progress backup/restore.
