/* =====================================================================
   THEME.JS  —  Alternância de tema (modo claro / "noite de festa")
   Respeita a preferência do sistema e memoriza a escolha do usuário.
   ===================================================================== */
import { $, store } from './utils.js';

const KEY = 'euv-theme';

function apply(theme) {
  document.documentElement.setAttribute('data-theme', theme);
  const btn = $('#theme-toggle');
  if (btn) {
    const isDark = theme === 'dark';
    btn.setAttribute('aria-pressed', String(isDark));
    btn.setAttribute('aria-label', isDark ? 'Ativar modo claro' : 'Ativar modo noite');
    btn.querySelector('.theme-sun')?.style.setProperty('display', isDark ? 'none' : 'block');
    btn.querySelector('.theme-moon')?.style.setProperty('display', isDark ? 'block' : 'none');
  }
}

export function initTheme() {
  const saved = store.get(KEY);
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  apply(saved || (prefersDark ? 'dark' : 'light'));

  const btn = $('#theme-toggle');
  btn?.addEventListener('click', () => {
    const next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    apply(next);
    store.set(KEY, next);
  });

  // Acompanha o sistema caso o usuário nunca tenha escolhido manualmente
  window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
    if (!store.get(KEY)) apply(e.matches ? 'dark' : 'light');
  });
}
