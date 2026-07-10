/* =====================================================================
   UTILS.JS  —  Funções auxiliares reutilizáveis (ES6 modules)
   ===================================================================== */

/** Seletor curto */
export const $  = (sel, ctx = document) => ctx.querySelector(sel);
export const $$ = (sel, ctx = document) => [...ctx.querySelectorAll(sel)];

/** Debounce — evita disparos excessivos (resize, input…) */
export function debounce(fn, wait = 200) {
  let t;
  return (...args) => {
    clearTimeout(t);
    t = setTimeout(() => fn.apply(this, args), wait);
  };
}

/** Throttle — limita a frequência (scroll…) */
export function throttle(fn, limit = 100) {
  let waiting = false;
  return (...args) => {
    if (waiting) return;
    fn.apply(this, args);
    waiting = true;
    setTimeout(() => (waiting = false), limit);
  };
}

/** Persistência simples e segura no localStorage */
export const store = {
  get(key, fallback = null) {
    try { const v = localStorage.getItem(key); return v === null ? fallback : JSON.parse(v); }
    catch { return fallback; }
  },
  set(key, value) {
    try { localStorage.setItem(key, JSON.stringify(value)); } catch { /* modo privado */ }
  },
};

/** Usuário prefere menos movimento? */
export const prefersReducedMotion = () =>
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/** Sanitiza texto para evitar injeção ao exibir na tela */
export function sanitize(str = '') {
  const el = document.createElement('div');
  el.textContent = String(str);
  return el.innerHTML;
}

/** Exibe um toast de feedback rápido */
export function toast(message, type = 'ok', ms = 3200) {
  let el = $('.toast');
  if (!el) {
    el = document.createElement('div');
    el.className = 'toast';
    el.setAttribute('role', 'status');
    el.setAttribute('aria-live', 'polite');
    document.body.appendChild(el);
  }
  el.className = `toast toast--${type}`;
  el.innerHTML = `<span aria-hidden="true">${type === 'err' ? '⚠️' : '✨'}</span>${sanitize(message)}`;
  // força reflow para reiniciar a transição
  void el.offsetWidth;
  el.classList.add('is-visible');
  clearTimeout(el._t);
  el._t = setTimeout(() => el.classList.remove('is-visible'), ms);
}

/** Efeito ripple em botões (Material-like) */
export function attachRipple(root = document) {
  $$('.btn', root).forEach((btn) => {
    if (btn._ripple) return;
    btn._ripple = true;
    btn.addEventListener('click', (e) => {
      if (prefersReducedMotion()) return;
      const rect = btn.getBoundingClientRect();
      const size = Math.max(rect.width, rect.height);
      const ink = document.createElement('span');
      ink.className = 'ripple-ink';
      ink.style.width = ink.style.height = `${size}px`;
      ink.style.left = `${e.clientX - rect.left - size / 2}px`;
      ink.style.top  = `${e.clientY - rect.top  - size / 2}px`;
      btn.appendChild(ink);
      ink.addEventListener('animationend', () => ink.remove());
    });
  });
}

/** Número atual do WhatsApp/telefone em um só lugar (fácil de trocar) */
export const CONTACT = {
  whatsapp: '5521999990000',            // DDI+DDD+número (somente dígitos)
  phoneHref: '+552140040000',
  phoneLabel: '(21) 4004-0000',
  email: 'contato@erauma-vez.com.br',
};

/** Monta link de WhatsApp com mensagem opcional */
export function whatsappLink(msg = 'Olá! Vim pelo site e gostaria de um orçamento. 🎈') {
  return `https://wa.me/${CONTACT.whatsapp}?text=${encodeURIComponent(msg)}`;
}
