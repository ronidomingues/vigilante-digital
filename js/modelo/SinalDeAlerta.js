/* ==========================================================================
   SinalDeAlerta - um dos 5 padroes de golpe que o jogo ensina (S1 a S5).
   O texto vem de js/dominio/sinaisDeAlerta.js; esta classe so o embrulha.
   ========================================================================== */
var VD = VD || {};

VD.SinalDeAlerta = class SinalDeAlerta {
  constructor(dados, indice) {
    this.codigo = dados.codigo;
    this.nome = dados.nome;
    this.explicacao = dados.explicacao;
    this.exemplo = dados.exemplo;
    this.indice = indice;          /* coluna do icone em assets/sprites/sinais.png */
  }

  obterExplicacao() {
    return this.explicacao;
  }

  /* Constroi o catalogo {S1: SinalDeAlerta, ...} a partir dos dados. */
  static catalogo(lista) {
    const mapa = {};
    lista.forEach(function (dados, i) { mapa[dados.codigo] = new VD.SinalDeAlerta(dados, i); });
    return mapa;
  }
};
