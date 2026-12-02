/* ==========================================================================
   DesempenhoPorSinal - classe ASSOCIATIVA entre Jogador e SinalDeAlerta.
   acertos = golpes daquele sinal que a pessoa evitou (deixou sumir);
   erros   = golpes daquele sinal em que ela encostou.
   Acumula ao longo de todas as partidas (RN-22).
   ========================================================================== */
var VD = VD || {};

VD.DesempenhoPorSinal = class DesempenhoPorSinal {
  constructor(dados) {
    this.idJogador = dados.idJogador;
    this.codigoSinal = dados.codigoSinal;
    this.acertos = dados.acertos || 0;
    this.erros = dados.erros || 0;
  }

  /* null quando o sinal ainda nao apareceu: "sem dado" e diferente de 0%. */
  taxaAcerto() {
    const total = this.acertos + this.erros;
    return total === 0 ? null : this.acertos / total;
  }

  incrementarAcerto(n) {
    this.acertos += (n === undefined ? 1 : n);
  }

  incrementarErro(n) {
    this.erros += (n === undefined ? 1 : n);
  }

  paraDados() {
    return { idJogador: this.idJogador, codigoSinal: this.codigoSinal,
             acertos: this.acertos, erros: this.erros };
  }
};
