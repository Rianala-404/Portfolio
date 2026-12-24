const root = document.documentElement;
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

function syncPageVisibility() {
  root.dataset.pageVisible = String(!document.hidden);
}

syncPageVisibility();

/* Animations CSS en boucle (curseur, tasse, fantôme…). */
const pausables = document.querySelectorAll<HTMLElement>('[data-pausable]');

/* Séquences d’images ASCII (icônes des prestations, bulle de message, tampon EOF, connecteur). */
const frameSets = Array.from(document.querySelectorAll<HTMLElement>('[data-frames]'));
const activeFrames = new WeakSet<HTMLElement>();
const frameTimers = new Map<HTMLElement, number>();

for (const element of frameSets) {
  element.dataset.frame = '0';
}

function stopFrames(element: HTMLElement) {
  const timer = frameTimers.get(element);
  if (timer !== undefined) {
    window.clearInterval(timer);
    frameTimers.delete(element);
  }
}

function startFrames(element: HTMLElement) {
  stopFrames(element);
  const total = element.children.length;
  if (total < 2) return;

  const current = Number(element.dataset.frame ?? '0');
  element.dataset.frame = String(
    Number.isInteger(current) && current >= 0 && current < total ? current : 0,
  );

  const interval = Math.max(300, Number(element.dataset.frameMs ?? 1200));
  const timer = window.setInterval(() => {
    const index = Number(element.dataset.frame ?? '0');
    element.dataset.frame = String((index + 1) % total);
  }, interval);
  frameTimers.set(element, timer);
}

function resetFrames(element: HTMLElement) {
  element.dataset.frame = '0';
}

function syncFrameSets() {
  const canAnimate = !reduceMotion.matches && !document.hidden;
  for (const element of frameSets) {
    if (canAnimate && activeFrames.has(element)) {
      if (!frameTimers.has(element)) startFrames(element);
    } else {
      stopFrames(element);
      resetFrames(element);
    }
  }
}

if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        const target = entry.target;
        if (!(target instanceof HTMLElement)) continue;

        target.dataset.active = String(entry.isIntersecting);

        if (!target.hasAttribute('data-frames')) continue;

        if (entry.isIntersecting) {
          activeFrames.add(target);
          if (!reduceMotion.matches && !document.hidden) startFrames(target);
        } else {
          activeFrames.delete(target);
          stopFrames(target);
          resetFrames(target);
        }
      }
    },
    { rootMargin: '80px 0px', threshold: 0.05 },
  );

  for (const element of pausables) observer.observe(element);
  for (const element of frameSets) observer.observe(element);
} else {
  for (const element of pausables) element.dataset.active = 'true';
  for (const element of frameSets) activeFrames.add(element);
  syncFrameSets();
}

document.addEventListener('visibilitychange', () => {
  syncPageVisibility();
  syncFrameSets();
});
reduceMotion.addEventListener('change', syncFrameSets);
