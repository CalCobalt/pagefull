export function initReadingProgress() {
  const article = document.querySelector('.reading-article');
  const bar = article?.querySelector('.reading-progress');
  const content = article?.querySelector(':scope > .content');
  if (!bar || !content) return;

  let frame = 0;
  let lastProgress = 0;
  let end = 0;
  let needsMeasure = true;

  function render() {
    frame = 0;
    const scroll = window.scrollY;

    if (needsMeasure) {
      // Count through the final line of article content, not the tail, comments or footer.
      end = content.getBoundingClientRect().bottom + scroll - document.documentElement.clientHeight;
      needsMeasure = false;
    }

    const progress = end > 0 ? Math.max(0, Math.min(1, scroll / end)) : 0;
    if (progress !== lastProgress) {
      bar.style.transform = `scaleX(${progress})`;
      lastProgress = progress;
    }
  }

  function schedule() {
    if (!frame) frame = requestAnimationFrame(render);
  }

  function measure() {
    needsMeasure = true;
    schedule();
  }

  window.addEventListener('scroll', schedule, { passive: true });
  window.addEventListener('resize', measure);
  window.addEventListener('pageshow', measure);

  // Layout changes from loaded images and fonts invalidate the cached reading range.
  const observer = new ResizeObserver(measure);
  observer.observe(article);
  observer.observe(content);
  measure();
}
