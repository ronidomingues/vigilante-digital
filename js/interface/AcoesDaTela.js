/* ==========================================================================
   AcoesDaTela - liga cada botao da pagina a uma acao do jogo.
   --------------------------------------------------------------------------
   Todo botao tem data-acao="<nome>"; um unico ouvinte de clique no
   documento procura a acao pelo nome. Botao novo = uma linha no mapa.
   Isto e clique (um comando de interface), nao leitura de teclado ou de
   toque para mover o avatar, que continua so no InputManager (RNF-33).

   Separado do Jogo para nenhuma classe passar de 200 linhas (RNF-32).
   ========================================================================== */
var VD = VD || {};

VD.AcoesDaTela = class AcoesDaTela {
  constructor(jogo) {
    this.jogo = jogo;
  }

  ligar() {
    const jogo = this.jogo, doc = jogo.doc;
    doc.getElementById("form-apelido").addEventListener("submit", function (e) {
      e.preventDefault();
      jogo.criarJogador(doc.getElementById("campo-apelido").value);
    });
    const acoes = this.mapa();
    doc.addEventListener("click", function (e) {
      const alvo = e.target.closest ? e.target.closest("[data-acao]") : null;
      if (!alvo || !acoes[alvo.dataset.acao]) return;
      acoes[alvo.dataset.acao]();
    });
  }

  mapa() {
    const jogo = this.jogo, doc = jogo.doc, E = VD.EstadoJogo;
    const dialogoApagar = doc.getElementById("confirmar-apagar");
    return {
      "ranking": function () {
        jogo.estadoAntesDoRanking = jogo.estado;
        jogo.trocarEstado(E.RANKING);
      },
      "desempenho": function () { jogo.trocarEstado(E.DESEMPENHO); },
      "voltar": function () {
        jogo.trocarEstado(jogo.estado === E.RANKING ? jogo.estadoAntesDoRanking : E.SELECAO_PERFIL);
      },
      "tutorial": function () { jogo.trocarEstado(E.TUTORIAL); },
      "pular-tutorial": function () { jogo.tutorial.concluir(); },
      "proximo-passo": function () { jogo.tutorial.avancar(); },
      "trocar": function () { jogo.jogador = null; jogo.trocarEstado(E.MENU); },
      /* RF-04: trocar de jogador a qualquer momento, inclusive pelo menu de
         pausa; a partida em andamento conta como abandonada (TD-03). */
      "trocar-na-pausa": function () {
        jogo.partida.abandonar();
        jogo.jogador = null;
        jogo.trocarEstado(E.MENU);
      },
      "som": function () {
        const mudo = jogo.audio.alternarMudo();
        jogo.ui.atualizarBotoesSom(mudo);
        if (jogo.jogador) {
          jogo.jogador.mudo = mudo;
          jogo.repositorio.salvarJogador(jogo.jogador);
        }
      },
      "pausar": function () { jogo.pausar(); },
      "continuar": function () { jogo.continuar(); },
      "sair-partida": function () { jogo.sairDaPartida(); },
      "jogar-de-novo": function () { jogo.comecarFase(jogo.faseAtual); },
      "escolher-fase": function () { jogo.trocarEstado(E.SELECAO_PERFIL); },
      /* RN-23: o jogador apaga os SEUS dados, em 2 cliques, com confirmacao. */
      "apagar": function () {
        doc.getElementById("apagar-apelido").textContent = jogo.jogador.apelido;
        dialogoApagar.hidden = false;
        doc.querySelector("[data-acao='cancelar-apagar']").focus();
      },
      "cancelar-apagar": function () {
        dialogoApagar.hidden = true;
        doc.querySelector("#tela-fases [data-acao='apagar']").focus();
      },
      "confirmar-apagar": function () {
        jogo.repositorio.apagarJogador(jogo.jogador.id);
        jogo.jogador = null;
        dialogoApagar.hidden = true;
        jogo.trocarEstado(E.MENU);
        doc.getElementById("campo-apelido").focus();
      }
    };
  }
};
