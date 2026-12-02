/* ==========================================================================
   ControleTutorial - o tutorial de 6 passos (RF-06 a RF-10).
   --------------------------------------------------------------------------
   Passo 1: a pessoa anda pela area de treino, e o "Proximo" so libera
   depois que ela andou (RF-07: o movimento vem antes de qualquer texto
   sobre golpes). Passos 2 a 6: um sinal de alerta por vez (RF-08).

   Separado do Jogo para nenhuma classe passar de 200 linhas (RNF-32).
   ========================================================================== */
var VD = VD || {};

VD.ControleTutorial = class ControleTutorial {
  constructor(jogo) {
    this.jogo = jogo;
    this.avatar = null;
    this.passo = 0;
  }

  iniciar() {
    const jogo = this.jogo;
    this.avatar = jogo.recursos.novoAvatar();
    this.mostrarPasso(0);                 /* revela a area de treino... */
    jogo.ajuste.ajustar();                /* ...para ela poder ser medida */
    this.avatar.centralizar(jogo.cenarioTutorial.obterLimites());
  }

  totalDePassos() {
    return Object.keys(this.jogo.sinais).length + 1;
  }

  mostrarPasso(passo) {
    this.passo = passo;
    const codigos = Object.keys(this.jogo.sinais);
    const sinal = passo === 0 ? null : this.jogo.sinais[codigos[passo - 1]];
    const andou = this.avatar && this.avatar.distanciaPercorrida > VD.ControleTutorial.DISTANCIA_MINIMA;
    this.jogo.ui.mostrarPassoTutorial(passo, this.totalDePassos(), sinal, passo > 0 || andou);
  }

  avancar() {
    if (this.passo < this.totalDePassos() - 1) {
      this.jogo.audio.tocar("clique");
      this.mostrarPasso(this.passo + 1);
    } else {
      this.concluir();
    }
  }

  concluir() {
    const jogo = this.jogo;
    jogo.jogador.marcarTutorialVisto();
    jogo.repositorio.salvarJogador(jogo.jogador);
    jogo.trocarEstado(VD.EstadoJogo.SELECAO_PERFIL);
  }

  /* Chamado pelo game loop enquanto o estado e TUTORIAL. */
  atualizar(dt) {
    const jogo = this.jogo;
    if (this.passo !== 0 || !this.avatar) return;
    const limite = VD.ControleTutorial.DISTANCIA_MINIMA;
    const antes = this.avatar.distanciaPercorrida;
    this.avatar.mover(jogo.entrada.obterDirecao(), dt, jogo.cenarioTutorial.obterLimites());
    if (antes <= limite && this.avatar.distanciaPercorrida > limite) {
      jogo.ui.liberarProximo(true);
      jogo.audio.tocar("acerto");
    }
    jogo.cenarioTutorial.desenhar(jogo.ctxTutorial, jogo.recursos.cores.cenario);
    this.avatar.desenhar(jogo.ctxTutorial);
  }
};

/* Quanto a pessoa precisa andar (px) para o "Proximo" liberar. */
VD.ControleTutorial.DISTANCIA_MINIMA = 120;
