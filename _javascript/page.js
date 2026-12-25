import { basic, initSidebar } from './modules/layouts';
import {
  loadImg,
  imgPopup,
  initClipboard,
  loadMermaid
} from './modules/components';

initSidebar();
basic();
loadImg();
imgPopup();
initClipboard();
loadMermaid();
