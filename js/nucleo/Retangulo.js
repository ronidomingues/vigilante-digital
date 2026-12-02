/* ==========================================================================
   Retangulo - caixa alinhada aos eixos, usada na colisao e no posicionamento.
   ========================================================================== */
var VD = VD || {};

VD.Retangulo = class Retangulo {
  constructor(x, y, largura, altura) {
    this.x = x;
    this.y = y;
    this.largura = largura;
    this.altura = altura;
  }

  /* Devolve um retangulo maior (ou menor, com margem negativa) em volta deste. */
  expandir(margem) {
    return new VD.Retangulo(this.x - margem, this.y - margem,
                            this.largura + 2 * margem, this.altura + 2 * margem);
  }
};
