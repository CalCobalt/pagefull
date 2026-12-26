import { basic, initSidebar } from './modules/layouts';

import {
  loadImg,
  imgPopup,
  initLocaleDatetime,
  initClipboard,
  initToc,
  loadMermaid
} from './modules/components';

import { initReadingProgress } from './modules/plugins/reading-progress';

function revealHeader({ viewTransition } = {}) {
  if (
    viewTransition ||
    location.hash ||
    window.scrollY > 0 ||
    performance.getEntriesByType('navigation')[0]?.type === 'back_forward' ||
    !matchMedia('(prefers-reduced-motion: no-preference)').matches
  ) {
    return;
  }

  const article = document.querySelector('.reading-article');
  const title = article?.querySelector('header > h1');
  if (!title) return;

  article.setAttribute('data-header-enter', '');
  function settle(event) {
    if (event.animationName !== 'reading-header-rise') return;
    article.removeAttribute('data-header-enter');
    title.removeEventListener('animationend', settle);
    title.removeEventListener('animationcancel', settle);
  }
  title.addEventListener('animationend', settle);
  title.addEventListener('animationcancel', settle);
}

// The route snapshot already carries the header during cross-document navigation.
if ('onpagereveal' in window) {
  window.addEventListener('pagereveal', revealHeader, { once: true });
} else {
  revealHeader();
}

initReadingProgress();
initSidebar();
basic();
loadImg();
initToc();
imgPopup();
initLocaleDatetime();
initClipboard();
loadMermaid();
