'use strict';

(() => {
  const COURSE = window.STUDY_COURSE;
  const MATH_HTML = window.MATH_HTML || {};

  if (!COURSE || !Array.isArray(COURSE.days)) {
    document.getElementById('lessonCard').innerHTML =
      '<div class="card"><h2>Course data not found</h2><p>Make sure <code>course/app_data.js</code> is present in the workspace.</p></div>';
    return;
  }

  const ASSET_ROOT = 'course/';
  const STORAGE_KEY = 'math2320-readiness-v2'; // Preserves earlier progress across v2 -> v3
  const PREFS_KEY = 'math2320-ui-prefs-v1';
  const AUDIO_CACHE_NAME = 'math2320-audio-v3';
  const SUPPORTS_CACHE_API =
    typeof window !== 'undefined' &&
    'caches' in window &&
    (window.location.protocol === 'https:' || window.location.protocol === 'http:');
  const DAYS = COURSE.days;
  const SOURCES_BY_ID = Object.fromEntries((COURSE.sources || []).map((s) => [s.id, s]));

  /* ========================================================================
     DOM References
     ======================================================================== */
  const $ = (id) => document.getElementById(id);

  const els = {
    topDayNum: $('topDayNum'),
    topDayDate: $('topDayDate'),
    todayBadge: $('todayBadge'),
    offlineStatusPill: $('offlineStatusPill'),
    jumpTodayBtn: $('jumpTodayBtn'),
    dayPickerBtn: $('dayPickerBtn'),
    themeToggleBtn: $('themeToggleBtn'),
    themeIconSun: $('themeIconSun'),
    themeIconMoon: $('themeIconMoon'),
    topSwipeHandle: $('topSwipeHandle'),
    bottomSwipeHandle: $('bottomSwipeHandle'),
    bottomDockMeta: $('bottomDockMeta'),
    lessonStage: $('lessonStage'),
    lessonScroller: $('lessonScroller'),
    lessonCard: $('lessonCard'),
    pullDownIndicator: $('pullDownIndicator'),
    pullUpIndicator: $('pullUpIndicator'),
    swipePeekLeft: $('swipePeekLeft'),
    swipePeekRight: $('swipePeekRight'),
    swipePeekLeftText: $('swipePeekLeftText'),
    swipePeekRightText: $('swipePeekRightText'),
    navPrevBtn: $('navPrevBtn'),
    navNextBtn: $('navNextBtn'),
    navPrevLabel: $('navPrevLabel'),
    navNextLabel: $('navNextLabel'),
    sheetBackdrop: $('sheetBackdrop'),
    // Prompt sheet
    promptSheet: $('promptSheet'),
    promptSheetHandle: $('promptSheetHandle'),
    promptScroller: $('promptScroller'),
    promptSheetDayLabel: $('promptSheetDayLabel'),
    closePromptBtn: $('closePromptBtn'),
    promptModeChips: $('promptModeChips'),
    promptDifficultyGroup: $('promptDifficultyGroup'),
    optIncludeProgress: $('optIncludeProgress'),
    optIncludeFormulas: $('optIncludeFormulas'),
    optShortSession: $('optShortSession'),
    promptOutput: $('promptOutput'),
    promptStats: $('promptStats'),
    resetPromptBtn: $('resetPromptBtn'),
    copyPromptBtn: $('copyPromptBtn'),
    copyPromptLabel: $('copyPromptLabel'),
    regenerateVariantBtn: $('regenerateVariantBtn'),
    // Practice sheet
    practiceSheet: $('practiceSheet'),
    practiceSheetHandle: $('practiceSheetHandle'),
    practiceScroller: $('practiceScroller'),
    practiceSheetDayLabel: $('practiceSheetDayLabel'),
    closePracticeBtn: $('closePracticeBtn'),
    tabPracticeBtn: $('tabPracticeBtn'),
    tabResourcesBtn: $('tabResourcesBtn'),
    tabPracticeCount: $('tabPracticeCount'),
    panelPractice: $('panelPractice'),
    panelResources: $('panelResources'),
    // Modals & toast
    overviewModal: $('overviewModal'),
    overviewBody: $('overviewBody'),
    closeOverviewBtn: $('closeOverviewBtn'),
    resourceModal: $('resourceModal'),
    resourceModalPath: $('resourceModalPath'),
    resourceModalTitle: $('resourceModalTitle'),
    resourceModalBody: $('resourceModalBody'),
    resourceRawLink: $('resourceRawLink'),
    closeResourceBtn: $('closeResourceBtn'),
    toast: $('toast'),
  };

  /* ========================================================================
     Helpers
     ======================================================================== */
  function assetUrl(relPath) {
    return ASSET_ROOT + relPath;
  }

  function esc(str) {
    return String(str).replace(/[&<>"']/g, (c) => ({
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#39;',
    })[c]);
  }

  function mathHtml(str) {
    return MATH_HTML[str] || esc(str);
  }

  function formatTime(sec) {
    const s = Math.max(0, Math.floor(sec || 0));
    const m = Math.floor(s / 60);
    const rem = s % 60;
    return `${m}:${String(rem).padStart(2, '0')}`;
  }

  function todayIsoLocal() {
    const now = new Date();
    const y = now.getFullYear();
    const m = String(now.getMonth() + 1).padStart(2, '0');
    const d = String(now.getDate()).padStart(2, '0');
    return `${y}-${m}-${d}`;
  }

  function formatDateShort(iso) {
    const [y, m, d] = iso.split('-').map(Number);
    const dt = new Date(y, m - 1, d);
    return dt.toLocaleDateString(undefined, { weekday: 'short', month: 'short', day: 'numeric' });
  }

  function formatDateTiny(iso) {
    const [y, m, d] = iso.split('-').map(Number);
    const dt = new Date(y, m - 1, d);
    return dt.toLocaleDateString(undefined, { month: 'short', day: 'numeric' });
  }

  function stageClass(stage) {
    const s = stage.toLowerCase();
    if (s.includes('checkpoint')) return 'stage-checkpoint';
    if (s.includes('review')) return 'stage-review';
    if (s.includes('head')) return 'stage-head-start';
    if (s.includes('foundation') && !s.includes('preview')) return 'stage-foundation';
    return 'stage-preview';
  }

  let toastTimer = null;
  function showToast(msg, duration = 2200) {
    clearTimeout(toastTimer);
    els.toast.textContent = msg;
    els.toast.hidden = false;
    toastTimer = window.setTimeout(() => {
      els.toast.hidden = true;
    }, duration);
  }

  /* ========================================================================
     State & Persistence (progress.schema.json v2.0 / v3.0)
     ======================================================================== */
  let progress = {
    schema_version: '3.0',
    course_id: COURSE.course_id,
    days: {},
  };

  let prefs = {
    theme: null, // 'light' | 'dark' | null (system)
    playbackRate: 1,
    promptMode: 'practice',
    promptDifficulty: 'standard',
    includeProgress: true,
    includeFormulas: true,
    shortSession: true,
  };

  function loadStorage() {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null');
      if (saved && saved.course_id === COURSE.course_id && saved.days && typeof saved.days === 'object') {
        progress = saved;
      }
    } catch (_) {}

    try {
      const savedPrefs = JSON.parse(localStorage.getItem(PREFS_KEY) || 'null');
      if (savedPrefs && typeof savedPrefs === 'object') {
        prefs = { ...prefs, ...savedPrefs };
      }
    } catch (_) {}
  }

  function saveProgress() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch (_) {}
  }

  function savePrefs() {
    try {
      localStorage.setItem(PREFS_KEY, JSON.stringify(prefs));
    } catch (_) {}
  }

  function getRecord(day) {
    if (!progress.days[day.id]) {
      progress.days[day.id] = {
        commute_done: false,
        desk_done: false,
        checked_done: false,
        answers: {},
        error_note: '',
      };
    }
    return progress.days[day.id];
  }

  function isDayComplete(day) {
    const r = getRecord(day);
    return !!(r.commute_done && r.desk_done && r.checked_done);
  }

  function getCoreProblems(day) {
    return day.practice.filter((p) => p.group !== 'additional');
  }

  function getAdditionalProblems(day) {
    return day.practice.filter((p) => p.group === 'additional');
  }

  function evaluateGate(day) {
    const r = getRecord(day);
    // Gate & checkpoint scores strictly use core P problems; extra X problems never mask a core gap.
    const coreIds = day.gate?.assessed_problem_ids || day.core_problem_ids || getCoreProblems(day).map((p) => p.id);
    const extraIds = day.additional_problem_ids || getAdditionalProblems(day).map((p) => p.id);
    const independentCount = coreIds.filter((id) => r.answers[id] === 'independent').length;
    const assessedCount = coreIds.filter((id) => r.answers[id] && r.answers[id] !== 'unattempted').length;
    const extraIndependent = extraIds.filter((id) => r.answers[id] === 'independent').length;
    const extraAssessed = extraIds.filter((id) => r.answers[id] && r.answers[id] !== 'unattempted').length;
    const requiredOk = (day.gate.required_problem_ids || []).every((id) => r.answers[id] === 'independent');
    const pass = independentCount >= day.gate.independent_required && requiredOk;
    return {
      independentCount,
      assessedCount,
      total: coreIds.length,
      extraIndependent,
      extraAssessed,
      extraTotal: extraIds.length,
      pass,
    };
  }

  function trackDurationSec(day, kind) {
    const t = day.audio[kind];
    if (!t) return 0;
    return t.duration_seconds ?? t.estimated_duration_seconds ?? 0;
  }

  function estimateDayAudioMB(day) {
    const totalSec =
      trackDurationSec(day, 'full_session') +
      trackDurationSec(day, 'teaching') +
      trackDurationSec(day, 'recall');
    // 48 kbps CBR = 6 KB/sec + tiny transcript/JSON overhead
    return Math.max(0.5, (totalSec * 6000) / 1e6 + 0.05);
  }

  loadStorage();

  /* ========================================================================
     Theme Handling
     ======================================================================== */
  function applyTheme() {
    const systemDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
    const activeTheme = prefs.theme || (systemDark ? 'dark' : 'light');
    document.documentElement.setAttribute('data-theme', activeTheme);
    els.themeIconSun.hidden = activeTheme === 'light';
    els.themeIconMoon.hidden = activeTheme === 'dark';
  }

  els.themeToggleBtn.addEventListener('click', () => {
    const currentTheme = document.documentElement.getAttribute('data-theme') || 'light';
    prefs.theme = currentTheme === 'dark' ? 'light' : 'dark';
    savePrefs();
    applyTheme();
  });

  applyTheme();

  /* ========================================================================
     Navigation State & Audio / Timer Runtime
     ======================================================================== */
  const TODAY_ISO = todayIsoLocal();
  const TODAY_INDEX = DAYS.findIndex((d) => d.date === TODAY_ISO);

  let currentIndex = 0;
  let activeSheet = null; // null | 'prompt' | 'practice'
  let activePracticeTab = 'practice'; // 'practice' | 'resources'
  let promptVariant = 0;
  let promptManuallyEdited = false;
  let hideExampleSteps = false;

  // Audio player state
  const audioEl = new Audio();
  audioEl.preload = 'metadata';
  let activeAudioKind = 'full_session'; // 'full_session' | 'teaching' | 'recall'
  let audioSegmentsCache = {}; // day.id -> segments JSON
  let pendingSeekTime = null;
  let activeBlobUrl = null;
  let audioLoadToken = 0;

  // Offline driving cache state
  let cachedDayIds = new Set();
  let offlineJob = null; // { label, done, total, cancelled }

  function absoluteAssetUrl(relPath) {
    return new URL(assetUrl(relPath), window.location.href).href;
  }

  function dayOfflineAssets(day) {
    return [
      day.audio.full_session.path,
      day.audio.teaching.path,
      day.audio.recall.path,
      day.assets.audio_segments,
      day.assets.transcript,
    ];
  }

  function syncOnlineStatus() {
    if (els.offlineStatusPill) {
      els.offlineStatusPill.hidden = navigator.onLine !== false;
    }
  }

  window.addEventListener('online', syncOnlineStatus);
  window.addEventListener('offline', syncOnlineStatus);
  syncOnlineStatus();

  async function scanOfflineCache() {
    if (!SUPPORTS_CACHE_API) return;
    try {
      const cache = await caches.open(AUDIO_CACHE_NAME);
      const keys = await cache.keys();
      const keySet = new Set(keys.map((req) => req.url));
      const next = new Set();
      for (const d of DAYS) {
        if (keySet.has(absoluteAssetUrl(d.audio.full_session.path))) {
          next.add(d.id);
        }
      }
      cachedDayIds = next;
      renderOfflineDriveBar();
      if (!els.overviewModal.hidden) openOverviewModal();
    } catch (_) {}
  }

  async function requestPersistentStorage() {
    try {
      if (navigator.storage && navigator.storage.persist) {
        await navigator.storage.persist();
      }
    } catch (_) {}
  }

  async function cacheSingleAsset(cache, relPath) {
    const absUrl = absoluteAssetUrl(relPath);
    const existing = await cache.match(absUrl, { ignoreSearch: true });
    if (existing) return;
    const res = await fetch(absUrl, { cache: 'no-store' });
    if (!res.ok) throw new Error(`HTTP ${res.status} for ${relPath}`);
    await cache.put(absUrl, res);
  }

  async function saveDaysOffline(dayList, jobTitle) {
    if (!SUPPORTS_CACHE_API) {
      showToast('Host over HTTPS (or localhost) to save audio offline', 3000);
      return;
    }
    if (offlineJob) {
      showToast('Already saving offline audio…');
      return;
    }

    const targets = dayList.filter((d) => !cachedDayIds.has(d.id));
    if (!targets.length) {
      showToast(dayList.length === 1 ? 'Already saved for offline driving ✓' : 'All selected days are already saved ✓');
      return;
    }

    await requestPersistentStorage();
    const totalFiles = targets.reduce((sum, d) => sum + dayOfflineAssets(d).length, 0);
    offlineJob = {
      label: jobTitle,
      done: 0,
      total: totalFiles,
      cancelled: false,
    };
    renderOfflineDriveBar();
    if (!els.overviewModal.hidden) openOverviewModal();

    let savedDaysCount = 0;
    try {
      const cache = await caches.open(AUDIO_CACHE_NAME);
      for (const d of targets) {
        if (offlineJob.cancelled) break;
        const assets = dayOfflineAssets(d);
        for (const rel of assets) {
          if (offlineJob.cancelled) break;
          offlineJob.label =
            targets.length === 1
              ? `Saving Day ${String(d.number).padStart(2, '0')}…`
              : `Saving Day ${String(d.number).padStart(2, '0')} (${savedDaysCount + 1}/${targets.length})…`;
          renderOfflineDriveBar();
          if (!els.overviewModal.hidden) syncOverviewOfflineUI();
          await cacheSingleAsset(cache, rel);
          offlineJob.done += 1;
        }
        if (!offlineJob.cancelled) {
          cachedDayIds.add(d.id);
          savedDaysCount += 1;
        }
      }

      const wasCancelled = offlineJob.cancelled;
      offlineJob = null;
      renderOfflineDriveBar();
      if (!els.overviewModal.hidden) openOverviewModal();

      if (wasCancelled) {
        showToast(savedDaysCount ? `Paused — ${savedDaysCount} day(s) saved offline` : 'Offline download paused');
      } else {
        showToast(
          savedDaysCount === 1
            ? `Day ${String(targets[0].number).padStart(2, '0')} saved for offline driving ✓`
            : `${savedDaysCount} days saved for offline driving ✓`,
          2800
        );
        // If current day was just saved and not currently playing, refresh track binding
        if (audioEl.paused && targets.some((d) => d.id === DAYS[currentIndex].id)) {
          loadAudioTrack(DAYS[currentIndex], activeAudioKind, false);
        }
      }
    } catch (err) {
      offlineJob = null;
      await scanOfflineCache();
      showToast('Offline save failed: ' + err.message, 3400);
    }
  }

  async function removeDayOffline(day) {
    if (!SUPPORTS_CACHE_API || offlineJob) return;
    try {
      const cache = await caches.open(AUDIO_CACHE_NAME);
      for (const rel of dayOfflineAssets(day)) {
        await cache.delete(absoluteAssetUrl(rel), { ignoreSearch: true });
      }
      cachedDayIds.delete(day.id);
      renderOfflineDriveBar();
      if (!els.overviewModal.hidden) openOverviewModal();
      showToast(`Removed offline audio for Day ${String(day.number).padStart(2, '0')}`);
    } catch (_) {}
  }

  async function clearAllOfflineAudio() {
    if (!SUPPORTS_CACHE_API || offlineJob) return;
    try {
      await caches.delete(AUDIO_CACHE_NAME);
      cachedDayIds.clear();
      renderOfflineDriveBar();
      if (!els.overviewModal.hidden) openOverviewModal();
      showToast('Cleared all saved offline driving audio');
    } catch (_) {}
  }

  function renderOfflineDriveBar() {
    const bar = $('offlineDriveBar');
    if (!bar) return;
    const day = DAYS[currentIndex];
    const isSaved = cachedDayIds.has(day.id);

    if (!SUPPORTS_CACHE_API) {
      bar.className = 'offline-drive-bar';
      bar.innerHTML = `<span class="offline-drive-sub">Offline driving download unlocks automatically when hosted over HTTPS (or via <code>serve.py</code>).</span>`;
      return;
    }

    if (offlineJob) {
      const pct = offlineJob.total ? Math.round((offlineJob.done / offlineJob.total) * 100) : 0;
      bar.className = 'offline-drive-bar';
      bar.innerHTML = `
        <div class="offline-drive-row">
          <span style="font-size:0.82rem; font-weight:700; color:var(--accent);">${esc(offlineJob.label)} (${pct}%)</span>
          <button id="cancelOfflineJobBtn" class="text-btn" type="button">Cancel</button>
        </div>
        <div class="offline-progress-track"><div class="offline-progress-fill" style="width:${pct}%"></div></div>
      `;
      $('cancelOfflineJobBtn')?.addEventListener('click', () => {
        if (offlineJob) offlineJob.cancelled = true;
      });
      return;
    }

    const next7 = DAYS.slice(currentIndex, Math.min(DAYS.length, currentIndex + 7));
    const unsavedNext7 = next7.filter((d) => !cachedDayIds.has(d.id));

    if (isSaved) {
      bar.className = 'offline-drive-bar saved';
      bar.innerHTML = `
        <div class="offline-drive-row">
          <span class="offline-drive-status">
            <svg class="icon-xs" viewBox="0 0 16 16" aria-hidden="true"><path d="M3 8.5l3.2 3.2L13 4.8" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>
            Saved for Offline Driving
          </span>
          <div style="display:flex; gap:10px; align-items:center;">
            ${unsavedNext7.length ? `<button id="saveNextWeekBtn" class="text-btn" type="button">Save next ${unsavedNext7.length} days</button>` : ''}
            <button id="removeOfflineDayBtn" class="text-btn" type="button" style="color:var(--ink-3);">Remove</button>
          </div>
        </div>
        <span class="offline-drive-sub">All 3 tracks + transcript cached on this device — zero cell signal needed.</span>
      `;
      $('removeOfflineDayBtn')?.addEventListener('click', () => removeDayOffline(day));
      $('saveNextWeekBtn')?.addEventListener('click', () => saveDaysOffline(next7, 'Saving next 7 days…'));
    } else {
      bar.className = 'offline-drive-bar';
      bar.innerHTML = `
        <div class="offline-drive-row">
          <button id="saveOfflineDayBtn" class="offline-drive-btn" type="button">
            <svg class="icon-xs" viewBox="0 0 16 16" aria-hidden="true"><path d="M8 2.5v7.5m0 0l-3-3m3 3l3-3M3 13h10" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>
            Save for Offline Driving (~${estimateDayAudioMB(day).toFixed(1)} MB)
          </button>
          ${unsavedNext7.length > 1 ? `<button id="saveNextWeekBtn" class="text-btn" type="button">Save next ${unsavedNext7.length} days</button>` : ''}
        </div>
        <span class="offline-drive-sub">Cache today's audio on Wi-Fi before leaving so dead zones never interrupt your commute.</span>
      `;
      $('saveOfflineDayBtn')?.addEventListener('click', () => saveDaysOffline([day], `Saving Day ${String(day.number).padStart(2, '0')}…`));
      $('saveNextWeekBtn')?.addEventListener('click', () => saveDaysOffline(next7, 'Saving next 7 days…'));
    }
  }

  function syncOverviewOfflineUI() {
    const label = $('overviewOfflineProgressLabel');
    const bar = $('overviewOfflineProgressFill');
    if (!label || !bar || !offlineJob) return;
    const pct = offlineJob.total ? Math.round((offlineJob.done / offlineJob.total) * 100) : 0;
    label.textContent = `${offlineJob.label} (${pct}%)`;
    bar.style.width = `${pct}%`;
  }

  // Multi-preset Desk Timer state (default: 15 min core block)
  let timerEndMs = null;
  let timerPresetSec = 900;
  let timerPresetLabel = 'Core';
  let timerRemainingSec = 900;
  let timerInterval = null;

  function resolveInitialDayIndex() {
    const hashMatch = window.location.hash.match(/^#day-(\d{2})$/);
    if (hashMatch) {
      const idx = Number(hashMatch[1]) - 1;
      if (idx >= 0 && idx < DAYS.length) return idx;
    }
    if (TODAY_INDEX !== -1) return TODAY_INDEX;
    if (TODAY_ISO < COURSE.start_date) return 0;
    const firstIncomplete = DAYS.findIndex((d) => !isDayComplete(d));
    return firstIncomplete !== -1 ? firstIncomplete : DAYS.length - 1;
  }

  /* ========================================================================
     Audio Controls & Media Session
     ======================================================================== */
  const PLAYBACK_RATES = [0.85, 1, 1.15, 1.25];

  function playGentleChime() {
    try {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (!Ctx) return;
      const ctx = new Ctx();
      const now = ctx.currentTime;
      [523.25, 659.25].forEach((freq, i) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.value = freq;
        gain.gain.setValueAtTime(0.001, now + i * 0.18);
        gain.gain.exponentialRampToValueAtTime(0.09, now + i * 0.18 + 0.03);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + i * 0.18 + 0.45);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now + i * 0.18);
        osc.stop(now + i * 0.18 + 0.5);
      });
    } catch (_) {}
  }

  async function loadAudioTrack(day, kind, autoPlay = false, seekSec = null) {
    activeAudioKind = kind;
    const track = day.audio[kind];
    const url = assetUrl(track.path);
    pendingSeekTime = seekSec;

    const sameSrc = audioEl.getAttribute('data-rel-src') === track.path;
    const token = ++audioLoadToken;

    if (!sameSrc) {
      audioEl.pause();
      let resolvedSrc = url;
      let newBlobUrl = null;

      // Prefer local Blob URL from Cache Storage when saved offline (instant + 100% iOS Safari offline seek)
      if (SUPPORTS_CACHE_API) {
        try {
          const cache = await caches.open(AUDIO_CACHE_NAME);
          const cached = await cache.match(absoluteAssetUrl(track.path), { ignoreSearch: true });
          if (cached) {
            const blob = await cached.blob();
            newBlobUrl = URL.createObjectURL(blob);
            resolvedSrc = newBlobUrl;
          }
        } catch (_) {}
      }

      if (token !== audioLoadToken) {
        if (newBlobUrl) URL.revokeObjectURL(newBlobUrl);
        return;
      }

      if (activeBlobUrl) {
        URL.revokeObjectURL(activeBlobUrl);
        activeBlobUrl = null;
      }
      if (newBlobUrl) activeBlobUrl = newBlobUrl;

      audioEl.src = resolvedSrc;
      audioEl.setAttribute('data-rel-src', track.path);
      audioEl.playbackRate = prefs.playbackRate;
      audioEl.load();
    } else if (seekSec !== null) {
      audioEl.currentTime = seekSec;
      pendingSeekTime = null;
    }

    updateMediaSession(day, track);
    syncAudioUI();

    if (autoPlay) {
      audioEl.play().catch(() => {
        showToast('Tap play to start audio');
      });
    }
  }

  function updateMediaSession(day, track) {
    if (!('mediaSession' in navigator)) return;
    try {
      navigator.mediaSession.metadata = new MediaMetadata({
        title: `Day ${String(day.number).padStart(2, '0')}: ${day.title}`,
        artist: 'MATH 2320 Readiness Bridge',
        album: track.title,
      });
      navigator.mediaSession.setActionHandler('play', () => audioEl.play());
      navigator.mediaSession.setActionHandler('pause', () => audioEl.pause());
      navigator.mediaSession.setActionHandler('seekbackward', () => {
        audioEl.currentTime = Math.max(0, audioEl.currentTime - 15);
      });
      navigator.mediaSession.setActionHandler('seekforward', () => {
        audioEl.currentTime = Math.min(audioEl.duration || 1800, audioEl.currentTime + 15);
      });
    } catch (_) {}
  }

  audioEl.addEventListener('loadedmetadata', () => {
    audioEl.playbackRate = prefs.playbackRate;
    if (pendingSeekTime !== null) {
      audioEl.currentTime = Math.min(pendingSeekTime, audioEl.duration || pendingSeekTime);
      pendingSeekTime = null;
    }
    syncAudioUI();
  });

  audioEl.addEventListener('timeupdate', syncAudioUI);
  audioEl.addEventListener('play', syncAudioUI);
  audioEl.addEventListener('pause', syncAudioUI);
  audioEl.addEventListener('ended', () => {
    syncAudioUI();
    showToast('Audio track complete');
  });

  async function fetchSegmentsForDay(day) {
    if (audioSegmentsCache[day.id]) return audioSegmentsCache[day.id];
    if (window.location.protocol === 'file:') return null;
    try {
      let res = null;
      if (SUPPORTS_CACHE_API) {
        try {
          const cache = await caches.open(AUDIO_CACHE_NAME);
          res = await cache.match(absoluteAssetUrl(day.assets.audio_segments), { ignoreSearch: true });
        } catch (_) {}
      }
      if (!res) {
        res = await fetch(assetUrl(day.assets.audio_segments));
      }
      if (!res || !res.ok) return null;
      const data = await res.json();
      audioSegmentsCache[day.id] = data;
      if (DAYS[currentIndex].id === day.id) syncAudioUI();
      return data;
    } catch (_) {
      return null;
    }
  }

  function syncAudioUI() {
    const day = DAYS[currentIndex];
    const track = day.audio[activeAudioKind];
    const playIcon = $('audioPlayIcon');
    const pauseIcon = $('audioPauseIcon');
    const range = $('audioRange');
    const curLabel = $('audioCurTime');
    const durLabel = $('audioDurTime');
    const speedBtn = $('audioSpeedBtn');
    const captionBar = $('audioLiveCaption');

    if (!range) return;

    const playing = !audioEl.paused && !audioEl.ended;
    if (playIcon && pauseIcon) {
      playIcon.hidden = playing;
      pauseIcon.hidden = !playing;
    }

    const total = Number.isFinite(audioEl.duration) && audioEl.duration > 0
      ? audioEl.duration
      : trackDurationSec(day, activeAudioKind);
    const cur = audioEl.currentTime || 0;

    range.max = String(Math.max(1, Math.ceil(total)));
    if (document.activeElement !== range) {
      range.value = String(Math.floor(cur));
    }
    curLabel.textContent = formatTime(cur);
    durLabel.textContent = formatTime(total);
    if (speedBtn) speedBtn.textContent = `${prefs.playbackRate}×`;

    // Highlight active part (Teaching vs Brief Review) in full_session mode
    document.querySelectorAll('.chapter-btn').forEach((btn) => {
      const start = Number(btn.dataset.start);
      const end = Number(btn.dataset.end);
      const active = activeAudioKind === 'full_session' && cur >= start && cur < end;
      btn.classList.toggle('active', active);
    });

    // Update live segment readout from v3 timeline (or legacy segments)
    if (captionBar) {
      const segData = audioSegmentsCache[day.id];
      const timeline = segData?.timeline?.[activeAudioKind] || (activeAudioKind === 'full_session' ? segData?.segments : null);
      if (timeline && (playing || cur > 0)) {
        const seg = timeline.find(
          (s) => cur >= s.start_seconds && cur < s.start_seconds + s.duration_seconds
        );
        if (seg && seg.kind !== 'silence') {
          captionBar.hidden = false;
          const isPause = seg.type === 'pause' || seg.kind === 'reflection_pause';
          if (isPause) {
            const left = Math.max(0, Math.ceil(seg.start_seconds + seg.duration_seconds - cur));
            captionBar.innerHTML = `<span class="live-caption-tag pause">Think · ${left}s</span><span>${esc(seg.prompt_label || 'Quiet thinking pause — answer before continuing')}</span>`;
          } else {
            const roleTag =
              seg.role === 'review_question'
                ? 'Review Q'
                : seg.role === 'review_answer'
                ? 'Answer'
                : seg.role === 'review_intro'
                ? 'Review'
                : 'Lesson';
            captionBar.innerHTML = `<span class="live-caption-tag">${roleTag}</span><span>${esc(seg.text.slice(0, 155))}${seg.text.length > 155 ? '…' : ''}</span>`;
          }
        } else {
          captionBar.hidden = true;
        }
      } else {
        captionBar.hidden = true;
      }
    }
  }

  /* ========================================================================
     Multi-Preset Desk Timer (Core 15m / Extra 20m / Check / Full Desk)
     ======================================================================== */
  function setTimerPreset(seconds, label) {
    timerEndMs = null;
    timerPresetSec = seconds;
    timerPresetLabel = label;
    timerRemainingSec = seconds;
    document.querySelectorAll('.preset-chip').forEach((btn) => {
      btn.classList.toggle('active', Number(btn.dataset.presetSec) === seconds);
    });
    syncTimerUI();
  }

  function startTimer() {
    if (timerRemainingSec <= 0) timerRemainingSec = timerPresetSec;
    if (!timerEndMs) {
      timerEndMs = Date.now() + timerRemainingSec * 1000;
    }
    syncTimerUI();
  }

  function pauseTimer() {
    if (timerEndMs) {
      timerRemainingSec = Math.max(0, Math.ceil((timerEndMs - Date.now()) / 1000));
      timerEndMs = null;
    }
    syncTimerUI();
  }

  function resetTimer() {
    timerEndMs = null;
    timerRemainingSec = timerPresetSec;
    syncTimerUI();
  }

  function syncTimerUI() {
    const readout = $('deskTimerReadout');
    const toggleBtn = $('deskTimerToggle');
    if (!readout) return;

    if (timerEndMs) {
      const next = Math.max(0, Math.ceil((timerEndMs - Date.now()) / 1000));
      timerRemainingSec = next;
      if (next === 0) {
        timerEndMs = null;
        playGentleChime();
        showToast(`${timerPresetLabel} block complete — stop at the 45-min daily cap`, 3600);
      }
    }

    readout.textContent = timerRemainingSec === 0 ? '0:00' : formatTime(timerRemainingSec);
    readout.classList.toggle('done', timerRemainingSec === 0);
    if (toggleBtn) {
      toggleBtn.textContent = timerEndMs
        ? 'Pause'
        : timerRemainingSec < timerPresetSec && timerRemainingSec > 0
        ? 'Resume'
        : `Start ${formatTime(timerPresetSec)}`;
    }
  }

  timerInterval = window.setInterval(syncTimerUI, 250);

  /* ========================================================================
     Render: Chrome, Main Lesson Screen, Practice Sheet, Prompt Sheet
     ======================================================================== */
  function renderTopAndBottomChrome() {
    const day = DAYS[currentIndex];
    const g = evaluateGate(day);

    els.topDayNum.textContent = `DAY ${String(day.number).padStart(2, '0')}`;
    els.topDayDate.textContent = formatDateShort(day.date);

    const isToday = day.date === TODAY_ISO;
    els.todayBadge.hidden = !isToday;
    els.jumpTodayBtn.hidden = isToday || TODAY_INDEX === -1;

    // Side nav & swipe peek labels
    const prevDay = DAYS[currentIndex - 1];
    const nextDay = DAYS[currentIndex + 1];
    els.navPrevBtn.disabled = !prevDay;
    els.navNextBtn.disabled = !nextDay;
    els.navPrevLabel.textContent = prevDay ? `Day ${String(prevDay.number).padStart(2, '0')}` : '';
    els.navNextLabel.textContent = nextDay ? `Day ${String(nextDay.number).padStart(2, '0')}` : '';
    els.swipePeekLeftText.textContent = prevDay ? `← Day ${String(prevDay.number).padStart(2, '0')}` : '';
    els.swipePeekRightText.textContent = nextDay ? `Day ${String(nextDay.number).padStart(2, '0')} →` : '';

    // Bottom swipe-up dock metadata
    const statusText = g.pass
      ? `Core passed ✓${g.extraIndependent ? ` · +${g.extraIndependent} extra` : ''}`
      : g.assessedCount > 0
      ? `${g.independentCount}/${g.total} core · +${g.extraTotal} extra`
      : `${g.total} core + ${g.extraTotal} extra · ${day.desk_minutes}m`;
    els.bottomDockMeta.textContent = statusText;
  }

  function renderMainLesson() {
    const day = DAYS[currentIndex];
    const rec = getRecord(day);
    const fullDur = trackDurationSec(day, 'full_session');
    const teachDur = trackDurationSec(day, 'teaching');
    const recallDur = trackDurationSec(day, 'recall');
    const reviewStart = day.audio.review_start_seconds ?? teachDur;

    const conceptsHtml = day.concept
      .split('\n\n')
      .map((p) => `<p>${esc(p)}</p>`)
      .join('');

    const rulesHtml = day.rules
      .map((r) => `<div class="formula-row">${mathHtml('$' + r + '$')}</div>`)
      .join('');

    const exampleStepsHtml = day.example.steps
      .map((s) => `<li>${mathHtml(s)}</li>`)
      .join('');

    const allChecks = [
      ...day.checks.map((c) => ({ ...c, badge: 'Today' })),
      ...(day.spaced_checks || []).map((c) => ({
        ...c,
        badge: c.source_day === 0 ? 'Diagnostic' : `Day ${String(c.source_day).padStart(2, '0')}`,
      })),
    ];

    const checksHtml = allChecks
      .map(
        (c, idx) => `
        <div class="check-card">
          <button class="check-q" type="button" data-check-toggle="${idx}" aria-expanded="false">
            <span>${esc(c.question)}</span>
            <span class="check-tag">${esc(c.badge)}</span>
          </button>
          <div class="check-a" id="check-ans-${idx}" hidden>${esc(c.answer)}</div>
        </div>`
      )
      .join('');

    const teachbackHtml = (day.teachback_prompts || [])
      .map((t) => `<li>${esc(t)}</li>`)
      .join('');

    els.lessonCard.innerHTML = `
      <!-- Hero Lesson Card -->
      <section class="card hero-card">
        <div class="hero-meta-row">
          <span class="stage-badge ${stageClass(day.stage)}">${esc(day.stage)}</span>
          <span class="meta-pill">45 min cap · ~${day.commute_minutes}m listen + ${day.desk_minutes}m desk</span>
        </div>
        <h1 class="lesson-title">${esc(day.title)}</h1>
        <div class="objective-box">
          <span class="objective-label">Today's Objective</span>
          ${esc(day.objective)}
        </div>
        <p class="zill-line">Textbook map (Zill 12th ed.): ${esc(day.zill)}</p>

        <div class="process-strip">
          <label class="process-check ${rec.commute_done ? 'checked' : ''}">
            <input type="checkbox" data-step="commute_done" ${rec.commute_done ? 'checked' : ''}>
            <span>Lesson listened</span>
          </label>
          <label class="process-check ${rec.desk_done ? 'checked' : ''}">
            <input type="checkbox" data-step="desk_done" ${rec.desk_done ? 'checked' : ''}>
            <span>Desk attempted</span>
          </label>
          <label class="process-check ${rec.checked_done ? 'checked' : ''}">
            <input type="checkbox" data-step="checked_done" ${rec.checked_done ? 'checked' : ''}>
            <span>Checked &amp; logged</span>
          </label>
        </div>
      </section>

      <!-- Condensed Audio Studio -->
      <section class="card">
        <div class="section-header">
          <div>
            <div class="section-kicker">Condensed Lesson · ~${day.commute_minutes} Min</div>
            <h2 class="section-title">Guided Audio Lesson</h2>
          </div>
          <button id="openTranscriptQuick" class="text-btn" type="button">Transcript</button>
        </div>
        <div class="safety-pill">Queue while parked · includes two 15s thinking pauses</div>

        <div class="audio-track-tabs" role="tablist" aria-label="Audio tracks">
          <button type="button" class="track-tab ${activeAudioKind === 'full_session' ? 'active' : ''}" data-track="full_session">
            Full Lesson
            <small>${formatTime(fullDur)} · all-in-one</small>
          </button>
          <button type="button" class="track-tab ${activeAudioKind === 'teaching' ? 'active' : ''}" data-track="teaching">
            Teaching Only
            <small>${formatTime(teachDur)}</small>
          </button>
          <button type="button" class="track-tab ${activeAudioKind === 'recall' ? 'active' : ''}" data-track="recall">
            Review Only
            <small>${formatTime(recallDur)}</small>
          </button>
        </div>

        <div class="audio-controls-row">
          <button id="audioPlayBtn" class="play-btn" type="button" aria-label="Play or pause audio">
            <svg id="audioPlayIcon" class="icon-sm" viewBox="0 0 20 20" aria-hidden="true"><path d="M6.5 4.2l10 5.8-10 5.8V4.2Z" fill="currentColor"/></svg>
            <svg id="audioPauseIcon" class="icon-sm" viewBox="0 0 20 20" aria-hidden="true" hidden><rect x="5" y="4" width="3.6" height="12" rx="1" fill="currentColor"/><rect x="11.4" y="4" width="3.6" height="12" rx="1" fill="currentColor"/></svg>
          </button>
          <button id="audioBack15" class="skip-btn" type="button" aria-label="Rewind 15 seconds">-15s</button>
          <div class="scrubber-wrap">
            <input id="audioRange" class="audio-range" type="range" min="0" max="${Math.max(1, Math.ceil(trackDurationSec(day, activeAudioKind)))}" value="0" aria-label="Audio progress">
            <div class="time-row">
              <span id="audioCurTime">0:00</span>
              <span id="audioDurTime">${formatTime(trackDurationSec(day, activeAudioKind))}</span>
            </div>
          </div>
          <button id="audioFwd15" class="skip-btn" type="button" aria-label="Forward 15 seconds">+15s</button>
          <button id="audioSpeedBtn" class="speed-btn" type="button" aria-label="Playback speed">${prefs.playbackRate}×</button>
        </div>

        <div class="audio-chapters" id="audioChapters" ${activeAudioKind !== 'full_session' ? 'hidden' : ''}>
          <button type="button" class="chapter-btn" data-start="0" data-end="${Math.max(1, reviewStart)}">
            <strong>Part 1 · 0:00</strong>
            <span>Concept &amp; worked example</span>
          </button>
          <button type="button" class="chapter-btn" data-start="${reviewStart}" data-end="${Math.max(reviewStart + 1, fullDur + 10)}">
            <strong>Part 2 · ${formatTime(reviewStart)}</strong>
            <span>Brief 2-question review (2 × 15s pauses)</span>
          </button>
        </div>

        <div id="audioLiveCaption" class="live-caption-bar" hidden></div>
        <div id="offlineDriveBar" class="offline-drive-bar"></div>
        <p class="audio-meta-note">Narrated with Kokoro-82M (af_bella). Play Full Lesson <em>or</em> Teaching + Review, not all three.</p>
      </section>

      <!-- Key Rules & Formulas -->
      <section class="card">
        <div class="section-header">
          <div>
            <div class="section-kicker">Core Pattern</div>
            <h2 class="section-title">Key Formulas &amp; Rules</h2>
          </div>
        </div>
        <div class="formula-list">${rulesHtml}</div>
      </section>

      <!-- Core Concept Explanation -->
      <section class="card">
        <div class="section-header">
          <div>
            <div class="section-kicker">Concept Lesson</div>
            <h2 class="section-title">Understanding Today's Idea</h2>
          </div>
        </div>
        <div class="concept-prose">${conceptsHtml}</div>
      </section>

      <!-- Worked Example -->
      <section class="card">
        <div class="section-header">
          <div>
            <div class="section-kicker">Model Solution</div>
            <h2 class="section-title">Worked Example</h2>
          </div>
          <button id="toggleExampleStepsBtn" class="text-btn" type="button">
            ${hideExampleSteps ? 'Show steps' : 'Hide steps'}
          </button>
        </div>
        <p class="example-prompt">${mathHtml(day.example.prompt)}</p>
        <ol id="exampleStepsList" class="step-list" ${hideExampleSteps ? 'hidden' : ''}>${exampleStepsHtml}</ol>
      </section>

      <!-- Common Mistake Callout -->
      <div class="error-callout" role="note">
        <span class="error-callout-badge">Watch Out</span>
        <p>${esc(day.common_error)}</p>
      </div>

      <!-- Brief Oral Review Checks -->
      <details class="accordion">
        <summary>Brief Review Questions (${allChecks.length} checks)</summary>
        <div class="accordion-body">
          <div class="check-list">${checksHtml}</div>
          ${teachbackHtml ? `<p class="resource-group-title" style="margin-top: 16px;">Teach-Back Prompts</p><ol class="teachback-list">${teachbackHtml}</ol>` : ''}
        </div>
      </details>
    `;

    bindLessonEvents(day);
    renderOfflineDriveBar();
    loadAudioTrack(day, activeAudioKind, false);
    fetchSegmentsForDay(day);
  }

  function bindLessonEvents(day) {
    const rec = getRecord(day);

    // Process checkboxes
    els.lessonCard.querySelectorAll('[data-step]').forEach((input) => {
      input.addEventListener('change', () => {
        rec[input.dataset.step] = input.checked;
        input.closest('.process-check').classList.toggle('checked', input.checked);
        saveProgress();
        renderTopAndBottomChrome();
        if (activeSheet === 'practice') renderPracticePanel();
      });
    });

    // Audio track selector
    els.lessonCard.querySelectorAll('[data-track]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const kind = btn.dataset.track;
        els.lessonCard.querySelectorAll('[data-track]').forEach((b) => b.classList.toggle('active', b === btn));
        const chapters = $('audioChapters');
        if (chapters) chapters.hidden = kind !== 'full_session';
        loadAudioTrack(day, kind, false);
      });
    });

    // Play/Pause
    const playBtn = $('audioPlayBtn');
    if (playBtn) {
      playBtn.addEventListener('click', () => {
        if (audioEl.paused) {
          audioEl.play().catch(() => showToast('Unable to play audio in this browser context'));
        } else {
          audioEl.pause();
        }
      });
    }

    $('audioBack15')?.addEventListener('click', () => {
      audioEl.currentTime = Math.max(0, audioEl.currentTime - 15);
      syncAudioUI();
    });

    $('audioFwd15')?.addEventListener('click', () => {
      const max = Number.isFinite(audioEl.duration) ? audioEl.duration : trackDurationSec(day, activeAudioKind);
      audioEl.currentTime = Math.min(max, audioEl.currentTime + 15);
      syncAudioUI();
    });

    $('audioRange')?.addEventListener('input', (e) => {
      const target = Number(e.target.value);
      if (Number.isFinite(audioEl.duration) && audioEl.duration > 0) {
        audioEl.currentTime = target;
      } else {
        pendingSeekTime = target;
      }
      $('audioCurTime').textContent = formatTime(target);
    });

    $('audioSpeedBtn')?.addEventListener('click', () => {
      const idx = PLAYBACK_RATES.indexOf(prefs.playbackRate);
      prefs.playbackRate = PLAYBACK_RATES[(idx + 1) % PLAYBACK_RATES.length];
      audioEl.playbackRate = prefs.playbackRate;
      savePrefs();
      syncAudioUI();
    });

    // Chapter jumps
    els.lessonCard.querySelectorAll('.chapter-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const start = Number(btn.dataset.start);
        loadAudioTrack(day, 'full_session', true, start);
      });
    });

    // Quick transcript button
    $('openTranscriptQuick')?.addEventListener('click', () => {
      openResourceReader(`Day ${String(day.number).padStart(2, '0')} Full Lesson Transcript`, day.assets.transcript, 'text');
    });

    // Toggle worked example steps
    $('toggleExampleStepsBtn')?.addEventListener('click', () => {
      hideExampleSteps = !hideExampleSteps;
      const list = $('exampleStepsList');
      const btn = $('toggleExampleStepsBtn');
      if (list) list.hidden = hideExampleSteps;
      if (btn) btn.textContent = hideExampleSteps ? 'Show steps' : 'Hide steps';
    });

    // Oral check flashcards
    els.lessonCard.querySelectorAll('[data-check-toggle]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = btn.dataset.checkToggle;
        const ans = $(`check-ans-${idx}`);
        if (!ans) return;
        const open = ans.hidden;
        ans.hidden = !open;
        btn.setAttribute('aria-expanded', String(open));
      });
    });
  }

  /* ========================================================================
     Practice & Resources Sheet (Swipe Up)
     ======================================================================== */
  function renderPracticeSheet() {
    const day = DAYS[currentIndex];
    els.practiceSheetDayLabel.textContent = `DAY ${String(day.number).padStart(2, '0')} · ${formatDateShort(day.date).toUpperCase()}`;
    els.tabPracticeCount.textContent = String(day.practice.length);
    renderPracticePanel();
    renderResourcesPanel();
  }

  function renderPracticePanel() {
    const day = DAYS[currentIndex];
    const rec = getRecord(day);
    const gate = evaluateGate(day);

    const deskPlanText = day.desk_plan
      .map((s) => `<strong>${s.minutes}m:</strong> ${esc(s.task)}`)
      .join(' &nbsp;·&nbsp; ');

    const requiredIds = new Set(day.gate.required_problem_ids || []);
    const statusLabels = [
      ['unattempted', 'Not tried'],
      ['independent', 'Independent ✓'],
      ['repaired', 'Repaired ↻'],
      ['not_yet', 'Not yet ✗'],
    ];

    const coreProblems = getCoreProblems(day);
    const extraProblems = getAdditionalProblems(day);
    const checkMin = Math.max(1, day.desk_minutes - 35);

    const renderProblemCard = (p, isExtra) => {
      const status = rec.answers[p.id] || 'unattempted';
      const isReq = requiredIds.has(p.id);
      return `
        <article class="problem-card ${isExtra ? 'extra-card' : ''}">
          <div class="problem-head">
            <span class="problem-id">${esc(p.id)}</span>
            <div class="problem-tags">
              <span class="mini-tag">${esc(p.skill_id)}</span>
              <span class="mini-tag">~${p.estimated_minutes} min</span>
              ${isReq ? '<span class="mini-tag required">Required for gate</span>' : ''}
            </div>
          </div>

          <div class="problem-prompt">${mathHtml(p.prompt)}</div>

          <div class="reveal-row">
            <details class="reveal-box">
              <summary>Show Hint (counts as Repaired if used)</summary>
              <div class="reveal-content"><p>${mathHtml(p.hint)}</p></div>
            </details>
            <details class="reveal-box">
              <summary>Reveal Worked Solution</summary>
              <div class="reveal-content">
                <p><strong>Answer:</strong> ${mathHtml(p.answer)}</p>
                <ol class="step-list">${p.steps.map((s) => `<li>${mathHtml(s)}</li>`).join('')}</ol>
              </div>
            </details>
          </div>

          <div class="status-pills" role="group" aria-label="Self assessment for ${esc(p.id)}">
            ${statusLabels
              .map(
                ([val, label]) => `
              <button type="button" class="status-pill ${status === val ? 'active-' + val : ''}" data-prob="${esc(p.id)}" data-val="${val}">
                ${label}
              </button>`
              )
              .join('')}
          </div>
        </article>
      `;
    };

    const coreHtml = coreProblems.map((p) => renderProblemCard(p, false)).join('');
    const extraHtml = extraProblems.map((p) => renderProblemCard(p, true)).join('');

    const gateClass = gate.pass ? 'pass' : gate.assessedCount > 0 ? 'repair' : '';
    const gateHeadline = gate.pass
      ? `Core readiness gate passed (${gate.independentCount} of ${gate.total} core independent)`
      : `${gate.independentCount} of ${gate.total} core questions independently correct`;

    const timerPresets = [
      { sec: 15 * 60, label: 'Core', text: 'Core · 15m' },
      { sec: 20 * 60, label: 'Additional', text: 'Extra · 20m' },
      { sec: checkMin * 60, label: 'Check', text: `Check · ${checkMin}m` },
      { sec: day.desk_minutes * 60, label: 'Full Desk', text: `Full · ${day.desk_minutes}m` },
    ];

    els.panelPractice.innerHTML = `
      <!-- Multi-Preset Desk Timer -->
      <div class="timer-card">
        <div class="timer-left">
          <div id="deskTimerReadout" class="timer-readout" role="timer">${formatTime(timerRemainingSec)}</div>
          <div class="timer-plan">${deskPlanText}</div>
        </div>
        <div class="timer-actions">
          <button id="deskTimerToggle" class="btn-sm primary" type="button">Start ${formatTime(timerPresetSec)}</button>
          <button id="deskTimerReset" class="btn-sm" type="button">Reset</button>
        </div>
        <div class="timer-presets" role="group" aria-label="Timer block presets">
          ${timerPresets
            .map(
              (pr) => `<button type="button" class="preset-chip ${timerPresetSec === pr.sec ? 'active' : ''}" data-preset-sec="${pr.sec}" data-preset-label="${esc(pr.label)}">${esc(pr.text)}</button>`
            )
            .join('')}
        </div>
      </div>

      <!-- Core Assignment (P) -->
      <div>
        <div class="practice-group-header">
          <h3 class="practice-group-title"><span class="group-pill core">Core · 15m</span> Original Assignment (${coreProblems.length})</h3>
        </div>
        <p class="practice-group-sub">Complete and check these first. Only core P questions count toward your readiness gate and checkpoint score.</p>
      </div>
      ${coreHtml}

      <!-- Core Readiness Gate -->
      <div class="gate-banner ${gateClass}" id="gateBanner">
        <strong id="gateHeadline">${esc(gateHeadline)}</strong>
        <p>${esc(day.gate.message)}</p>
      </div>

      <!-- Additional Practice Bank (X) -->
      ${
        extraProblems.length
          ? `
        <div>
          <div class="practice-group-header">
            <h3 class="practice-group-title"><span class="group-pill extra">Extra Bank · up to 20m</span> Additional Practice (${extraProblems.length})</h3>
            <span class="meta-pill" id="extraProgressBadge">${gate.extraIndependent}/${gate.extraTotal} independent</span>
          </div>
          <p class="practice-group-sub">A practice bank, not a quota to rush. Work thoughtfully after core questions and stop at the 45-minute daily cap.</p>
        </div>
        ${extraHtml}`
          : ''
      }

      <!-- Targeted Repair -->
      <details class="reveal-box">
        <summary>Targeted Repair (replaces default questions when needed — not extra work)</summary>
        <div class="reveal-content">
          <p><strong>Repair action:</strong> ${esc(day.repair.action)}</p>
          <p>${mathHtml(day.repair.prompt)}</p>
          <details class="reveal-box" style="margin-top:8px;">
            <summary>Repair Answer</summary>
            <div class="reveal-content"><p>${mathHtml(day.repair.answer)}</p></div>
          </details>
        </div>
      </details>

      <!-- One-line Error Log -->
      <div class="error-log-box">
        <label for="errorLogInput">One-line error log</label>
        <textarea id="errorLogInput" class="error-log-textarea" placeholder="First wrong step -> corrected rule -> problem to retry">${esc(rec.error_note)}</textarea>
        <span class="error-log-hint">Saved automatically. Swiping down for an AI prompt automatically includes this note for targeted drills.</span>
      </div>

      <!-- Synced Process Checklist -->
      <div class="process-strip" style="margin-top: 2px;">
        <label class="process-check ${rec.commute_done ? 'checked' : ''}">
          <input type="checkbox" data-sheet-step="commute_done" ${rec.commute_done ? 'checked' : ''}>
          <span>Commute done</span>
        </label>
        <label class="process-check ${rec.desk_done ? 'checked' : ''}">
          <input type="checkbox" data-sheet-step="desk_done" ${rec.desk_done ? 'checked' : ''}>
          <span>Desk attempted</span>
        </label>
        <label class="process-check ${rec.checked_done ? 'checked' : ''}">
          <input type="checkbox" data-sheet-step="checked_done" ${rec.checked_done ? 'checked' : ''}>
          <span>Checked &amp; logged</span>
        </label>
      </div>
    `;

    syncTimerUI();

    $('deskTimerToggle')?.addEventListener('click', () => {
      if (timerEndMs) pauseTimer();
      else startTimer();
    });
    $('deskTimerReset')?.addEventListener('click', resetTimer);

    els.panelPractice.querySelectorAll('[data-preset-sec]').forEach((btn) => {
      btn.addEventListener('click', () => {
        setTimerPreset(Number(btn.dataset.presetSec), btn.dataset.presetLabel || 'Block');
      });
    });

    els.panelPractice.querySelectorAll('[data-prob]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const pid = btn.dataset.prob;
        const val = btn.dataset.val;
        rec.answers[pid] = val;
        saveProgress();

        // Update active button state in place without losing open <details>
        const group = btn.closest('.status-pills');
        group.querySelectorAll('.status-pill').forEach((b) => {
          b.className = 'status-pill' + (b === btn ? ' active-' + val : '');
        });

        const g = evaluateGate(day);
        const banner = $('gateBanner');
        const headline = $('gateHeadline');
        if (banner && headline) {
          banner.className = 'gate-banner ' + (g.pass ? 'pass' : g.assessedCount > 0 ? 'repair' : '');
          headline.textContent = g.pass
            ? `Core readiness gate passed (${g.independentCount} of ${g.total} core independent)`
            : `${g.independentCount} of ${g.total} core questions independently correct`;
        }
        const extraBadge = $('extraProgressBadge');
        if (extraBadge) {
          extraBadge.textContent = `${g.extraIndependent}/${g.extraTotal} independent`;
        }
        renderTopAndBottomChrome();
      });
    });

    $('errorLogInput')?.addEventListener('input', (e) => {
      rec.error_note = e.target.value;
      saveProgress();
    });

    els.panelPractice.querySelectorAll('[data-sheet-step]').forEach((input) => {
      input.addEventListener('change', () => {
        rec[input.dataset.sheetStep] = input.checked;
        input.closest('.process-check').classList.toggle('checked', input.checked);
        saveProgress();
        // Sync back to main lesson checkboxes
        const mainCb = els.lessonCard.querySelector(`[data-step="${input.dataset.sheetStep}"]`);
        if (mainCb) {
          mainCb.checked = input.checked;
          mainCb.closest('.process-check').classList.toggle('checked', input.checked);
        }
        renderTopAndBottomChrome();
      });
    });
  }

  function renderResourcesPanel() {
    const day = DAYS[currentIndex];
    const dayTag = `Day ${String(day.number).padStart(2, '0')}`;

    const dayFiles = [
      { title: 'Full Lesson Transcript', desc: 'Condensed concept + review script', path: day.assets.transcript, kind: 'text' },
      { title: 'Audio Timestamps & Pauses', desc: 'Interactive speech & 15s pause log', path: day.assets.audio_segments, kind: 'segments' },
      { title: 'Teaching Transcript', desc: 'Concept & example component', path: day.assets.teaching_transcript || `${day.folder}/teaching_transcript.txt`, kind: 'text' },
      { title: 'Review Transcript', desc: '2-question review component', path: day.assets.recall_transcript || `${day.folder}/recall_transcript.txt`, kind: 'text' },
      { title: 'Core Practice (Markdown)', desc: 'core_practice.md (P questions)', path: day.assets.core_practice, kind: 'text' },
      { title: 'Core Solutions (Markdown)', desc: 'core_solutions.md steps', path: day.assets.core_solutions, kind: 'text' },
      { title: 'Additional Practice (Markdown)', desc: 'additional_practice.md (4 extra X)', path: day.assets.additional_practice, kind: 'text' },
      { title: 'Additional Solutions (Markdown)', desc: 'additional_solutions.md steps', path: day.assets.additional_solutions, kind: 'text' },
      { title: 'Lesson Notes (Markdown)', desc: 'lesson.md reference', path: day.assets.lesson, kind: 'text' },
      { title: 'Repair Guide (Markdown)', desc: 'repair.md core fallback drill', path: day.assets.repair, kind: 'text' },
      { title: 'Day Schedule Summary', desc: 'calendar.txt overview', path: day.assets.calendar_text, kind: 'text' },
    ].filter((f) => f.path);

    const prereqHtml = (day.prerequisite_day_ids || []).length
      ? `<div class="prereq-pills">${day.prerequisite_day_ids
          .map((pid) => {
            const pd = DAYS.find((d) => d.id === pid);
            if (!pd) return '';
            const done = isDayComplete(pd);
            return `<button type="button" class="prereq-btn" data-jump-day="${pd.number - 1}">
              <span>Day ${String(pd.number).padStart(2, '0')}</span>
              <span style="color: var(--ink-3); font-weight: 500;">${esc(pd.title.slice(0, 32))}${pd.title.length > 32 ? '…' : ''}</span>
              ${done ? '<span style="color: var(--sage);">✓</span>' : ''}
            </button>`;
          })
          .join('')}</div>`
      : '<p style="margin:0; font-size:0.84rem; color:var(--ink-3);">No prior course days required — builds directly on your completed diagnostic.</p>';

    const mappedSources = (day.source_ids || [])
      .map((id) => SOURCES_BY_ID[id])
      .filter(Boolean);

    els.panelResources.innerHTML = `
      <div>
        <div class="resource-group-title">${esc(dayTag)} Attached Files</div>
        <div class="resource-grid">
          ${dayFiles
            .map(
              (f, idx) => `
            <button type="button" class="resource-card" data-res-idx="${idx}">
              <strong>${esc(f.title)}</strong>
              <span>${esc(f.desc)}</span>
            </button>`
            )
            .join('')}
          <a class="resource-card" href="${esc(assetUrl(day.assets.calendar))}" download>
            <strong>Day Calendar (.ics) ↓</strong>
            <span>2 events (7:30 listen + 8:00 desk)</span>
          </a>
        </div>
      </div>

      <div>
        <div class="resource-group-title">Complete Course Package</div>
        <div class="resource-grid">
          <a class="resource-card" href="${esc(assetUrl('docs/STUDY_PLAN.html'))}" target="_blank" rel="noopener">
            <strong>Revised Study Plan (HTML) ↗</strong>
            <span>45-min daily allocation &amp; map</span>
          </a>
          <a class="resource-card" href="${esc(assetUrl('docs/Core_Worked_Solutions.pdf'))}" target="_blank" rel="noopener">
            <strong>Core Worked Solutions (PDF) ↗</strong>
            <span>Original 61 core problems</span>
          </a>
          <a class="resource-card" href="${esc(assetUrl('docs/Additional_Practice.pdf'))}" target="_blank" rel="noopener">
            <strong>Additional Practice Bank (PDF) ↗</strong>
            <span>112 added X questions (4/day)</span>
          </a>
          <a class="resource-card" href="${esc(assetUrl('docs/Additional_Worked_Solutions.pdf'))}" target="_blank" rel="noopener">
            <strong>Additional Solutions (PDF) ↗</strong>
            <span>Worked steps for all 112 X items</span>
          </a>
          <a class="resource-card" href="${esc(assetUrl('docs/All_Revised_Transcripts.txt'))}" target="_blank" rel="noopener">
            <strong>All 28 Revised Transcripts ↗</strong>
            <span>Complete combined text file</span>
          </a>
          <a class="resource-card" href="${esc(assetUrl('calendar/Math_2320_Revised_Schedule.ics'))}" download>
            <strong>Revised Master Calendar (.ics) ↓</strong>
            <span>56 events (replace old calendar first)</span>
          </a>
          <a class="resource-card" href="${esc(assetUrl('Commute_Playlist.m3u'))}" download>
            <strong>Commute Playlist (.m3u) ↓</strong>
            <span>All 28 condensed MP3 lessons</span>
          </a>
        </div>
      </div>

      <div>
        <div class="resource-group-title">Prerequisite Days</div>
        ${prereqHtml}
      </div>

      <div>
        <div class="resource-group-title">Textbook &amp; External References</div>
        <div class="resource-grid">
          <a class="resource-card" href="${esc(day.reference_url)}" target="_blank" rel="noopener">
            <strong>Recommended Reference ↗</strong>
            <span>${esc(day.zill)}</span>
          </a>
          ${mappedSources
            .map(
              (s) => `
            <a class="resource-card" href="${esc(s.url)}" target="_blank" rel="noopener">
              <strong>${esc(s.title)} ↗</strong>
              <span>${esc(s.use)}</span>
            </a>`
            )
            .join('')}
        </div>
      </div>
    `;

    els.panelResources.querySelectorAll('[data-res-idx]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const f = dayFiles[Number(btn.dataset.resIdx)];
        openResourceReader(`${dayTag} — ${f.title}`, f.path, f.kind);
      });
    });

    els.panelResources.querySelectorAll('[data-jump-day]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.dataset.jumpDay);
        closeSheets();
        goToDay(idx);
      });
    });
  }

  /* ========================================================================
     Inline Resource Reader Modal
     ======================================================================== */
  async function openResourceReader(title, relPath, kind) {
    const url = assetUrl(relPath);
    els.resourceModalPath.textContent = relPath;
    els.resourceModalTitle.textContent = title;
    els.resourceRawLink.href = url;
    els.resourceModalBody.innerHTML = '<p style="color:var(--ink-3);">Loading…</p>';
    els.resourceModal.hidden = false;

    if (window.location.protocol === 'file:') {
      els.resourceModalBody.innerHTML = `
        <p style="margin:0;">Local browser security blocks reading external text files over <code>file://</code>. Click <strong>Open file ↗</strong> above to open it directly, or run <code>python3 serve.py</code> for inline reading and audio timestamps.</p>
      `;
      return;
    }

    try {
      let res = null;
      if (SUPPORTS_CACHE_API && navigator.onLine === false) {
        const cache = await caches.open(AUDIO_CACHE_NAME);
        res = await cache.match(absoluteAssetUrl(relPath), { ignoreSearch: true });
      }
      if (!res) {
        try {
          res = await fetch(url);
        } catch (fetchErr) {
          if (SUPPORTS_CACHE_API) {
            const cache = await caches.open(AUDIO_CACHE_NAME);
            res = await cache.match(absoluteAssetUrl(relPath), { ignoreSearch: true });
          }
          if (!res) throw fetchErr;
        }
      }
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      if (kind === 'segments') {
        const data = await res.json();
        const timeline = data.timeline?.full_session || data.segments || [];
        const rows = timeline
          .filter((s) => s.kind !== 'silence')
          .map((s) => {
            const isPause = s.type === 'pause' || s.kind === 'reflection_pause';
            const text = isPause
              ? `${s.prompt_label || `Thinking pause (${Math.round(s.duration_seconds)}s)`}`
              : s.text;
            return `
              <button type="button" class="segment-row ${isPause ? 'pause' : ''}" data-seek="${s.start_seconds}" style="width:100%; text-align:left;">
                <span class="segment-time">${formatTime(s.start_seconds)}</span>
                <span>${esc(text)}</span>
              </button>`;
          })
          .join('');
        els.resourceModalBody.innerHTML = `
          <p style="margin:0; font-size:0.84rem; color:var(--ink-2);">Tap any timestamp below to jump the condensed lesson audio straight to that moment.</p>
          <div style="display:flex; flex-direction:column; gap:6px;">${rows}</div>
        `;
        els.resourceModalBody.querySelectorAll('[data-seek]').forEach((btn) => {
          btn.addEventListener('click', () => {
            const sec = Number(btn.dataset.seek);
            els.resourceModal.hidden = true;
            closeSheets();
            loadAudioTrack(DAYS[currentIndex], 'full_session', true, sec);
            showToast(`Jumped to ${formatTime(sec)}`);
          });
        });
      } else {
        const text = await res.text();
        els.resourceModalBody.innerHTML = `<pre>${esc(text)}</pre>`;
      }
    } catch (err) {
      els.resourceModalBody.innerHTML = `<p>Could not preview inline (${esc(err.message)}). Use <strong>Open file ↗</strong> above.</p>`;
    }
  }

  /* ========================================================================
     AI Prompt Generator Sheet (Swipe Down)
     ======================================================================== */
  function syncPromptControlsUI() {
    els.promptModeChips.querySelectorAll('[data-mode]').forEach((btn) => {
      const active = btn.dataset.mode === prefs.promptMode;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-checked', String(active));
    });
    els.promptDifficultyGroup.querySelectorAll('[data-difficulty]').forEach((btn) => {
      const active = btn.dataset.difficulty === prefs.promptDifficulty;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-checked', String(active));
    });
    els.optIncludeProgress.checked = prefs.includeProgress;
    els.optIncludeFormulas.checked = prefs.includeFormulas;
    els.optShortSession.checked = prefs.shortSession;
  }

  function refreshGeneratedPrompt(force = false) {
    const day = DAYS[currentIndex];
    els.promptSheetDayLabel.textContent = `DAY ${String(day.number).padStart(2, '0')} · ${day.title.toUpperCase()}`;

    if (!force && promptManuallyEdited) return;

    const { text, angleName } = window.generateStudyPrompt({
      course: COURSE,
      day,
      record: getRecord(day),
      allDays: DAYS,
      allRecords: progress.days,
      mode: prefs.promptMode,
      difficulty: prefs.promptDifficulty,
      includeProgress: prefs.includeProgress,
      includeFormulas: prefs.includeFormulas,
      shortSession: prefs.shortSession,
      variant: promptVariant,
    });

    els.promptOutput.value = text;
    promptManuallyEdited = false;
    els.resetPromptBtn.hidden = true;
    const words = text.trim().split(/\s+/).length;
    els.promptStats.textContent = `${angleName} · ${words} words · Ready to paste`;
  }

  async function copyPromptToClipboard() {
    const text = els.promptOutput.value;
    let ok = false;
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(text);
        ok = true;
      }
    } catch (_) {}

    if (!ok) {
      try {
        els.promptOutput.focus();
        els.promptOutput.select();
        ok = document.execCommand('copy');
      } catch (_) {}
    }

    if (ok) {
      els.copyPromptBtn.classList.add('copied');
      els.copyPromptLabel.textContent = 'Copied to Clipboard ✓';
      showToast('Prompt copied — paste it into your AI tool');
      window.setTimeout(() => {
        els.copyPromptBtn.classList.remove('copied');
        els.copyPromptLabel.textContent = 'Copy Prompt';
      }, 2000);
    } else {
      showToast('Select the prompt text and press ⌘C / Ctrl+C');
    }
  }

  // Bind Prompt Sheet events
  els.promptModeChips.querySelectorAll('[data-mode]').forEach((btn) => {
    btn.addEventListener('click', () => {
      prefs.promptMode = btn.dataset.mode;
      savePrefs();
      syncPromptControlsUI();
      refreshGeneratedPrompt(true);
    });
  });

  els.promptDifficultyGroup.querySelectorAll('[data-difficulty]').forEach((btn) => {
    btn.addEventListener('click', () => {
      prefs.promptDifficulty = btn.dataset.difficulty;
      savePrefs();
      syncPromptControlsUI();
      refreshGeneratedPrompt(true);
    });
  });

  [els.optIncludeProgress, els.optIncludeFormulas, els.optShortSession].forEach((cb) => {
    cb.addEventListener('change', () => {
      prefs.includeProgress = els.optIncludeProgress.checked;
      prefs.includeFormulas = els.optIncludeFormulas.checked;
      prefs.shortSession = els.optShortSession.checked;
      savePrefs();
      refreshGeneratedPrompt(true);
    });
  });

  els.promptOutput.addEventListener('input', () => {
    promptManuallyEdited = true;
    els.resetPromptBtn.hidden = false;
    const words = els.promptOutput.value.trim().split(/\s+/).filter(Boolean).length;
    els.promptStats.textContent = `Custom edit · ${words} words`;
  });

  els.resetPromptBtn.addEventListener('click', () => refreshGeneratedPrompt(true));
  els.copyPromptBtn.addEventListener('click', copyPromptToClipboard);
  els.regenerateVariantBtn.addEventListener('click', () => {
    promptVariant = (promptVariant + 1) % 4;
    refreshGeneratedPrompt(true);
    const { angleName } = window.generateStudyPrompt({
      course: COURSE,
      day: DAYS[currentIndex],
      record: getRecord(DAYS[currentIndex]),
      mode: prefs.promptMode,
      difficulty: prefs.promptDifficulty,
      variant: promptVariant,
    });
    showToast(`Prompt angle: ${angleName}`);
  });

  syncPromptControlsUI();

  /* ========================================================================
     Sheets Open / Close Management
     ======================================================================== */
  function openPromptSheet() {
    if (activeSheet === 'practice') {
      els.practiceSheet.classList.remove('open');
      els.practiceSheet.setAttribute('aria-hidden', 'true');
    }
    activeSheet = 'prompt';
    refreshGeneratedPrompt(true);
    els.sheetBackdrop.hidden = false;
    requestAnimationFrame(() => {
      els.sheetBackdrop.classList.add('visible');
      els.promptSheet.classList.add('open');
      els.promptSheet.setAttribute('aria-hidden', 'false');
    });
  }

  function openPracticeSheet(tab = null) {
    if (activeSheet === 'prompt') {
      els.promptSheet.classList.remove('open');
      els.promptSheet.setAttribute('aria-hidden', 'true');
    }
    activeSheet = 'practice';
    if (tab) setPracticeTab(tab);
    renderPracticeSheet();
    els.sheetBackdrop.hidden = false;
    requestAnimationFrame(() => {
      els.sheetBackdrop.classList.add('visible');
      els.practiceSheet.classList.add('open');
      els.practiceSheet.setAttribute('aria-hidden', 'false');
    });
  }

  function closeSheets() {
    if (!activeSheet) return;
    activeSheet = null;
    els.promptSheet.classList.remove('open');
    els.promptSheet.setAttribute('aria-hidden', 'true');
    els.practiceSheet.classList.remove('open');
    els.practiceSheet.setAttribute('aria-hidden', 'true');
    els.sheetBackdrop.classList.remove('visible');
    window.setTimeout(() => {
      if (!activeSheet) els.sheetBackdrop.hidden = true;
    }, 280);
  }

  function setPracticeTab(tab) {
    activePracticeTab = tab;
    const isPractice = tab === 'practice';
    els.tabPracticeBtn.classList.toggle('active', isPractice);
    els.tabPracticeBtn.setAttribute('aria-selected', String(isPractice));
    els.tabResourcesBtn.classList.toggle('active', !isPractice);
    els.tabResourcesBtn.setAttribute('aria-selected', String(!isPractice));
    els.panelPractice.hidden = !isPractice;
    els.panelResources.hidden = isPractice;
    els.practiceScroller.scrollTop = 0;
  }

  els.closePromptBtn.addEventListener('click', closeSheets);
  els.closePracticeBtn.addEventListener('click', closeSheets);
  els.sheetBackdrop.addEventListener('click', closeSheets);
  els.tabPracticeBtn.addEventListener('click', () => setPracticeTab('practice'));
  els.tabResourcesBtn.addEventListener('click', () => setPracticeTab('resources'));

  /* ========================================================================
     Course Overview Modal (28-Day Map + Backup Export/Import)
     ======================================================================== */
  function openOverviewModal() {
    const completedDays = DAYS.filter(isDayComplete).length;
    const totalCore = DAYS.reduce((acc, d) => acc + evaluateGate(d).total, 0);
    const totalCoreInd = DAYS.reduce((acc, d) => acc + evaluateGate(d).independentCount, 0);
    const totalExtra = DAYS.reduce((acc, d) => acc + evaluateGate(d).extraTotal, 0);
    const totalExtraInd = DAYS.reduce((acc, d) => acc + evaluateGate(d).extraIndependent, 0);
    const checkpoints = DAYS.filter((d) => d.gate.type === 'checkpoint');
    const checkpointsPassed = checkpoints.filter((d) => evaluateGate(d).pass).length;
    const allDaysMB = Math.round(DAYS.reduce((acc, d) => acc + estimateDayAudioMB(d), 0));
    const cachedMB = Math.round(
      DAYS.filter((d) => cachedDayIds.has(d.id)).reduce((acc, d) => acc + estimateDayAudioMB(d), 0)
    );

    const cellsHtml = DAYS.map((d, idx) => {
      const classes = ['day-cell'];
      if (idx === currentIndex) classes.push('current');
      if (isDayComplete(d)) classes.push('complete');
      if (d.gate.type === 'checkpoint') classes.push('checkpoint');
      if (d.date === TODAY_ISO) classes.push('today-ring');
      if (cachedDayIds.has(d.id)) classes.push('offline-cached');
      return `
        <button type="button" class="${classes.join(' ')}" data-pick-day="${idx}" title="Day ${d.number}: ${esc(d.title)}">
          <strong>${String(d.number).padStart(2, '0')}</strong>
          <span>${esc(formatDateTiny(d.date))}</span>
        </button>
      `;
    }).join('');

    els.overviewBody.innerHTML = `
      <div class="stats-bar">
        <div class="stat-tile"><strong>${completedDays} / 28</strong><span>Days completed</span></div>
        <div class="stat-tile"><strong>${totalCoreInd} / ${totalCore}</strong><span>Core independent</span></div>
        <div class="stat-tile"><strong>${totalExtraInd} / ${totalExtra}</strong><span>Extra bank</span></div>
        <div class="stat-tile"><strong>${checkpointsPassed} / ${checkpoints.length}</strong><span>Checkpoints passed</span></div>
      </div>

      <div>
        <div class="resource-group-title">Jump to Any Day (★ = Checkpoint · Blue Dot = Saved Offline)</div>
        <div class="day-grid">${cellsHtml}</div>
      </div>

      <div>
        <div class="resource-group-title">Offline Driving Audio (${cachedDayIds.size} / 28 Days Saved · ~${cachedMB} MB)</div>
        ${
          offlineJob
            ? `<div class="offline-drive-bar" style="margin-top:0;">
                <div class="offline-drive-row">
                  <span id="overviewOfflineProgressLabel" style="font-size:0.82rem; font-weight:700; color:var(--accent);">${esc(offlineJob.label)}</span>
                  <button id="overviewCancelOfflineBtn" class="text-btn" type="button">Cancel</button>
                </div>
                <div class="offline-progress-track"><div id="overviewOfflineProgressFill" class="offline-progress-fill" style="width:${offlineJob.total ? Math.round((offlineJob.done / offlineJob.total) * 100) : 0}%"></div></div>
              </div>`
            : `<div class="overview-tools">
                <button id="overviewSaveWeekBtn" class="btn-sm primary" type="button">Save Next 7 Days</button>
                <button id="overviewSaveAllBtn" class="btn-sm" type="button">Save All 28 Days (~${allDaysMB} MB)</button>
                ${cachedDayIds.size ? '<button id="overviewClearOfflineBtn" class="btn-sm" type="button">Clear Saved Audio</button>' : ''}
              </div>`
        }
        <p style="margin:8px 0 0; font-size:0.78rem; color:var(--ink-3);">Download days over Wi-Fi so your commute plays smoothly without cellular coverage.</p>
      </div>

      <div>
        <div class="resource-group-title">Gestures &amp; Shortcuts</div>
        <div class="gesture-legend">
          <div><strong>Swipe Left / →</strong><br>Next day</div>
          <div><strong>Swipe Right / ←</strong><br>Previous day</div>
          <div><strong>Swipe Up / P</strong><br>Practice &amp; resources</div>
          <div><strong>Swipe Down / A</strong><br>Generate AI prompt</div>
        </div>
      </div>

      <div>
        <div class="resource-group-title">Progress Backup (Compatible with v2.0 &amp; v3.0)</div>
        <div class="overview-tools">
          <button id="exportProgressBtn" class="btn-sm primary" type="button">Export JSON Backup</button>
          <label class="file-input-label">
            Import JSON Backup
            <input id="importProgressInput" type="file" accept="application/json">
          </label>
        </div>
        <p style="margin:8px 0 0; font-size:0.78rem; color:var(--ink-3);">Stored locally in your browser. Export a backup before switching devices or clearing browser storage.</p>
      </div>
    `;

    els.overviewModal.hidden = false;

    els.overviewBody.querySelectorAll('[data-pick-day]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.dataset.pickDay);
        els.overviewModal.hidden = true;
        goToDay(idx);
      });
    });

    $('overviewSaveWeekBtn')?.addEventListener('click', () => {
      const next7 = DAYS.slice(currentIndex, Math.min(DAYS.length, currentIndex + 7));
      saveDaysOffline(next7, 'Saving next 7 days…');
    });
    $('overviewSaveAllBtn')?.addEventListener('click', () => {
      saveDaysOffline(DAYS, 'Saving all 28 days…');
    });
    $('overviewClearOfflineBtn')?.addEventListener('click', clearAllOfflineAudio);
    $('overviewCancelOfflineBtn')?.addEventListener('click', () => {
      if (offlineJob) offlineJob.cancelled = true;
    });

    $('exportProgressBtn')?.addEventListener('click', () => {
      const payload = { ...progress, exported_at: new Date().toISOString() };
      const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'math2320_progress.json';
      a.click();
      window.setTimeout(() => URL.revokeObjectURL(url), 1000);
      showToast('Exported math2320_progress.json');
    });

    $('importProgressInput')?.addEventListener('change', async (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      try {
        const incoming = JSON.parse(await file.text());
        if (incoming.course_id !== COURSE.course_id || !incoming.days || typeof incoming.days !== 'object') {
          throw new Error('Wrong course or invalid progress JSON.');
        }
        const clean = { schema_version: '3.0', course_id: COURSE.course_id, days: {} };
        for (const d of DAYS) {
          const a = incoming.days[d.id];
          if (!a) continue;
          const answers = {};
          for (const p of d.practice) {
            if (['unattempted', 'independent', 'repaired', 'not_yet'].includes(a.answers?.[p.id])) {
              answers[p.id] = a.answers[p.id];
            }
          }
          clean.days[d.id] = {
            commute_done: a.commute_done === true,
            desk_done: a.desk_done === true,
            checked_done: a.checked_done === true,
            answers,
            error_note: typeof a.error_note === 'string' ? a.error_note.slice(0, 20000) : '',
          };
        }
        progress = clean;
        saveProgress();
        els.overviewModal.hidden = true;
        renderTopAndBottomChrome();
        renderMainLesson();
        showToast('Progress imported ✓');
      } catch (err) {
        showToast('Import failed: ' + err.message, 3200);
      }
    });
  }

  els.dayPickerBtn.addEventListener('click', openOverviewModal);
  els.closeOverviewBtn.addEventListener('click', () => {
    els.overviewModal.hidden = true;
  });
  els.overviewModal.addEventListener('click', (e) => {
    if (e.target === els.overviewModal) els.overviewModal.hidden = true;
  });

  els.closeResourceBtn.addEventListener('click', () => {
    els.resourceModal.hidden = true;
  });
  els.resourceModal.addEventListener('click', (e) => {
    if (e.target === els.resourceModal) els.resourceModal.hidden = true;
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (!els.resourceModal.hidden) els.resourceModal.hidden = true;
      else if (!els.overviewModal.hidden) els.overviewModal.hidden = true;
    }
  });

  /* ========================================================================
     Day Switching with Smooth Horizontal Slide Animation
     ======================================================================== */
  function goToDay(targetIndex, transition = null) {
    const clamped = Math.max(0, Math.min(DAYS.length - 1, targetIndex));
    if (clamped === currentIndex && els.lessonCard.innerHTML.trim() !== '') return;

    // Pause audio & reset desk timer cleanly to 15-min Core preset for the new day
    audioEl.pause();
    activeAudioKind = 'full_session';
    pendingSeekTime = null;
    timerPresetSec = 900;
    timerPresetLabel = 'Core';
    resetTimer();
    promptManuallyEdited = false;
    promptVariant = 0;

    currentIndex = clamped;
    const day = DAYS[currentIndex];
    try {
      window.history.replaceState(null, '', '#' + day.id);
    } catch (_) {}

    renderTopAndBottomChrome();
    renderMainLesson();
    els.lessonScroller.scrollTop = 0;

    if (transition === 'swipe-left' || transition === 'swipe-right') {
      const startX = transition === 'swipe-left' ? 56 : -56;
      els.lessonScroller.style.transition = 'none';
      els.lessonScroller.style.opacity = '0.35';
      els.lessonScroller.style.transform = `translate3d(${startX}px, 0, 0)`;
      requestAnimationFrame(() => {
        els.lessonScroller.style.transition = 'transform 260ms cubic-bezier(0.22, 1, 0.36, 1), opacity 220ms ease';
        els.lessonScroller.style.opacity = '1';
        els.lessonScroller.style.transform = 'translate3d(0, 0, 0)';
        window.setTimeout(() => {
          els.lessonScroller.style.transition = '';
          els.lessonScroller.style.transform = '';
          els.lessonScroller.style.opacity = '';
        }, 280);
      });
    }
  }

  els.navPrevBtn.addEventListener('click', () => {
    if (currentIndex > 0) goToDay(currentIndex - 1, 'swipe-right');
  });
  els.navNextBtn.addEventListener('click', () => {
    if (currentIndex < DAYS.length - 1) goToDay(currentIndex + 1, 'swipe-left');
  });
  els.jumpTodayBtn.addEventListener('click', () => {
    if (TODAY_INDEX !== -1) goToDay(TODAY_INDEX);
  });

  /* ========================================================================
     Wire Up 4-Way Gesture Controller
     ======================================================================== */
  window.createGestureController({
    stage: els.lessonStage,
    scroller: els.lessonScroller,
    topHandle: els.topSwipeHandle,
    bottomHandle: els.bottomSwipeHandle,
    promptSheet: els.promptSheet,
    promptHandle: els.promptSheetHandle,
    promptScroller: els.promptScroller,
    practiceSheet: els.practiceSheet,
    practiceHandle: els.practiceSheetHandle,
    practiceScroller: els.practiceScroller,
    backdrop: els.sheetBackdrop,
    pullDownIndicator: els.pullDownIndicator,
    pullUpIndicator: els.pullUpIndicator,
    swipePeekLeft: els.swipePeekLeft,
    swipePeekRight: els.swipePeekRight,
    getState: () => ({
      activeSheet,
      canPrev: currentIndex > 0,
      canNext: currentIndex < DAYS.length - 1,
      modalOpen: !els.overviewModal.hidden || !els.resourceModal.hidden,
    }),
    onPrevDay: (dir) => goToDay(currentIndex - 1, dir),
    onNextDay: (dir) => goToDay(currentIndex + 1, dir),
    onBoundary: (edge) => {
      showToast(edge === 'start' ? 'Day 01 — start of your study plan' : 'Day 28 — final readiness check');
    },
    onOpenPrompt: openPromptSheet,
    onOpenPractice: () => openPracticeSheet(),
    onCloseSheets: closeSheets,
  });

  /* ========================================================================
     Register PWA Service Worker (when served over HTTP/HTTPS)
     ======================================================================== */
  if ('serviceWorker' in navigator && (window.location.protocol === 'http:' || window.location.protocol === 'https:')) {
    navigator.serviceWorker.register('./sw.js').catch(() => {});
  }

  /* ========================================================================
     Boot!
     ======================================================================== */
  goToDay(resolveInitialDayIndex());
  scanOfflineCache();
})();
