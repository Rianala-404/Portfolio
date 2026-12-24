const root = document.documentElement;

function syncPageVisibility() {
  root.dataset.pageVisible = String(!document.hidden);
}

syncPageVisibility();
document.addEventListener('visibilitychange', syncPageVisibility);

const pausables = document.querySelectorAll<HTMLElement>('[data-pausable]');

if (pausables.length > 0) {
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.target instanceof HTMLElement) {
            entry.target.dataset.active = String(entry.isIntersecting);
          }
        }
      },
      { rootMargin: '80px 0px', threshold: 0.05 },
    );

    for (const element of pausables) {
      observer.observe(element);
    }
  } else {
    for (const element of pausables) {
      element.dataset.active = 'true';
    }
  }
}
