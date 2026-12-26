export function initJournalRoute() {
  if (!('onpageswap' in window)) return;
  const motion = matchMedia('(prefers-reduced-motion: no-preference)');

  // Use native navigation, not a click handler: opening a new tab or using back remains unchanged.
  window.addEventListener('pageswap', ({ activation, viewTransition }) => {
    // A native transition can be skipped when the user interrupts navigation.
    viewTransition?.ready.catch(() => {});
    if (!motion.matches || !viewTransition || activation?.navigationType !== 'push' || !activation.entry.url) return;
    const destination = new URL(activation.entry.url);
    if (destination.hash) return;
    const link = Array.from(document.querySelectorAll('.journal-entry-link')).find(item => item.href === destination.href);
    const title = link?.querySelector('[data-journal-route-title]');
    if (!title) return;
    const { top, bottom } = title.getBoundingClientRect();
    const topbarBottom = document.querySelector('#topbar')?.getBoundingClientRect().bottom ?? 0;
    if (top < Math.max(topbarBottom, 0) || bottom > window.innerHeight) return;

    // The destination should only name its snapshot when this document named one too.
    try {
      sessionStorage.setItem('journal-title-route', JSON.stringify({
        from: activation.from?.url || location.href, to: destination.href, time: Date.now()
      }));
    } catch {
      return;
    }
    title.style.viewTransitionName = 'journal-title';
    const clear = () => title.style.removeProperty('view-transition-name');
    viewTransition.finished.then(clear, clear);
  });
}
