export function initHeader(): void {
  const header = document.getElementById('site-header');
  const toggle = document.getElementById('nav-toggle');
  const panel = document.getElementById('mobile-nav');

  if (header) {
    const onScroll = () => {
      header.classList.toggle('is-scrolled', window.scrollY > 24);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  if (!toggle || !panel) return;

  const openButton = toggle as HTMLButtonElement;
  let lastFocused: HTMLElement | null = null;

  const isOpen = () => panel.getAttribute('aria-hidden') === 'false';

  function open(): void {
    lastFocused = document.activeElement as HTMLElement | null;
    panel?.classList.remove('hidden');
    panel?.setAttribute('aria-hidden', 'false');
    openButton.setAttribute('aria-expanded', 'true');
    openButton.setAttribute('aria-label', '关闭菜单');
    document.body.style.overflow = 'hidden';
    const first = panel?.querySelector<HTMLElement>('a, button');
    first?.focus();
  }

  function close(): void {
    panel?.classList.add('hidden');
    panel?.setAttribute('aria-hidden', 'true');
    openButton.setAttribute('aria-expanded', 'false');
    openButton.setAttribute('aria-label', '打开菜单');
    document.body.style.overflow = '';
    lastFocused?.focus();
  }

  openButton.addEventListener('click', () => {
    if (isOpen()) close();
    else open();
  });

  panel.querySelectorAll<HTMLElement>('[data-nav-close]').forEach((el) => {
    el.addEventListener('click', close);
  });

  panel.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', close);
  });

  document.addEventListener('keydown', (event) => {
    if (!isOpen()) return;

    if (event.key === 'Escape') {
      event.preventDefault();
      close();
      return;
    }

    if (event.key !== 'Tab') return;

    const focusables = Array.from(
      panel.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), input, select, textarea, [tabindex]:not([tabindex="-1"])',
      ),
    ).filter((el) => el.offsetParent !== null);

    if (focusables.length === 0) return;

    const first = focusables[0];
    const last = focusables[focusables.length - 1];

    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  });

  window.addEventListener('resize', () => {
    if (window.innerWidth >= 1024 && isOpen()) close();
  });
}
