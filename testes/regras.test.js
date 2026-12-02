/* ==========================================================================
   Testes das regras de negocio do Vigilante Digital.
   --------------------------------------------------------------------------
   Roda sem navegador e sem dependencia:  node --test testes/
   Carrega os MESMOS arquivos que o index.html carrega, num contexto `vm`
   com um `window` minimo. Cada teste cita o requisito ou a regra que prova.
   ========================================================================== */
"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

const RAIZ = path.join(__dirname, "..");
const ARQUIVOS = [
  "js/dominio/sinaisDeAlerta.js", "js/dominio/fases.js", "js/dominio/bancoDeMensagens.js",
  "js/nucleo/constantes.js", "js/nucleo/Vetor2D.js", "js/nucleo/Retangulo.js",
  "js/nucleo/DetectorColisao.js", "js/modelo/Jogador.js", "js/modelo/SinalDeAlerta.js",
  "js/modelo/Mensagem.js", "js/modelo/Fase.js", "js/modelo/DesempenhoPorSinal.js",
  "js/modelo/Partida.js", "js/grafico/Sprite.js", "js/grafico/Avatar.js",
  "js/grafico/Cenario.js", "js/entrada/InputManager.js", "js/servicos/Repositorio.js",
  "js/servicos/GerenciadorAudio.js"
];

/* localStorage falso, com opcao de falhar como em janela anonima restrita */
function armazenamentoFalso(falhar) {
  const dados = {};
  return {
    dados: dados,
    getItem: function (k) { return Object.prototype.hasOwnProperty.call(dados, k) ? dados[k] : null; },
    setItem: function (k, v) { if (falhar) throw new Error("QuotaExceededError"); dados[k] = String(v); },
    removeItem: function (k) { delete dados[k]; }
  };
}

function carregar() {
  const contexto = { window: {}, console: console, Math: Math, Date: Date, JSON: JSON };
  contexto.window = contexto;
  vm.createContext(contexto);
  ARQUIVOS.forEach(function (arq) {
    vm.runInContext(fs.readFileSync(path.join(RAIZ, arq), "utf8"), contexto, { filename: arq });
  });
  return contexto.VD;
}

/* gerador previsivel: os testes nao podem depender da sorte */
function sequencia(valores) {
  let i = 0;
  return function () { const v = valores[i % valores.length]; i++; return v; };
}

function montarPartida(VD, opcoes) {
  opcoes = opcoes || {};
  const fase = new VD.Fase(VD.fases[0], VD.bancoDeMensagens);
  const cenario = new VD.Cenario(800, 500);
  const avatar = new VD.Avatar(null, 2);
  avatar.centralizar(cenario.obterLimites());
  return new VD.Partida({
    jogador: new VD.Jogador({ id: "j1", apelido: "Marlene" }),
    fase: fase, avatar: avatar, cenario: cenario,
    sinais: VD.SinalDeAlerta.catalogo(VD.sinaisDeAlerta),
    aleatorio: opcoes.aleatorio || sequencia([0.1, 0.3, 0.7, 0.9, 0.5]),
    medir: function () { return { largura: 200, altura: 90 }; }
  });
}

/* coloca uma mensagem exatamente em cima do avatar */
function mensagemNoAvatar(VD, partida, tipo) {
  const modelo = VD.bancoDeMensagens.find(function (m) { return m.tipo === tipo && m.numero_fase === 1; });
  const sinais = VD.SinalDeAlerta.catalogo(VD.sinaisDeAlerta);
  const r = partida.avatar.obterRetangulo();
  const m = new VD.Mensagem(modelo, modelo.codigo_sinal ? sinais[modelo.codigo_sinal] : null,
                            new VD.Vetor2D(r.x, r.y), { largura: 40, altura: 40 }, 8);
  partida.mensagensAtivas.push(m);
  return m;
}

const PARADO = function (VD) { return new VD.Vetor2D(0, 0); };

/* ------------------------------------------------------------ nucleo */
test("RF-20: AABB detecta sobreposicao e ignora quem so encosta na borda", function () {
  const VD = carregar();
  const a = new VD.Retangulo(0, 0, 10, 10);
  assert.equal(VD.DetectorColisao.aabb(a, new VD.Retangulo(5, 5, 10, 10)), true);
  assert.equal(VD.DetectorColisao.aabb(a, new VD.Retangulo(10, 0, 10, 10)), false);
  assert.equal(VD.DetectorColisao.aabb(a, new VD.Retangulo(0, 20, 10, 10)), false);
});

