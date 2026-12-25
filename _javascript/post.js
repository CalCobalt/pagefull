import { basic, initSidebar } from './modules/layouts';

import {
  loadImg,
  imgPopup,
  initLocaleDatetime,
  initClipboard,
  initToc,
  loadMermaid
} from './modules/components';

initSidebar();
basic();
loadImg();
initToc();
imgPopup();
initLocaleDatetime();
initClipboard();
loadMermaid();
