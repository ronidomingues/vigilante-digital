/* ==========================================================================
   Cenario - a area de jogo: dimensoes, limites e fundo de cada fase.
   ========================================================================== */
var VD = VD || {};

VD.Cenario = class Cenario {
  constructor(largura, altura) {
    this.largura = largura;
    this.altura = altura;
    this.fundo = null;
    this.padrao = null;
  }

  redimensionar(largura, altura) {
    this.largura = largura;
    this.altura = altura;
  }

  definirFundo(imagem) {
    this.fundo = imagem;
    this.padrao = null;     /* recriado no proximo desenho */
  }

  obterLimites() {
    return new VD.Retangulo(0, 0, this.largura, this.altura);
  }

  /* RF-17 / RN-08: procura, por sorteio, uma posicao onde o retangulo
     largura x altura nao encoste em nenhum dos `ocupados`. Desiste depois
     de 40 tentativas e devolve null: melhor pular uma geracao do que
     empilhar mensagens ilegiveis. */
  posicaoLivre(largura, altura, ocupados, aleatorio) {
    const rnd = aleatorio || Math.random;
    const margem = 8;
    const maxX = this.largura - largura - margem;
    const maxY = this.altura - altura - margem;
    if (maxX < margem || maxY < margem) return null;
    for (let t = 0; t < 40; t++) {
      const x = margem + rnd() * (maxX - margem);
      const y = margem + rnd() * (maxY - margem);
      const candidato = new VD.Retangulo(x, y, largura, altura).expandir(margem);
      const livre = ocupados.every(function (r) { return !VD.DetectorColisao.aabb(candidato, r); });
      if (livre) return new VD.Vetor2D(x, y);
    }
    return null;
  }

  /* Primeiro a cor solida, depois a textura: o PNG do cenario tem pixels
     transparentes, e sem a cor por baixo o quadro anterior nao seria
     apagado (o avatar deixaria rastro). */
  desenhar(ctx, corBase) {
    ctx.fillStyle = corBase;
    ctx.fillRect(0, 0, this.largura, this.altura);
    if (this.fundo) {
      if (!this.padrao) this.padrao = ctx.createPattern(this.fundo, "repeat");
      ctx.fillStyle = this.padrao;
      ctx.fillRect(0, 0, this.largura, this.altura);
    }
  }
};
