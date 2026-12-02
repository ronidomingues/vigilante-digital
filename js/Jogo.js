/* ==========================================================================
   Jogo - maquina de estados e game loop.
   --------------------------------------------------------------------------
   Game loop (Objetivo Especifico 6): a cada quadro do monitor,
   requestAnimationFrame chama loop(), que faz
       1. ler a entrada   -> InputManager.obterDirecao()
       2. atualizar       -> Partida.atualizar(dt, direcao)
       3. desenhar        -> cenario, mensagens, avatar
   dt e o tempo real desde o quadro anterior: o jogo anda na mesma
   velocidade em monitor de 30 Hz ou de 144 Hz (RF-15).

   Maquina de estados (doc. 35 - Maquina de Estados): cada estado mostra
   uma tela e aceita certos comandos; trocarEstado() e o unico lugar que
   muda de tela, para nao haver dois caminhos para o mesmo lugar.
   ========================================================================== */
var VD = VD || {};

VD.Jogo = class Jogo {
  constructor(documento) {
    this.doc = documento;
    this.ui = new VD.Interface(documento);
    this.cartao = new VD.CartaoEducativo(documento);
    this.repositorio = new VD.Repositorio();
    this.audio = new VD.GerenciadorAudio("assets/audio/");
    this.entrada = new VD.InputManager();

    this.sinais = VD.SinalDeAlerta.catalogo(VD.sinaisDeAlerta);
    this.fases = VD.fases.map(function (dados) { return new VD.Fase(dados, VD.bancoDeMensagens); });

    this.canvasJogo = documento.getElementById("canvas-jogo");
    this.canvasTutorial = documento.getElementById("canvas-tutorial");
    this.ctxJogo = this.canvasJogo.getContext("2d");
    this.ctxTutorial = this.canvasTutorial.getContext("2d");
    this.cenario = new VD.Cenario(640, 400);
    this.cenarioTutorial = new VD.Cenario(640, 260);

    this.estado = null;
    this.estadoAntesDoRanking = VD.EstadoJogo.MENU;
    this.jogador = null;
    this.faseAtual = null;
    this.partidaAtual = null;
    this.avatarTutorial = null;
    this.passoTutorial = 0;
    this.ultimoTempo = null;
    this.imagens = {};
    this.cores = {};
    this.loop = this.loop.bind(this);
  }

  /* ------------------------------------------------------------ partida */
  iniciar() {
    this.lerCores();
    this.carregarImagens();
    this.ui.montarDpad(this.doc.getElementById("dpad-jogo"));
    this.ui.montarDpad(this.doc.getElementById("dpad-tutorial"));
    this.entrada.registrarFonte(new VD.TecladoInput());
    this.entrada.registrarFonte(new VD.ToqueInput(this.doc.getElementById("dpad-jogo")));
    this.entrada.registrarFonte(new VD.ToqueInput(this.doc.getElementById("dpad-tutorial")));
    this.entrada.aoAcionar(this.aoComando.bind(this));
    this.ligarBotoes();
    this.observarTamanho();

    this.doc.getElementById("aviso-armazenamento").hidden = this.repositorio.disponivel;
    this.doc.addEventListener("visibilitychange", this.aoMudarVisibilidade.bind(this));

    const ativo = this.repositorio.obterPerfilAtivo();
    if (ativo) this.selecionarJogador(ativo, false);
    else this.trocarEstado(VD.EstadoJogo.MENU);
    requestAnimationFrame(this.loop);
  }

  /* Cores lidas de css/tokens.css: o canvas usa a MESMA fonte de verdade
     que o CSS, sem redigitar nenhum valor (regra do projeto). */
  lerCores() {
    const css = getComputedStyle(this.doc.documentElement);
    const ler = function (nome, reserva) { return (css.getPropertyValue(nome) || reserva).trim(); };
    this.cores = {
      texto: ler("--texto", "#1A1A1A"),
      textoSuave: ler("--texto-suave", "#3D3D3D"),
      legitima: ler("--legitima", "#1B5E20"),
      golpe: ler("--golpe", "#8B1A1A"),
      cenario: ler("--cenario", "#E8E2D4"),
      destaque: ler("--destaque", "#0D47A1")
    };
  }

  carregarImagens() {
    const self = this;
    const arquivos = {
      avatar: "assets/sprites/avatar.png",
      mensagemLegitima: "assets/sprites/mensagem-legitima.png",
      mensagemGolpe: "assets/sprites/mensagem-golpe.png",
      fase1: "assets/sprites/cenario-fase1.png",
      fase2: "assets/sprites/cenario-fase2.png",
      fase3: "assets/sprites/cenario-fase3.png"
    };
    Object.keys(arquivos).forEach(function (nome) {
      const img = new Image();
      img.onload = function () {
        self.imagens[nome] = img;
        if (nome === "fase1") self.cenarioTutorial.definirFundo(img);
      };
      img.src = arquivos[nome];
    });
  }

  novoAvatar() {
    const sprite = new VD.Sprite(null, VD.CONFIG.TAMANHO_QUADRO, VD.CONFIG.TAMANHO_QUADRO, 8);
    const self = this;
    /* a imagem pode terminar de carregar depois: o sprite a busca quando existir */
    Object.defineProperty(sprite, "imagem", { get: function () { return self.imagens.avatar || null; } });
    return new VD.Avatar(sprite, VD.CONFIG.ESCALA_SPRITE);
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
        this.avatarTutorial = this.novoAvatar();
        this.mostrarPassoTutorial(0);           /* revela a area de treino... */
        this.ajustarCanvas();                   /* ...para ela poder ser medida */
        this.avatarTutorial.centralizar(this.cenarioTutorial.obterLimites());
        break;
      case E.JOGANDO:
        if (anterior !== E.PAUSADO && anterior !== E.FEEDBACK) {
          this.ui.mostrar("tela-jogo");
          this.ajustarCanvas();
        }
        this.ultimoTempo = null;
        break;
      case E.PAUSADO:
        this.doc.querySelector("#pausa [data-acao='continuar']").focus();
        break;
      case E.FEEDBACK:
        break;
      case E.FIM_DE_PARTIDA:
        this.ui.mostrar("tela-fim");
        break;
      case E.RANKING:
        this.ui.preencherTelaRanking(this.fases, this.rankingDaFase.bind(this));
        this.ui.mostrar("tela-ranking");
        break;
      case E.DESEMPENHO:
        this.ui.preencherDesempenho(this.jogador, this.repositorio.listarPartidas(this.jogador.id),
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

  /* ------------------------------------------------------------ tutorial */
  mostrarPassoTutorial(passo) {
    this.passoTutorial = passo;
    const codigos = Object.keys(this.sinais);
    const sinal = passo === 0 ? null : this.sinais[codigos[passo - 1]];
    const andou = this.avatarTutorial && this.avatarTutorial.distanciaPercorrida > 120;
    this.ui.mostrarPassoTutorial(passo, codigos.length + 1, sinal, passo > 0 || andou);
  }

  avancarTutorial() {
    const total = Object.keys(this.sinais).length + 1;
    if (this.passoTutorial < total - 1) {
      this.audio.tocar("clique");
      this.mostrarPassoTutorial(this.passoTutorial + 1);
    } else {
      this.concluirTutorial();
    }
  }

  concluirTutorial() {
    this.jogador.marcarTutorialVisto();
    this.repositorio.salvarJogador(this.jogador);
    this.trocarEstado(VD.EstadoJogo.SELECAO_PERFIL);
  }

  /* ------------------------------------------------------------ partida */
  comecarFase(fase) {
    this.audio.tocar("clique");
    this.faseAtual = fase;
    this.trocarEstado(VD.EstadoJogo.JOGANDO);      /* mostra a tela e mede o canvas */
    this.cenario.definirFundo(this.imagens["fase" + fase.numero] || null);
    const avatar = this.novoAvatar();
    avatar.centralizar(this.cenario.obterLimites());
    const self = this;
    this.partidaAtual = new VD.Partida({
      jogador: this.jogador,
      fase: fase,
      avatar: avatar,
      cenario: this.cenario,
      sinais: this.sinais,
      maxMensagens: this.cenario.largura < VD.Jogo.LARGURA_ESTREITA ? VD.CONFIG.MAX_MENSAGENS_TELA_PEQUENA : VD.CONFIG.MAX_MENSAGENS_ATIVAS,
      margemAvatar: this.cenario.largura < VD.Jogo.LARGURA_ESTREITA ? 16 : 48,
      medir: function (modelo) { return self.medirMensagem(modelo); }
    });
    this.partidaAtual.iniciar();
    this.doc.getElementById("nome-fase").textContent = "Fase " + fase.numero + ": " + fase.nome;
    this.ui.atualizarHud(this.partidaAtual);
    this.ui.anunciar("Começou a fase " + fase.numero + ". Você tem " + fase.duracaoSegundos + " segundos.");
  }

  /* A largura do cartao acompanha a tela: legivel no celular de 320 px e
     sem ocupar a area toda no monitor grande. Fonte nunca abaixo de 18 px. */
  medirMensagem(modelo) {
    const w = this.cenario.largura;
    const largura = w < VD.Jogo.LARGURA_ESTREITA
      ? Math.round(w - 24)                                     /* celular: cartao na largura toda */
      : Math.round(Math.min(320, Math.max(190, w * 0.42)));
    return VD.Mensagem.medir(this.ctxJogo, modelo, largura, 18);
  }

  tratarEventos(eventos) {
    for (let i = 0; i < eventos.length; i++) {
      const ev = eventos[i];
      if (ev.tipo === "ACERTO") {
        this.audio.tocar("acerto");
        this.ui.anunciar("Mensagem boa: mais " + VD.CONFIG.PONTOS_POR_ACERTO + " pontos.");
      } else if (ev.tipo === "ERRO") {
        this.abrirCartao(ev.mensagem);
        return;
      } else if (ev.tipo === "FIM") {
        this.terminarPartida();
        return;
      }
    }
  }

  abrirCartao(mensagem) {
    const partida = this.partidaAtual;
    this.audio.tocar("erro");
    this.trocarEstado(VD.EstadoJogo.FEEDBACK);
    this.ui.atualizarHud(partida);
    const self = this;
    this.cartao.exibir(mensagem, partida.vidas, function () {
      if (partida.verificarDerrota()) self.terminarPartida();
      else {
        self.trocarEstado(VD.EstadoJogo.JOGANDO);
        self.canvasJogo.focus({ preventScroll: true });
      }
    });
  }

  terminarPartida() {
    const partida = this.partidaAtual;
    const registro = this.repositorio.salvarPartida(partida);
    this.audio.tocar(partida.resultado === VD.ResultadoPartida.VITORIA ? "vitoria" : "derrota");
    this.ui.preencherFim(partida, this.repositorio.obterDesempenho(this.jogador.id), this.sinais,
                         this.rankingDaFase(partida.fase.numero), registro);
    this.trocarEstado(VD.EstadoJogo.FIM_DE_PARTIDA);
  }

  pausar() {
    if (this.estado === VD.EstadoJogo.JOGANDO) this.trocarEstado(VD.EstadoJogo.PAUSADO);
  }

  continuar() {
    if (this.estado === VD.EstadoJogo.PAUSADO) this.trocarEstado(VD.EstadoJogo.JOGANDO);
  }

  /* Partida abandonada: entra no historico e no desempenho, nunca no
     ranking (Tabela de Decisao - nao premiar desistencia). */
  sairDaPartida() {
    this.partidaAtual.finalizar(VD.ResultadoPartida.ABANDONADA);
    this.repositorio.salvarPartida(this.partidaAtual);
    this.partidaAtual = null;
    this.trocarEstado(VD.EstadoJogo.SELECAO_PERFIL);
  }

  aoMudarVisibilidade() {
    if (this.doc.hidden) this.pausar();
  }

  /* ------------------------------------------------------------ comandos */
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

  ligarBotoes() {
    const self = this;
    const E = VD.EstadoJogo;
    this.doc.getElementById("form-apelido").addEventListener("submit", function (e) {
      e.preventDefault();
      self.criarJogador(self.doc.getElementById("campo-apelido").value);
    });

    const acoes = {
      "ranking": function () {
        self.estadoAntesDoRanking = self.estado;
        self.trocarEstado(E.RANKING);
      },
      "desempenho": function () { self.trocarEstado(E.DESEMPENHO); },
      "voltar": function () {
        self.trocarEstado(self.estado === E.RANKING ? self.estadoAntesDoRanking : E.SELECAO_PERFIL);
      },
      "tutorial": function () { self.trocarEstado(E.TUTORIAL); },
      "pular-tutorial": function () { self.concluirTutorial(); },
      "proximo-passo": function () { self.avancarTutorial(); },
      "trocar": function () { self.jogador = null; self.trocarEstado(E.MENU); },
      "som": function () {
        const mudo = self.audio.alternarMudo();
        self.ui.atualizarBotoesSom(mudo);
        if (self.jogador) {
          self.jogador.mudo = mudo;
          self.repositorio.salvarJogador(self.jogador);
        }
      },
      "pausar": function () { self.pausar(); },
      "continuar": function () { self.continuar(); },
      "sair-partida": function () { self.sairDaPartida(); },
      "jogar-de-novo": function () { self.comecarFase(self.faseAtual); },
      "escolher-fase": function () { self.trocarEstado(E.SELECAO_PERFIL); },
      "apagar": function () {
        self.doc.getElementById("confirmar-apagar").hidden = false;
        self.doc.querySelector("[data-acao='cancelar-apagar']").focus();
      },
      "cancelar-apagar": function () {
        self.doc.getElementById("confirmar-apagar").hidden = true;
        self.doc.querySelector("#tela-perfil [data-acao='apagar']").focus();
      },
      "confirmar-apagar": function () {
        self.repositorio.apagarTudo();
        self.jogador = null;
        self.doc.getElementById("confirmar-apagar").hidden = true;
        self.trocarEstado(E.MENU);
        self.ui.mostrarErroApelido("");
        self.doc.getElementById("campo-apelido").focus();
      }
    };

    this.doc.addEventListener("click", function (e) {
      const alvo = e.target.closest ? e.target.closest("[data-acao]") : null;
      if (!alvo || !acoes[alvo.dataset.acao]) return;
      acoes[alvo.dataset.acao]();
    });
  }

  /* ------------------------------------------------------------ canvas */
  observarTamanho() {
    const self = this;
    if (typeof ResizeObserver === "function") {
      const obs = new ResizeObserver(function () { self.ajustarCanvas(); });
      obs.observe(this.canvasJogo.parentElement);
      obs.observe(this.canvasTutorial.parentElement);
    }
    window.addEventListener("resize", function () { self.ajustarCanvas(); });
  }

  /* O canvas tem a resolucao real da tela (x devicePixelRatio): o texto das
     mensagens fica nitido e com 18 px de verdade, inclusive no celular. */
  ajustarCanvas() {
    const dpr = window.devicePixelRatio || 1;
    const pares = [[this.canvasJogo, this.ctxJogo, this.cenario], [this.canvasTutorial, this.ctxTutorial, this.cenarioTutorial]];
    pares.forEach(function (p) {
      const canvas = p[0], ctx = p[1], cenario = p[2];
      const caixa = canvas.parentElement.getBoundingClientRect();
      if (caixa.width === 0 || caixa.height === 0) return;      /* tela escondida */
      const w = Math.floor(caixa.width - 4), h = Math.floor(caixa.height - 4);
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      canvas.style.width = w + "px";
      canvas.style.height = h + "px";
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.imageSmoothingEnabled = false;                         /* pixel art nitida (DEC-14) */
      cenario.redimensionar(w, h);
      cenario.padrao = null;
    });
    if (this.partidaAtual) this.partidaAtual.avatar.limitarAoCenario(this.cenario.obterLimites());
    if (this.avatarTutorial) this.avatarTutorial.limitarAoCenario(this.cenarioTutorial.obterLimites());
  }

  /* ------------------------------------------------------------ game loop */
  loop(agora) {
    const E = VD.EstadoJogo;
    const dt = this.ultimoTempo === null ? 0 : Math.min(VD.CONFIG.DT_MAXIMO, (agora - this.ultimoTempo) / 1000);
    this.ultimoTempo = agora;

    if (this.estado === E.JOGANDO && this.partidaAtual) {
      const eventos = this.partidaAtual.atualizar(dt, this.entrada.obterDirecao());
      this.ui.atualizarHud(this.partidaAtual);
      this.tratarEventos(eventos);
    }
    if (this.partidaAtual && (this.estado === E.JOGANDO || this.estado === E.PAUSADO || this.estado === E.FEEDBACK)) {
      this.desenharPartida();
    }
    if (this.estado === E.TUTORIAL && this.passoTutorial === 0 && this.avatarTutorial) {
      const antes = this.avatarTutorial.distanciaPercorrida;
      this.avatarTutorial.mover(this.entrada.obterDirecao(), dt, this.cenarioTutorial.obterLimites());
      if (antes <= 120 && this.avatarTutorial.distanciaPercorrida > 120) {
        this.ui.liberarProximo(true);
        this.audio.tocar("acerto");
      }
      this.cenarioTutorial.desenhar(this.ctxTutorial, this.cores.cenario);
      this.avatarTutorial.desenhar(this.ctxTutorial);
    }
    requestAnimationFrame(this.loop);
  }

  desenharPartida() {
    const ctx = this.ctxJogo, p = this.partidaAtual;
    this.cenario.desenhar(ctx, this.cores.cenario);
    for (let i = 0; i < p.mensagensAtivas.length; i++) {
      p.mensagensAtivas[i].desenhar(ctx, this.cores, this.imagens);
    }
    p.avatar.desenhar(ctx);
  }
};

/* Abaixo desta largura da area de jogo (px) o layout das mensagens muda
   para o de celular: cartao na largura toda, menos mensagens, menos folga. */
VD.Jogo.LARGURA_ESTREITA = 560;
