'use strict';

/**
 * Four-way swipe gesture engine for MATH 2320 Study Guide.
 * Supports:
 * - Touch 1:1 drag gestures (horizontal day change, vertical edge pulls & sheet dismissals)
 * - Interactive top/bottom handle dragging (touch + mouse)
 * - Desktop mouse swipe-drag on the lesson canvas
 * - Desktop trackpad horizontal two-finger swipes (with gesture cooldown)
 * - Keyboard shortcuts (ArrowLeft/ArrowRight, Shift+ArrowUp/Down, P, A, Escape)
 */
window.createGestureController = function createGestureController(opts) {
  const {
    stage,
    scroller,
    topHandle,
    bottomHandle,
    promptSheet,
    promptHandle,
    promptScroller,
    practiceSheet,
    practiceHandle,
    practiceScroller,
    backdrop,
    pullDownIndicator,
    pullUpIndicator,
    swipePeekLeft,
    swipePeekRight,
    getState, // () => { activeSheet: null | 'prompt' | 'practice', canPrev: bool, canNext: bool, modalOpen: bool }
    onPrevDay,
    onNextDay,
    onBoundary, // ('start' | 'end')
    onOpenPrompt,
    onOpenPractice,
    onCloseSheets,
  } = opts;

  const INTERACTIVE_SELECTOR =
    'input, textarea, select, option, button, a, summary, audio, [data-no-swipe]';

  function isInteractive(target) {
    return !!(target && target.closest && target.closest(INTERACTIVE_SELECTOR));
  }

  function isAtTop(el) {
    return el.scrollTop <= 2;
  }

  function isAtBottom(el) {
    return el.scrollTop + el.clientHeight >= el.scrollHeight - 3;
  }

  function resetStageVisuals(animate = true) {
    scroller.style.transition = animate ? 'transform 260ms cubic-bezier(0.22, 1, 0.36, 1)' : 'none';
    scroller.style.transform = 'translate3d(0, 0, 0)';
    pullDownIndicator.style.opacity = '0';
    pullDownIndicator.style.transform = 'translate(-50%, 0)';
    pullUpIndicator.style.opacity = '0';
    pullUpIndicator.style.transform = 'translate(-50%, 0)';
    swipePeekLeft.style.opacity = '0';
    swipePeekRight.style.opacity = '0';
    if (animate) {
      window.setTimeout(() => {
        scroller.style.transition = '';
        scroller.style.transform = '';
      }, 270);
    }
  }

  function setSheetDragOffset(sheet, px) {
    sheet.classList.add('dragging');
    sheet.style.transform = `translate3d(0, ${px}px, 0)`;
  }

  function clearSheetDrag(sheet) {
    sheet.classList.remove('dragging');
    sheet.style.transform = '';
  }

  /* ------------------------------------------------------------------------
     1. Main Lesson Touch Gestures (4-way)
     ------------------------------------------------------------------------ */
  let touchDrag = null;

  scroller.addEventListener(
    'touchstart',
    (e) => {
      if (e.touches.length !== 1) return;
      const st = getState();
      if (st.activeSheet || st.modalOpen) return;
      if (e.target.closest('input[type="range"], audio')) return;

      const t = e.touches[0];
      touchDrag = {
        startX: t.clientX,
        startY: t.clientY,
        lastX: t.clientX,
        lastY: t.clientY,
        startTime: Date.now(),
        atTopOnStart: isAtTop(scroller),
        atBottomOnStart: isAtBottom(scroller),
        lock: null, // 'horizontal' | 'pull-down' | 'pull-up' | 'scroll'
      };
    },
    { passive: true }
  );

  scroller.addEventListener(
    'touchmove',
    (e) => {
      if (!touchDrag || e.touches.length !== 1) return;
      const t = e.touches[0];
      const dx = t.clientX - touchDrag.startX;
      const dy = t.clientY - touchDrag.startY;
      touchDrag.lastX = t.clientX;
      touchDrag.lastY = t.clientY;

      if (!touchDrag.lock) {
        if (Math.hypot(dx, dy) < 10) return;
        if (Math.abs(dx) > Math.abs(dy) * 1.2) {
          touchDrag.lock = 'horizontal';
        } else if (dy > 0 && touchDrag.atTopOnStart && isAtTop(scroller)) {
          touchDrag.lock = 'pull-down';
        } else if (dy < 0 && touchDrag.atBottomOnStart && isAtBottom(scroller)) {
          touchDrag.lock = 'pull-up';
        } else {
          touchDrag.lock = 'scroll';
          return;
        }
      }

      if (touchDrag.lock === 'scroll') return;
      e.preventDefault();

      const st = getState();

      if (touchDrag.lock === 'horizontal') {
        const atBlockedEdge = (dx > 0 && !st.canPrev) || (dx < 0 && !st.canNext);
        const damped = atBlockedEdge ? dx * 0.28 : dx * 0.72;
        scroller.style.transition = 'none';
        scroller.style.transform = `translate3d(${damped}px, 0, 0)`;

        const progress = Math.min(1, Math.abs(dx) / 85);
        if (dx > 16 && st.canPrev) {
          swipePeekLeft.style.opacity = String(progress);
          swipePeekRight.style.opacity = '0';
        } else if (dx < -16 && st.canNext) {
          swipePeekRight.style.opacity = String(progress);
          swipePeekLeft.style.opacity = '0';
        } else {
          swipePeekLeft.style.opacity = '0';
          swipePeekRight.style.opacity = '0';
        }
      } else if (touchDrag.lock === 'pull-down') {
        const pull = Math.max(0, Math.min(180, dy * 0.55));
        scroller.style.transition = 'none';
        scroller.style.transform = `translate3d(0, ${pull * 0.45}px, 0)`;
        pullDownIndicator.style.opacity = String(Math.min(1, pull / 54));
        pullDownIndicator.style.transform = `translate(-50%, ${Math.min(34, pull * 0.32)}px)`;
      } else if (touchDrag.lock === 'pull-up') {
        const pull = Math.max(0, Math.min(180, -dy * 0.55));
        scroller.style.transition = 'none';
        scroller.style.transform = `translate3d(0, ${-pull * 0.45}px, 0)`;
        pullUpIndicator.style.opacity = String(Math.min(1, pull / 54));
        pullUpIndicator.style.transform = `translate(-50%, ${-Math.min(34, pull * 0.32)}px)`;
      }
    },
    { passive: false }
  );

  function finishTouchDrag() {
    if (!touchDrag) return;
    const drag = touchDrag;
    touchDrag = null;
    if (!drag.lock || drag.lock === 'scroll') return;

    const dx = drag.lastX - drag.startX;
    const dy = drag.lastY - drag.startY;
    const dt = Math.max(1, Date.now() - drag.startTime);
    const vx = Math.abs(dx) / dt;
    const vy = Math.abs(dy) / dt;
    const st = getState();

    if (drag.lock === 'horizontal') {
      const commit = Math.abs(dx) > 64 || (Math.abs(dx) > 28 && vx > 0.38);
      if (commit && dx < 0) {
        if (st.canNext) {
          resetStageVisuals(false);
          onNextDay('swipe-left');
        } else {
          resetStageVisuals(true);
          onBoundary('end');
        }
      } else if (commit && dx > 0) {
        if (st.canPrev) {
          resetStageVisuals(false);
          onPrevDay('swipe-right');
        } else {
          resetStageVisuals(true);
          onBoundary('start');
        }
      } else {
        resetStageVisuals(true);
      }
    } else if (drag.lock === 'pull-down') {
      resetStageVisuals(true);
      if (dy > 66 || (dy > 32 && vy > 0.38)) {
        onOpenPrompt();
      }
    } else if (drag.lock === 'pull-up') {
      resetStageVisuals(true);
      if (dy < -66 || (dy < -32 && vy > 0.38)) {
        onOpenPractice();
      }
    }
  }

  scroller.addEventListener('touchend', finishTouchDrag, { passive: true });
  scroller.addEventListener('touchcancel', () => {
    touchDrag = null;
    resetStageVisuals(true);
  });

  /* ------------------------------------------------------------------------
     2. Desktop Mouse 4-Way Swipe on the Lesson Canvas
     ------------------------------------------------------------------------ */
  let mouseDrag = null;

  stage.addEventListener('pointerdown', (e) => {
    if (e.pointerType !== 'mouse' || e.button !== 0) return;
    const st = getState();
    if (st.activeSheet || st.modalOpen) return;
    if (isInteractive(e.target)) return;

    mouseDrag = {
      pointerId: e.pointerId,
      startX: e.clientX,
      startY: e.clientY,
      lastX: e.clientX,
      lastY: e.clientY,
      startTime: Date.now(),
      lock: null, // 'horizontal' | 'vertical'
    };
  });

  window.addEventListener('pointermove', (e) => {
    if (!mouseDrag || e.pointerId !== mouseDrag.pointerId) return;
    const dx = e.clientX - mouseDrag.startX;
    const dy = e.clientY - mouseDrag.startY;
    mouseDrag.lastX = e.clientX;
    mouseDrag.lastY = e.clientY;

    if (!mouseDrag.lock) {
      if (Math.hypot(dx, dy) < 16) return;
      mouseDrag.lock = Math.abs(dx) >= Math.abs(dy) ? 'horizontal' : 'vertical';
      // Prevent accidental text selection while actively swiping
      if (window.getSelection) {
        const sel = window.getSelection();
        if (sel && sel.removeAllRanges) sel.removeAllRanges();
      }
      document.body.style.userSelect = 'none';
    }

    const st = getState();
    if (mouseDrag.lock === 'horizontal') {
      const atBlockedEdge = (dx > 0 && !st.canPrev) || (dx < 0 && !st.canNext);
      const damped = atBlockedEdge ? dx * 0.25 : dx * 0.6;
      scroller.style.transition = 'none';
      scroller.style.transform = `translate3d(${damped}px, 0, 0)`;

      const progress = Math.min(1, Math.abs(dx) / 80);
      if (dx > 16 && st.canPrev) {
        swipePeekLeft.style.opacity = String(progress);
        swipePeekRight.style.opacity = '0';
      } else if (dx < -16 && st.canNext) {
        swipePeekRight.style.opacity = String(progress);
        swipePeekLeft.style.opacity = '0';
      } else {
        swipePeekLeft.style.opacity = '0';
        swipePeekRight.style.opacity = '0';
      }
    } else if (mouseDrag.lock === 'vertical') {
      if (dy > 0) {
        const pull = Math.min(160, dy * 0.5);
        scroller.style.transition = 'none';
        scroller.style.transform = `translate3d(0, ${pull * 0.35}px, 0)`;
        pullDownIndicator.style.opacity = String(Math.min(1, pull / 48));
        pullDownIndicator.style.transform = `translate(-50%, ${Math.min(30, pull * 0.3)}px)`;
        pullUpIndicator.style.opacity = '0';
      } else {
        const pull = Math.min(160, -dy * 0.5);
        scroller.style.transition = 'none';
        scroller.style.transform = `translate3d(0, ${-pull * 0.35}px, 0)`;
        pullUpIndicator.style.opacity = String(Math.min(1, pull / 48));
        pullUpIndicator.style.transform = `translate(-50%, ${-Math.min(30, pull * 0.3)}px)`;
        pullDownIndicator.style.opacity = '0';
      }
    }
  });

  function finishMouseDrag(e) {
    if (!mouseDrag || (e && e.pointerId !== mouseDrag.pointerId)) return;
    const drag = mouseDrag;
    mouseDrag = null;
    document.body.style.userSelect = '';
    if (!drag.lock) return;

    const dx = drag.lastX - drag.startX;
    const dy = drag.lastY - drag.startY;
    const dt = Math.max(1, Date.now() - drag.startTime);
    const v = Math.hypot(dx, dy) / dt;
    const st = getState();

    if (drag.lock === 'horizontal') {
      const commit = Math.abs(dx) > 62 || (Math.abs(dx) > 30 && v > 0.38);
      if (commit && dx < 0) {
        if (st.canNext) {
          resetStageVisuals(false);
          onNextDay('swipe-left');
        } else {
          resetStageVisuals(true);
          onBoundary('end');
        }
      } else if (commit && dx > 0) {
        if (st.canPrev) {
          resetStageVisuals(false);
          onPrevDay('swipe-right');
        } else {
          resetStageVisuals(true);
          onBoundary('start');
        }
      } else {
        resetStageVisuals(true);
      }
    } else if (drag.lock === 'vertical') {
      resetStageVisuals(true);
      if (dy > 58 || (dy > 28 && v > 0.4)) {
        onOpenPrompt();
      } else if (dy < -58 || (dy < -28 && v > 0.4)) {
        onOpenPractice();
      }
    }
  }

  window.addEventListener('pointerup', finishMouseDrag);
  window.addEventListener('pointercancel', finishMouseDrag);

  /* ------------------------------------------------------------------------
     3. Interactive Edge Handles (1:1 live drag + click fallback)
     ------------------------------------------------------------------------ */
  function bindEdgeHandle(el, direction, sheetEl, onTrigger) {
    // direction: 'down' (top handle opens prompt) | 'up' (bottom handle opens practice)
    let drag = null;

    el.addEventListener('pointerdown', (e) => {
      if (e.button !== 0 && e.pointerType === 'mouse') return;
      const st = getState();
      if (st.modalOpen) return;
      drag = {
        pointerId: e.pointerId,
        startY: e.clientY,
        lastY: e.clientY,
        moved: false,
        height: Math.max(360, sheetEl.getBoundingClientRect().height || window.innerHeight * 0.78),
      };
      try {
        el.setPointerCapture(e.pointerId);
      } catch (_) {}
    });

    el.addEventListener('pointermove', (e) => {
      if (!drag || e.pointerId !== drag.pointerId) return;
      const dy = e.clientY - drag.startY;
      drag.lastY = e.clientY;
      if (Math.abs(dy) > 6) drag.moved = true;

      if (direction === 'down' && dy > 0) {
        const offset = Math.min(0, -drag.height + dy);
        backdrop.hidden = false;
        backdrop.style.opacity = String(Math.min(1, dy / 220));
        setSheetDragOffset(sheetEl, offset);
      } else if (direction === 'up' && dy < 0) {
        const offset = Math.max(0, drag.height + dy);
        backdrop.hidden = false;
        backdrop.style.opacity = String(Math.min(1, -dy / 220));
        setSheetDragOffset(sheetEl, offset);
      }
    });

    function endHandle(e) {
      if (!drag || e.pointerId !== drag.pointerId) return;
      const d = drag;
      drag = null;
      const dy = d.lastY - d.startY;

      clearSheetDrag(sheetEl);
      backdrop.style.opacity = '';

      if (!d.moved) {
        onTrigger();
        return;
      }

      const shouldOpen = direction === 'down' ? dy > 44 : dy < -44;
      if (shouldOpen) {
        onTrigger();
      } else {
        backdrop.hidden = true;
      }
    }

    el.addEventListener('pointerup', endHandle);
    el.addEventListener('pointercancel', endHandle);
    el.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        onTrigger();
      }
    });
  }

  bindEdgeHandle(topHandle, 'down', promptSheet, onOpenPrompt);
  bindEdgeHandle(bottomHandle, 'up', practiceSheet, onOpenPractice);

  /* ------------------------------------------------------------------------
     4. Sheet Dismissal Dragging (handles + scroll boundaries)
     ------------------------------------------------------------------------ */
  function bindSheetDismissHandle(handleEl, sheetEl, dismissDirection) {
    // dismissDirection: 'up' for top promptSheet | 'down' for bottom practiceSheet
    let drag = null;

    handleEl.addEventListener('pointerdown', (e) => {
      if (e.button !== 0 && e.pointerType === 'mouse') return;
      drag = {
        pointerId: e.pointerId,
        startY: e.clientY,
        lastY: e.clientY,
        moved: false,
      };
      try {
        handleEl.setPointerCapture(e.pointerId);
      } catch (_) {}
    });

    handleEl.addEventListener('pointermove', (e) => {
      if (!drag || e.pointerId !== drag.pointerId) return;
      const dy = e.clientY - drag.startY;
      drag.lastY = e.clientY;
      if (Math.abs(dy) > 6) drag.moved = true;

      if (dismissDirection === 'down' && dy > 0) {
        setSheetDragOffset(sheetEl, dy);
      } else if (dismissDirection === 'up' && dy < 0) {
        setSheetDragOffset(sheetEl, dy);
      }
    });

    function finish(e) {
      if (!drag || e.pointerId !== drag.pointerId) return;
      const d = drag;
      drag = null;
      const dy = d.lastY - d.startY;
      clearSheetDrag(sheetEl);

      if (!d.moved) {
        onCloseSheets();
        return;
      }
      const commit = dismissDirection === 'down' ? dy > 65 : dy < -65;
      if (commit) onCloseSheets();
    }

    handleEl.addEventListener('pointerup', finish);
    handleEl.addEventListener('pointercancel', finish);
    handleEl.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        onCloseSheets();
      }
    });
  }

  bindSheetDismissHandle(promptHandle, promptSheet, 'up');
  bindSheetDismissHandle(practiceHandle, practiceSheet, 'down');

  // Touch overscroll dismissal inside open sheets
  function bindSheetBodyTouchDismiss(scrollEl, sheetEl, dismissDirection) {
    let drag = null;
    scrollEl.addEventListener(
      'touchstart',
      (e) => {
        if (e.touches.length !== 1) return;
        const t = e.touches[0];
        drag = {
          startY: t.clientY,
          lastY: t.clientY,
          canPull: dismissDirection === 'down' ? isAtTop(scrollEl) : isAtBottom(scrollEl),
          active: false,
        };
      },
      { passive: true }
    );

    scrollEl.addEventListener(
      'touchmove',
      (e) => {
        if (!drag || e.touches.length !== 1) return;
        const dy = e.touches[0].clientY - drag.startY;
        drag.lastY = e.touches[0].clientY;

        if (!drag.active) {
          if (!drag.canPull) return;
          if (dismissDirection === 'down' && dy > 14 && isAtTop(scrollEl)) {
            drag.active = true;
          } else if (dismissDirection === 'up' && dy < -14 && isAtBottom(scrollEl)) {
            drag.active = true;
          } else {
            return;
          }
        }

        e.preventDefault();
        setSheetDragOffset(sheetEl, dy);
      },
      { passive: false }
    );

    scrollEl.addEventListener(
      'touchend',
      () => {
        if (!drag) return;
        const d = drag;
        drag = null;
        if (!d.active) return;
        const dy = d.lastY - d.startY;
        clearSheetDrag(sheetEl);
        const commit = dismissDirection === 'down' ? dy > 80 : dy < -80;
        if (commit) onCloseSheets();
      },
      { passive: true }
    );
  }

  bindSheetBodyTouchDismiss(practiceScroller, practiceSheet, 'down');
  bindSheetBodyTouchDismiss(promptScroller, promptSheet, 'up');

  /* ------------------------------------------------------------------------
     5. Desktop Trackpad Two-Finger Horizontal Swipe (Wheel)
     ------------------------------------------------------------------------ */
  let wheelCooldownUntil = 0;
  let wheelAccumX = 0;
  let wheelResetTimer = null;

  stage.addEventListener(
    'wheel',
    (e) => {
      const st = getState();
      if (st.activeSheet || st.modalOpen) return;
      // Ignore horizontal scroll inside wide formula boxes
      if (e.target && e.target.closest && e.target.closest('.formula-row, .problem-prompt')) return;

      const absX = Math.abs(e.deltaX);
      const absY = Math.abs(e.deltaY);
      if (absX < 10 || absX <= absY * 1.5) return;

      const now = Date.now();
      if (now < wheelCooldownUntil) return;

      wheelAccumX += e.deltaX;
      clearTimeout(wheelResetTimer);
      wheelResetTimer = setTimeout(() => {
        wheelAccumX = 0;
      }, 180);

      if (Math.abs(wheelAccumX) >= 65) {
        const dir = wheelAccumX > 0 ? 'next' : 'prev';
        wheelAccumX = 0;
        wheelCooldownUntil = now + 480;
        if (dir === 'next') {
          if (st.canNext) onNextDay('swipe-left');
          else onBoundary('end');
        } else {
          if (st.canPrev) onPrevDay('swipe-right');
          else onBoundary('start');
        }
      }
    },
    { passive: true }
  );

  /* ------------------------------------------------------------------------
     6. Keyboard Navigation
     ------------------------------------------------------------------------ */
  document.addEventListener('keydown', (e) => {
    const st = getState();
    const tag = document.activeElement && document.activeElement.tagName;
    const typing = tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT';

    if (e.key === 'Escape') {
      if (st.activeSheet) {
        e.preventDefault();
        onCloseSheets();
      }
      return;
    }

    if (typing || st.modalOpen) return;

    if (!st.activeSheet) {
      if (e.key === 'ArrowRight') {
        e.preventDefault();
        if (st.canNext) onNextDay('swipe-left');
        else onBoundary('end');
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        if (st.canPrev) onPrevDay('swipe-right');
        else onBoundary('start');
      } else if ((e.shiftKey && e.key === 'ArrowUp') || e.key === 'p' || e.key === 'P') {
        e.preventDefault();
        onOpenPractice();
      } else if ((e.shiftKey && e.key === 'ArrowDown') || e.key === 'a' || e.key === 'A') {
        e.preventDefault();
        onOpenPrompt();
      }
    }
  });
};
