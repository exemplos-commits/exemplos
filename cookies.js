/* =====================================================================
   COOKIES.JS  —  Banner de consentimento (LGPD).
   Memoriza a escolha e libera scripts de medição só após o aceite.
   ===================================================================== */
import { $, store } from './utils.js';

const KEY = 'euv-cookie-consent';

function loadAnalytics() {
  /* Espaço reservado para Google Analytics / Meta Pixel.
     Só executa após consentimento explícito do usuário.

     Exemplo (descomente e configure o ID):
     const s = document.createElement('script');
     s.async = true;
     s.src = 'https://www.googletagmanager.com/gtag/js?id=G-XXXXXXX';
     document.head.appendChild(s);
     window.dataLayer = window.dataLayer || [];
     function gtag(){ dataLayer.push(arguments); }
     gtag('js', new Date());
     gtag('config', 'G-XXXXXXX');
  */
}

export function initCookies() {
  const banner = $('#cookie-banner');
  if (!banner) return;

  const consent = store.get(KEY);
  if (consent === 'accepted') { loadAnalytics(); return; }
  if (consent === 'rejected') return;

  // Mostra o banner após pequeno atraso (não atrapalha o carregamento)
  setTimeout(() => banner.classList.add('is-visible'), 1200);

  const decide = (value) => {
    store.set(KEY, value);
    banner.classList.remove('is-visible');
    if (value === 'accepted') loadAnalytics();
  };

  $('[data-cookie="accept"]', banner)?.addEventListener('click', () => decide('accepted'));
  $('[data-cookie="reject"]', banner)?.addEventListener('click', () => decide('rejected'));
}
