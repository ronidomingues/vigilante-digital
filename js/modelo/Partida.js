/* ==========================================================================
   Partida - as regras de uma rodada de ~90 segundos.
   --------------------------------------------------------------------------
   Nao toca em DOM, canvas, som nem armazenamento: recebe o tempo que passou
   e a direcao, e devolve EVENTOS (acerto, erro, fim). Quem reage a eles
   (toca som, abre o cartao, grava o historico) e o Jogo. Essa separacao e
   o que permite testar as regras de negocio fora do navegador.

   Regras aplicadas aqui:
     RN-09  legitima coletada  -> +10 pontos          (RF-21)
     RN-10  golpe tocado       -> -1 vida, sem perder pontos (RF-22)
     RN-11  3 vidas iniciais                          (RF-34)
     RN-13  tempo esgotado com vida >= 1 -> VITORIA   (RF-35)
     RN-14  vidas = 0                    -> DERROTA   (RF-35)
     RN-08  mensagens nao se sobrepoem                (RF-17)
     RF-23  a mensagem sai da tela na colisao: nao ha como contar duas vezes
     RF-24  mensagem nao coletada some depois do tempo de vida
   ========================================================================== */
var VD = VD || {};

VD.Partida = class Partida {
  /* opcoes: { jogador, fase, avatar, cenario, sinais, medir, maxMensagens, margemAvatar, aleatorio } */
  constructor(opcoes) {
    this.id = "p-" + Date.now().toString(36) + "-" + Math.random().toString(36).slice(2, 7);
    this.jogador = opcoes.jogador;
    this.fase = opcoes.fase;
    this.avatar = opcoes.avatar;
    this.cenario = opcoes.cenario;
    this.sinais = opcoes.sinais;
    this.medir = opcoes.medir;                    /* modelo -> layout (precisa do canvas) */
    this.maxMensagens = opcoes.maxMensagens || VD.CONFIG.MAX_MENSAGENS_ATIVAS;
    this.margemAvatar = opcoes.margemAvatar === undefined ? 48 : opcoes.margemAvatar;
    this.aleatorio = opcoes.aleatorio || Math.random;
    this.mensagensAtivas = [];
    this.pontos = 0;
    this.vidas = VD.CONFIG.VIDAS_INICIAIS;
    this.acertos = 0;                             /* legitimas coletadas */
    this.erros = 0;                               /* golpes tocados */
    this.tempoRestante = this.fase.duracaoSegundos;
    this.acertosPorSinal = {};                    /* golpes evitados, por sinal */
    this.errosPorSinal = {};
    this.resultado = null;
    this.relogioGeracao = 0;
    this.iniciadaEm = null;
  }

  iniciar() {
    this.iniciadaEm = new Date();
    this.relogioGeracao = this.fase.intervaloGeracao * 0.5;  /* primeira mensagem logo */
  }

  terminou() {
    return this.resultado !== null;
  }

  obterResultado() {
    return this.resultado;
  }

  /* Um passo da simulacao. Devolve a lista de eventos do passo. */
  atualizar(dt, direcao) {
    const eventos = [];
    if (this.terminou()) return eventos;

    this.avatar.mover(direcao, dt, this.cenario.obterLimites());

    /* tempo da fase */
    this.tempoRestante = Math.max(0, this.tempoRestante - dt);

    /* envelhece e expira; golpe que sumiu sem ser tocado = golpe evitado */
    for (let i = this.mensagensAtivas.length - 1; i >= 0; i--) {
      const m = this.mensagensAtivas[i];
      m.envelhecer(dt);
      if (m.expirou()) {
        this.mensagensAtivas.splice(i, 1);
        if (m.ehGolpe()) this.somar(this.acertosPorSinal, m.sinal.codigo);
      }
    }

    /* geracao no ritmo da fase */
    this.relogioGeracao += dt;
    if (this.relogioGeracao >= this.fase.intervaloGeracao) {
      this.relogioGeracao = 0;
      this.gerarMensagem();
    }

    this.verificarColisoes(eventos);

    /* RN-13 / TD-01: se um golpe foi tocado neste mesmo passo, o cartao vem
       primeiro; a vitoria sai no passo seguinte, depois que ele fechar. */
    const abriuCartao = eventos.some(function (e) { return e.tipo === "ERRO"; });
    if (!abriuCartao && this.vidas > 0 && this.tempoRestante <= 0) {
      this.finalizar(VD.ResultadoPartida.VITORIA);
      eventos.push({ tipo: "FIM" });
    }
    return eventos;
  }

  gerarMensagem() {
    if (this.mensagensAtivas.length >= this.maxMensagens) return null;
    const ids = this.mensagensAtivas.map(function (m) { return m.id; });
    const modelo = this.fase.sortearMensagem(ids, this.aleatorio);
    if (!modelo) return null;
    const layout = this.medir(modelo);
    const ocupados = this.mensagensAtivas.map(function (m) { return m.obterRetangulo(); });
    ocupados.push(this.avatar.obterRetangulo().expandir(this.margemAvatar));   /* nao nasce em cima do avatar */
    const posicao = this.cenario.posicaoLivre(layout.largura, layout.altura, ocupados, this.aleatorio);
    if (!posicao) return null;                                   /* sem espaco: tenta no proximo ciclo */
    const sinal = modelo.codigo_sinal ? this.sinais[modelo.codigo_sinal] : null;
    const mensagem = new VD.Mensagem(modelo, sinal, posicao, layout, VD.CONFIG.TEMPO_DE_VIDA_MENSAGEM);
    this.mensagensAtivas.push(mensagem);
    return mensagem;
  }

  verificarColisoes(eventos) {
    const ret = this.avatar.obterRetangulo();
    for (let i = this.mensagensAtivas.length - 1; i >= 0; i--) {
      const m = this.mensagensAtivas[i];
      if (!VD.DetectorColisao.aabb(ret, m.obterRetangulo())) continue;
      this.mensagensAtivas.splice(i, 1);             /* RF-23: sai antes de contar */
      if (m.ehGolpe()) {
        this.registrarErro(m);
        eventos.push({ tipo: "ERRO", mensagem: m });
        return;                                      /* um golpe por vez: o cartao pausa o jogo */
      }
      this.registrarAcerto(m);
      eventos.push({ tipo: "ACERTO", mensagem: m });
    }
  }

  registrarAcerto(mensagem) {
    this.pontos += VD.CONFIG.PONTOS_POR_ACERTO;
    this.acertos += 1;
  }

  registrarErro(mensagem) {
    this.vidas = Math.max(0, this.vidas - 1);
    this.erros += 1;
    this.somar(this.errosPorSinal, mensagem.sinal.codigo);
  }

  /* Chamado pelo Jogo depois que o cartao educativo fecha: a derrota so
     acontece depois que a pessoa leu a explicacao do ultimo golpe. */
  verificarDerrota() {
    if (!this.terminou() && this.vidas <= 0) {
      this.finalizar(VD.ResultadoPartida.DERROTA);
      return true;
    }
    return false;
  }

  finalizar(resultado) {
    if (this.terminou()) return;
    this.resultado = resultado;
    this.terminadaEm = new Date();
  }

  somar(mapa, codigo) {
    mapa[codigo] = (mapa[codigo] || 0) + 1;
  }

  duracaoJogada() {
    const s = Math.round(this.fase.duracaoSegundos - this.tempoRestante);
    return Math.min(300, Math.max(1, s));            /* ck_partida_duracao: 1..300 */
  }

  /* Formato da chave vd_partidas (Dicionario de Dados 2.4). */
  paraRegistro() {
    return {
      id: this.id,
      idJogador: this.jogador.id,
      numeroFase: this.fase.numero,
      dataHora: (this.terminadaEm || new Date()).toISOString(),
      pontos: this.pontos,
      acertos: this.acertos,
      erros: Math.min(3, this.erros),                /* ck_partida_erros */
      duracaoSegundos: this.duracaoJogada(),
      resultado: this.resultado
    };
  }
};