test("RF-16: diagonal normalizada anda o mesmo que a reta", function () {
  const VD = carregar();
  const limites = new VD.Retangulo(0, 0, 10000, 10000);
  const reto = new VD.Avatar(null, 2), diagonal = new VD.Avatar(null, 2);
  reto.posicao = new VD.Vetor2D(5000, 5000);
  diagonal.posicao = new VD.Vetor2D(5000, 5000);
  reto.mover(new VD.Vetor2D(1, 0), 1, limites);
  diagonal.mover(new VD.Vetor2D(1, 1), 1, limites);
  assert.ok(Math.abs(reto.distanciaPercorrida - diagonal.distanciaPercorrida) < 1e-9);
});

test("RF-15: mesma distancia em 30 FPS e em 60 FPS", function () {
  const VD = carregar();
  const limites = new VD.Retangulo(0, 0, 10000, 10000);
  const a30 = new VD.Avatar(null, 2), a60 = new VD.Avatar(null, 2);
  for (let i = 0; i < 30; i++) a30.mover(new VD.Vetor2D(1, 0), 1 / 30, limites);
  for (let i = 0; i < 60; i++) a60.mover(new VD.Vetor2D(1, 0), 1 / 60, limites);
  assert.ok(Math.abs(a30.posicao.x - a60.posicao.x) < 1e-6);
});

test("RF-14: o avatar nao sai pelas quatro bordas", function () {
  const VD = carregar();
  const limites = new VD.Retangulo(0, 0, 300, 200);
  const av = new VD.Avatar(null, 2);
  [[-1, 0], [1, 0], [0, -1], [0, 1]].forEach(function (d) {
    av.mover(new VD.Vetor2D(d[0], d[1]), 10, limites);
    assert.ok(av.posicao.x >= 0 && av.posicao.x + av.largura <= 300);
    assert.ok(av.posicao.y >= 0 && av.posicao.y + av.altura <= 200);
  });
});

/* ------------------------------------------------------------ jogador */
test("RF-05 / RN-01 / RN-02: apelido vazio, curto, longo ou repetido e recusado", function () {
  const VD = carregar();
  assert.ok(VD.Jogador.validarApelido("   ", []));
  assert.ok(VD.Jogador.validarApelido("A", []));
  assert.ok(VD.Jogador.validarApelido("x".repeat(21), []));
  assert.ok(VD.Jogador.validarApelido("Marlene", ["Marlene"]));
  assert.equal(VD.Jogador.validarApelido("  Antonio ", ["Marlene"]), null);
  assert.equal(VD.Jogador.validarApelido("Ab", []), null, "2 letras e o limite inferior aceito");
  assert.equal(VD.Jogador.validarApelido("x".repeat(20), []), null, "20 letras e o limite superior aceito");
});

test("RN-01 / RN-02 / TD-02: as mensagens sao as do catalogo de regras", function () {
  const VD = carregar();
  assert.equal(VD.Jogador.validarApelido("A", []), "O apelido precisa ter entre 2 e 20 letras");
  assert.equal(VD.Jogador.validarApelido("", []), "O apelido precisa ter entre 2 e 20 letras");
  assert.equal(VD.Jogador.validarApelido("Marlene", ["Marlene"]), "Este apelido já está sendo usado. Escolha outro.");
  assert.equal(VD.Jogador.validarApelido("marlene", ["Marlene"]), null, "UNIQUE(apelido) diferencia maiusculas");
});

/* ------------------------------------------------------------ partida */
test("RF-34 / RN-11: a partida comeca com 3 vidas e 0 pontos", function () {
  const VD = carregar();
  const p = montarPartida(VD);
  assert.equal(p.vidas, 3);
  assert.equal(p.pontos, 0);
});

test("RF-21 / RN-09: legitima soma 10 pontos e sai da tela", function () {
  const VD = carregar();
  const p = montarPartida(VD);
  mensagemNoAvatar(VD, p, "LEGITIMA");
  const eventos = p.atualizar(0.001, PARADO(VD));
  assert.equal(p.pontos, 10);
  assert.equal(p.acertos, 1);
  assert.equal(eventos[0].tipo, "ACERTO");
  assert.equal(p.mensagensAtivas.length, 0);
});

