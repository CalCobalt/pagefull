const surfaces = [
  '.journal-action', '.journal-entry-link', '.site-icon-button', '.md3-button',
  '.topic-chip', '.page-link', '.post-direction[href]', '.index-row',
  '.category-group-link', '.category-trigger', '#sidebar .nav-link', '#tags .tag'
].join(', ');

const revealItems = [
  '.journal-entry', '.category-groups > .category-group', '.archive-year',
  '#main-content .index-list > li', '.related-grid .post-preview'
].join(', ');

export function initMotion() {
  const motion = window.matchMedia('(prefers-reduced-motion: no-preference)');
  const supportsTransitions = CSS.supports('selector(:active-view-transition)');
  const ripples = new Map();
  const revealed = new WeakSet();
  let observer;

  function ripple(event) {
    if (!motion.matches || event.button !== 0 || !event.isPrimary || !(event.target instanceof Element)) return;
    const host = event.target.closest(surfaces);
    if (!host || host.matches(':disabled, [aria-disabled="true"], .disabled')) return;
    const { left, top, width, height } = host.getBoundingClientRect();
    if (!width || !height) return;
    const x = Math.max(0, Math.min(event.clientX - left, width));
    const y = Math.max(0, Math.min(event.clientY - top, height));
    const radius = Math.hypot(Math.max(x, width - x), Math.max(y, height - y));
    ripples.get(host)?.remove();
    if (getComputedStyle(host).position === 'static') host.classList.add('motion-ripple-host');
    const clip = document.createElement('span');
    const ink = document.createElement('span');
    clip.className = 'motion-ripple';
    clip.setAttribute('aria-hidden', 'true');
    ink.className = 'motion-ripple-ink';
    Object.assign(ink.style, {
      width: `${radius * 2}px`, height: `${radius * 2}px`,
      left: `${x - radius}px`, top: `${y - radius}px`
    });
    clip.append(ink);
    host.append(clip);
    ripples.set(host, clip);
    const remove = ({ animationName }) => {
      if (animationName !== 'md3-ripple-fade') return;
      clip.remove();
      if (ripples.get(host) === clip) ripples.delete(host);
    };
    ink.addEventListener('animationend', remove);
    ink.addEventListener('animationcancel', remove);
  }

  function initReveals() {
    if (!motion.matches || !('IntersectionObserver' in window) || location.hash) return;
    observer = new IntersectionObserver((entries, currentObserver) => {
      if (!motion.matches) return;
      let step = 0;
      for (const { isIntersecting, target } of entries) {
        if (!isIntersecting) continue;
        currentObserver.unobserve(target);
        revealed.add(target);
        if (target.contains(document.activeElement) ||
          (supportsTransitions && document.documentElement.matches(':active-view-transition'))) continue;
        target.style.setProperty('--motion-step', Math.min(step++, 4));
        target.classList.add('motion-revealed');
      }
    });
    document.querySelectorAll(revealItems).forEach(item => {
      // Avoid animating nested rows on top of their enclosing section.
      if (!revealed.has(item) && !item.parentElement.closest(revealItems) && !item.closest('details')) observer.observe(item);
    });
  }

  document.addEventListener('pointerdown', ripple, { passive: true });
  motion.addEventListener('change', () => {
    if (motion.matches) return initReveals();
    observer?.disconnect();
    document.querySelectorAll('.motion-revealed').forEach(item => item.classList.remove('motion-revealed'));
    ripples.forEach(clip => clip.remove());
    ripples.clear();
  });
  initReveals();
}
