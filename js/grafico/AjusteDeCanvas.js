/* ==========================================================================
   AjusteDeCanvas - o tamanho dos dois canvas acompanha a tela.
   --------------------------------------------------------------------------
   O canvas tem a resolucao real da tela (x devicePixelRatio): o texto das
   mensagens fica nitido e com 18 px de verdade, inclusive no celular.
   Quando a area muda (girar o celular, redimensionar a janela), o cenario
   acompanha e o avatar e trazido de volta para dentro dos limites.
   ========================================================================== */
var VD = VD || {};

VD.AjusteDeCanvas = class AjusteDeCanvas {
  constructor(jogo) {
    this.jogo = jogo;
  }

  observar() {
    const self = this, jogo = this.jogo;
    if (typeof ResizeObserver === "function") {
      const obs = new ResizeObserver(function () { self.ajustar(); });
      obs.observe(jogo.canvasJogo.parentElement);
      obs.observe(jogo.canvasTutorial.parentElement);
    }
    window.addEventListener("resize", function () { self.ajustar(); });
  }

  ajustar() {
    const jogo = this.jogo;
    const dpr = window.devicePixelRatio || 1;
    const pares = [[jogo.canvasJogo, jogo.ctxJogo, jogo.cenario],
                   [jogo.canvasTutorial, jogo.ctxTutorial, jogo.cenarioTutorial]];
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
    if (jogo.partidaAtual) jogo.partidaAtual.avatar.limitarAoCenario(jogo.cenario.obterLimites());
    if (jogo.tutorial.avatar) jogo.tutorial.avatar.limitarAoCenario(jogo.cenarioTutorial.obterLimites());
  }
};
