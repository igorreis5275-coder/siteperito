/* =========================================================
   Interações do site
   - Menu retrátil no celular
   - Surgimento suave das seções
   - Efeito de lente nos cartões de serviço
   - Registro de cliques no WhatsApp por seção (dataLayer/gtag)
   ========================================================= */

(function () {
  'use strict';

  /* ---------- Menu retrátil ---------- */
  var botao = document.querySelector('.menu-botao');
  var menu = document.getElementById('menu-principal');

  if (botao && menu) {
    var abrirMenu = function (aberto) {
      menu.classList.toggle('aberto', aberto);
      botao.setAttribute('aria-expanded', aberto ? 'true' : 'false');
    };

    botao.addEventListener('click', function () {
      abrirMenu(!menu.classList.contains('aberto'));
    });

    // Fecha ao escolher uma seção
    menu.addEventListener('click', function (evento) {
      if (evento.target.closest('a')) abrirMenu(false);
    });

    // Fecha ao pressionar Esc e devolve o foco ao botão
    document.addEventListener('keydown', function (evento) {
      if (evento.key === 'Escape' && menu.classList.contains('aberto')) {
        abrirMenu(false);
        botao.focus();
      }
    });

    // Fecha ao clicar fora do menu
    document.addEventListener('click', function (evento) {
      if (
        menu.classList.contains('aberto') &&
        !menu.contains(evento.target) &&
        !botao.contains(evento.target)
      ) {
        abrirMenu(false);
      }
    });

    // No desktop o menu fica sempre visível (sem classe aberta)
    var largura = window.matchMedia('(min-width: 900px)');
    var ajustarMenu = function () {
      if (largura.matches) abrirMenu(false);
    };
    if (largura.addEventListener) largura.addEventListener('change', ajustarMenu);
    else if (largura.addListener) largura.addListener(ajustarMenu);
  }

  /* ---------- Surgimento suave das seções ---------- */
  var blocos = document.querySelectorAll('.revelar');

  if (blocos.length) {
    var reduzirMovimento = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (reduzirMovimento || !('IntersectionObserver' in window)) {
      blocos.forEach(function (bloco) { bloco.classList.add('visivel'); });
    } else {
      var observador = new IntersectionObserver(
        function (entradas) {
          entradas.forEach(function (entrada) {
            if (entrada.isIntersecting) {
              entrada.target.classList.add('visivel');
              observador.unobserve(entrada.target);
            }
          });
        },
        { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
      );
      blocos.forEach(function (bloco) { observador.observe(bloco); });
    }
  }

  /* ---------- Efeito de lente nos cartões de serviço ---------- */
  if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
    document.querySelectorAll('.cartao--lente').forEach(function (cartao) {
      cartao.addEventListener('mousemove', function (evento) {
        var area = cartao.getBoundingClientRect();
        cartao.style.setProperty('--x', (evento.clientX - area.left) + 'px');
        cartao.style.setProperty('--y', (evento.clientY - area.top) + 'px');
      });
    });
  }

  /* ---------- Medição de cliques no WhatsApp por seção ---------- */
  document.addEventListener('click', function (evento) {
    var alvo = evento.target.closest('a[data-clique]');
    if (!alvo) return;

    var secao = alvo.getAttribute('data-clique');
    var eventoDados = { event: 'clique_whatsapp', secao: secao };

    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push(eventoDados);

    if (typeof window.gtag === 'function') {
      window.gtag('event', 'clique_whatsapp', { secao: secao });
    }
  });

  /* ---------- Ano do rodapé ---------- */
  var ano = document.getElementById('ano');
  if (ano) ano.textContent = String(new Date().getFullYear());
})();
