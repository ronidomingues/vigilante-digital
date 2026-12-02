/* ==========================================================================
   Repositorio - fachada (Facade) sobre o localStorage.
   --------------------------------------------------------------------------
   Nenhuma outra classe sabe que existe localStorage. Se um dia o projeto
   tiver servidor, muda esta classe e mais nada (mitiga R-06).

   Chaves (Dicionario de Dados 2.2):
     vd_esquema       "1.0"
     vd_jogadores     [Jogador]
     vd_partidas      [Partida]          no maximo 50 por jogador (RN-20)
     vd_desempenho    [DesempenhoPorSinal]
     vd_perfil_ativo  id do jogador

   Degradacao graciosa (RN-24, RF-44, RNF-34): em janela anonima restrita,
   com cota cheia ou com o armazenamento bloqueado, o jogo continua; os
   dados ficam so na memoria ate fechar a aba, e a tela avisa.
   JSON corrompido (RNF-36) vira colecao vazia, sem derrubar o jogo.
   ========================================================================== */
var VD = VD || {};

VD.Repositorio = class Repositorio {
  constructor(armazenamento) {
    this.CHAVE_ESQUEMA = "vd_esquema";
    this.VERSAO = "1.0";
    this.CHAVES = ["vd_esquema", "vd_jogadores", "vd_partidas", "vd_desempenho", "vd_perfil_ativo"];
    this.memoria = {};                     /* reserva quando nao ha armazenamento */
    this.armazenamento = armazenamento === undefined ? this.detectar() : armazenamento;
    this.disponivel = this.estaDisponivel();
    if (this.disponivel && this.ler(this.CHAVE_ESQUEMA, null) === null) {
      this.gravar(this.CHAVE_ESQUEMA, this.VERSAO);
    }
  }

  detectar() {
    try { return window.localStorage; } catch (e) { return null; }
  }

  /* Testa de verdade: em alguns navegadores o objeto existe mas setItem falha. */
  estaDisponivel() {
    if (!this.armazenamento) return false;
    try {
      this.armazenamento.setItem("vd_teste", "1");
      this.armazenamento.removeItem("vd_teste");
      return true;
    } catch (e) {
      return false;
    }
  }

  ler(chave, padrao) {
    let bruto = null;
    if (this.disponivel) {
      try { bruto = this.armazenamento.getItem(chave); } catch (e) { bruto = null; }
    } else if (Object.prototype.hasOwnProperty.call(this.memoria, chave)) {
      bruto = this.memoria[chave];
    }
    if (bruto === null || bruto === undefined) return padrao;
    try { return JSON.parse(bruto); } catch (e) { return padrao; }   /* RNF-36 */
  }

  gravar(chave, valor) {
    const texto = JSON.stringify(valor);
    if (this.disponivel) {
      try { this.armazenamento.setItem(chave, texto); return true; }
      catch (e) { this.disponivel = false; }     /* cota cheia: passa a usar a memoria */
    }
    this.memoria[chave] = texto;
    return false;
  }

  lista(chave) {
    const v = this.ler(chave, []);
    return Array.isArray(v) ? v : [];
  }

  /* ------------------------------------------------------------ jogadores */
  listarJogadores() {
    return this.lista("vd_jogadores")
      .filter(function (d) { return d && typeof d.apelido === "string"; })
      .map(function (d) { return new VD.Jogador(d); });
  }

  salvarJogador(jogador) {
    const todos = this.lista("vd_jogadores").filter(function (d) { return d && d.id !== jogador.id; });
    todos.push(jogador.paraDados());
    this.gravar("vd_jogadores", todos);
  }

  obterJogador(id) {
    return this.listarJogadores().find(function (j) { return j.id === id; }) || null;
  }

  definirPerfilAtivo(id) {
    this.gravar("vd_perfil_ativo", id);
  }

  obterPerfilAtivo() {
    const id = this.ler("vd_perfil_ativo", null);
    return id ? this.obterJogador(id) : null;
  }

  /* ------------------------------------------------------------ partidas */
  salvarPartida(partida) {
    const registro = partida.paraRegistro();
    const todas = this.lista("vd_partidas");
    todas.push(registro);
    this.gravar("vd_partidas", this.aplicarRetencao(todas, registro.idJogador));
    this.acumularDesempenho(partida);
    return registro;
  }

  /* RN-20 / RF-39: guarda as 50 mais recentes DESTE jogador; as dos outros
     jogadores ficam intactas. */
  aplicarRetencao(todas, idJogador) {
    const doJogador = todas.filter(function (p) { return p.idJogador === idJogador; })
      .sort(function (a, b) { return a.dataHora < b.dataHora ? 1 : a.dataHora > b.dataHora ? -1 : 0; });
    const descartar = doJogador.slice(VD.CONFIG.RETENCAO_PARTIDAS).map(function (p) { return p.id; });
    return todas.filter(function (p) { return descartar.indexOf(p.id) < 0; });
  }

  listarPartidas(idJogador) {
    return this.lista("vd_partidas").filter(function (p) { return p.idJogador === idJogador; });
  }

  /* RF-40 / RN-21: top N por fase; maior pontuacao primeiro, e no empate
     quem chegou antes. Partida ABANDONADA nao entra (Tabela de Decisao). */
  obterRanking(numeroFase, limite) {
    const nomes = {};
    this.listarJogadores().forEach(function (j) { nomes[j.id] = j.apelido; });
    return this.lista("vd_partidas")
      .filter(function (p) {
        return p.numeroFase === numeroFase && p.resultado !== VD.ResultadoPartida.ABANDONADA &&
               Object.prototype.hasOwnProperty.call(nomes, p.idJogador);
      })
      .sort(function (a, b) {
        if (b.pontos !== a.pontos) return b.pontos - a.pontos;
        return a.dataHora < b.dataHora ? -1 : a.dataHora > b.dataHora ? 1 : 0;
      })
      .slice(0, limite || VD.CONFIG.TAMANHO_RANKING)
      .map(function (p) { return { id: p.id, apelido: nomes[p.idJogador], pontos: p.pontos, dataHora: p.dataHora }; });
  }

  /* ------------------------------------------------------------ desempenho */
  obterDesempenho(idJogador) {
    return this.lista("vd_desempenho")
      .filter(function (d) { return d.idJogador === idJogador; })
      .map(function (d) { return new VD.DesempenhoPorSinal(d); });
  }

  /* RN-22: soma os acertos e erros da partida ao acumulado do jogador.
     Vale tambem para partida abandonada: o aprendizado aconteceu. */
  acumularDesempenho(partida) {
    const id = partida.jogador.id;
    /* indice pela chave composta (idJogador, codigoSinal): um registro por par */
    const porChave = {};
    const todos = this.lista("vd_desempenho").map(function (d) {
      const obj = new VD.DesempenhoPorSinal(d);
      porChave[obj.idJogador + "|" + obj.codigoSinal] = obj;
      return obj;
    });
    function registro(codigo) {
      const chave = id + "|" + codigo;
      if (!porChave[chave]) {
        porChave[chave] = new VD.DesempenhoPorSinal({ idJogador: id, codigoSinal: codigo });
        todos.push(porChave[chave]);
      }
      return porChave[chave];
    }
    Object.keys(partida.acertosPorSinal).forEach(function (c) {
      registro(c).incrementarAcerto(partida.acertosPorSinal[c]);
    });
    Object.keys(partida.errosPorSinal).forEach(function (c) {
      registro(c).incrementarErro(partida.errosPorSinal[c]);
    });
    this.gravar("vd_desempenho", todos.map(function (d) { return d.paraDados(); }));
  }

  /* ------------------------------------------------------------ eliminacao */
  /* RF-46 / RN-23: apaga TUDO o que o jogo gravou neste navegador. */
  apagarTudo() {
    const self = this;
    this.CHAVES.forEach(function (chave) {
      if (self.disponivel) {
        try { self.armazenamento.removeItem(chave); } catch (e) { /* nada a fazer */ }
      }
      delete self.memoria[chave];
    });
    if (this.disponivel) this.gravar(this.CHAVE_ESQUEMA, this.VERSAO);
  }
};
