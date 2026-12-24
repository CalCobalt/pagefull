const toggle = document.getElementById('mode-toggle');

export function modeWatcher() {
  if (!toggle) return;

  function sync() {
    toggle.setAttribute('aria-pressed', String(Theme.visualState === Theme.DARK));
  }

  sync();
  toggle.addEventListener('click', () => {
    Theme.flip();
    sync();
  });
  window.addEventListener('message', (event) => {
    if (event.source === window && event.data?.id === Theme.ID) sync();
  });
}
