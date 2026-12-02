/* ==========================================================================
   Jogo - maquina de estados e game loop.
   --------------------------------------------------------------------------
   A cada quadro, loop() le a entrada, atualiza a Partida com o tempo real
   desde o quadro anterior (RF-15) e desenha. trocarEstado() e o unico lugar
   que muda de tela (docs/uml/05-maquina-de-estados.md). O trabalho de cada
   parte fica numa classe propria (RNF-32): ControlePartida, ControleTutorial,
   AcoesDaTela, Recursos e AjusteDeCanvas.
   ========================================================================== */
var VD = VD || {};

VD.Jogo = class Jogo {
  constructor(documento) {
    this.doc = documento;
    this.ui = new VD.Interface(documento);
    this.resultados = new VD.PainelResultados(this.ui);
    this.cartao = new VD.CartaoEducativo(documento);
    this.repositorio = new VD.Repositorio();
    this.audio = new VD.GerenciadorAudio("assets/audio/");
    this.entrada = new VD.InputManager();
    this.recursos = new VD.Recursos(documento);

    this.sinais = VD.SinalDeAlerta.catalogo(VD.sinaisDeAlerta);
    this.fases = VD.fases.map(function (dados) { return new VD.Fase(dados, VD.bancoDeMensagens); });

    this.canvasJogo = documento.getElementById("canvas-jogo");
    this.canvasTutorial = documento.getElementById("canvas-tutorial");
    this.ctxJogo = this.canvasJogo.getContext("2d");
    this.ctxTutorial = this.canvasTutorial.getContext("2d");
    this.cenario = new VD.Cenario(640, 400);
    this.cenarioTutorial = new VD.Cenario(640, 260);

    this.partida = new VD.ControlePartida(this);
    this.tutorial = new VD.ControleTutorial(this);
    this.ajuste = new VD.AjusteDeCanvas(this);
    this.acoes = new VD.AcoesDaTela(this);

    this.estado = null;
    this.estadoAntesDoRanking = VD.EstadoJogo.MENU;
    this.jogador = null;
    this.faseAtual = null;
    this.partidaAtual = null;
    this.ultimoTempo = null;
    this.loop = this.loop.bind(this);
  }

  iniciar() {
    const self = this;
    this.recursos.lerCores();
    this.recursos.carregarImagens(function (nome, img) {
      if (nome === "fase1") self.cenarioTutorial.definirFundo(img);
    });
    this.ui.montarDpad(this.doc.getElementById("dpad-jogo"));
    this.ui.montarDpad(this.doc.getElementById("dpad-tutorial"));
    this.entrada.registrarFonte(new VD.TecladoInput());
    this.entrada.registrarFonte(new VD.ToqueInput(this.doc.getElementById("dpad-jogo")));
    this.entrada.registrarFonte(new VD.ToqueInput(this.doc.getElementById("dpad-tutorial")));
    this.entrada.aoAcionar(this.aoComando.bind(this));
    this.acoes.ligar();
    this.ajuste.observar();

    this.doc.getElementById("aviso-armazenamento").hidden = this.repositorio.disponivel;
    this.doc.addEventListener("visibilitychange", function () { if (self.doc.hidden) self.pausar(); });

    const ativo = this.repositorio.obterPerfilAtivo();
    if (ativo) this.selecionarJogador(ativo, false);
    else this.trocarEstado(VD.EstadoJogo.MENU);
    requestAnimationFrame(this.loop);
  }

  /* ------------------------------------------------------------ estados */
  trocarEstado(novo) {
    const E = VD.EstadoJogo;
    const anterior = this.estado;
    this.estado = novo;
    this.entrada.limpar();
    this.doc.getElementById("pausa").hidden = novo !== E.PAUSADO;

    switch (novo) {
      case E.MENU:
        this.ui.preencherPerfis(this.repositorio.listarJogadores(), this.selecionarJogador.bind(this));
        this.ui.mostrarErroApelido("");
        this.ui.mostrar("tela-perfil", false);
        break;
      case E.SELECAO_PERFIL:
        this.ui.definirApelidoAtivo(this.jogador.apelido);
        this.ui.preencherFases(this.fases, this.comecarFase.bind(this));
        this.ui.mostrar("tela-fases");
        break;
      case E.TUTORIAL:
        this.ui.mostrar("tela-tutorial");
        this.tutorial.iniciar();
        break;
      case E.JOGANDO:
        if (anterior !== E.PAUSADO && anterior !== E.FEEDBACK) {
          this.ui.mostrar("tela-jogo");
          this.ajuste.ajustar();
        }
        this.ultimoTempo = null;
        break;
      case E.PAUSADO:
        this.doc.querySelector("#pausa [data-acao='continuar']").focus();
        break;
      case E.FIM_DE_PARTIDA:
        this.ui.mostrar("tela-fim");
        break;
      case E.RANKING:
        this.resultados.preencherTelaRanking(this.fases, this.rankingDaFase.bind(this));
        this.ui.mostrar("tela-ranking");
        break;
      case E.DESEMPENHO:
        this.resultados.preencherDesempenho(this.jogador, this.repositorio.listarPartidas(this.jogador.id),
                                            this.repositorio.obterDesempenho(this.jogador.id), this.sinais);
        this.ui.mostrar("tela-desempenho");
        break;
    }
  }

  rankingDaFase(numero) {
    return this.repositorio.obterRanking(numero, VD.CONFIG.TAMANHO_RANKING);
  }

  /* ------------------------------------------------------------ perfis */
  criarJogador(apelido) {
    const existentes = this.repositorio.listarJogadores().map(function (j) { return j.apelido; });
    const erro = VD.Jogador.validarApelido(apelido, existentes);
    if (erro) {
      this.ui.mostrarErroApelido(erro);
      return null;
    }
    const jogador = new VD.Jogador({ apelido: apelido.trim() });
    this.repositorio.salvarJogador(jogador);
    this.doc.getElementById("campo-apelido").value = "";
    this.selecionarJogador(jogador, true);
    return jogador;
  }

  selecionarJogador(jogador, tocarSom) {
    this.jogador = jogador;
    this.repositorio.definirPerfilAtivo(jogador.id);
    this.audio.definirMudo(jogador.mudo);
    this.ui.atualizarBotoesSom(jogador.mudo);
    if (tocarSom !== false) this.audio.tocar("clique");
    /* RF-06: o tutorial abre sozinho na primeira vez de cada perfil */
    this.trocarEstado(jogador.tutorialVisto ? VD.EstadoJogo.SELECAO_PERFIL : VD.EstadoJogo.TUTORIAL);
  }

  /* ------------------------------------------------------------ partida */
  comecarFase(fase) { this.partida.comecar(fase); }

  medirMensagem(modelo) { return this.partida.medirMensagem(modelo); }

  sairDaPartida() {
    this.partida.abandonar();
    this.trocarEstado(VD.EstadoJogo.SELECAO_PERFIL);
  }

  pausar() { if (this.estado === VD.EstadoJogo.JOGANDO) this.trocarEstado(VD.EstadoJogo.PAUSADO); }

  continuar() { if (this.estado === VD.EstadoJogo.PAUSADO) this.trocarEstado(VD.EstadoJogo.JOGANDO); }

  aoComando(comando) {
    const E = VD.EstadoJogo;
    if (this.estado === E.FEEDBACK) {
      this.cartao.tentarFechar();
      return;
    }
    if (comando === VD.Comando.PAUSAR) {
      if (this.estado === E.JOGANDO) this.pausar();
      else if (this.estado === E.PAUSADO) this.continuar();
    }
  }

  /* ------------------------------------------------------------ game loop */
  loop(agora) {
    const E = VD.EstadoJogo;
    const dt = this.ultimoTempo === null ? 0 : Math.min(VD.CONFIG.DT_MAXIMO, (agora - this.ultimoTempo) / 1000);
    this.ultimoTempo = agora;

    if (this.estado === E.JOGANDO && this.partidaAtual) {
      const eventos = this.partidaAtual.atualizar(dt, this.entrada.obterDirecao());
      this.ui.atualizarHud(this.partidaAtual);
      this.partida.tratarEventos(eventos);
    }
    if (this.partidaAtual && (this.estado === E.JOGANDO || this.estado === E.PAUSADO || this.estado === E.FEEDBACK)) {
      this.desenharPartida();
    }
    if (this.estado === E.TUTORIAL) this.tutorial.atualizar(dt);
    requestAnimationFrame(this.loop);
  }

  desenharPartida() {
    const ctx = this.ctxJogo, p = this.partidaAtual;
    this.cenario.desenhar(ctx, this.recursos.cores.cenario);
    for (let i = 0; i < p.mensagensAtivas.length; i++) {
      p.mensagensAtivas[i].desenhar(ctx, this.recursos.cores, this.recursos.imagens);
    }
    p.avatar.desenhar(ctx);
  }
};
