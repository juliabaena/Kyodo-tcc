/**
 * Preços do Festival de Temaki.
 * Fonte única: altere um valor aqui e ele muda em todas as páginas
 * (coluna lateral, cardápio e perguntas frequentes).
 */
KYODO.festival = {
  precos: {
    almoco: 99.9,
    jantar: 139.9,
    casal: 239.9,
  },

  /**
   * Tabelas de preço exibidas no site.
   * Cada linha aponta para uma chave de `precos`.
   * Uso no HTML: <div data-tabela-precos="resumo"></div>
   */
  tabelas: {
    resumo: [
      { rotulo: 'Almoço (seg. a sex.)', preco: 'almoco' },
      { rotulo: 'Jantar, sábado e feriado', preco: 'jantar', destaque: true },
      { rotulo: 'Casal (2 pessoas)', preco: 'casal' },
    ],
    completa: [
      { rotulo: 'Almoço (seg. a sex.)', preco: 'almoco' },
      { rotulo: 'Jantar', preco: 'jantar', destaque: true },
      { rotulo: 'Sábado e feriado', preco: 'jantar' },
      { rotulo: 'Casal (2 pessoas)', preco: 'casal' },
    ],
  },
};
