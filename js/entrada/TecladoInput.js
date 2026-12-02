/* ==========================================================================
   TecladoInput - setas e W/A/S/D (RF-11, RF-12), Enter/Espaco, P/Esc.
   Implementa a "interface" FonteDeEntrada: conectar() e desconectar().
   ========================================================================== */
var VD = VD || {};

VD.TecladoInput = class TecladoInput {
  constructor() {
    const C = VD.Comando;
    /* event.code descreve a posicao fisica da tecla: W/A/S/D funcionam
       igual em teclado ABNT2 ou americano. */
    this.mapaTeclas = new Map([
      ["ArrowUp", C.CIMA], ["KeyW", C.CIMA],
      ["ArrowDown", C.BAIXO], ["KeyS", C.BAIXO],
      ["ArrowLeft", C.ESQUERDA], ["KeyA", C.ESQUERDA],
      ["ArrowRight", C.DIREITA], ["KeyD", C.DIREITA],
      ["Enter", C.CONFIRMAR], ["Space", C.CONFIRMAR], ["NumpadEnter", C.CONFIRMAR],
      ["KeyP", C.PAUSAR], ["Escape", C.PAUSAR]
    ]);
    this.gerenciador = null;
    this.aoPressionar = this.aoPressionar.bind(this);
    this.aoSoltar = this.aoSoltar.bind(this);
    this.aoPerderFoco = this.aoPerderFoco.bind(this);
  }

  conectar(gerenciador) {
    this.gerenciador = gerenciador;
    window.addEventListener("keydown", this.aoPressionar);
    window.addEventListener("keyup", this.aoSoltar);
    window.addEventListener("blur", this.aoPerderFoco);
  }

  desconectar() {
    window.removeEventListener("keydown", this.aoPressionar);
    window.removeEventListener("keyup", this.aoSoltar);
    window.removeEventListener("blur", this.aoPerderFoco);
    this.gerenciador = null;
  }

  /* Teclas digitadas num campo de texto (o apelido) nao sao comandos de jogo. */
  ehCampoDeTexto(alvo) {
    return alvo && (alvo.tagName === "INPUT" || alvo.tagName === "TEXTAREA");
  }

  /* Botao focado: Enter/Espaco ja o acionam pelo navegador; nao duplicar. */
  ehBotao(alvo) {
    return alvo && alvo.tagName === "BUTTON";
  }

  aoPressionar(evento) {
    if (!this.gerenciador || this.ehCampoDeTexto(evento.target)) return;
    let comando = this.mapaTeclas.get(evento.code);
    if (comando === VD.Comando.CONFIRMAR && this.ehBotao(evento.target)) comando = null;
    if (comando) {
      /* setas e espaco rolariam a pagina por baixo do jogo */
      if (comando !== VD.Comando.PAUSAR) evento.preventDefault();
      if (!evento.repeat) this.gerenciador.definir(comando, true);
      else this.gerenciador.comandos.set(comando, true);
    }
    if (!evento.repeat) this.gerenciador.emitir("TECLA");
  }

  aoSoltar(evento) {
    if (!this.gerenciador) return;
    const comando = this.mapaTeclas.get(evento.code);
    if (comando) this.gerenciador.definir(comando, false);
  }

  aoPerderFoco() {
    if (this.gerenciador) this.gerenciador.limpar();
  }
};
