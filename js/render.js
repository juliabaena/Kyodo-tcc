/**
 * Renderização: transforma os dados de js/data/ em HTML.
 * Cada função preenche os elementos marcados com um atributo data-* no index.html.
 */
KYODO.render = (function () {
  'use strict';

  const { escaparHtml, formatarPreco, contarTemakis, urlImagem, paraCada } = KYODO.utils;

  /* ---------- Peças de HTML ---------- */

  function tagsHtml(chaves = []) {
    return chaves
      .map((chave) => `<span class="tag tag--${chave}">${escaparHtml(KYODO.tags[chave])}</span>`)
      .join('');
  }

  function fotoHtml(item) {
    if (!item.foto) {
      return '<div class="card__photo card__photo--placeholder">Foto em produção</div>';
    }
    const src = urlImagem(item.foto);
    return `<img class="card__photo" src="${escaparHtml(src)}" alt="${escaparHtml(item.nome)}" loading="lazy">`;
  }

  function cardHtml(item) {
    return `
      <article class="card">
        ${fotoHtml(item)}
        <div class="card__body">
          <h3 class="card__title">
            ${escaparHtml(item.nome)}
            <span class="card__price">${escaparHtml(formatarPreco(item.preco))}</span>
          </h3>
          <p class="card__description">${escaparHtml(item.descricao)}</p>
          ${tagsHtml(item.tags)}
        </div>
      </article>`;
  }

  function linhaPrecoHtml(linha) {
    const classe = linha.destaque ? 'price-table__row price-table__row--highlight' : 'price-table__row';
    const valor = formatarPreco(KYODO.festival.precos[linha.preco]);
    return `<div class="${classe}"><span>${escaparHtml(linha.rotulo)}</span><strong>${valor}</strong></div>`;
  }

  /* ---------- Festival ---------- */

  function tabelasDePreco() {
    paraCada('[data-tabela-precos]', (elemento) => {
      const linhas = KYODO.festival.tabelas[elemento.dataset.tabelaPrecos] || [];
      elemento.innerHTML = linhas.map(linhaPrecoHtml).join('');
    });
  }

  function precosAvulsos() {
    paraCada('[data-preco]', (elemento) => {
      elemento.textContent = formatarPreco(KYODO.festival.precos[elemento.dataset.preco]);
    });
  }

  function totalDeTemakis() {
    const total = contarTemakis();
    paraCada('[data-total-temakis]', (elemento) => {
      elemento.textContent = total;
    });
  }

  /* ---------- Cardápio ---------- */

  /** Itens que aparecem no site (ver `mostrarItensSemFoto` em config.js). */
  function itensVisiveis(itens) {
    return KYODO.config.mostrarItensSemFoto ? itens : itens.filter((item) => item.foto);
  }

  /** Categorias de temaki com os itens visíveis; categorias vazias ficam de fora. */
  function categoriasVisiveis() {
    return KYODO.cardapio.temakis
      .map((categoria) => ({ ...categoria, itens: itensVisiveis(categoria.itens) }))
      .filter((categoria) => categoria.itens.length > 0);
  }

  function gradeHtml(itens) {
    return itensVisiveis(itens).map(cardHtml).join('');
  }

  function combos() {
    document.querySelector('[data-lista-combos]').innerHTML = gradeHtml(KYODO.cardapio.combos);
  }

  function secaoDeTemakisHtml(categoria) {
    return `
      <h3 class="menu-section-title" id="categoria-${categoria.id}">${escaparHtml(categoria.titulo)}</h3>
      <div class="card-grid">${categoria.itens.map(cardHtml).join('')}</div>`;
  }

  function temakis() {
    const container = document.querySelector('[data-lista-temakis]');
    container.innerHTML = categoriasVisiveis().map(secaoDeTemakisHtml).join('');
  }

  function categorias() {
    const container = document.querySelector('[data-lista-categorias]');
    container.innerHTML = categoriasVisiveis()
      .map(
        (categoria) => `
        <button type="button" class="category-list__item" data-categoria="${categoria.id}">
          ${escaparHtml(categoria.titulo)} <span class="text-muted">${categoria.itens.length}</span>
        </button>`
      )
      .join('');
  }

  function entradas() {
    document.querySelector('[data-lista-entradas]').innerHTML = gradeHtml(KYODO.cardapio.entradas);
  }

  function bebidas() {
    document.querySelector('[data-lista-bebidas]').innerHTML = gradeHtml(KYODO.cardapio.bebidas);
  }

  function legendaDeTags() {
    const container = document.querySelector('[data-legenda-tags]');
    container.innerHTML = tagsHtml(Object.keys(KYODO.tags));
  }

  /* ---------- Horários ---------- */

  function tabelaDeHorarios() {
    const container = document.querySelector('[data-tabela-horarios]');
    container.innerHTML = KYODO.horarios.tabela
      .map(
        ({ dias, horario }) =>
          `<div class="hours-table__row"><span>${escaparHtml(dias)}</span><strong>${escaparHtml(horario)}</strong></div>`
      )
      .join('');
  }

  function horarioDeHoje() {
    const horario = KYODO.horarios.doDia(new Date().getDay());
    paraCada('[data-horario-hoje]', (elemento) => {
      elemento.textContent = horario;
    });
  }

  /** Renderiza todo o conteúdo dinâmico do site. */
  function tudo() {
    tabelasDePreco();
    precosAvulsos();
    totalDeTemakis();
    combos();
    temakis();
    categorias();
    entradas();
    bebidas();
    legendaDeTags();
    tabelaDeHorarios();
    horarioDeHoje();
  }

  return { tudo };
})();
