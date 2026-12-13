/**
 * Horário de funcionamento do salão.
 * Fonte única para a tabela da página Contato, o "Hoje" da página inicial
 * e o aviso "Aberto agora / Fechado agora".
 *
 * Cada período é [abre, fecha] no formato 'HH:MM'. Dia sem períodos = salão fechado.
 */
(function () {
  'use strict';

  const DIA_UTIL = [['12:00', '15:00'], ['18:30', '22:00']];
  const SABADO = [['12:00', '22:00']];
  const DOMINGO = []; // salão fechado; o delivery funciona todos os dias

  /** Períodos por dia da semana, na ordem de Date.getDay(): 0 = domingo ... 6 = sábado. */
  const PERIODOS_DA_SEMANA = [DOMINGO, DIA_UTIL, DIA_UTIL, DIA_UTIL, DIA_UTIL, DIA_UTIL, SABADO];

  const TEXTO_SALAO_FECHADO = 'Salão fechado · só delivery';

  /** '18:30' → '18h30'; '12:00' → '12h' */
  function formatarHora(hora) {
    const [h, m] = hora.split(':');
    return m === '00' ? `${Number(h)}h` : `${Number(h)}h${m}`;
  }

  /** [['12:00','15:00'], ['18:30','22:00']] → '12h às 15h e 18h30 às 22h' */
  function descreverPeriodos(periodos) {
    if (periodos.length === 0) return TEXTO_SALAO_FECHADO;
    return periodos.map(([abre, fecha]) => `${formatarHora(abre)} às ${formatarHora(fecha)}`).join(' e ');
  }

  function minutosDoDia(hora) {
    const [h, m] = hora.split(':').map(Number);
    return h * 60 + m;
  }

  KYODO.horarios = {
    tabela: [
      { dias: 'Segunda a sexta', horario: descreverPeriodos(DIA_UTIL) },
      { dias: 'Sábado', horario: descreverPeriodos(SABADO) },
      { dias: 'Domingo', horario: descreverPeriodos(DOMINGO) },
      { dias: 'Feriados', horario: 'Consulte pelo WhatsApp' },
      { dias: 'Delivery', horario: 'Todos os dias' },
    ],

    /**
     * Horário de um dia da semana, em texto.
     * @param {number} diaDaSemana - valor de Date.getDay() (0 a 6)
     */
    doDia(diaDaSemana) {
      return descreverPeriodos(PERIODOS_DA_SEMANA[diaDaSemana]);
    },

    /**
     * O salão está aberto neste momento? (Não considera feriados.)
     * @param {Date} agora
     */
    estaAberto(agora) {
      const minutos = agora.getHours() * 60 + agora.getMinutes();
      return PERIODOS_DA_SEMANA[agora.getDay()].some(
        ([abre, fecha]) => minutos >= minutosDoDia(abre) && minutos < minutosDoDia(fecha)
      );
    },
  };
})();
