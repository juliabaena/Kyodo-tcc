/**
 * Configurações gerais do site.
 * Este arquivo cria o "namespace" KYODO, usado por todos os outros scripts.
 */
window.KYODO = window.KYODO || {};

KYODO.config = {
  /** Pasta onde ficam as fotos (relativa ao index.html). */
  caminhoImagens: 'img/',

  /** Texto exibido quando o preço ainda não foi confirmado pelo proprietário. */
  precoPendente: 'R$ 00,00',

  /**
   * false = o cardápio mostra só os itens que têm foto (foto diferente de null).
   * Os itens sem foto continuam nos dados e voltam a aparecer quando ganharem foto.
   */
  mostrarItensSemFoto: false,

  /**
   * true = os temakis sem foto aparecem com uma ilustração (js/ilustracoes.js),
   * marcada como "Ilustração". false = os temakis sem foto ficam escondidos.
   * Quando um temaki ganhar foto, basta preencher `foto` em cardapio.js.
   */
  ilustrarTemakisSemFoto: false,
};
