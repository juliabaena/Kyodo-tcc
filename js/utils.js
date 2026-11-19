/**
 * Funções utilitárias compartilhadas.
 */
KYODO.utils = (function () {
  'use strict';

  const ESCAPES_HTML = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };

  /** Protege um texto para ser inserido com segurança em HTML. */
  function escaparHtml(texto) {
    return String(texto).replace(/[&<>"']/g, (caractere) => ESCAPES_HTML[caractere]);
  }

  /**
   * Formata um preço para exibição.
   * @param {number|null|string} preco
   * @returns {string} ex.: "R$ 99,90"
   */
  function formatarPreco(preco) {
    if (typeof preco === 'number') {
      return preco.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
    }
    if (preco === null || preco === undefined) {
      return KYODO.config.precoPendente;
    }
    return preco;
  }

  /** Soma o total de sabores de todas as categorias de temaki. */
  function contarTemakis() {
    return KYODO.cardapio.temakis.reduce((soma, categoria) => soma + categoria.itens.length, 0);
  }

  /**
   * Endereço de uma imagem do site.
   * Na versão de arquivo único, as fotos vêm embutidas em KYODO.imagensEmbutidas.
   * @param {string} arquivo - nome do arquivo em img/ (ex.: 'chipotle.jpg')
   */
  function urlImagem(arquivo) {
    const embutidas = KYODO.imagensEmbutidas || {};
    return embutidas[arquivo] || KYODO.config.caminhoImagens + arquivo;
  }

  /** Executa `callback` para cada elemento que corresponde ao seletor. */
  function paraCada(seletor, callback) {
    document.querySelectorAll(seletor).forEach(callback);
  }

  return { escaparHtml, formatarPreco, contarTemakis, urlImagem, paraCada };
})();
