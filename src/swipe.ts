// Horizontal swipe navigation. One listener on the document; the current view registers
// what "next" (swipe left) and "previous" (swipe right) mean via useSwipe().
import { useEffect } from 'preact/hooks';

export interface SwipeAction {
  /** Short label shown at the screen edge while swiping, e.g. "Next: Brownian motion". */
  label: string;
  run: () => void;
}

export interface SwipeHandlers {
  next?: SwipeAction;
  prev?: SwipeAction;
}

let current: SwipeHandlers | null = null;

/**
 * Register the swipe actions for the view that is on screen. Passing null registers nothing,
 * so a parent (e.g. the tab bar) can opt out without clobbering a child view's actions:
 * child effects run before parent effects.
 */
export function useSwipe(handlers: SwipeHandlers | null) {
  useEffect(() => {
    if (!handlers) return;
    current = handlers;
    return () => {
      if (current === handlers) current = null;
    };
  });
}

/** Ignore swipes that start this close to a screen edge (Android's back gesture lives there). */
const EDGE = 24;
/** Movement before deciding whether a gesture is horizontal or vertical. */
const SLOP = 10;

/** True if the touch started inside something that scrolls sideways or takes text input. */
function startsInScroller(target: EventTarget | null) {
  for (let el = target as HTMLElement | null; el && el !== document.body; el = el.parentElement) {
    if (el.matches?.('input, textarea, select, [data-noswipe]')) return true;
    if (el.scrollWidth > el.clientWidth + 1) {
      const ox = getComputedStyle(el).overflowX;
      if (ox === 'auto' || ox === 'scroll') return true;
    }
  }
  return false;
}

let hint: HTMLDivElement | null = null;
function showHint(action: SwipeAction | undefined, dir: 'next' | 'prev', progress: number) {
  if (!hint) {
    hint = document.createElement('div');
    hint.className = 'swipe-hint';
    hint.setAttribute('aria-hidden', 'true');
    document.body.appendChild(hint);
  }
  hint.className = `swipe-hint ${dir}${progress >= 1 ? ' ready' : ''}${action ? '' : ' none'}`;
  hint.textContent = action ? (dir === 'next' ? `${action.label} ›` : `‹ ${action.label}`) : dir === 'next' ? 'End' : 'Start';
  hint.style.opacity = String(Math.min(1, progress * 1.2));
}
function hideHint() {
  if (hint) hint.style.opacity = '0';
}

function slideIn(dir: 'next' | 'prev') {
  const main = document.querySelector('main');
  if (!main || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  main.classList.remove('slide-next', 'slide-prev');
  void main.offsetWidth; // restart the animation
  main.classList.add(dir === 'next' ? 'slide-next' : 'slide-prev');
}

/** Run a navigation action with the same slide animation a swipe gets (used by buttons too). */
export function navigate(action: SwipeAction | undefined, dir: 'next' | 'prev') {
  if (!action) return;
  action.run();
  slideIn(dir);
}

export function installSwipe() {
  let x0 = 0, y0 = 0, t0 = 0;
  let mode: 'idle' | 'pending' | 'horizontal' | 'off' = 'idle';
  let dx = 0;
  const main = () => document.querySelector('main') as HTMLElement | null;
  const threshold = () => Math.max(70, window.innerWidth * 0.22);

  const reset = () => {
    const m = main();
    if (m) {
      m.style.transition = 'transform 0.18s ease-out';
      m.style.transform = '';
      setTimeout(() => m && (m.style.transition = ''), 200);
    }
    hideHint();
    mode = 'idle';
  };

  document.addEventListener(
    'touchstart',
    (e) => {
      if (e.touches.length !== 1 || !current) return void (mode = 'off');
      const t = e.touches[0];
      if (t.clientX < EDGE || t.clientX > window.innerWidth - EDGE || startsInScroller(e.target)) return void (mode = 'off');
      x0 = t.clientX;
      y0 = t.clientY;
      t0 = performance.now();
      dx = 0;
      mode = 'pending';
    },
    { passive: true },
  );

  document.addEventListener(
    'touchmove',
    (e) => {
      if (mode === 'off' || mode === 'idle' || !current) return;
      const t = e.touches[0];
      dx = t.clientX - x0;
      const dy = t.clientY - y0;
      if (mode === 'pending') {
        if (Math.abs(dx) < SLOP && Math.abs(dy) < SLOP) return;
        // Clearly sideways (and nothing selected) → track it; otherwise leave the gesture to scrolling.
        if (Math.abs(dx) > Math.abs(dy) * 1.3 && !window.getSelection()?.toString()) mode = 'horizontal';
        else return void (mode = 'off');
      }
      const dir = dx < 0 ? 'next' : 'prev';
      const action = current[dir];
      // Follow the finger, with resistance when there is nowhere to go.
      const m = main();
      if (m) m.style.transform = `translateX(${dx * (action ? 0.35 : 0.12)}px)`;
      showHint(action, dir, Math.abs(dx) / threshold());
    },
    { passive: true },
  );

  const end = () => {
    if (mode !== 'horizontal' || !current) return reset();
    const dir = dx < 0 ? 'next' : 'prev';
    const action = current[dir];
    const fast = Math.abs(dx) > 40 && Math.abs(dx) / (performance.now() - t0) > 0.6;
    const go = action && (Math.abs(dx) >= threshold() || fast);
    reset();
    if (go) navigate(action, dir);
  };
  document.addEventListener('touchend', end, { passive: true });
  document.addEventListener('touchcancel', reset, { passive: true });
}
