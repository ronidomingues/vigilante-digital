/* ==========================================================================
   Ponto de entrada. Cria o Jogo quando a pagina termina de carregar e
   inicializa o audio no primeiro gesto do jogador (RF-51).
   ========================================================================== */
var VD = VD || {};

(function () {
  function comecar() {
    const jogo = new VD.Jogo(document);
    VD.jogoAtual = jogo;          /* acesso pelo console do navegador, para depuracao */
    jogo.iniciar();

    function primeiroGesto() {
      jogo.audio.inicializar();
      ["pointerdown", "keydown"].forEach(function (t) { window.removeEventListener(t, primeiroGesto, true); });
    }
    ["pointerdown", "keydown"].forEach(function (t) { window.addEventListener(t, primeiroGesto, true); });
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", comecar);
  else comecar();
})();
