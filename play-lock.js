(() => {
  'use strict';
  const HOLD_MS = 3000;
  const IDLE_MS = 15 * 60 * 1000;
  const protectedControls = '#home, .brand, .parent-age, #age-menu, #update-app, #game-pages, #first-games, #more-games, #game-back, #game-front, #game-home, #fit-playroom, #again, #show-me, .screen-export-trigger, #play-levels, #white-board-clear, #glossy-clear, #robot-clear, #puzzle-remove';
  const lockMarkup = '<svg viewBox="0 0 32 32" aria-hidden="true"><rect x="8" y="14" width="16" height="13" rx="3" fill="none" stroke="currentColor" stroke-width="3"/><path class="lock-open" d="M12 14V9a5 5 0 0 1 10 0" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"/><path class="lock-closed" d="M11 14V9a5 5 0 0 1 10 0v5" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"/><circle cx="16" cy="20" r="2" fill="currentColor"/></svg>';

  // Shared hold gesture and visual countdown for both lock controls.
  window.SaNaHoldLock = function mountHoldLock(button,{holdMs,canStart=()=>true,onComplete}) {
    button.classList.add('sana-hold-lock');
    button.innerHTML = lockMarkup;
    const holdFeedback = document.createElement('span');
    holdFeedback.className = 'lock-hold-feedback';
    holdFeedback.setAttribute('aria-hidden', 'true');
    holdFeedback.innerHTML = '<span class="lock-wave"></span><span class="lock-wave"></span><span class="lock-countdown"></span>';
    const countdown = holdFeedback.querySelector('.lock-countdown');
    button.append(holdFeedback);
    let hold = null;
    let lockPointer = null;
    let suppressLockClick = false;
    let holdTimer = 0;
    let frame = 0;

    function stopHold() {
      clearTimeout(holdTimer);
      cancelAnimationFrame(frame);
      hold = null;
      button.style.removeProperty('--hold-progress');
      countdown.textContent = '';
      button.removeAttribute('data-holding');
    }

    function startHold(event, pointerId) {
      if (hold || !canStart() || document.querySelector('dialog[open]')) return;
      event.preventDefault();
      hold = {pointerId, x:event.clientX, y:event.clientY, start:performance.now(), tolerance:event.pointerType === 'touch' ? 24 : 16};
      button.setAttribute('data-holding', '');
      function progress() {
        if (!hold) return;
        const elapsed = performance.now() - hold.start;
        button.style.setProperty('--hold-progress', Math.min(1, elapsed/holdMs) + 'turn');
        const remaining = Math.max(1, Math.ceil((holdMs-elapsed)/1000));
        const label = 'Hold ' + remaining + 's';
        if (countdown.textContent !== label) countdown.textContent = label;
        frame = requestAnimationFrame(progress);
      }
      progress();
      holdTimer = setTimeout(() => {
        const complete = hold && !document.hidden && canStart();
        stopHold();
        if (complete) onComplete();
      }, holdMs);
    }

    window.addEventListener('pointerdown', event => {
      if (!event.isPrimary) return;
      lockPointer = null;
      suppressLockClick = false;
    }, true);
    button.addEventListener('pointerdown', event => {
      if (!event.isPrimary || event.button !== 0) return;
      lockPointer = event.pointerId;
      button.setPointerCapture(event.pointerId);
      startHold(event, event.pointerId);
    });
    button.addEventListener('pointermove', event => {
      if (hold?.pointerId !== event.pointerId) return;
      if (Math.hypot(event.clientX-hold.x, event.clientY-hold.y) > hold.tolerance) stopHold();
    });
    // Fitting the room can move the lock under a stationary finger. Consume
    // that gesture's release and any browser-generated click at the old spot.
    for (const type of ['pointerup', 'pointercancel']) {
      window.addEventListener(type, event => {
        if (event.pointerId !== lockPointer) return;
        lockPointer = null;
        suppressLockClick = true;
        stopHold();
        event.preventDefault();
        event.stopImmediatePropagation();
      }, true);
    }
    button.addEventListener('lostpointercapture', event => {
      if (hold?.pointerId === event.pointerId) stopHold();
    });
    window.addEventListener('click', event => {
      if (!suppressLockClick || !event.isTrusted || event.detail === 0) return;
      suppressLockClick = false;
      event.preventDefault();
      event.stopImmediatePropagation();
    }, true);
    button.addEventListener('keydown', event => {
      if (![' ', 'Enter'].includes(event.key)) return;
      event.preventDefault();
      if (!event.repeat) startHold(event, 'keyboard');
    });
    button.addEventListener('keyup', event => {
      if ([' ', 'Enter'].includes(event.key) && hold?.pointerId === 'keyboard') stopHold();
    });
    button.addEventListener('blur', stopHold);
    button.addEventListener('click', event => {event.preventDefault();event.stopPropagation();});

    window.addEventListener('blur', stopHold);
    document.addEventListener('visibilitychange', stopHold);
    return stopHold;
  };

  window.SaNaPlayLock = function mount(app, fitPlayroom) {
    const button = document.createElement('button');
    button.type = 'button';
    button.id = 'play-lock';
    button.setAttribute('aria-describedby', 'play-lock-status');
    const status = document.createElement('span');
    status.id = 'play-lock-status';
    status.className = 'visually-hidden';
    status.setAttribute('role', 'status');
    const navigation = app.querySelector('.play-navigation');
    app.append(button, status);
    const updatePosition = () => button.style.setProperty('--lock-bottom', navigation.getBoundingClientRect().height + 8 + 'px');
    new ResizeObserver(updatePosition).observe(navigation);

    let locked = false;
    let wasFit = false;
    let ownsFullscreen = false;
    let lastActivity = 0;
    let idleTimer = 0;
    const studioDocuments = new Set();

    function updateButton() {
      const label = locked ? 'Unlock playroom' : 'Lock playroom';
      button.setAttribute('aria-pressed', String(locked));
      button.setAttribute('aria-label', label + ' (hold 3 seconds)');
      button.title = label + ' · Hold 3 seconds';
    }

    function setStudioLock(doc) {
      doc.documentElement.classList.toggle('sana-play-locked', locked);
    }

    function leaveFullscreen() {
      const element = document.fullscreenElement || document.webkitFullscreenElement;
      const exit = document.exitFullscreen || document.webkitExitFullscreen;
      if (ownsFullscreen && element === document.documentElement && exit) {
        Promise.resolve(exit.call(document)).catch(()=>{});
      }
      ownsFullscreen = false;
    }

    function enterFullscreen() {
      const root = document.documentElement;
      const request = root.requestFullscreen || root.webkitRequestFullscreen;
      if (!request || document.fullscreenElement || document.webkitFullscreenElement) return;
      ownsFullscreen = true;
      try {
        Promise.resolve(request.call(root)).then(()=>{
          if (!locked) leaveFullscreen();
        }).catch(()=>{ ownsFullscreen = false; });
      } catch {
        ownsFullscreen = false;
      }
    }

    function setLocked(next, automatic = false) {
      if (locked === next) return;
      cancelHold();
      clearTimeout(idleTimer);
      if (next) {
        wasFit = app.classList.contains('playroom-fit');
        fitPlayroom(true, false);
      }
      locked = next;
      app.classList.toggle('play-locked', locked);
      document.documentElement.classList.toggle('sana-play-locked', locked);
      for (const doc of studioDocuments) setStudioLock(doc);
      if (locked) {
        lastActivity = Date.now();
        idleTimer = setTimeout(checkIdle, IDLE_MS);
        enterFullscreen();
      } else {
        leaveFullscreen();
        if (!wasFit) fitPlayroom(false, false);
      }
      updateButton();
      status.textContent = locked ? 'Playroom locked. Hold the lock for three seconds to unlock.'
        : automatic ? 'Playroom unlocked after 15 minutes of inactivity.' : 'Playroom unlocked.';
      if (!automatic) button.focus({preventScroll:true});
    }

    function checkIdle() {
      clearTimeout(idleTimer);
      if (!locked) return;
      const remaining = IDLE_MS - (Date.now() - lastActivity);
      if (remaining <= 0) setLocked(false, true);
      else idleTimer = setTimeout(checkIdle, remaining);
    }

    function activity(event) {
      if (!locked || !event.isTrusted) return;
      if (Date.now() - lastActivity >= IDLE_MS) {
        checkIdle();
        return;
      }
      lastActivity = Date.now();
    }

    function protect(event, selector) {
      if (locked && event.target?.nodeType === 1 && event.target.closest(selector)) {
        event.preventDefault();
        event.stopImmediatePropagation();
      }
    }

    function listen(doc, selector) {
      for (const type of ['pointerdown', 'pointermove', 'pointerup', 'keydown', 'wheel']) {
        doc.addEventListener(type, activity, {capture:true, passive:true});
      }
      for (const type of ['click', 'change']) {
        doc.addEventListener(type, event => protect(event, selector), true);
      }
    }
    const cancelHold = window.SaNaHoldLock(button,{holdMs:HOLD_MS,canStart:()=>!['home','coming'].includes(app.dataset.view),onComplete:()=>setLocked(!locked)});
    listen(document, protectedControls);
    window.addEventListener('pageshow', checkIdle);
    document.addEventListener('visibilitychange', checkIdle);
    new MutationObserver(() => {
      const playing = !['home', 'coming'].includes(app.dataset.view);
      button.hidden = !playing || !!window.SaNaTour?.isSample;
      if (!playing && locked) setLocked(false, true);
      updatePosition();
    }).observe(app, {attributes:true, attributeFilter:['data-view']});
    button.hidden = true;
    updateButton();

    return {
      get active() { return locked; },
      connectDocument(doc) {
        if (!doc || studioDocuments.has(doc)) return;
        studioDocuments.add(doc);
        const style = doc.createElement('style');
        style.textContent = '.sana-play-locked, .sana-play-locked body { overscroll-behavior: none; } .sana-play-locked #toolbar { display: none !important; }';
        doc.head.append(style);
        listen(doc, '#studio-new,#clearAllBtn');
        setStudioLock(doc);
      }
    };
  };
})();
