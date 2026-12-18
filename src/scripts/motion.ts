/**
 * RENOVO motion — restrained and, above all, robust.
 *
 *   data-hero-seq      hero entrance (pure CSS — see global.css, no JS needed)
 *   data-reveal        rises in when scrolled into view
 *   data-reveal-group  children stagger in
 *   section + section  the hairline between sections draws itself (.is-seen)
 *
 * Reveals use IntersectionObserver + CSS classes rather than scroll-position
 * maths, so they can never desync from the scroll. Scrolling itself is native
 * (no smooth-scroll library — see global.css). The `motion` class is set
 * inline in <head> and dropped again if this module never runs, so content is
 * never trapped behind JavaScript.
 */
export function initMotion(): void {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduced) return;

  const root = document.documentElement;
  root.dataset.motionReady = '1';

  const io = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add('is-in');
        io.unobserve(entry.target);
      }
    },
    { rootMargin: '0px 0px -8% 0px' }
  );

  // Once the reveal has run, hand the element its own transitions back and
  // drop the stagger delay, so later hovers neither lag nor lose their easing.
  const settle = (el: HTMLElement) => {
    el.addEventListener('transitionend', function done(event) {
      if (event.target !== el || event.propertyName !== 'opacity') return;
      el.removeEventListener('transitionend', done);
      el.style.transitionDelay = '';
      el.classList.add('is-settled');
    });
  };

  // Section separators draw themselves the first time their section appears.
  const seen = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.add('is-seen');
      seen.unobserve(entry.target);
    }
  });
  document
    .querySelectorAll<HTMLElement>('main > section + section, .site-footer')
    .forEach((el) => seen.observe(el));

  document.querySelectorAll<HTMLElement>('[data-reveal]').forEach((el) => {
    settle(el);
    io.observe(el);
  });

  document.querySelectorAll<HTMLElement>('[data-reveal-group]').forEach((group) => {
    Array.from(group.children).forEach((child, i) => {
      (child as HTMLElement).style.transitionDelay = `${i * 90}ms`;
      settle(child as HTMLElement);
    });
    io.observe(group);
  });
}
