/* ==========================================================================
   Vetor2D - par (x, y) imutavel.
   normalizar() existe por causa do RF-16: sem ele, andar na diagonal seria
   raiz de 2 (~1,41x) mais rapido que andar reto.
   ========================================================================== */
var VD = VD || {};

VD.Vetor2D = class Vetor2D {
  constructor(x, y) {
    this.x = x || 0;
    this.y = y || 0;
  }

  somar(outro) {
    return new VD.Vetor2D(this.x + outro.x, this.y + outro.y);
  }

  escalar(fator) {
    return new VD.Vetor2D(this.x * fator, this.y * fator);
  }

  magnitude() {
    return Math.sqrt(this.x * this.x + this.y * this.y);
  }

  normalizar() {
    const m = this.magnitude();
    return m === 0 ? new VD.Vetor2D(0, 0) : new VD.Vetor2D(this.x / m, this.y / m);
  }
};