test("RF-22 / RN-10: golpe tira 1 vida, nao tira pontos e registra o sinal", function () {
  const VD = carregar();
  const p = montarPartida(VD);
  p.pontos = 30;
  const m = mensagemNoAvatar(VD, p, "GOLPE");
  const eventos = p.atualizar(0.001, PARADO(VD));
  assert.equal(p.vidas, 2);
  assert.equal(p.pontos, 30);
  assert.equal(eventos[0].tipo, "ERRO");
  assert.equal(p.errosPorSinal[m.sinal.codigo], 1);
});

test("RF-23: a mesma colisao nao conta duas vezes", function () {
  const VD = carregar();
  const p = montarPartida(VD);
  mensagemNoAvatar(VD, p, "LEGITIMA");
  p.atualizar(0.001, PARADO(VD));
  p.atualizar(0.001, PARADO(VD));
  p.atualizar(0.001, PARADO(VD));
  assert.equal(p.pontos, 10);
});

test("RF-35 / RN-14: tres golpes levam a DERROTA depois do ultimo cartao", function () {
  const VD = carregar();
  const p = montarPartida(VD);
  for (let i = 0; i < 3; i++) {
    mensagemNoAvatar(VD, p, "GOLPE");
    p.atualizar(0.001, PARADO(VD));
  }
  assert.equal(p.vidas, 0);
  assert.equal(p.terminou(), false, "so termina quando o cartao fecha");
  assert.equal(p.verificarDerrota(), true);
  assert.equal(p.resultado, "DERROTA");
  assert.equal(p.paraRegistro().erros, 3);
});

test("RF-35 / RN-13 / TD-01: golpe e fim do tempo no mesmo passo: cartao primeiro, vitoria depois", function () {
  const VD = carregar();
  const p = montarPartida(VD);
  p.iniciar();
  mensagemNoAvatar(VD, p, "GOLPE");
  p.tempoRestante = 0.01;
  const primeiro = p.atualizar(0.02, PARADO(VD)).map(function (e) { return e.tipo; });
  assert.equal(primeiro.join(","), "ERRO", "so o cartao neste passo");
  assert.equal(p.resultado, null);
  assert.equal(p.verificarDerrota(), false, "ainda tem vidas");
  const segundo = p.atualizar(0.02, PARADO(VD)).map(function (e) { return e.tipo; });
  assert.equal(segundo.join(","), "FIM", "ao voltar do cartao a partida termina");
  assert.equal(p.resultado, "VITORIA");
});

test("RF-33 / RF-35 / RN-13: tempo esgotado com vida = VITORIA", function () {
  const VD = carregar();
  const p = montarPartida(VD);
  p.iniciar();
  let fim = false;
  for (let t = 0; t < 95 * 20 && !fim; t++) {
    const eventos = p.atualizar(0.05, PARADO(VD));
    fim = eventos.some(function (e) { return e.tipo === "FIM"; });
    /* tira da tela o que nascer, para o teste nao depender de colisao */
    p.mensagensAtivas.length = 0;
  }
  assert.equal(fim, true);
  assert.equal(p.resultado, "VITORIA");
  assert.ok(p.duracaoJogada() >= 89 && p.duracaoJogada() <= 91);
});

test("RF-17 / RN-08: mensagens geradas nunca se sobrepoem", function () {
  const VD = carregar();
  const p = montarPartida(VD, { aleatorio: Math.random });
  p.maxMensagens = 6;
  for (let i = 0; i < 200; i++) {
    p.gerarMensagem();
    const r = p.mensagensAtivas.map(function (m) { return m.obterRetangulo(); });
    for (let a = 0; a < r.length; a++) {
      for (let b = a + 1; b < r.length; b++) assert.equal(VD.DetectorColisao.aabb(r[a], r[b]), false);
    }
    if (p.mensagensAtivas.length >= 6) p.mensagensAtivas.splice(0, 3);
  }
});

