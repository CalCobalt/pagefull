export function initJournalArt() {
  const hero = document.querySelector('.journal-intro');
  const art = hero?.querySelector('.journal-art');
  if (!art) return;

  const motion = matchMedia('(prefers-reduced-motion: no-preference) and (hover: hover) and (pointer: fine)');
  let point;
  let frame = 0;

  function reset() {
    cancelAnimationFrame(frame);
    frame = 0;
    art.style.removeProperty('--journal-pointer-x');
    art.style.removeProperty('--journal-pointer-y');
  }

  function update() {
    frame = 0;
    const { left, top, width, height } = hero.getBoundingClientRect();
    if (!width || !height) return;
    const clamp = value => Math.max(-1, Math.min(1, value));
    art.style.setProperty('--journal-pointer-x', `${12 * clamp(2 * (point.clientX - left) / width - 1)}px`);
    art.style.setProperty('--journal-pointer-y', `${9 * clamp(2 * (point.clientY - top) / height - 1)}px`);
  }

  function track(event) {
    if (event.pointerType === 'touch') return;
    point = event;
    if (!frame) frame = requestAnimationFrame(update);
  }

  function configure() {
    if (motion.matches) {
      hero.addEventListener('pointermove', track, { passive: true });
      hero.addEventListener('pointerleave', reset);
    } else {
      hero.removeEventListener('pointermove', track);
      hero.removeEventListener('pointerleave', reset);
    }
    reset();
  }

  motion.addEventListener('change', configure);
  window.addEventListener('pagehide', reset);
  configure();
}
