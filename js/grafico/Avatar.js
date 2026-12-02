/* ==========================================================================
   Avatar - o boneco na tela. Vive so durante a partida (ou o tutorial).
   ========================================================================== */
var VD = VD || {};

VD.Avatar = class Avatar {
  constructor(sprite, escala) {
    this.sprite = sprite;
    this.escala = escala || VD.CONFIG.ESCALA_SPRITE;
    this.largura = VD.CONFIG.TAMANHO_QUADRO * this.escala;
    this.altura = VD.CONFIG.TAMANHO_QUADRO * this.escala;
    this.posicao = new VD.Vetor2D(0, 0);
    this.velocidade = VD.CONFIG.VELOCIDADE_AVATAR;
    this.direcao = VD.Direcao.BAIXO;
    this.distanciaPercorrida = 0;     /* o tutorial so avanca depois que a pessoa anda */
  }

  centralizar(limites) {
    this.posicao = new VD.Vetor2D(limites.x + (limites.largura - this.largura) / 2,
                                  limites.y + (limites.altura - this.altura) / 2);
  }

  /* direcao: Vetor2D cru do InputManager; dt em segundos.
     RF-15: deslocamento = velocidade x dt, igual a 30 ou a 144 FPS.
     RF-16: normalizar() deixa a diagonal na mesma velocidade da reta. */
  mover(direcao, dt, limites) {
    const unitario = direcao.normalizar();
    const passo = unitario.escalar(this.velocidade * dt);
    this.posicao = this.posicao.somar(passo);
    this.distanciaPercorrida += passo.magnitude();
    this.limitarAoCenario(limites);
    this.atualizarDirecao(direcao);
    if (this.sprite) this.sprite.atualizar(dt);
  }

  /* RF-14: o avatar nunca sai da area de jogo. */
  limitarAoCenario(limites) {
    const x = Math.min(Math.max(this.posicao.x, limites.x), limites.x + limites.largura - this.largura);
    const y = Math.min(Math.max(this.posicao.y, limites.y), limites.y + limites.altura - this.altura);
    this.posicao = new VD.Vetor2D(x, y);
  }

  atualizarDirecao(direcao) {
    const D = VD.Direcao;
    let nova;
    if (direcao.x === 0 && direcao.y === 0) nova = D.PARADO;
    else if (Math.abs(direcao.x) > Math.abs(direcao.y)) nova = direcao.x > 0 ? D.DIREITA : D.ESQUERDA;
    else nova = direcao.y > 0 ? D.BAIXO : D.CIMA;
    if (nova !== D.PARADO) this.direcao = nova;
    if (this.sprite) this.sprite.definirAnimacao(nova);
  }

  /* Caixa de colisao um pouco menor que o desenho: o quadro 32x32 tem
     bordas transparentes, e colisao "no ar" parece injusta. */
  obterRetangulo() {
    const recuo = 6 * this.escala / 2;
    return new VD.Retangulo(this.posicao.x + recuo, this.posicao.y + recuo,
                            this.largura - 2 * recuo, this.altura - 2 * recuo);
  }

  desenhar(ctx) {
    if (this.sprite) this.sprite.desenhar(ctx, this.posicao.x, this.posicao.y, this.escala);
  }
};
