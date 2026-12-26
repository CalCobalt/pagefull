import { basic, initSidebar } from './modules/layouts';
import { initLocaleDatetime, loadImg } from './modules/components';
import { initJournalArt } from './modules/plugins/journal-art';
import { initJournalRoute } from './modules/layouts/journal-route';

initSidebar();
basic();
initJournalArt();
initJournalRoute();
loadImg();
initLocaleDatetime();
