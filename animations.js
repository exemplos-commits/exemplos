/* =====================================================================
   ANIMATIONS.JS  —  Scroll Reveal, contadores animados, parallax leve,
   lazy loading de imagens e preloader.
   ===================================================================== */
import { $, $$, throttle, prefersReducedMotion } from './utils.js';

/* ---------------------------------------------------------------- */
/* Scroll Reveal                                                    */
/* ---------------------------------------------------------------- */
export function initReveal() {
  const items = $$('[data-reveal]');
  if (!items.length) return;
  if (prefersReducedMotion() || !('IntersectionObserver' in window)) {
    items.forEach((el) => el.classList.add('is-revealed'));
    return;
  }
  const io = new IntersectionObserver((entries, obs) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-revealed');
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.14, rootMargin: '0px 0px -8% 0px' });
  items.forEach((el) => io.observe(el));
}

/* ---------------------------------------------------------------- */
/* Contadores animados                                              */
/* ---------------------------------------------------------------- */
export function initCounters() {
  const nums = $$('[data-count]');
  if (!nums.length) return;

  const run = (el) => {
    const target = parseFloat(el.dataset.count);
    const suffix = el.dataset.suffix || '';
    const decimals = (el.dataset.count.split('.')[1] || '').length;
    if (prefersReducedMotion()) { el.textContent = target.toFixed(decimals) + suffix; return; }
    const duration = 1600;
    const start = performance.now();
    const tick = (now) => {
      const p = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 3); // easeOutCubic
      el.textContent = (target * eased).toFixed(decimals) + suffix;
      if (p < 1) requestAnimationFrame(tick);
      else el.textContent = target.toFixed(decimals) + suffix;
    };
    requestAnimationFrame(tick);
  };

  if (!('IntersectionObserver' in window)) { nums.forEach(run); return; }
  const io = new IntersectionObserver((entries, obs) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) { run(entry.target); obs.unobserve(entry.target); }
    });
  }, { threshold: 0.5 });
  nums.forEach((el) => io.observe(el));
}

/* ---------------------------------------------------------------- */
/* Parallax leve (elementos com data-parallax)                      */
/* ---------------------------------------------------------------- */
export function initParallax() {
  const layers = $$('[data-parallax]');
  if (!layers.length || prefersReducedMotion()) return;
  const onScroll = throttle(() => {
    const y = window.scrollY;
    layers.forEach((el) => {
      const speed = parseFloat(el.dataset.parallax) || 0.15;
      el.style.transform = `translate3d(0, ${y * speed}px, 0)`;
    });
  }, 16);
  window.addEventListener('scroll', onScroll, { passive: true });
}

/* ---------------------------------------------------------------- */
/* Lazy loading (fallback p/ navegadores sem loading="lazy")        */
/* ---------------------------------------------------------------- */
export function initLazyLoad() {
  const supportsNative = 'loading' in HTMLImageElement.prototype;
  const imgs = $$('img[data-src]');
  if (!imgs.length) return;

  const load = (img) => {
    img.src = img.dataset.src;
    if (img.dataset.srcset) img.srcset = img.dataset.srcset;
    img.addEventListener('load', () => img.classList.add('is-loaded'));
    img.removeAttribute('data-src');
  };

  if (supportsNative || !('IntersectionObserver' in window)) { imgs.forEach(load); return; }
  const io = new IntersectionObserver((entries, obs) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) { load(entry.target); obs.unobserve(entry.target); }
    });
  }, { rootMargin: '200px' });
  imgs.forEach((img) => io.observe(img));
}

/* ---------------------------------------------------------------- */
/* Preloader                                                        */
/* ---------------------------------------------------------------- */
export function initPreloader() {
  const pre = $('.preloader');
  if (!pre) return;
  const hide = () => {
    pre.classList.add('is-done');
    pre.addEventListener('transitionend', () => pre.remove(), { once: true });
  };
  window.addEventListener('load', () => setTimeout(hide, 350));
  // rede de segurança
  setTimeout(hide, 3500);
}
