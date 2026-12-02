/* ==========================================================================
   Sprite - recorte animado de um spritesheet (RF-52).
   --------------------------------------------------------------------------
   assets/sprites/avatar.png tem 4 linhas x 4 colunas de quadros 32x32,
   geradas por ferramentas/gerar_sprites.py nesta ordem de linhas:
       0 baixo · 1 esquerda · 2 direita · 3 cima
   Cada linha e um ciclo de caminhada de 4 quadros.
   ========================================================================== */
var VD = VD || {};

VD.Sprite = class Sprite {
  constructor(imagem, larguraQuadro, alturaQuadro, quadrosPorSegundo) {
    this.imagem = imagem;
    this.larguraQuadro = larguraQuadro;
    this.alturaQuadro = alturaQuadro;
    this.quadroAtual = 0;
    this.tempoAcumulado = 0;
    this.duracaoQuadro = 1 / (quadrosPorSegundo || 8);
    this.linha = 0;
    this.andando = false;
  }

  definirAnimacao(direcao) {
    const D = VD.Direcao;
    if (direcao === D.PARADO) {
      this.andando = false;
      this.quadroAtual = 0;
      return;
    }
    this.andando = true;
    this.linha = VD.Sprite.LINHAS[direcao];
  }

  atualizar(dt) {
    if (!this.andando) return;
    this.tempoAcumulado += dt;
    while (this.tempoAcumulado >= this.duracaoQuadro) {
      this.tempoAcumulado -= this.duracaoQuadro;
      this.quadroAtual = (this.quadroAtual + 1) % 4;
    }
  }

  desenhar(ctx, x, y, escala) {
    if (!this.imagem) return;
    const w = this.larguraQuadro, h = this.alturaQuadro;
    ctx.drawImage(this.imagem, this.quadroAtual * w, this.linha * h, w, h,
                  Math.round(x), Math.round(y), w * escala, h * escala);
  }
};

VD.Sprite.LINHAS = Object.freeze({ BAIXO: 0, ESQUERDA: 1, DIREITA: 2, CIMA: 3 });
