// Keeps the home page's scroll position when you open a focus page and come back.
//
// svelte-spa-router's `use:link` already saves window.scrollY into the history
// entry it leaves, so the home page reads it from history.state when it mounts
// again after a back navigation.

const KEY_X = '__svelte_spa_router_scrollX';
const KEY_Y = '__svelte_spa_router_scrollY';

let cameFromHome = false;
let restoring = false;

/** Scroll position saved in the current history entry, or 0. */
export function savedHomeScroll() {
  return history.state?.[KEY_Y] ?? 0;
}

/** True while the home page is jumping back to a saved position. */
export function isRestoring() {
  return restoring;
}

/** Called from Home's script, before its sections mount. */
export function beginRestore() {
  restoring = savedHomeScroll() > 0;
  return restoring;
}

/** Called from Home's onMount: jump back, then forget the saved position. */
export function finishRestore() {
  const y = savedHomeScroll();
  if (y > 0) {
    // `instant` overrides the smooth `scroll-behavior` set on <html>.
    window.scrollTo({ top: y, left: 0, behavior: 'instant' });
    // Clear it so a later reload or visit doesn't jump to a stale position.
    const state = { ...history.state };
    delete state[KEY_X];
    delete state[KEY_Y];
    history.replaceState(state, '');
  }
  // Reveal actions check positions on the next frame; release after that.
  requestAnimationFrame(() => requestAnimationFrame(() => (restoring = false)));
}

/** Called when the home page unmounts, i.e. a focus page was opened from it. */
export function leftHome() {
  cameFromHome = true;
}

/**
 * Action for "back" links on focus pages. When the visitor came from the home
 * page, it acts like the browser's back button so the scroll position comes
 * back; otherwise (e.g. a shared link opened directly) it simply goes home.
 */
export function backHome(node) {
  node.setAttribute('href', '#/');
  const onClick = (event) => {
    if (!cameFromHome) return;
    event.preventDefault();
    history.back();
  };
  node.addEventListener('click', onClick);
  return {
    destroy() {
      node.removeEventListener('click', onClick);
    },
  };
}
