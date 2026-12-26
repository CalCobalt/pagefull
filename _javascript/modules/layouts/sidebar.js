const ATTR_DISPLAY = 'sidebar-display';
const sidebar = document.getElementById('sidebar');
const trigger = document.getElementById('sidebar-trigger');
const fallback = document.getElementById('nav-fallback');
const close = document.getElementById('sidebar-close');
const mask = document.getElementById('mask');
const content = document.getElementById('main-wrapper');
const skipLink = document.querySelector('.skip-link');
const desktop = window.matchMedia('(min-width: 850px)');

export function initSidebar() {
  if (!sidebar || !trigger || !fallback || !close || !mask || !content || !skipLink) return;

  let expanded = false;

  function setExpanded(next, restoreFocus = true) {
    expanded = next;
    document.body.toggleAttribute(ATTR_DISPLAY, expanded);
    trigger.setAttribute('aria-expanded', String(expanded));

    sidebar.inert = !expanded && !desktop.matches;
    if (expanded) {
      sidebar.setAttribute('role', 'dialog');
      sidebar.setAttribute('aria-modal', 'true');
      close.focus();
    } else {
      sidebar.removeAttribute('role');
      sidebar.removeAttribute('aria-modal');
    }

    content.inert = expanded;
    skipLink.inert = expanded;

    if (!expanded && restoreFocus) {
      trigger.focus();
    }
  }

  trigger.addEventListener('click', () => setExpanded(true));
  close.addEventListener('click', () => setExpanded(false));
  mask.addEventListener('click', () => setExpanded(false));
  desktop.addEventListener('change', ({ matches }) => {
    if (matches && expanded) setExpanded(false, false);
    else sidebar.inert = !matches && !expanded;
  });
  sidebar.inert = !desktop.matches;

  sidebar.addEventListener('keydown', (event) => {
    if (!expanded) return;

    if (event.key === 'Escape') {
      event.preventDefault();
      setExpanded(false);
    }

    if (event.key === 'Tab') {
      const items = sidebar.querySelectorAll('a[href], button:not([disabled])');
      const first = items[0];
      const last = items[items.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }
  });

  // Do not replace a fallback disclosure the reader has already opened.
  function upgradeNavigation() {
    if (fallback.open) return;
    document.documentElement.classList.add('sidebar-ready');
    if (fallback.contains(document.activeElement)) trigger.focus();
    fallback.removeEventListener('toggle', upgradeNavigation);
  }

  fallback.addEventListener('toggle', upgradeNavigation);
  upgradeNavigation();
}
