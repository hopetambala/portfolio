import { useEffect, useRef } from 'react';

function useReveal(threshold, staggerMs) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }

    // Only move content that started offscreen. Gatsby may have painted the
    // first viewport long before this observer runs.
    let pending = [];
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) {
          pending = staggerMs === undefined ? [el] : Array.from(el.children);
          pending.forEach((item) => item.classList.add('reveal-pending'));
          return;
        }

        observer.disconnect();
        pending.forEach((item, i) => {
          if (staggerMs) {
            item.style.setProperty('--reveal-delay', `${i * staggerMs}ms`);
          }
          item.classList.replace('reveal-pending', 'reveal-visible');
        });
      },
      { threshold }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold, staggerMs]);

  return ref;
}

// Keep the threshold low for sections taller than the viewport.
export function useScrollReveal(threshold = 0.01) {
  return useReveal(threshold);
}

export function useStaggerReveal(threshold = 0.1, staggerMs = 80) {
  return useReveal(threshold, staggerMs);
}

export function triggerPageTransition() {
  const layout = document.querySelector('.layout');
  if (!layout) return;
  layout.classList.remove('page-enter');
  void layout.offsetWidth;
  layout.classList.add('page-enter');
}

export function scrollToHash(location, prevLocation) {
  if (location.hash && prevLocation && prevLocation.pathname !== location.pathname) {
    setTimeout(() => {
      const el = document.querySelector(location.hash);
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (el) el.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' });
    }, 100);
  }
}
