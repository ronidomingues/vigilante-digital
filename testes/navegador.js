#!/usr/bin/env node
/* ==========================================================================
   Teste de ponta a ponta do Vigilante Digital num navegador de verdade.
   --------------------------------------------------------------------------
   Abre o index.html por file:// (RNF-22) num Chromium sem janela, conversa
   com ele pelo protocolo DevTools (CDP) usando o WebSocket nativo do Node
   e percorre o jogo como uma pessoa faria. Nenhuma dependencia npm.

   Uso:
     node testes/navegador.js [pasta-das-capturas]
   Variavel opcional CHROME=/caminho/do/chrome. Sem ela, procura o Chromium
   instalado pelo Playwright em ~/.cache/ms-playwright e depois no PATH.

   Sai com codigo 0 se todas as verificacoes passarem, 1 se alguma falhar.
   ========================================================================== */
"use strict";
const { spawn, execFileSync } = require("node:child_process");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");

const RAIZ = path.resolve(__dirname, "..");
const URL_JOGO = "file://" + path.join(RAIZ, "index.html");
const PASTA_CAPTURAS = path.resolve(process.argv[2] || path.join(os.tmpdir(), "vd-capturas"));

/* ------------------------------------------------------------ navegador */
function acharChrome() {
  if (process.env.CHROME) return process.env.CHROME;
  const cache = path.join(os.homedir(), ".cache", "ms-playwright");
  if (fs.existsSync(cache)) {
    const pastas = fs.readdirSync(cache).filter(function (p) { return /^chromium-\d+$/.test(p); }).sort().reverse();
    for (const p of pastas) {
      for (const sub of ["chrome-linux64/chrome", "chrome-linux/chrome"]) {
        const c = path.join(cache, p, sub);
        if (fs.existsSync(c)) return c;
      }
    }
  }
  for (const nome of ["chromium", "chromium-browser", "google-chrome", "google-chrome-stable"]) {
    try { return execFileSync("which", [nome]).toString().trim(); } catch (e) { /* proximo */ }
  }
  throw new Error("Chromium nao encontrado. Defina a variavel CHROME.");
}

function abrirChrome(executavel) {
  const perfil = fs.mkdtempSync(path.join(os.tmpdir(), "vd-perfil-"));
  const proc = spawn(executavel, [
    "--headless=new", "--no-first-run", "--no-default-browser-check", "--disable-gpu",
    "--remote-debugging-port=0", "--remote-allow-origins=*", "--autoplay-policy=no-user-gesture-required",
    "--user-data-dir=" + perfil, "about:blank"
  ], { stdio: ["ignore", "ignore", "pipe"] });
  return new Promise(function (resolve, reject) {
    let buffer = "";
    proc.stderr.on("data", function (d) {
      buffer += d.toString();
      const m = buffer.match(/DevTools listening on (ws:\/\/[^\s]+)/);
      if (m) resolve({ proc: proc, ws: m[1], perfil: perfil });
    });
    proc.on("exit", function (c) { reject(new Error("Chrome saiu com codigo " + c + "\n" + buffer)); });
  });
}

/* ------------------------------------------------------------ CDP minimo */
class Cdp {
  constructor(url) {
    this.id = 0;
    this.pendentes = new Map();
    this.ouvintes = [];
    this.ws = new WebSocket(url);
  }
  abrir() {
    const self = this;
    return new Promise(function (resolve, reject) {
      self.ws.onopen = resolve;
      self.ws.onerror = reject;
      self.ws.onmessage = function (ev) {
        const msg = JSON.parse(ev.data);
        if (msg.id && self.pendentes.has(msg.id)) {
          const p = self.pendentes.get(msg.id);
          self.pendentes.delete(msg.id);
          if (msg.error) p.reject(new Error(msg.error.message)); else p.resolve(msg.result);
        } else if (msg.method) {
          self.ouvintes.forEach(function (fn) { fn(msg); });
        }
      };
    });
  }
  enviar(metodo, params, sessao) {
    const id = ++this.id;
    const self = this;
    return new Promise(function (resolve, reject) {
      self.pendentes.set(id, { resolve: resolve, reject: reject });
      const msg = { id: id, method: metodo, params: params || {} };
      if (sessao) msg.sessionId = sessao;
      self.ws.send(JSON.stringify(msg));
    });
  }
}

