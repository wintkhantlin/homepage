import { spring, reducedMotion } from './spring';

export function initDrift() {
  const section = document.querySelector<HTMLElement>('[data-drift]');
  if (!section) return;
  const stage = section.querySelector<HTMLElement>('[data-drift-stage]')!;
  const head = section.querySelector<HTMLElement>('.drift-head')!;
  const track = section.querySelector<HTMLElement>('[data-drift-track]')!;
  const viewport = section.querySelector<HTMLElement>('[data-drift-viewport]')!;
  const media = [...section.querySelectorAll<HTMLElement>('[data-drift-media]')];
  const count = section.querySelector<HTMLElement>('[data-drift-count]');
  const progress = section.querySelector<HTMLElement>('[data-drift-progress]');
  const total = media.length;
  const desktop = window.matchMedia('(min-width: 768px) and (min-height: 520px)');

  // Native lazy loading can fetch the whole row before the desktop filmstrip pins.
  // Reveal later sources as the grid, swipe strip, or pinned track brings them near the viewport.
  const images = new IntersectionObserver(entries => {
    for (const { isIntersecting, target } of entries) {
      if (!isIntersecting) continue;
      const img = target.querySelector<HTMLImageElement>('img[data-drift-src]')!;
      img.srcset = img.dataset.driftSrcset ?? '';
      img.src = img.dataset.driftSrc!;
      delete img.dataset.driftSrc;
      delete img.dataset.driftSrcset;
      images.unobserve(target);
    }
  }, { rootMargin: '280px' });
  for (const frame of media) {
    if (frame.querySelector('[data-drift-src]')) images.observe(frame);
  }

  let pinned = false;
  let distance = 0;
  let gutter = 0;

  let shown = 1;
  const show = (index: number) => {
    const next = Math.min(total, Math.max(1, index));
    if (next === shown) return;
    shown = next;
    if (count) count.textContent = String(next);
  };

  // Native strip (phones): the frame snapped at the start of the viewport, or the last one once the end is reached.
  let reading = 0;
  const readSwipe = () => {
    reading = 0;
    if (pinned) return;
    const items = track.children;
    const step = items.length > 1 ? (items[1] as HTMLElement).offsetLeft - (items[0] as HTMLElement).offsetLeft : 0;
    const end = viewport.scrollWidth - viewport.clientWidth;
    show(end > 0 && viewport.scrollLeft >= end - 2 ? total : step > 0 ? Math.round(viewport.scrollLeft / step) + 1 : 1);
  };
  viewport.addEventListener('scroll', () => { if (!pinned && !reading) reading = requestAnimationFrame(readSwipe); }, { passive: true });

  const offset = spring(0, value => {
    track.style.transform = pinned ? `translate3d(${-value}px, 0, 0)` : '';
    if (pinned) {
      // Progress rule and frame count ride the same spring as the strip: compositor-only transform, text only on change.
      const p = distance ? Math.min(1, Math.max(0, value / distance)) : 0;
      if (progress) progress.style.transform = `scaleX(${p})`;
      show(Math.round(p * (total - 1)) + 1);
    }
  }, { mass: 1, stiffness: 140, damping: 22 });

  const scrollable = () => section.offsetHeight - stage.clientHeight;
  const target = () => {
    const room = scrollable();
    if (room <= 0) return 0;
    const progress = Math.min(1, Math.max(0, -section.getBoundingClientRect().top / room));
    return progress * distance;
  };

  const measure = () => {
    if (!pinned) return;
    distance = Math.max(0, track.scrollWidth - stage.clientWidth);
    gutter = parseFloat(getComputedStyle(track).paddingLeft) || 0;
    section.style.setProperty('--drift-height', `${stage.clientHeight + distance}px`);
    // The stage is a full screen tall; let the next section start just under the captions instead of after the empty space.
    const used = track.getBoundingClientRect().bottom - stage.getBoundingClientRect().top;
    section.style.marginBottom = `${-Math.max(0, stage.clientHeight - used - 32)}px`;
    offset.jump(target());
  };

  const apply = () => {
    let next = false;
    if (total > 1 && desktop.matches && !reducedMotion.matches) {
      // Measure the pinned layout itself, including wrapped captions and the space below the header.
      section.classList.add('is-pinned');
      const style = getComputedStyle(stage);
      const verticalSpace = parseFloat(style.paddingTop) + parseFloat(style.rowGap);
      next = verticalSpace + head.offsetHeight + track.offsetHeight + 16 <= stage.clientHeight;
    }
    section.classList.toggle('is-pinned', next);

    if (pinned && !next) {
      pinned = false;
      section.style.removeProperty('--drift-height');
      section.style.marginBottom = '';
      offset.jump(0);
      readSwipe();
    }
    pinned = next;
    measure();
  };

  window.addEventListener('scroll', () => { if (pinned) offset.set(target()); }, { passive: true });
  window.addEventListener('resize', apply);
  const layout = new ResizeObserver(apply);
  layout.observe(head);
  layout.observe(track);
  desktop.addEventListener('change', apply);
  reducedMotion.addEventListener('change', apply);
  apply();
  readSwipe();

  // Keyboard: the strip moves by transform, so focus can't scroll it. Scroll the page to the place that shows the focused frame.
  section.addEventListener('focusin', event => {
    if (!pinned || !distance) return;
    const item = (event.target as Element).closest('[data-drift-frame]')?.parentElement;
    if (!item) return;
    const left = item.offsetLeft;
    const right = left + item.offsetWidth;
    const view = stage.clientWidth;
    if (left >= offset.value + gutter * 0.5 && right <= offset.value + view - gutter * 0.5) return;
    const want = Math.min(distance, Math.max(0, left - gutter));
    const top = section.getBoundingClientRect().top + window.scrollY + (want / distance) * scrollable();
    window.scrollTo({ top, behavior: 'instant' });
    offset.jump(want);
  });
}
