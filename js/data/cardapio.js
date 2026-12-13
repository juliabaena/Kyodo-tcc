/**
 * Cardápio do Kyodo Temaki House.
 * Temakis, menu à la carte e bebidas conferidos com kyodotemaki.com.br (nov. 2026);
 * combos conforme o Quadro 4 do TCC.
 * Itens com foto: null ficam escondidos no site (ver mostrarItensSemFoto em config.js).
 *
 * Formato de cada item:
 *   nome      {string}               nome exibido no card
 *   preco     {number|null|string}   número = valor em reais;
 *                                    null = preço ainda não confirmado;
 *                                    texto = exibido como está (ex.: '—')
 *   descricao {string}
 *   foto      {string|null}          arquivo em img/ (null = sem foto). Temaki cujo arquivo
 *                                    ainda não está em img/ aparece com ilustração.
 *   fotoIlustrativa {boolean}        true = foto que não é do prato real (ex.: gerada por IA);
 *                                    aparece com a etiqueta "Imagem ilustrativa"
 *   tags      {string[]}             chaves de KYODO.tags (opcional)
 */
(function () {
  'use strict';

  /** Etiquetas usadas nos cards e na legenda. */
  KYODO.tags = {
    vegano: 'Vegano',
    'sem-arroz': 'Sem arroz',
    picante: 'Picante',
    'fora-almoco': 'Fora do Festival no almoço',
    novo: 'Novo',
  };

  KYODO.cardapio = {
    combos: [
      {
        nome: '#1',
        preco: 49,
        descricao: 'A porta de entrada no Kyodo: 1 Temaki Salmon Chef + 1 Temaki Salmon Mix.',
        foto: 'salmon_mix.jpg',
      },
      {
        nome: 'Classic Kyodo',
        preco: 79.9,
        descricao: 'O primeiro e mais pedido combo da casa: 2 temakis + 4 sushis à sua escolha.',
        foto: 'california.jpg',
      },
      {
        nome: 'Menu do Presidente',
        preco: 109,
        descricao:
          '1 Temaki Salmon Chipotle + 1 Temaki Kyodo Hot + 6 Kyodo Balls + 2 niguiris trufados + 3 sashimis do chef + 1 Pudim na Lata.',
        foto: 'kyodo_ball.jpg',
      },
      {
        nome: 'Seleção Futuro',
        preco: 59,
        descricao: '2 temakis veganos + 4 uramakis de tofu + 2 Jyo Pepino + 2 casquinhas de shimeji.',
        foto: 'tofu_chef.jpg',
        tags: ['vegano'],
      },
    ],

    /** Os 36 temakis, agrupados nas mesmas categorias do site atual. */
    temakis: [
      {
        id: 'mais',
        titulo: 'Mais pedidos',
        itens: [
          { nome: 'Chipotle', preco: 31, descricao: 'Peixe empanado + chipotle + cebolinha + philadelphia', foto: 'chipotle.jpg' },
          {
            nome: 'White Tartufo',
            preco: 35,
            descricao: 'Tilápia fresca + azeite trufado + lascas de limão siciliano',
            foto: 'white_tartufo.jpg', fotoIlustrativa: true,
            tags: ['novo'],
          },
          { nome: 'Camarão Chipotle', preco: 36, descricao: 'Camarão empanado + chipotle', foto: 'camarao_chipotle.jpg', fotoIlustrativa: true },
          { nome: 'Tuna Cream', preco: 30, descricao: 'Atum + philadelphia + cebolinha', foto: 'tuna_cream.jpg', fotoIlustrativa: true },
          { nome: 'Tmac Fish', preco: 33, descricao: 'Peixe empanado + molho tártaro', foto: 'tmac_fish.jpg', fotoIlustrativa: true },
        ],
      },
      {
        id: 'camarao',
        titulo: 'Camarão',
        itens: [
          {
            nome: 'Kyodo Ebi',
            preco: 35,
            descricao: 'Camarão cozido + cebolinha + philadelphia + nachos',
            foto: 'kyodo_ebi.jpg',
          },
          { nome: 'Ebi Firesauce', preco: 35, descricao: 'Camarão empanado + molho firesauce', foto: 'ebi_firesauce.jpg' },
          { nome: 'Ebi Ponzu', preco: 30, descricao: 'Camarão cozido + molho ponzu kyodo', foto: 'ebi_ponzu.jpg' },
        ],
      },
      {
        id: 'atum',
        titulo: 'Atum',
        itens: [
          { nome: 'Kyodo Tuna', preco: 32, descricao: 'Atum + caviar de wasabi', foto: 'kyodo_tuna.jpg', fotoIlustrativa: true },
          { nome: 'Tuna Roast', preco: 31, descricao: 'Atum 50% no maçarico + molho de laranja + gergelim', foto: 'tuna_roast.jpg' },
        ],
      },
      {
        id: 'especiais',
        titulo: 'Especiais',
        itens: [
          { nome: 'Kyodo Sea', preco: 28, descricao: 'Peixe empanado + sour cream', foto: 'kyodo_sea.jpg' },
          {
            nome: 'Salmon Arab',
            preco: 30,
            descricao: 'Salmão + cebolinha + philadelphia + tahine + batata doce frita',
            foto: 'salmon_arab.jpg',
          },
          {
            nome: 'Kyodo Grill',
            preco: 33,
            descricao: 'Salmão grelhado + cebolinha + philadelphia + tarê kyodo + nachos',
            foto: 'kyodo_grill.jpg',
          },
          {
            nome: 'Salmon Shimeji',
            preco: 29,
            descricao: 'Salmão + shimeji + cebolinha + philadelphia + tarê kyodo',
            foto: 'salmon_shimeji.jpg',
          },
          { nome: 'Squid', preco: 28, descricao: 'Lula gigante + philadelphia + tarê kyodo', foto: 'squid.jpg' },
          {
            nome: 'Salmon Roast',
            preco: 28,
            descricao: 'Salmão selado + suco de limão + gergelim + tarê kyodo',
            foto: 'salmon_roast.jpg',
          },
          {
            nome: 'Salmon Gourmet',
            preco: 29,
            descricao: 'Salmão + cebolinha + azeite de oliva + amêndoas + temperos kyodo',
            foto: 'salmon_gourmet.jpg',
          },
          { nome: 'Salmon Chef', preco: 29, descricao: 'Salmão empanado + molho tonkatsu + philadelphia', foto: 'salmon_chef.jpg' },
          {
            nome: 'Spicy Candy',
            preco: 31,
            descricao: 'Salmão + philadelphia + creme de maracujá + tabasco',
            foto: 'spicy_candy.jpg',
            tags: ['picante'],
          },
          {
            nome: 'Kyodo Fit Poke',
            preco: 28,
            descricao: 'Sem arroz + alface + salmão + tempero poke havaiano',
            foto: 'fit_poke.jpg',
            tags: ['sem-arroz'],
          },
          { nome: 'Kyodo White', preco: 27, descricao: 'Peixe branco + temperos kyodo', foto: 'kyodo_white.jpg', fotoIlustrativa: true },
          { nome: 'Kyodo Crab', preco: 27, descricao: 'Kani + sour cream + alho frito + flor de sal', foto: 'kyodo_crab.jpg', fotoIlustrativa: true },
          {
            nome: 'Kyodo Hot',
            preco: 35,
            descricao: 'Salmão + cebolinha + philadelphia + nachos + lascas de limão + tabasco',
            foto: 'kyodo_hot.jpg',
            tags: ['picante', 'fora-almoco'],
          },
          {
            nome: 'Kyodo',
            preco: 34,
            descricao: 'Salmão + cebolinha + philadelphia + nachos',
            foto: 'kyodo.jpg', fotoIlustrativa: true,
            tags: ['fora-almoco'],
          },
        ],
      },
      {
        id: 'classicos',
        titulo: 'Clássicos',
        itens: [
          { nome: 'Salmon', preco: 27, descricao: 'Salmão + cebolinha', foto: 'salmon.jpg', fotoIlustrativa: true },
          { nome: 'Salmon Cream', preco: 28, descricao: 'Salmão + cebolinha + philadelphia', foto: 'salmon_cream.jpg' },
          { nome: 'Salmon Maionese', preco: 28, descricao: 'Salmão + cebolinha + maionese', foto: 'salmon_maionese.jpg', fotoIlustrativa: true },
          { nome: 'Kyodo Skin', preco: 27, descricao: 'Salmão skin + philadelphia + tarê kyodo', foto: 'kyodo_skin.jpg', fotoIlustrativa: true },
          {
            nome: 'White Shimeji',
            preco: 28,
            descricao: 'Peixe branco + shimeji + cebolinha + philadelphia + tarê kyodo',
            foto: 'white_shimeji.jpg', fotoIlustrativa: true,
          },
          {
            nome: 'Salmon Grill',
            preco: 27,
            descricao: 'Salmão grelhado + cebolinha + philadelphia + tarê kyodo',
            foto: 'salmon_grill.jpg', fotoIlustrativa: true,
          },
          {
            nome: 'Salmon Mix',
            preco: 28,
            descricao: 'Salmão grelhado + shimeji + cebolinha + philadelphia + tarê kyodo',
            foto: 'salmon_mix.jpg',
          },
          {
            nome: 'California',
            preco: 26,
            descricao: 'Kani + pepino + manga + philadelphia + gergelim',
            foto: 'california.jpg',
          },
        ],
      },
      {
        id: 'veganos',
        titulo: 'Veganos',
        itens: [
          {
            nome: 'Kyodo Croc',
            preco: 26,
            descricao: 'Pepino + crispy de batata doce',
            foto: 'kyodo_croc.jpg',
            tags: ['vegano'],
          },
          {
            nome: 'Shimeji',
            preco: 27,
            descricao: 'Shimeji + cebolinha + tarê kyodo',
            foto: 'shimeji.jpg',
            tags: ['vegano'],
          },
          {
            nome: 'Shimeji Crispy',
            preco: 27,
            descricao: 'Shimeji + cebolinha + tarê kyodo + crispy de couve',
            foto: 'shimeji_crispy.jpg',
            tags: ['vegano'],
          },
          {
            nome: 'Tofu Chef',
            preco: 28,
            descricao: 'Tofu defumado empanado + molho tonkatsu',
            foto: 'tofu_chef.jpg',
            tags: ['vegano'],
          },
        ],
      },
    ],

    /** Menu à la carte, como no site atual. */
    entradas: [
      { nome: 'Sashimi 7 un.', preco: 32, descricao: 'Salmão, atum, saint peter e roast', foto: null },
      { nome: 'Niguiri 6 un.', preco: 32, descricao: '6 unidades', foto: null },
      { nome: 'Jyo Salmon 6 un.', preco: 34, descricao: '6 unidades', foto: null },
      { nome: 'Hot Roll 10 un.', preco: 34, descricao: '10 unidades', foto: 'hot_roll.jpg' },
      { nome: 'Harumaki 4 un.', preco: 26, descricao: '4 unidades', foto: null },
      { nome: 'Sunomono', preco: 9, descricao: 'Salada de pepino agridoce', foto: 'sunomono.jpg' },
      { nome: 'Misoshiro', preco: 9, descricao: 'Sopa de missô', foto: null },
      { nome: 'Shimeji', preco: 34, descricao: 'Porção de shimeji', foto: null },
      {
        nome: 'Kyodo Ball',
        preco: 'Incluso no Festival',
        descricao: 'Servido no Festival e no combo Menu do Presidente',
        foto: 'kyodo_ball.jpg',
      },
    ],

    /** Bebidas e sobremesas, como no site atual (kyodotemaki.com.br/bebidas). */
    bebidas: [
      { nome: 'Pudim na Lata', preco: 22, descricao: 'Pudim artesanal na lata', foto: 'pudim.jpg' },
      { nome: 'Kyodo Singles', preco: 19, descricao: 'Tartufo / tartufo bianco', foto: null },
      { nome: 'Água 300 ml', preco: 7.9, descricao: '', foto: null },
      { nome: 'Coca-Cola 250 ml', preco: 8.9, descricao: '', foto: null },
      { nome: 'Coca-Cola sem Açúcar 250 ml', preco: 8.9, descricao: '', foto: null },
      { nome: 'Fanta Guaraná 350 ml', preco: 8.9, descricao: '', foto: null },
      { nome: 'Fanta Laranja 310 ml', preco: 8.9, descricao: '', foto: null },
      { nome: 'Sprite 300 ml', preco: 8.9, descricao: '', foto: null },
      { nome: 'Schweppes Citrus 250 ml', preco: 11.9, descricao: '', foto: null },
      { nome: 'Schweppes Tônica 250 ml', preco: 9.9, descricao: '', foto: null },
      { nome: 'Tasty Coke', preco: 19.9, descricao: 'Coca-Cola com sabor: morango ou maracujá', foto: null },
      { nome: 'Kyodo Lemonade', preco: 14.9, descricao: 'Limonada da casa adoçada com manga', foto: null },
      { nome: 'Tangemora', preco: 16.9, descricao: 'Suco de tangerina adoçado com morango', foto: null },
      { nome: 'Monster Energy', preco: 19.9, descricao: '', foto: null },
      { nome: 'Bancha', preco: 8, descricao: '', foto: null },
      { nome: 'Nespresso', preco: 8, descricao: '', foto: null },
      { nome: 'Tanqueray Gin Tônica', preco: 35, descricao: '', foto: null },
      { nome: 'Aperol Spritz', preco: 30, descricao: '', foto: null },
      { nome: 'Saquê Nacional (dose)', preco: 30, descricao: '', foto: null },
      { nome: 'Eisenbahn', preco: 14.9, descricao: '', foto: null },
    ],
  };
})();
