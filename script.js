/* ============================================================
   ELIAS — interações & animações
   ============================================================ */
(function () {
  'use strict';

  /* ---- Header com sombra ao fazer scroll ---- */
  const header = document.getElementById('header');
  const onScroll = () => header.classList.toggle('scrolled', window.scrollY > 40);
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  /* ---- Menu mobile ---- */
  const toggle = document.getElementById('navToggle');
  const nav = document.getElementById('nav');
  const closeNav = () => { nav.classList.remove('open'); toggle.classList.remove('open'); toggle.setAttribute('aria-expanded', 'false'); };

  toggle.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    toggle.classList.toggle('open', open);
    toggle.setAttribute('aria-expanded', String(open));
  });
  nav.querySelectorAll('a').forEach((a) => a.addEventListener('click', closeNav));

  /* ---- Reveal ao entrar no ecrã ---- */
  const revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -60px 0px' });
    revealEls.forEach((el) => io.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('in'));
  }

  /* ---- Contadores animados (hero stats) ---- */
  const counters = document.querySelectorAll('.stat__num[data-count]');
  let counted = false;
  const runCounters = () => {
    if (counted) return;
    const hero = document.querySelector('.hero__stats');
    if (!hero) return;
    const rect = hero.getBoundingClientRect();
    if (rect.top > window.innerHeight) return;
    counted = true;
    counters.forEach((el) => {
      const target = +el.dataset.count;
      const dur = 1600;
      const start = performance.now();
      const tick = (now) => {
        const p = Math.min((now - start) / dur, 1);
        const eased = 1 - Math.pow(1 - p, 3);
        el.textContent = Math.round(target * eased);
        if (p < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    });
  };
  runCounters();
  window.addEventListener('scroll', runCounters, { passive: true });

  /* ---- Formulário → abre email com o pedido ---- */
  const form = document.getElementById('contactForm');
  const note = document.getElementById('formNote');
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const data = new FormData(form);
    const nome = (data.get('nome') || '').trim();
    const tel = (data.get('telefone') || '').trim();
    if (!nome || !tel) { form.reportValidity(); return; }
    const servico = data.get('servico');
    const msg = (data.get('mensagem') || '').trim();
    const text = encodeURIComponent(
      `Olá! Gostaria de pedir um orçamento.\n\n` +
      `Nome: ${nome}\nTelefone: ${tel}\nServiço: ${servico}` +
      (msg ? `\n\nMensagem:\n${msg}` : '')
    );
    note.hidden = false;
    window.open(`https://wa.me/351925284037?text=${text}`, '_blank');
    setTimeout(() => { form.reset(); }, 800);
  });

  /* ---- Ano no rodapé ---- */
  document.getElementById('year').textContent = new Date().getFullYear();
})();
