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

  /**
   * Foto do item. Sem foto: ilustração (se `ilustrar`) ou o quadro "Foto em produção".
   * @param {object} item
   * @param {{ilustrar?: boolean}} [opcoes]
   */
  function fotoHtml(item, { ilustrar = false } = {}) {
    if (item.foto) {
      const src = escaparHtml(urlImagem(item.foto));
      const alt = escaparHtml(item.nome);
      // Temaki: se a foto ainda não estiver na pasta img/, vira ilustração (ver interacoes.js)
      const reserva = ilustrar ? ` data-ilustrar="${alt}"` : '';
      if (item.fotoIlustrativa) {
        return `
          <div class="card__photo card__photo--com-selo">
            <img src="${src}" alt="${alt}" loading="lazy"${reserva}>
            <span class="card__selo">Imagem ilustrativa</span>
          </div>`;
      }
      return `<img class="card__photo" src="${src}" alt="${alt}" loading="lazy"${reserva}>`;
    }
    if (ilustrar) return ilustracaoHtml(item);
    return '<div class="card__photo card__photo--placeholder">Foto em produção</div>';
  }

  /** Desenho do temaki (usado enquanto não há foto). */
  function ilustracaoHtml(item) {
    return `
      <div class="card__photo card__photo--ilustracao" role="img" aria-label="Ilustração do temaki ${escaparHtml(item.nome)}">
        ${KYODO.ilustracoes.svgDoTemaki(item)}
        <span class="card__selo">Ilustração</span>
      </div>`;
  }

  /** Ilustração de um temaki pelo nome (usada quando a foto não carrega). */
  function ilustracaoDoTemaki(nome) {
    const item = KYODO.cardapio.temakis.flatMap((categoria) => categoria.itens).find((t) => t.nome === nome);
    return item ? ilustracaoHtml(item) : null;
  }

  function cardHtml(item, opcoes) {
    return `
      <article class="card">
        ${fotoHtml(item, opcoes)}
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

  /** Temakis que aparecem: todos, quando os sem foto ganham ilustração (ver config.js). */
  function temakisVisiveis(itens) {
    return KYODO.config.ilustrarTemakisSemFoto ? itens : itensVisiveis(itens);
  }

  /** Categorias de temaki com os itens visíveis; categorias vazias ficam de fora. */
  function categoriasVisiveis() {
    return KYODO.cardapio.temakis
      .map((categoria) => ({ ...categoria, itens: temakisVisiveis(categoria.itens) }))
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
      <div class="card-grid">${categoria.itens.map((item) => cardHtml(item, { ilustrar: true })).join('')}</div>`;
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

  /** Legenda só com as etiquetas que aparecem em algum item visível do cardápio. */
  function legendaDeTags() {
    const { combos, temakis, entradas, bebidas } = KYODO.cardapio;
    const visiveis = [
      ...itensVisiveis([...combos, ...entradas, ...bebidas]),
      ...temakisVisiveis(temakis.flatMap((categoria) => categoria.itens)),
    ];
    const emUso = new Set(visiveis.flatMap((item) => item.tags || []));
    const container = document.querySelector('[data-legenda-tags]');
    container.innerHTML = tagsHtml(Object.keys(KYODO.tags).filter((chave) => emUso.has(chave)));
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
    const agora = new Date();
    const horario = KYODO.horarios.doDia(agora.getDay());
    paraCada('[data-horario-hoje]', (elemento) => {
      elemento.textContent = horario;
    });

    const aberto = KYODO.horarios.estaAberto(agora);
    paraCada('[data-status-aberto]', (elemento) => {
      elemento.textContent = aberto ? 'Aberto agora' : 'Fechado agora';
      elemento.classList.toggle('status-aberto--aberto', aberto);
      elemento.hidden = false;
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

  return { tudo, ilustracaoDoTemaki };
})();
