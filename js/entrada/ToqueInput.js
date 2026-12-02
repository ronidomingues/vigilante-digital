/* ==========================================================================
   ToqueInput - D-pad na tela (RF-13).
   --------------------------------------------------------------------------
   Usa Pointer Events, que cobrem toque, caneta e mouse com um unico codigo.
   setPointerCapture mantem o botao "segurado" mesmo se o dedo escorregar
   um pouco para fora dele - comum em quem tem menor precisao motora.
   ========================================================================== */
var VD = VD || {};

VD.ToqueInput = class ToqueInput {
  constructor(dpad) {
    this.dpad = dpad;            /* elemento com botoes [data-comando] */
    this.gerenciador = null;
    this.aoTocar = this.aoTocar.bind(this);
    this.aoSoltar = this.aoSoltar.bind(this);
  }

  conectar(gerenciador) {
    this.gerenciador = gerenciador;
    this.dpad.addEventListener("pointerdown", this.aoTocar);
    ["pointerup", "pointercancel", "lostpointercapture"].forEach(function (tipo) {
      this.dpad.addEventListener(tipo, this.aoSoltar);
    }, this);
  }

  desconectar() {
    this.dpad.removeEventListener("pointerdown", this.aoTocar);
    ["pointerup", "pointercancel", "lostpointercapture"].forEach(function (tipo) {
      this.dpad.removeEventListener(tipo, this.aoSoltar);
    }, this);
    this.gerenciador = null;
  }

  botaoDoEvento(evento) {
    return evento.target.closest ? evento.target.closest("[data-comando]") : null;
  }

  aoTocar(evento) {
    const botao = this.botaoDoEvento(evento);
    if (!botao || !this.gerenciador) return;
    evento.preventDefault();
    if (botao.setPointerCapture) botao.setPointerCapture(evento.pointerId);
    botao.classList.add("ativo");
    this.gerenciador.definir(botao.dataset.comando, true);
    this.gerenciador.emitir("TECLA");
  }

  aoSoltar(evento) {
    const botao = this.botaoDoEvento(evento);
    if (!botao || !this.gerenciador) return;
    botao.classList.remove("ativo");
    this.gerenciador.definir(botao.dataset.comando, false);
  }
};
