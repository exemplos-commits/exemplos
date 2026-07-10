/* =====================================================================
   MENU.JS  —  Header (transparência + sticky de vidro), menu mobile,
   botão "voltar ao topo" e destaque do link ativo por seção.
   ===================================================================== */
import { $, $$, throttle } from './utils.js';

export function initHeader() {
  const header = $('.site-header');
  const toggle = $('.nav-toggle');
  const nav = $('.main-nav');
  const overlay = $('.nav-overlay');
  const toTop = $('.floaty--top');
  const hasHero = !!$('.hero') || !!$('.page-hero') || !!$('.centered-hero');

  if (header && hasHero) header.setAttribute('data-transparent', 'true');

  /* ---- Sticky de vidro + botão topo ---- */
  const onScroll = throttle(() => {
    const y = window.scrollY;
    const scrolled = y > 40;
    header?.setAttribute('data-scrolled', String(scrolled));
    if (hasHero) header?.setAttribute('data-transparent', String(!scrolled));
    toTop?.classList.toggle('is-visible', y > 600);
  }, 80);
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---- Menu mobile (off-canvas) ---- */
  const closeMenu = () => {
    document.body.classList.remove('nav-open');
    toggle?.setAttribute('aria-expanded', 'false');
  };
  const openMenu = () => {
    document.body.classList.add('nav-open');
    toggle?.setAttribute('aria-expanded', 'true');
  };
  toggle?.addEventListener('click', () => {
    document.body.classList.contains('nav-open') ? closeMenu() : openMenu();
  });
  overlay?.addEventListener('click', closeMenu);
  $$('.main-nav a', nav || document).forEach((a) => a.addEventListener('click', closeMenu));
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeMenu(); });

  /* ---- Voltar ao topo ---- */
  toTop?.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

  /* ---- Destaque do link da seção visível (somente na home) ---- */
  const sections = $$('section[id]');
  const navLinks = $$('.main-nav a[href^="#"]');
  if (sections.length && navLinks.length && 'IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const id = entry.target.id;
        navLinks.forEach((l) =>
          l.toggleAttribute('data-active', l.getAttribute('href') === `#${id}`)
        );
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    sections.forEach((s) => io.observe(s));
  }
}
