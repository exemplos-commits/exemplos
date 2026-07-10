/* =====================================================================
   FAQ.JS  —  Acordeão acessível com animação de altura.
   ===================================================================== */
import { $$ } from './utils.js';

export function initFaq() {
  const items = $$('.faq-item');
  if (!items.length) return;

  items.forEach((item) => {
    const btn = item.querySelector('.faq-question');
    const answer = item.querySelector('.faq-answer');
    if (!btn || !answer) return;

    btn.setAttribute('aria-expanded', 'false');

    btn.addEventListener('click', () => {
      const isOpen = item.classList.contains('is-open');

      // Fecha os demais (comportamento de acordeão único)
      items.forEach((other) => {
        if (other !== item && other.classList.contains('is-open')) {
          other.classList.remove('is-open');
          other.querySelector('.faq-answer').style.maxHeight = null;
          other.querySelector('.faq-question').setAttribute('aria-expanded', 'false');
        }
      });

      // Alterna o atual
      item.classList.toggle('is-open', !isOpen);
      btn.setAttribute('aria-expanded', String(!isOpen));
      answer.style.maxHeight = isOpen ? null : `${answer.scrollHeight}px`;
    });
  });

  // Recalcula alturas ao redimensionar (texto pode reflowar)
  window.addEventListener('resize', () => {
    items.forEach((item) => {
      if (item.classList.contains('is-open')) {
        const a = item.querySelector('.faq-answer');
        a.style.maxHeight = `${a.scrollHeight}px`;
      }
    });
  });
}