test("RF-24: mensagem expira; golpe que expira conta como golpe evitado", function () {
  const VD = carregar();
  const p = montarPartida(VD);
  const modelo = VD.bancoDeMensagens.find(function (m) { return m.tipo === "GOLPE"; });
  const sinais = VD.SinalDeAlerta.catalogo(VD.sinaisDeAlerta);
  p.mensagensAtivas.push(new VD.Mensagem(modelo, sinais[modelo.codigo_sinal],
                         new VD.Vetor2D(0, 0), { largura: 10, altura: 10 }, 1));
  p.relogioGeracao = -1000;                  /* nao gerar nada novo neste teste */
  p.atualizar(1.2, PARADO(VD));
  assert.equal(p.mensagensAtivas.length, 0);
  assert.equal(p.acertosPorSinal[modelo.codigo_sinal], 1);
});

test("Fase: a proporcao de golpes sorteada fica perto da configurada", function () {
  const VD = carregar();
  VD.fases.forEach(function (dados) {
    const fase = new VD.Fase(dados, VD.bancoDeMensagens);
    let golpes = 0;
    const n = 4000;
    for (let i = 0; i < n; i++) if (fase.sortearMensagem([], Math.random).tipo === "GOLPE") golpes++;
    assert.ok(Math.abs(golpes / n - dados.proporcao_golpes) < 0.05, "fase " + dados.numero);
  });
});

/* ------------------------------------------------------------ repositorio */
test("RF-38 / RF-41: a partida e gravada e sobrevive a um Repositorio novo", function () {
  const VD = carregar();
  const mem = armazenamentoFalso(false);
  const repo = new VD.Repositorio(mem);
  const p = montarPartida(VD);
  repo.salvarJogador(p.jogador);
  p.finalizar("VITORIA");
  repo.salvarPartida(p);
  const outro = new VD.Repositorio(mem);           /* "fechar e reabrir o navegador" */
  assert.equal(outro.listarPartidas("j1").length, 1);
  assert.equal(JSON.parse(mem.dados.vd_esquema), "1.0");
});

test("RF-39 / RN-20: so as 50 partidas mais recentes de cada jogador ficam", function () {
  const VD = carregar();
  const repo = new VD.Repositorio(armazenamentoFalso(false));
  repo.salvarJogador(new VD.Jogador({ id: "j1", apelido: "Marlene" }));
  repo.salvarJogador(new VD.Jogador({ id: "j2", apelido: "Antonio" }));
  const outro = montarPartida(VD);
  outro.jogador = new VD.Jogador({ id: "j2", apelido: "Antonio" });
  outro.finalizar("VITORIA");
  repo.salvarPartida(outro);
  for (let i = 0; i < 51; i++) {
    const p = montarPartida(VD);
    p.id = "p" + i;
    p.finalizar("VITORIA");
    p.terminadaEm = new Date(Date.UTC(2026, 10, 1, 0, i));
    repo.salvarPartida(p);
  }
  const doJ1 = repo.listarPartidas("j1");
  assert.equal(doJ1.length, 50);
  assert.equal(doJ1.some(function (x) { return x.id === "p0"; }), false, "a mais antiga saiu");
  assert.equal(repo.listarPartidas("j2").length, 1, "as do outro jogador ficam");
});

test("RF-40 / RN-21: ranking top 5, desempate por data, sem partida abandonada", function () {
  const VD = carregar();
  const repo = new VD.Repositorio(armazenamentoFalso(false));
  repo.salvarJogador(new VD.Jogador({ id: "j1", apelido: "Marlene" }));
  const pontos = [50, 80, 80, 20, 90, 10, 200];
  pontos.forEach(function (pts, i) {
    const p = montarPartida(VD);
    p.id = "p" + i;
    p.pontos = pts;
    p.finalizar(i === 6 ? "ABANDONADA" : "VITORIA");
    p.terminadaEm = new Date(Date.UTC(2026, 10, 1, 0, i));
    repo.salvarPartida(p);
  });
  const r = repo.obterRanking(1, 5);
  assert.equal(r.map(function (x) { return x.pontos; }).join(","), "90,80,80,50,20");
  assert.equal(r[1].id, "p1", "no empate, quem chegou antes fica na frente");
  assert.equal(r.some(function (x) { return x.pontos === 200; }), false);
});

