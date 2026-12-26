/**
 * TOC button, topbar and popup for mobile devices
 */

const $tocBar = document.getElementById('toc-bar');
const $soloTrigger = document.getElementById('toc-solo-trigger');
const $triggers = document.getElementsByClassName('toc-trigger');
const $popup = document.getElementById('toc-popup');
const $btnClose = document.getElementById('toc-popup-close');

export class TocMobile {
  static #invisible = true;
  static #barHeight = 16 * 3; // 3rem
  static #opener;

  static options = {
    tocSelector: '#toc-popup-content',
    contentSelector: '.content',
    ignoreSelector: '[data-toc-skip]',
    headingSelector: 'h2, h3, h4',
    orderedList: false,
    scrollSmooth: false,
    collapseDepth: 4,
    headingsOffset: this.#barHeight
  };

  static initBar() {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          $tocBar.classList.toggle('invisible', entry.isIntersecting);
        });
      },
      { rootMargin: `-${this.#barHeight}px 0px 0px 0px` }
    );

    observer.observe($soloTrigger);
    this.#invisible = false;
  }

  static listenAnchors() {
    const $anchors = document.getElementsByClassName('toc-link');
    [...$anchors].forEach((anchor) => {
      anchor.onclick = () => this.hidePopup();
    });
  }

  static refresh() {
    if (this.#invisible) {
      this.initComponents();
    }
    tocbot.refresh(this.options);
    this.listenAnchors();
  }

  static get popupOpened() {
    return $popup.open;
  }

  static showPopup(opener) {
    if ($popup.open) return;
    // Native dialog focus restoration needs the trigger focused on touch Safari too.
    opener.focus({ preventScroll: true });
    this.#opener = opener;
    $popup.showModal();
    const activeItem = $popup.querySelector('li.is-active-li');
    activeItem?.scrollIntoView({ block: 'center', behavior: 'auto' });
  }

  static hidePopup() {
    if ($popup.open) $popup.close();
  }

  static clickBackdrop(event) {
    if (event.target !== $popup) return;

    const rect = $popup.getBoundingClientRect();
    if (
      event.clientX < rect.left ||
      event.clientX > rect.right ||
      event.clientY < rect.top ||
      event.clientY > rect.bottom
    ) {
      this.hidePopup();
    }
  }

  static initComponents() {
    this.initBar();

    [...$triggers].forEach((trigger) => {
      trigger.onclick = () => this.showPopup(trigger);
    });

    if (!('closedBy' in $popup)) {
      $popup.onclick = (e) => this.clickBackdrop(e);
    }
    $btnClose.onclick = () => this.hidePopup();
    $popup.onclose = () => {
      if ($popup.open) return;

      // On a desktop resize the opener can disappear before native focus restoration.
      if (document.activeElement === document.body && !this.#opener?.checkVisibility?.()) {
        document.getElementById('main-content')?.focus({ preventScroll: true });
      }
      this.#opener = null;
    };
  }

  static init() {
    tocbot.init(this.options);
    this.listenAnchors();
    this.initComponents();
  }
}
