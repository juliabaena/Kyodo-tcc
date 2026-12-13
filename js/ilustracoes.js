/**
 * Ilustrações dos temakis que ainda não têm foto.
 *
 * Cada desenho é montado a partir da descrição do temaki: o recheio principal
 * define a cor (salmão, atum, camarão...) e os outros ingredientes viram detalhes
 * (cebolinha, cream cheese, nachos, gergelim, molhos...). Assim, dois temakis
 * diferentes nunca ficam com o mesmo desenho, e nada precisa ser cadastrado à mão.
 *
 * O desenho é um SVG (vetor): leve, nítido em qualquer tela e sem arquivo extra.
 */
KYODO.ilustracoes = (function () {
  'use strict';

  /** Recheio principal: a primeira regra que bate com a descrição define a cor. */
  const RECHEIOS = [
    { termo: /tilápia|peixe branco/, cor: '#f1ebe1' },
    { termo: /atum/, cor: '#b3263a' },
    { termo: /camarão/, cor: '#f39a7e' },
    { termo: /kani/, cor: '#e8735f' },
    { termo: /lula/, cor: '#eee3cf' },
    { termo: /salmão skin/, cor: '#c9773f' },
    { termo: /salmão (grelhado|selado|empanado)/, cor: '#e58c55' },
    { termo: /salmão/, cor: '#ff8c5a' },
    { termo: /empanado/, cor: '#d9a03f' },
    { termo: /tofu/, cor: '#e9d9a6' },
    { termo: /shimeji/, cor: '#c9b48a' },
    { termo: /pepino/, cor: '#8fc46a' },
  ];
  const COR_PADRAO = '#e8b07a';

  const COR = {
    alga: '#18261d',
    algaRisco: '#24382b',
    arroz: '#f4f1ea',
    verde: '#5fae4e',
    creme: '#fbfaf5',
    amarelo: '#f2c14e',
    gergelim: '#efe2c4',
    picante: '#e0452f',
    molho: '#6b3a1f',
    limao: '#f4e04d',
    wasabi: '#7cc142',
    trufa: '#2a2420',
    cogumelo: '#d8c7a0',
  };

  /** Posições fixas sobre o recheio (a boca do temaki), reaproveitadas pelos detalhes. */
  const PONTOS = [
    [78, 44], [94, 35], [110, 37], [126, 44], [86, 52], [102, 47], [118, 52], [70, 52], [134, 52], [100, 56],
  ];

  /** Pedaços do recheio, empilhados acima da borda (recheio farto): [x, y, rotação]. */
  const PEDACOS = [
    [70, 54, -18], [88, 46, 8], [106, 42, -6], [124, 48, 16], [80, 58, 4], [98, 54, -12], [116, 58, 10],
    [96, 38, 20], [112, 34, -10],
  ];

  function corDoRecheio(descricao) {
    const regra = RECHEIOS.find(({ termo }) => termo.test(descricao));
    return regra ? regra.cor : COR_PADRAO;
  }

  const circulo = (x, y, r, cor) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${cor}"/>`;

  /** Cada detalhe: quando aparece na descrição e como é desenhado. */
  const DETALHES = [
    {
      termo: /alface/,
      desenhar: () =>
        `<path d="M58 72 Q70 52 82 66 Q92 48 104 62 Q116 46 126 62 Q138 50 148 70" fill="none" stroke="${COR.verde}" stroke-width="7" stroke-linecap="round"/>`,
    },
    {
      termo: /philadelphia|sour cream|maionese/,
      desenhar: () =>
        [[90, 50, 7], [116, 60, 6], [100, 66, 5]].map(([x, y, r]) => circulo(x, y, r, COR.creme)).join(''),
    },
    {
      termo: /nachos|crispy|batata doce frita/,
      desenhar: () =>
        [[[74, 50], [86, 36], [92, 54]], [[118, 42], [132, 34], [130, 52]]]
          .map((p) => `<polygon points="${p.map((xy) => xy.join(',')).join(' ')}" fill="${COR.amarelo}"/>`)
          .join(''),
    },
    {
      termo: /cebolinha|couve/,
      desenhar: () => PONTOS.slice(0, 7).map(([x, y]) => circulo(x + 3, y - 3, 2.6, COR.verde)).join(''),
    },
    {
      termo: /gergelim/,
      desenhar: () => PONTOS.map(([x, y]) => `<ellipse cx="${x - 4}" cy="${y + 2}" rx="1.8" ry="1.1" fill="${COR.gergelim}"/>`).join(''),
    },
    {
      termo: /chipotle|tabasco|firesauce|maracujá/,
      desenhar: (descricao) => {
        const cor = /maracujá/.test(descricao) ? COR.amarelo : COR.picante;
        return `<path d="M70 58 Q86 46 100 56 T132 54" fill="none" stroke="${cor}" stroke-width="3.5" stroke-linecap="round"/>`;
      },
    },
    {
      termo: /tarê|ponzu|tonkatsu|laranja|tártaro/,
      desenhar: () =>
        `<path d="M74 66 Q92 56 108 64 T140 60" fill="none" stroke="${COR.molho}" stroke-width="3" stroke-linecap="round" opacity=".9"/>`,
    },
    {
      termo: /limão/,
      desenhar: () => `<path d="M128 40 a12 12 0 0 1 16 14 z" fill="${COR.limao}" stroke="#fff6a8" stroke-width="1"/>`,
    },
    {
      termo: /wasabi/,
      desenhar: () => [[96, 46], [102, 50], [108, 45], [104, 40]].map(([x, y]) => circulo(x, y, 3, COR.wasabi)).join(''),
    },
    {
      termo: /temperos|tempero poke/,
      desenhar: () =>
        PONTOS.slice(1, 8).map(([x, y], i) => circulo(x + 5, y + 1, 1.6, i % 2 ? COR.verde : COR.picante)).join(''),
    },
    {
      termo: /trufado|alho frito|flor de sal/,
      desenhar: () => PONTOS.slice(2, 9).map(([x, y]) => circulo(x - 2, y + 4, 1.4, COR.trufa)).join(''),
    },
    {
      termo: /shimeji/,
      desenhar: () =>
        [[84, 48], [110, 52]]
          .map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="6" ry="4" fill="${COR.cogumelo}"/><rect x="${x - 1.5}" y="${y}" width="3" height="7" fill="${COR.cogumelo}"/>`)
          .join(''),
    },
  ];

  /** Clareia (fator > 0) ou escurece (fator < 0) uma cor '#rrggbb'. */
  function ajustarCor(hex, fator) {
    const canal = (i) => {
      const v = parseInt(hex.slice(i, i + 2), 16);
      const novo = fator > 0 ? v + (255 - v) * fator : v * (1 + fator);
      return Math.round(novo).toString(16).padStart(2, '0');
    };
    return `#${canal(1)}${canal(3)}${canal(5)}`;
  }

  /** Recheio em pedaços: cubos de peixe (com listras de gordura no salmão) ou camarões curvos. */
  function pedacosHtml(corRecheio, descricao) {
    const sombra = ajustarCor(corRecheio, -0.25);
    if (/camarão/.test(descricao)) {
      return PEDACOS.slice(0, 6)
        .map(
          ([x, y, r]) =>
            `<path d="M${x - 8} ${y} q8 -12 16 0" transform="rotate(${r} ${x} ${y})" fill="none" stroke="${corRecheio}" stroke-width="7" stroke-linecap="round"/>` +
            `<path d="M${x - 6} ${y - 2} q6 -9 12 0" transform="rotate(${r} ${x} ${y})" fill="none" stroke="${sombra}" stroke-width="1.5" stroke-dasharray="2 3"/>`
        )
        .join('');
    }
    const temGordura = /salmão(?! skin)/.test(descricao) && !/grelhado|selado|empanado/.test(descricao);
    return PEDACOS.map(([x, y, r]) => {
      const listras = temGordura
        ? `<path d="M${x - 7} ${y - 2} h14 M${x - 7} ${y + 2} h14" stroke="#ffe3d2" stroke-width="1.4" opacity=".85"/>`
        : '';
      return `<g transform="rotate(${r} ${x} ${y})">
          <rect x="${x - 9}" y="${y - 6}" width="18" height="12" rx="3" fill="${corRecheio}" stroke="${sombra}" stroke-width="1"/>
          ${listras}
        </g>`;
    }).join('');
  }

  /**
   * Temaki inclinado: parede de trás da alga, arroz, recheio saindo da boca
   * e a frente do cone por cima, escondendo a parte de baixo do recheio.
   */
  function montarTemaki(corRecheio, descricao, detalhes) {
    const semArroz = /sem arroz/.test(descricao);
    const forro = semArroz ? COR.verde : COR.arroz; // sem arroz, o forro é a alface
    const riscos = [0, 1, 2, 3, 4]
      .map((i) => `<path d="M${54 + i * 22} ${76 + Math.abs(2 - i) * 2} L${100 + (i - 2) * 3} 186" stroke="${COR.algaRisco}" stroke-width="1.6"/>`)
      .join('');
    return `
      <g transform="translate(16 2) rotate(-16 100 110) scale(0.92)">
        <ellipse cx="100" cy="62" rx="60" ry="24" fill="${COR.alga}"/>
        <ellipse cx="100" cy="64" rx="53" ry="18" fill="${forro}"/>
        ${pedacosHtml(corRecheio, descricao)}
        ${detalhes}
        <path d="M40 62 A60 24 0 0 0 160 62 L102 194 Z" fill="${COR.alga}"/>
        <path d="M40 62 A60 24 0 0 0 62 80 L102 194 Z" fill="${COR.algaRisco}" opacity=".7"/>
        ${riscos}
        <path d="M62 80 L150 70" stroke="${COR.algaRisco}" stroke-width="2"/>
      </g>`;
  }

  /**
   * SVG ilustrativo de um temaki.
   * @param {{descricao: string}} item
   * @returns {string}
   */
  function svgDoTemaki(item) {
    const descricao = item.descricao.toLowerCase();
    const detalhes = DETALHES.filter(({ termo }) => termo.test(descricao))
      .map(({ desenhar }) => desenhar(descricao))
      .join('');

    return `<svg viewBox="0 0 200 200" preserveAspectRatio="xMidYMid meet" aria-hidden="true" focusable="false">
      ${montarTemaki(corDoRecheio(descricao), descricao, detalhes)}
    </svg>`;
  }

  return { svgDoTemaki };
})();