test("RF-42 / RN-22: desempenho por sinal acumula entre partidas", function () {
  const VD = carregar();
  const repo = new VD.Repositorio(armazenamentoFalso(false));
  repo.salvarJogador(new VD.Jogador({ id: "j1", apelido: "Marlene" }));
  for (let i = 0; i < 2; i++) {
    const p = montarPartida(VD);
    p.acertosPorSinal = { S1: 2 };
    p.errosPorSinal = { S1: 1, S5: 1 };
    p.finalizar("VITORIA");
    repo.salvarPartida(p);
  }
  const d = repo.obterDesempenho("j1");
  const s1 = d.find(function (x) { return x.codigoSinal === "S1"; });
  assert.equal(d.length, 2, "um registro por par (jogador, sinal)");
  assert.equal(s1.acertos, 4);
  assert.equal(s1.erros, 2);
  assert.ok(Math.abs(s1.taxaAcerto() - 4 / 6) < 1e-9);
});

test("RF-46 / RN-23: apagar meus dados remove perfil, partidas e desempenho so deste jogador", function () {
  const VD = carregar();
  const repo = new VD.Repositorio(armazenamentoFalso(false));
  repo.salvarJogador(new VD.Jogador({ id: "j1", apelido: "Marlene" }));
  repo.salvarJogador(new VD.Jogador({ id: "j2", apelido: "Antonio" }));
  ["j1", "j2"].forEach(function (id) {
    const p = montarPartida(VD);
    p.id = "p-" + id;
    p.jogador = new VD.Jogador({ id: id, apelido: id });
    p.errosPorSinal = { S1: 1 };
    p.finalizar("VITORIA");
    repo.salvarPartida(p);
  });
  repo.definirPerfilAtivo("j1");
  repo.apagarJogador("j1");
  assert.equal(repo.listarJogadores().map(function (j) { return j.id; }).join(","), "j2");
  assert.equal(repo.listarPartidas("j1").length, 0);
  assert.equal(repo.obterDesempenho("j1").length, 0);
  assert.equal(repo.obterPerfilAtivo(), null);
  assert.equal(repo.listarPartidas("j2").length, 1, "os dados do outro jogador ficam");
  assert.equal(repo.obterDesempenho("j2").length, 1);
});

test("Dicionario de Dados: partida de jogador inexistente nao e gravada (FK)", function () {
  const VD = carregar();
  const repo = new VD.Repositorio(armazenamentoFalso(false));
  const p = montarPartida(VD);
  p.finalizar("VITORIA");
  assert.equal(repo.salvarPartida(p), null);
  assert.equal(repo.listarPartidas("j1").length, 0);
});

test("Dicionario de Dados: vd_esquema de outra versao reinicia os dados", function () {
  const VD = carregar();
  const mem = armazenamentoFalso(false);
  mem.dados.vd_esquema = JSON.stringify("0.9");
  mem.dados.vd_jogadores = JSON.stringify([{ id: "j1", apelido: "Marlene" }]);
  const repo = new VD.Repositorio(mem);
  assert.equal(repo.listarJogadores().length, 0);
  assert.equal(Object.keys(mem.dados).join(","), "vd_esquema");
  assert.equal(JSON.parse(mem.dados.vd_esquema), "1.0");
});

test("RF-44 / RN-24: sem localStorage o jogo continua, guardando na memoria", function () {
  const VD = carregar();
  const repo = new VD.Repositorio(armazenamentoFalso(true));
  assert.equal(repo.disponivel, false);
  repo.salvarJogador(new VD.Jogador({ id: "j1", apelido: "Marlene" }));
  assert.equal(repo.listarJogadores().length, 1);
  const semNada = new VD.Repositorio(null);
  assert.equal(semNada.disponivel, false);
  assert.equal(semNada.listarJogadores().length, 0);
});

test("RNF-39: JSON corrompido no armazenamento nao derruba o jogo", function () {
  const VD = carregar();
  const mem = armazenamentoFalso(false);
  mem.dados.vd_jogadores = "{isto nao e json";
  mem.dados.vd_partidas = "\"texto\"";
  const repo = new VD.Repositorio(mem);
  assert.equal(repo.listarJogadores().length, 0);
  assert.equal(repo.listarPartidas("j1").length, 0);
});

test("RF-29 / RF-19: banco de conteudo com 21+ mensagens e todo golpe com sinal", function () {
  const VD = carregar();
  const golpes = VD.bancoDeMensagens.filter(function (m) { return m.tipo === "GOLPE"; });
  assert.ok(VD.bancoDeMensagens.length >= 21);
  assert.ok(golpes.length >= 10);
  golpes.forEach(function (g) { assert.ok(/^S[1-5]$/.test(g.codigo_sinal), g.id_mensagem); });
});