const esperar = function (ms) { return new Promise(function (r) { setTimeout(r, ms); }); };

/* ------------------------------------------------------------ roteiro */
async function main() {
  fs.mkdirSync(PASTA_CAPTURAS, { recursive: true });
  const chrome = await abrirChrome(acharChrome());
  const cdp = new Cdp(chrome.ws);
  await cdp.abrir();

  const { targetId } = await cdp.enviar("Target.createTarget", { url: "about:blank" });
  const { sessionId } = await cdp.enviar("Target.attachToTarget", { targetId: targetId, flatten: true });
  const S = function (m, p) { return cdp.enviar(m, p, sessionId); };

  const errosConsole = [], requisicoesExternas = [];
  cdp.ouvintes.push(function (msg) {
    if (msg.sessionId !== sessionId) return;
    if (msg.method === "Runtime.exceptionThrown") errosConsole.push(msg.params.exceptionDetails.text + " " + JSON.stringify(msg.params.exceptionDetails.exception && msg.params.exceptionDetails.exception.description));
    if (msg.method === "Runtime.consoleAPICalled" && (msg.params.type === "error" || msg.params.type === "warning")) {
      errosConsole.push(msg.params.type + ": " + msg.params.args.map(function (a) { return a.value || a.description; }).join(" "));
    }
    if (msg.method === "Log.entryAdded" && msg.params.entry.level === "error") errosConsole.push("log: " + msg.params.entry.text + " " + (msg.params.entry.url || ""));
    if (msg.method === "Network.requestWillBeSent") {
      const u = msg.params.request.url;
      if (!/^(file|data|blob|about):/.test(u)) requisicoesExternas.push(u);
    }
  });
  await S("Runtime.enable");
  await S("Log.enable");
  await S("Network.enable");
  await S("Page.enable");

  const resultados = [];
  function verificar(nome, ok, detalhe) {
    resultados.push({ nome: nome, ok: !!ok, detalhe: detalhe });
    console.log((ok ? "  ok    " : "  FALHA ") + nome + (detalhe !== undefined && !ok ? "  -> " + JSON.stringify(detalhe) : ""));
  }
  async function js(expr) {
    const r = await S("Runtime.evaluate", { expression: expr, returnByValue: true, awaitPromise: true });
    if (r.exceptionDetails) throw new Error("Erro avaliando: " + expr + "\n" + JSON.stringify(r.exceptionDetails));
    return r.result.value;
  }
  async function tela(largura, altura, toque) {
    await S("Emulation.setDeviceMetricsOverride", { width: largura, height: altura, deviceScaleFactor: 1, mobile: !!toque });
    await S("Emulation.setTouchEmulationEnabled", { enabled: !!toque, maxTouchPoints: toque ? 5 : 1 });
    await S("Emulation.setEmitTouchEventsForMouse", { enabled: !!toque });
  }
  async function capturar(nome) {
    await esperar(250);
    const r = await S("Page.captureScreenshot", { format: "png", captureBeyondViewport: false });
    fs.writeFileSync(path.join(PASTA_CAPTURAS, nome + ".png"), Buffer.from(r.data, "base64"));
  }
  async function capturarPaginaInteira(nome) {
    await esperar(250);
    const r = await S("Page.captureScreenshot", { format: "png", captureBeyondViewport: true });
    fs.writeFileSync(path.join(PASTA_CAPTURAS, nome + ".png"), Buffer.from(r.data, "base64"));
  }
  const TECLAS = {
    ArrowRight: 39, ArrowLeft: 37, ArrowUp: 38, ArrowDown: 40, Enter: 13, Escape: 27, KeyX: 88, KeyD: 68
  };
  async function tecla(code, tipo) {
    const key = code.startsWith("Key") ? code.slice(3).toLowerCase() : code;
    await S("Input.dispatchKeyEvent", { type: tipo, code: code, key: key, windowsVirtualKeyCode: TECLAS[code] });
  }
  async function apertar(code, ms) {
    await tecla(code, "keyDown");
    await esperar(ms || 60);
    await tecla(code, "keyUp");
  }
  async function clicar(seletor) {
    return js("(function(){var e=document.querySelector(" + JSON.stringify(seletor) + "); if(!e) return false; e.click(); return true;})()");
  }
  const visivel = function (id) { return js("!document.getElementById('" + id + "').hidden"); };
  const estado = function () { return js("VD.jogoAtual.estado"); };
  async function carregarPagina() {
    await S("Page.navigate", { url: URL_JOGO });
    for (let i = 0; i < 50; i++) {
      await esperar(100);
      if (await js("!!(window.VD && VD.jogoAtual && document.readyState === 'complete')")) break;
    }
    await js("document.fonts ? document.fonts.ready.then(function(){return true}) : true");
    await esperar(300);
  }
  /* poe um golpe em cima do avatar, como se a pessoa tivesse andado ate ele */
  const FORCAR_GOLPE = "(function(){var j=VD.jogoAtual,p=j.partidaAtual;" +
    "var mod=VD.bancoDeMensagens.filter(function(m){return m.tipo==='GOLPE'&&m.numero_fase===p.fase.numero})[0];" +
    "var r=p.avatar.obterRetangulo();" +
    "p.mensagensAtivas.push(new VD.Mensagem(mod,j.sinais[mod.codigo_sinal],new VD.Vetor2D(r.x,r.y),j.medirMensagem(mod),8));" +
    "return mod.id_mensagem;})()";
  /* idem para uma mensagem legitima, escolhida pela posicao `n` no banco */
  const FORCAR_LEGITIMA = function (n) {
    return "(function(){var j=VD.jogoAtual,p=j.partidaAtual;" +
      "var mod=VD.bancoDeMensagens.filter(function(m){return m.tipo==='LEGITIMA'&&m.numero_fase===p.fase.numero})[" + n + "];" +
      "var r=p.avatar.obterRetangulo();" +
      "p.mensagensAtivas.push(new VD.Mensagem(mod,null,new VD.Vetor2D(r.x,r.y),j.medirMensagem(mod),8));" +
      "return mod.id_mensagem;})()";
  };

  /* ============================== 1. abertura (desktop) */
  await tela(1280, 860, false);
  await carregarPagina();
  verificar("RNF-22 abre por file:// e o jogo inicia", await js("!!VD.jogoAtual"));
  verificar("Tela de perfil e a primeira (estado MENU)", (await estado()) === "MENU");
  verificar("RF-45 aviso de privacidade na primeira tela",
    await js("document.querySelector('.aviso-privacidade').textContent.indexOf('Nada é enviado') >= 0"));
  await capturar("01-tela-inicial");

  /* ============================== 2. formulario de apelido */
  await clicar("#form-apelido button[type=submit]");
  verificar("RF-05 apelido vazio e recusado com explicacao",
    (await js("document.getElementById('erro-apelido').textContent")).length > 5);
  await js("document.getElementById('campo-apelido').value='<b>Oi</b>'");
  await clicar("#form-apelido button[type=submit]");
  verificar("RF-06 tutorial abre sozinho para perfil novo", (await estado()) === "TUTORIAL");
  await clicar("[data-acao='pular-tutorial']");
  verificar("RF-09 botao de pular funciona", (await estado()) === "SELECAO_PERFIL");
  verificar("RNF-30 apelido com HTML e tratado como texto puro",
    await js("document.getElementById('apelido-ativo').innerHTML === '&lt;b&gt;Oi&lt;/b&gt;' && !document.querySelector('#apelido-ativo b')"),
    await js("document.getElementById('apelido-ativo').innerHTML"));
  await clicar("[data-acao='trocar']");
  await js("document.getElementById('campo-apelido').value='oi'");
  await clicar("#form-apelido button[type=submit]");
  await clicar("[data-acao='pular-tutorial']");
  await clicar("[data-acao='trocar']");
  verificar("RF-02 dois perfis coexistem (e RF-03 lista os existentes)",
    await js("document.querySelectorAll('#lista-perfis button').length === 2"),
    await js("document.querySelectorAll('#lista-perfis button').length"));
  await js("document.getElementById('campo-apelido').value='Marlene'");
  await clicar("#form-apelido button[type=submit]");

  /* ============================== 3. tutorial */
  verificar("Tutorial passo 1: 'Proximo' travado ate a pessoa andar",
    await js("document.getElementById('botao-proximo').disabled === true"));
  await capturar("02-tutorial-andar-antes");
  await apertar("ArrowRight", 900);
  await apertar("KeyD", 300);
  await esperar(150);
  verificar("RF-07 depois de andar, o passo libera", await js("document.getElementById('botao-proximo').disabled === false"));
  await capturar("03-tutorial-andar");
  await clicar("#botao-proximo");
  await capturar("04-tutorial-sinal-S1");
  let passos = 1;
  for (let i = 0; i < 5; i++) {
    if ((await estado()) !== "TUTORIAL") break;
    await clicar("#botao-proximo");
    passos++;
  }
  verificar("RF-08 tutorial apresenta os 5 sinais e termina na escolha de fase",
    passos === 6 && (await estado()) === "SELECAO_PERFIL", passos);
  await capturar("05-escolha-de-fase");
  verificar("RF-31 tres fases oferecidas", await js("document.querySelectorAll('#lista-fases button').length === 3"));

  /* ============================== 4. partida - fase 1 */
  await clicar("#lista-fases li:nth-child(1) button");
  verificar("Partida comecou (estado JOGANDO)", (await estado()) === "JOGANDO");
  verificar("RF-34 HUD mostra 3 vidas", (await js("document.getElementById('hud-vidas').textContent")) === "3");
  const x0 = await js("VD.jogoAtual.partidaAtual.avatar.posicao.x");
  await apertar("ArrowLeft", 500);
  const x1 = await js("VD.jogoAtual.partidaAtual.avatar.posicao.x");
  verificar("RF-11 setas movem o avatar", x1 < x0 - 30, [x0, x1]);
  await esperar(5000);
  const ativas = await js("VD.jogoAtual.partidaAtual.mensagensAtivas.length");
  verificar("RF-17 mensagens aparecem na area de jogo", ativas >= 1, ativas);
  verificar("RF-36 o tempo corre no HUD", (await js("VD.jogoAtual.partidaAtual.tempoRestante")) < 85);
  await capturar("06-partida-fase1");

  /* ============================== 5. cartao educativo */
  /* reinicia o sorteio para que a captura do cartao tenha o mesmo golpe */
  await js(FORCAR_GOLPE);
  await esperar(300);
  verificar("RF-25 golpe pausa a partida e abre o cartao",
    (await estado()) === "FEEDBACK" && (await visivel("cartao")));
  verificar("RF-26 cartao nomeia o sinal",
    (await js("document.getElementById('cartao-sinal').textContent")).length > 3);
  verificar("RF-22 HUD mostra 2 vidas", (await js("document.getElementById('hud-vidas').textContent")) === "2");
  const t1 = await js("VD.jogoAtual.partidaAtual.tempoRestante");
  await esperar(1000);
  const t2 = await js("VD.jogoAtual.partidaAtual.tempoRestante");
  verificar("Tempo parado enquanto o cartao esta aberto", t1 === t2, [t1, t2]);
  verificar("RN-17 cartao sem 'VOCÊ ERROU' nem 'GAME OVER'",
    await js("!/VOCÊ ERROU|GAME OVER|phishing/i.test(document.getElementById('cartao').textContent)"));
  await capturar("07-cartao-educativo");
  await apertar("KeyX");
  await esperar(200);
  verificar("RF-27 cartao fecha por tecla e o jogo volta", (await estado()) === "JOGANDO" && !(await visivel("cartao")));

  /* ============================== 6. pausa */
  await apertar("Escape");
  verificar("RF-37 Esc pausa", (await estado()) === "PAUSADO" && (await visivel("pausa")));
  await capturar("08-pausa");
  await apertar("Escape");
  verificar("Esc de novo continua", (await estado()) === "JOGANDO");

  /* ============================== 7. vitoria */
  await esperar(1500);
  await capturar("09-partida-em-andamento");
  const pontosAntes = await js("VD.jogoAtual.partidaAtual.pontos");
  await js(FORCAR_LEGITIMA(0));
  await esperar(200);
  await js(FORCAR_LEGITIMA(1));
  await esperar(200);
  verificar("RF-21 encostar em mensagem legitima soma 10 pontos no navegador",
    (await js("VD.jogoAtual.partidaAtual.pontos")) === pontosAntes + 20);
  await js("VD.jogoAtual.partidaAtual.tempoRestante = 0.3; VD.jogoAtual.partidaAtual.mensagensAtivas.length = 0; true");
  await esperar(800);
  verificar("RF-35 tempo esgotado = vitoria e tela de fim (RF-53)",
    (await estado()) === "FIM_DE_PARTIDA" && /concluída/.test(await js("document.getElementById('titulo-fim').textContent")));
  verificar("RF-38 partida gravada no localStorage",
    await js("JSON.parse(localStorage.getItem('vd_partidas')).length === 1"));
  verificar("RF-42 desempenho por sinal gravado",
    await js("JSON.parse(localStorage.getItem('vd_desempenho')).length >= 1"));
  verificar("RF-40 ranking aparece no fim", await js("document.querySelectorAll('#fim-ranking li').length >= 1"));
  await capturarPaginaInteira("10-fim-de-partida");

  /* ============================== 8. derrota (fase 2) */
  await clicar("[data-acao='escolher-fase']");
  await clicar("#lista-fases li:nth-child(2) button");
  for (let i = 0; i < 3; i++) {
    await js(FORCAR_GOLPE);
    await esperar(800);
    await apertar("Enter");
    await esperar(300);
  }
  verificar("RF-35 tres golpes = derrota, sem linguagem de punicao (RN-17)",
    (await estado()) === "FIM_DE_PARTIDA" &&
    (await js("document.getElementById('titulo-fim').textContent")) === "Fim da partida" &&
    (await js("!/GAME OVER|VOCÊ ERROU/i.test(document.getElementById('tela-fim').textContent)")),
    await js("[VD.jogoAtual.estado, document.getElementById('titulo-fim').textContent, VD.jogoAtual.partidaAtual.vidas]"));
  await capturarPaginaInteira("11-fim-derrota");

  /* ============================== 9. desempenho e ranking */
  await clicar("[data-acao='escolher-fase']");
  await clicar("#tela-fases [data-acao='desempenho']");
  verificar("RF-43 tela de diagnostico por sinal",
    (await estado()) === "DESEMPENHO" && (await js("document.querySelectorAll('#desempenho-diagnostico .diag-item').length")) >= 1);
  await capturar("12-meu-desempenho");
  await clicar("#tela-desempenho [data-acao='voltar']");
  await clicar("#tela-fases [data-acao='ranking']");
  verificar("RF-40 tela de ranking por fase", (await estado()) === "RANKING");
  await capturar("13-ranking");
  await clicar("#tela-ranking [data-acao='voltar']");

  /* ============================== 10. persistencia apos recarregar */
  await carregarPagina();
  verificar("RF-41 perfil e partidas sobrevivem ao recarregar",
    (await estado()) === "SELECAO_PERFIL" && (await js("VD.jogoAtual.jogador.apelido")) === "Marlene");

  /* ============================== 11. celular (toque, 375 px) */
  await tela(375, 740, true);
  await carregarPagina();
  await clicar("#lista-fases li:nth-child(1) button");
  await esperar(4500);
  verificar("RF-13 D-pad aparece em tela de toque",
    await js("getComputedStyle(document.getElementById('dpad-jogo')).display === 'grid'"));
  verificar("RF-17 mensagens aparecem tambem na tela do celular",
    (await js("VD.jogoAtual.partidaAtual.mensagensAtivas.length")) >= 1,
    await js("[VD.jogoAtual.cenario.largura, VD.jogoAtual.cenario.altura]"));
  verificar("RNF-21 D-pad inteiro dentro da tela, sem rolar",
    await js("document.getElementById('dpad-jogo').getBoundingClientRect().bottom <= window.innerHeight"));
  verificar("RNF-21 sem rolagem horizontal em 375 px",
    await js("document.documentElement.scrollWidth <= 375"));
  verificar("RNF-05 botoes do D-pad com 48 px ou mais",
    await js("Array.prototype.every.call(document.querySelectorAll('#dpad-jogo button'), function(b){var r=b.getBoundingClientRect(); return r.width>=48&&r.height>=48;})"));
  await capturar("14-celular-partida");
  await js(FORCAR_GOLPE);
  await esperar(300);
  await capturar("15-celular-cartao");
  await clicar("#cartao-entendi");
  verificar("RF-27 cartao fecha por toque no botao", (await estado()) === "JOGANDO");
  await clicar("#tela-jogo [data-acao='pausar']");
  await clicar("#pausa [data-acao='trocar-na-pausa']");
  verificar("RF-04 troca de jogador pelo menu de pausa (partida conta como abandonada)",
    (await estado()) === "MENU" && (await js("VD.jogoAtual.partidaAtual === null")));
  await carregarPagina();
  verificar("RF-04 o perfil ativo continua o mesmo ate escolher outro", (await estado()) === "SELECAO_PERFIL");

  /* ============================== 12. tela minima (320 px) */
  await tela(320, 640, true);
  await carregarPagina();
  verificar("RNF-21 sem rolagem horizontal em 320 px (escolha de fase)",
    await js("document.documentElement.scrollWidth <= 320"));
  await clicar("[data-acao='trocar']");
  verificar("RNF-21 sem rolagem horizontal em 320 px (tela inicial)",
    await js("document.documentElement.scrollWidth <= 320"));
  await capturar("16-celular-320-inicio");

  /* ============================== 13. apagar meus dados */
  await tela(1280, 860, false);
  await js("Array.prototype.find.call(document.querySelectorAll('#lista-perfis button'), function(b){return b.textContent==='Marlene'}).click(); true");
  await esperar(150);
  const idMarlene = await js("VD.jogoAtual.jogador.id");
  await clicar("#tela-fases [data-acao='apagar']");
  verificar("RF-46 pede confirmacao antes de apagar", await visivel("confirmar-apagar"));
  await capturar("17-apagar-confirmacao");
  await clicar("[data-acao='confirmar-apagar']");
  verificar("RF-46 / RN-23 / RNF-29 apagar remove os dados deste jogador (em 2 cliques)",
    await js("(function(){var id=" + JSON.stringify(idMarlene) + ";function l(k){return JSON.parse(localStorage.getItem(k)||'[]')}" +
      "return !l('vd_jogadores').some(function(j){return j.id===id}) && !l('vd_partidas').some(function(p){return p.idJogador===id})" +
      " && !l('vd_desempenho').some(function(d){return d.idJogador===id})})()"));
  verificar("RN-23 os outros jogadores continuam",
    await js("document.querySelectorAll('#lista-perfis button').length === 2"),
    await js("document.querySelectorAll('#lista-perfis button').length"));

  /* ============================== resumo */
  verificar("RNF-38 zero erros no console", errosConsole.length === 0, errosConsole);
  verificar("RF-48 / RNF-23 nenhuma requisicao pela rede", requisicoesExternas.length === 0, requisicoesExternas);

  await cdp.enviar("Browser.close").catch(function () {});
  chrome.proc.kill();
  fs.rmSync(chrome.perfil, { recursive: true, force: true });

  const falhas = resultados.filter(function (r) { return !r.ok; });
  console.log("\n  " + (resultados.length - falhas.length) + " de " + resultados.length + " verificacoes passaram.");
  console.log("  Capturas em: " + PASTA_CAPTURAS);
  process.exit(falhas.length ? 1 : 0);
}

main().catch(function (e) { console.error(e); process.exit(2); });
