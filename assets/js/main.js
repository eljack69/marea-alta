/* =========================================================
   MAREA ALTA · main.js
   - Menú móvil
   - Año dinámico en footer
   - Filtro del catálogo de olas
   - Animaciones de entrada (IntersectionObserver)
   ========================================================= */

(function () {
  'use strict';

  // ---- 1. Año en footer ----
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // ---- 2. Menú móvil ----
  const toggle = document.getElementById('navToggle');
  const menu = document.getElementById('menu');
  if (toggle && menu) {
    toggle.addEventListener('click', () => {
      const isOpen = menu.classList.toggle('is-open');
      toggle.classList.toggle('is-open', isOpen);
      toggle.setAttribute('aria-expanded', String(isOpen));
      toggle.setAttribute('aria-label', isOpen ? 'Cerrar menú' : 'Abrir menú');
    });

    // Cerrar al pulsar un enlace ancla
    menu.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        if (menu.classList.contains('is-open')) {
          menu.classList.remove('is-open');
          toggle.classList.remove('is-open');
          toggle.setAttribute('aria-expanded', 'false');
        }
      });
    });
  }

  // ---- 3. Filtro catálogo de olas ----
  const chips = document.querySelectorAll('.olas__filtros .chip');
  const olas = document.querySelectorAll('.olas__lista .ola');
  if (chips.length && olas.length) {
    chips.forEach(chip => {
      chip.addEventListener('click', () => {
        const filtro = chip.dataset.filtro;

        chips.forEach(c => {
          c.classList.remove('is-active');
          c.setAttribute('aria-selected', 'false');
        });
        chip.classList.add('is-active');
        chip.setAttribute('aria-selected', 'true');

        olas.forEach(ola => {
          const nivel = ola.dataset.nivel;
          const visible = filtro === 'todas' || nivel === filtro;
          ola.classList.toggle('is-hidden', !visible);
        });
      });
    });
  }

  // ---- 4. Animaciones de entrada ----
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!prefersReduced && 'IntersectionObserver' in window) {
    const selectors = [
      '.retiro',
      '.ola',
      '.filosofia__txt > *',
      '.section-head > *',
      '.cita figure'
    ].join(',');
    const elems = document.querySelectorAll(selectors);

    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry, i) => {
        if (entry.isIntersecting) {
          // Pequeño stagger según el orden de aparición
          const idx = Array.from(elems).indexOf(entry.target);
          entry.target.style.transitionDelay = `${Math.min(idx % 8, 6) * 70}ms`;
          entry.target.classList.add('is-in');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.14, rootMargin: '0px 0px -60px 0px' });

    elems.forEach(el => io.observe(el));
  } else {
    // Si reduced-motion, mostrar todo de inmediato
    document.querySelectorAll('.retiro, .ola, .filosofia__txt > *, .section-head > *, .cita figure')
      .forEach(el => el.classList.add('is-in'));
  }

})();
