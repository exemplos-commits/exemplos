/* =====================================================================
   GALLERY.JS  —  Filtros por categoria, carregamento "infinito"
   (em lotes) e lightbox com navegação por teclado.
   ===================================================================== */
import { $, $$ } from './utils.js';

export function initGallery() {
  const gallery = $('.gallery-grid');
  if (!gallery) return;

  const items = $$('.gallery-item', gallery);
  const filters = $$('.filter-btn');
  const moreBtn = $('.gallery-more .btn');
  const BATCH = 9;
  let visibleCount = BATCH;
  let currentFilter = 'todos';

  /* ---- Aplica filtro + limite de lote ---- */
  function render() {
    let shown = 0;
    items.forEach((item) => {
      const cat = item.dataset.category;
      const matches = currentFilter === 'todos' || cat === currentFilter;
      if (matches && shown < visibleCount) {
        item.classList.remove('is-hidden');
        shown++;
      } else {
        item.classList.add('is-hidden');
      }
    });
    const totalMatching = items.filter(
      (i) => currentFilter === 'todos' || i.dataset.category === currentFilter
    ).length;
    if (moreBtn) {
      moreBtn.parentElement.style.display = visibleCount >= totalMatching ? 'none' : '';
    }
  }

  filters.forEach((btn) => {
    btn.addEventListener('click', () => {
      filters.forEach((b) => b.setAttribute('aria-pressed', 'false'));
      btn.setAttribute('aria-pressed', 'true');
      currentFilter = btn.dataset.filter;
      visibleCount = BATCH;
      render();
    });
  });

  moreBtn?.addEventListener('click', () => { visibleCount += BATCH; render(); });
  render();

  /* ---------------------------------------------------------------- */
  /* Lightbox                                                         */
  /* ---------------------------------------------------------------- */
  const lb = $('#lightbox');
  if (!lb) return;
  const lbImg = $('.lightbox img', lb);
  const lbCap = $('.lightbox__caption', lb);
  let galleryImgs = [];
  let index = 0;

  function open(i) {
    galleryImgs = items.filter((it) => !it.classList.contains('is-hidden'));
    index = i;
    show();
    lb.classList.add('is-open');
    document.body.style.overflow = 'hidden';
    $('.lightbox__close', lb)?.focus();
  }
  function close() {
    lb.classList.remove('is-open');
    document.body.style.overflow = '';
  }
  function show() {
    const item = galleryImgs[index];
    const img = $('img', item);
    lbImg.src = img.dataset.full || img.src;
    lbImg.alt = img.alt;
    lbCap.textContent = img.alt;
  }
  const next = () => { index = (index + 1) % galleryImgs.length; show(); };
  const prev = () => { index = (index - 1 + galleryImgs.length) % galleryImgs.length; show(); };

  items.forEach((item, i) => {
    item.addEventListener('click', () => {
      const visibleIndex = items.filter((it) => !it.classList.contains('is-hidden')).indexOf(item);
      open(visibleIndex);
    });
    item.setAttribute('tabindex', '0');
    item.setAttribute('role', 'button');
    item.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); item.click(); }
    });
  });

  $('.lightbox__close', lb)?.addEventListener('click', close);
  $('.lightbox__nav--next', lb)?.addEventListener('click', next);
  $('.lightbox__nav--prev', lb)?.addEventListener('click', prev);
  lb.addEventListener('click', (e) => { if (e.target === lb) close(); });
  document.addEventListener('keydown', (e) => {
    if (!lb.classList.contains('is-open')) return;
    if (e.key === 'Escape') close();
    if (e.key === 'ArrowRight') next();
    if (e.key === 'ArrowLeft') prev();
  });
}
