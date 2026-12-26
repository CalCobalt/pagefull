import { back2top, loadTooptip, modeWatcher } from '../components';
import { initMotion } from './motion';

export function basic() {
  initMotion();
  modeWatcher();
  back2top();
  loadTooptip();
}
