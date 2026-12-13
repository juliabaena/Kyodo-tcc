/**
 * Interações da interface: fotos ausentes, categorias do cardápio,
 * formulário e faixa de aviso.
 */
KYODO.interacoes = (function () {
  'use strict';

  /** Rola até a categoria clicada na lista lateral do cardápio. */
  function iniciarListaDeCategorias() {
    const lista = document.querySelector('[data-lista-categorias]');

    lista.addEventListener('click', (evento) => {
      const botao = evento.target.closest('[data-categoria]');
      if (!botao) return;

      lista.querySelectorAll('[data-categoria]').forEach((item) => {
        item.classList.toggle('is-active', item === botao);
      });

      const secao = document.getElementById(`categoria-${botao.dataset.categoria}`);
      if (secao) secao.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  }

  /** Formulário de demonstração: mostra confirmação sem enviar dados. */
  function iniciarFormularioDeContato() {
    const formulario = document.querySelector('[data-form-contato]');
    const confirmacao = formulario.querySelector('[data-form-confirmacao]');

    formulario.addEventListener('submit', (evento) => {
      evento.preventDefault();
      confirmacao.hidden = false;
      formulario.reset();
    });
  }

  /**
   * Troca uma imagem que não carregou por um quadro de aviso,
   * mantendo as classes (e o tamanho) da imagem original.
   */
  function substituirFotoAusente(imagem) {
    // Temaki cuja foto ainda não está em img/: mostra a ilustração no lugar
    if (imagem.dataset.ilustrar) {
      const ilustracao = KYODO.render.ilustracaoDoTemaki(imagem.dataset.ilustrar);
      if (ilustracao) {
        const alvo = imagem.closest('.card__photo--com-selo') || imagem;
        alvo.outerHTML = ilustracao;
        return;
      }
    }

    const aviso = document.createElement('div');
    aviso.className = `${imagem.className} photo-missing`;
    aviso.textContent = imagem.classList.contains('card__photo') ? 'Foto em produção' : imagem.alt;
    imagem.replaceWith(aviso);
  }

  /**
   * Deve rodar ANTES de o cardápio ser montado, para o "ouvinte" de erro
   * já estar ativo quando as fotos começarem a carregar.
   */
  function iniciarFotosAusentes() {
    // Imagens normais (não "lazy") que já falharam antes deste script rodar.
    // As "lazy" ficam de fora: alguns navegadores (ex.: Safari) as marcam como
    // "completas" antes de carregar, o que faria fotos boas virarem aviso.
    document.querySelectorAll('img:not([loading="lazy"])').forEach((imagem) => {
      if (imagem.complete && imagem.naturalWidth === 0) substituirFotoAusente(imagem);
    });

    // Imagens que falharem de verdade depois (o evento "error" não sobe, por isso a captura)
    document.addEventListener(
      'error',
      (evento) => {
        if (evento.target.tagName === 'IMG') substituirFotoAusente(evento.target);
      },
      true
    );
  }

  function iniciarFaixaDeAviso() {
    const faixa = document.querySelector('[data-faixa-aviso]');
    faixa.querySelector('[data-fechar]').addEventListener('click', () => {
      faixa.hidden = true;
    });
  }

  function iniciar() {
    iniciarListaDeCategorias();
    iniciarFormularioDeContato();
    iniciarFaixaDeAviso();
  }

  return { iniciarFotosAusentes, iniciar };
})();
