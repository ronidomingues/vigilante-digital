/* ==========================================================================
   ControlePartida - o ciclo de uma partida, do comeco ao fim.
   --------------------------------------------------------------------------
   Cria a Partida da fase escolhida, trata os eventos de cada passo (acerto,
   golpe, fim), abre o cartao educativo e grava o resultado. Guarda a
   partida em jogo.partidaAtual, que o game loop do Jogo atualiza.

   Separado do Jogo para nenhuma classe passar de 200 linhas (RNF-32).
   ========================================================================== */
var VD = VD || {};

VD.ControlePartida = class ControlePartida {
  constructor(jogo) {
    this.jogo = jogo;
  }

  comecar(fase) {
    const jogo = this.jogo;
    jogo.audio.tocar("clique");
    jogo.faseAtual = fase;
    jogo.trocarEstado(VD.EstadoJogo.JOGANDO);      /* mostra a tela e mede o canvas */
    jogo.cenario.definirFundo(jogo.recursos.imagens["fase" + fase.numero] || null);
    const avatar = jogo.recursos.novoAvatar();
    avatar.centralizar(jogo.cenario.obterLimites());
    const estreita = jogo.cenario.largura < VD.ControlePartida.LARGURA_ESTREITA;
    const self = this;
    jogo.partidaAtual = new VD.Partida({
      jogador: jogo.jogador,
      fase: fase,
      avatar: avatar,
      cenario: jogo.cenario,
      sinais: jogo.sinais,
      maxMensagens: estreita ? VD.CONFIG.MAX_MENSAGENS_TELA_PEQUENA : VD.CONFIG.MAX_MENSAGENS_ATIVAS,
      margemAvatar: estreita ? 16 : 48,
      medir: function (modelo) { return self.medirMensagem(modelo); }
    });
    jogo.partidaAtual.iniciar();
    jogo.doc.getElementById("nome-fase").textContent = "Fase " + fase.numero + ": " + fase.nome;
    jogo.ui.atualizarHud(jogo.partidaAtual);
    jogo.ui.anunciar("Começou a fase " + fase.numero + ". Você tem " + fase.duracaoSegundos + " segundos.");
  }

  /* A largura do cartao acompanha a tela: legivel no celular de 320 px e
     sem ocupar a area toda no monitor grande. Fonte nunca abaixo de 18 px. */
  medirMensagem(modelo) {
    const w = this.jogo.cenario.largura;
    const largura = w < VD.ControlePartida.LARGURA_ESTREITA
      ? Math.round(w - 24)                                     /* celular: cartao na largura toda */
      : Math.round(Math.min(320, Math.max(190, w * 0.42)));
    return VD.Mensagem.medir(this.jogo.ctxJogo, modelo, largura, 18);
  }

  tratarEventos(eventos) {
    for (let i = 0; i < eventos.length; i++) {
      const ev = eventos[i];
      if (ev.tipo === "ACERTO") {
        this.jogo.audio.tocar("acerto");
        this.jogo.ui.anunciar("Mensagem boa: mais " + VD.CONFIG.PONTOS_POR_ACERTO + " pontos.");
      } else if (ev.tipo === "ERRO") {
        this.abrirCartao(ev.mensagem);
        return;
      } else if (ev.tipo === "FIM") {
        this.terminar();
        return;
      }
    }
  }

  /* RN-14: a derrota so acontece depois que a pessoa leu o ultimo cartao. */
  abrirCartao(mensagem) {
    const jogo = this.jogo, partida = jogo.partidaAtual, self = this;
    jogo.audio.tocar("erro");
    jogo.trocarEstado(VD.EstadoJogo.FEEDBACK);
    jogo.ui.atualizarHud(partida);
    jogo.cartao.exibir(mensagem, partida.vidas, function () {
      if (partida.verificarDerrota()) self.terminar();
      else {
        jogo.trocarEstado(VD.EstadoJogo.JOGANDO);
        jogo.canvasJogo.focus({ preventScroll: true });
      }
    });
  }

  terminar() {
    const jogo = this.jogo, partida = jogo.partidaAtual;
    const registro = jogo.repositorio.salvarPartida(partida);
    jogo.audio.tocar(partida.resultado === VD.ResultadoPartida.VITORIA ? "vitoria" : "derrota");
    jogo.resultados.preencherFim(partida, jogo.repositorio.obterDesempenho(jogo.jogador.id), jogo.sinais,
                                 jogo.rankingDaFase(partida.fase.numero), registro);
    jogo.trocarEstado(VD.EstadoJogo.FIM_DE_PARTIDA);
  }

  /* Partida abandonada: entra no historico e no desempenho, nunca no
     ranking (TD-03 - nao premiar desistencia). */
  abandonar() {
    const jogo = this.jogo;
    if (!jogo.partidaAtual) return;
    jogo.partidaAtual.finalizar(VD.ResultadoPartida.ABANDONADA);
    jogo.repositorio.salvarPartida(jogo.partidaAtual);
    jogo.partidaAtual = null;
  }
};

/* Abaixo desta largura da area de jogo (px) o layout das mensagens muda
   para o de celular: cartao na largura toda, menos mensagens, menos folga. */
VD.ControlePartida.LARGURA_ESTREITA = 560;
