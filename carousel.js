/* =====================================================================
   CAROUSEL.JS  —  Carrossel de depoimentos com autoplay, controles,
   indicadores (dots), pausa no hover, teclado e suporte a swipe.
   ===================================================================== */
import { $, $$, prefersReducedMotion } from './utils.js';

export function initCarousel() {
  const root = $('.carousel');
  if (!root) return;

  const track = $('.carousel__track', root);
  const slides = $$('.testimonial', track);
  const prevBtn = $('.carousel__btn--prev', root);
  const nextBtn = $('.carousel__btn--next', root);
  const dotsWrap = $('.carousel__dots', root);
  if (!slides.length) return;

  let perView = getPerView();
  let index = 0;
  let timer = null;
  const AUTOPLAY = 5000;

  function getPerView() {
    return window.matchMedia('(min-width: 800px)').matches ? 3 : 1;
  }
  function maxIndex() { return Math.max(0, slides.length - perView); }

  /* ---- Cria os indicadores ---- */
  function buildDots() {
    if (!dotsWrap) return;
    dotsWrap.innerHTML = '';
    const pages = maxIndex() + 1;
    for (let i = 0; i < pages; i++) {
      const dot = document.createElement('button');
      dot.className = 'carousel__dot';
      dot.setAttribute('aria-label', `Ir para o depoimento ${i + 1}`);
      dot.addEventListener('click', () => go(i));
      dotsWrap.appendChild(dot);
    }
  }

  function update() {
    const slideW = 100 / perView;
    track.style.transform = `translateX(-${index * slideW}%)`;
    $$('.carousel__dot', dotsWrap).forEach((d, i) =>
      d.setAttribute('aria-current', String(i === index))
    );
  }
  function go(i) { index = Math.max(0, Math.min(i, maxIndex())); update(); }
  const next = () => { index = index >= maxIndex() ? 0 : index + 1; update(); };
  const prev = () => { index = index <= 0 ? maxIndex() : index - 1; update(); };

  /* ---- Autoplay ---- */
  function play() {
    if (prefersReducedMotion()) return;
    stop();
    timer = setInterval(next, AUTOPLAY);
  }
  function stop() { if (timer) clearInterval(timer); }

  nextBtn?.addEventListener('click', () => { next(); play(); });
  prevBtn?.addEventListener('click', () => { prev(); play(); });
  root.addEventListener('mouseenter', stop);
  root.addEventListener('mouseleave', play);
  root.addEventListener('focusin', stop);
  root.addEventListener('focusout', play);

  /* ---- Swipe (toque) ---- */
  let startX = 0;
  track.addEventListener('touchstart', (e) => { startX = e.touches[0].clientX; stop(); }, { passive: true });
  track.addEventListener('touchend', (e) => {
    const dx = e.changedTouches[0].clientX - startX;
    if (Math.abs(dx) > 50) (dx < 0 ? next() : prev());
    play();
  });

  /* ---- Recalcula ao redimensionar ---- */
  window.addEventListener('resize', () => {
    const p = getPerView();
    if (p !== perView) { perView = p; index = Math.min(index, maxIndex()); buildDots(); update(); }
  });

  buildDots();
  update();
  play();
}
