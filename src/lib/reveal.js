import { isRestoring } from './scroll.js';

export function reveal(node, params = {}) {
  // The hidden start state lives in global CSS keyed off [data-reveal];
  // stamping the attribute here is what actually arms the transition.
  node.setAttribute('data-reveal', '');

  let delay = params?.delay ?? 0;
  if (delay) node.style.transitionDelay = `${delay}ms`;

  const show = () => node.classList.add('is-visible');

  const reducedMotion =
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (reducedMotion || !('IntersectionObserver' in window)) {
    show();
    return {};
  }

  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          show();
          io.unobserve(entry.target);
        }
      });
    },
    { rootMargin: '0px 0px -8% 0px', threshold: 0.08 }
  );

  let fallback;
  const arm = () => {
    io.observe(node);
    fallback = setTimeout(show, 1800);
  };

  if (isRestoring()) {
    // Coming back to a saved scroll position: anything above or in the viewport
    // was already seen, so show it at once instead of fading it in again.
    // Wait a frame so the page has scrolled back before measuring.
    requestAnimationFrame(() => {
      if (node.getBoundingClientRect().top < window.innerHeight) {
        node.style.transition = 'none';
        show();
        void node.offsetHeight; // apply the end state before restoring the transition
        node.style.transition = '';
      } else {
        arm();
      }
    });
  } else {
    arm();
  }

  return {
    destroy() {
      io.disconnect();
      clearTimeout(fallback);
    },
  };
}
