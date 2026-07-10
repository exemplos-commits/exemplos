/* =====================================================================
   MAIN.JS  —  Ponto de entrada. Importa e inicializa todos os módulos.
   Carregue com <script type="module" src="assets/js/main.js"></script>
   ===================================================================== */
import { $$, attachRipple, whatsappLink, CONTACT } from './utils.js';
import { initTheme } from './theme.js';
import { initHeader } from './menu.js';
import { initReveal, initCounters, initParallax, initLazyLoad, initPreloader } from './animations.js';
import { initGallery } from './gallery.js';
import { initCarousel } from './carousel.js';
import { initFaq } from './faq.js';
import { initForm } from './form.js';
import { initCookies } from './cookies.js';

/* Preenche automaticamente todos os links de contato (um só lugar p/ trocar) */
function wireContacts() {
  $$('[data-whatsapp]').forEach((a) => {
    const custom = a.getAttribute('data-whatsapp');
    a.href = custom ? whatsappLink(custom) : whatsappLink();
    a.target = '_blank';
    a.rel = 'noopener';
  });
  $$('[data-call]').forEach((a) => { a.href = `tel:${CONTACT.phoneHref}`; });
  $$('[data-email]').forEach((a) => { a.href = `mailto:${CONTACT.email}`; });
  $$('[data-year]').forEach((el) => { el.textContent = new Date().getFullYear(); });
}

function boot() {
  initPreloader();
  initTheme();
  initHeader();
  initReveal();
  initCounters();
  initParallax();
  initLazyLoad();
  initGallery();
  initCarousel();
  initFaq();
  initForm();
  initCookies();
  wireContacts();
  attachRipple();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', boot);
} else {
  boot();
}
