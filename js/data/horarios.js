/**
 * Horário de funcionamento.
 * Usado na tabela da página Contato e no "Hoje" da página inicial.
 */
(function () {
  'use strict';

  const DIA_UTIL = '12h às 15h e 18h30 às 22h';
  const SABADO = '12h às 22h';
  const DOMINGO = '[a confirmar]';

  const DOMINGO_INDICE = 0; // Date.getDay(): 0 = domingo
  const SABADO_INDICE = 6;

  KYODO.horarios = {
    tabela: [
      { dias: 'Segunda a sexta', horario: DIA_UTIL },
      { dias: 'Sábado', horario: SABADO },
      { dias: 'Domingo', horario: DOMINGO },
      { dias: 'Feriados', horario: '[a confirmar]' },
      { dias: 'Último pedido', horario: '[a definir]' },
    ],

    /**
     * Retorna o horário de um dia da semana.
     * @param {number} diaDaSemana - valor de Date.getDay() (0 a 6)
     * @returns {string}
     */
    doDia(diaDaSemana) {
      if (diaDaSemana === DOMINGO_INDICE) return DOMINGO;
      if (diaDaSemana === SABADO_INDICE) return SABADO;
      return DIA_UTIL;
    },
  };
})();
