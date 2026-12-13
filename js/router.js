/**
 * Navegação entre páginas pelo hash da URL.
 *
 * Formatos aceitos:
 *   #inicio                  → página inicial
 *   #cardapio/temakis        → página + subpágina do cardápio
 *   #sobre/historia          → página + rolagem até a seção
 */
KYODO.router = (function () {
  'use strict';

  const PAGINA_PADRAO = 'inicio';
  /**
   * Subpágina que o cardápio abre quando nenhuma é indicada no endereço.
   * No celular, o Festival vem primeiro (recomendação do TCC, Quadro 24);
   * no computador, "Os temakis". O limite é o mesmo do css/responsive.css.
   */
  const CELULAR = window.matchMedia('(max-width: 900px)');
  const subpaginaPadraoDoCardapio = () => (CELULAR.matches ? 'festival' : 'temakis');
  const SUBPAGINAS_CARDAPIO = ['festival', 'temakis', 'entradas', 'bebidas'];

  /** Espera a página ficar visível antes de rolar até a seção. */
  const ATRASO_ROLAGEM_MS = 30;

  /** Foto de fundo de cada página (visível só no desktop). */
  const FUNDOS = {
    inicio: 'bg_home.jpg',
    festival: 'bg_festival.jpg',
    cardapio: 'bg_cardapio.jpg',
    contato: 'bg_contato.jpg',
    sobre: 'bg_sobre.jpg',
  };

  const { paraCada, urlImagem } = KYODO.utils;

  function lerRota() {
    const [pagina, subpagina] = location.hash.replace('#', '').split('/');
    return {
      pagina: pagina in FUNDOS ? pagina : PAGINA_PADRAO,
      subpagina,
    };
  }

  /** Marca como ativo o elemento cujo data-[atributo] é igual a `valor`. */
  function ativarPorAtributo(seletor, atributo, valor) {
    paraCada(seletor, (elemento) => {
      elemento.classList.toggle('is-active', elemento.dataset[atributo] === valor);
    });
  }

  function atualizarNavegacao(pagina) {
    paraCada('.main-nav a', (link) => {
      const ativo = link.dataset.page === pagina;
      link.classList.toggle('is-active', ativo);
      if (ativo) link.setAttribute('aria-current', 'page');
      else link.removeAttribute('aria-current');
    });
  }

  function mostrarPagina(pagina) {
    ativarPorAtributo('.page', 'page', pagina);
    ativarPorAtributo('.sidebar-page', 'page', pagina);
    atualizarNavegacao(pagina);

    // A foto de fundo só aparece no computador; no celular nem é pedida (economiza dados)
    if (!CELULAR.matches) {
      const fundo = document.querySelector('[data-fundo]');
      fundo.style.backgroundImage = `url("${urlImagem(FUNDOS[pagina])}")`;
    }
  }

  function mostrarSubpaginaDoCardapio(subpagina) {
    const subpaginaValida = SUBPAGINAS_CARDAPIO.includes(subpagina) ? subpagina : subpaginaPadraoDoCardapio();

    ativarPorAtributo('.subpage', 'sub', subpaginaValida);
    ativarPorAtributo('.submenu a', 'sub', subpaginaValida);

    // A lista de categorias só faz sentido na subpágina de temakis
    document.querySelector('[data-caixa-categorias]').hidden = subpaginaValida !== 'temakis';
    window.scrollTo(0, 0);
  }

  function rolarAteSecaoDoSobre(secao) {
    const alvo = document.getElementById(`sobre-${secao}`);
    if (!alvo) return;
    setTimeout(() => alvo.scrollIntoView({ behavior: 'smooth' }), ATRASO_ROLAGEM_MS);
  }

  function aoMudarRota() {
    const { pagina, subpagina } = lerRota();
    mostrarPagina(pagina);

    if (pagina === 'cardapio') {
      mostrarSubpaginaDoCardapio(subpagina);
    } else if (pagina === 'sobre' && subpagina) {
      rolarAteSecaoDoSobre(subpagina);
    } else {
      window.scrollTo(0, 0);
    }
  }

  function iniciar() {
    window.addEventListener('hashchange', aoMudarRota);
    aoMudarRota();
  }

  return { iniciar };
})();
