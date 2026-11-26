/**
 * Ponto de entrada: monta o conteúdo, liga as interações e inicia a navegação.
 * Os scripts são carregados com `defer`, então o HTML já está pronto aqui.
 */
(function () {
  'use strict';

  KYODO.interacoes.iniciarFotosAusentes(); // antes de montar o cardápio
  KYODO.render.tudo();
  KYODO.interacoes.iniciar();
  KYODO.router.iniciar();
})();
