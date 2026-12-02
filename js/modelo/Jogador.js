/* ==========================================================================
   Jogador - o PERFIL da pessoa (persistido). Nao confundir com Avatar, o
   boneco na tela (Diagrama de Classes 1.1).
   ========================================================================== */
var VD = VD || {};

VD.Jogador = class Jogador {
  constructor(dados) {
    this.id = dados.id || VD.Jogador.novoId();
    this.apelido = dados.apelido;
    this.criadoEm = dados.criadoEm || new Date().toISOString();
    this.tutorialVisto = dados.tutorialVisto === true;
    this.mudo = dados.mudo === true;
  }

  /* crypto.randomUUID so existe em contexto seguro; aberto por file:// em
     alguns navegadores ele falta, por isso ha uma reserva. */
  static novoId() {
    if (window.crypto && typeof window.crypto.randomUUID === "function") {
      try { return window.crypto.randomUUID(); } catch (e) { /* segue para a reserva */ }
    }
    return "j-" + Date.now().toString(36) + "-" + Math.random().toString(36).slice(2, 10);
  }

  /* RN-01 e RN-02. Devolve null se estiver tudo certo, ou o motivo em
     linguagem do dia a dia (RF-05). `existentes` = apelidos ja usados. */
  static validarApelido(apelido, existentes) {
    /* Mensagens e regras do catalogo (RN-01, RN-02) e da TD-02: tamanho de
       2 a 20 depois do trim; unicidade exata, como UNIQUE(apelido) no DDL. */
    const limpo = (apelido || "").trim();
    if (limpo.length < 2 || limpo.length > 20) return "O apelido precisa ter entre 2 e 20 letras";
    if ((existentes || []).indexOf(limpo) >= 0) return "Este apelido já está sendo usado. Escolha outro.";
    return null;
  }

  obterApelido() {
    return this.apelido;
  }

  marcarTutorialVisto() {
    this.tutorialVisto = true;
  }

  paraDados() {
    return { id: this.id, apelido: this.apelido, criadoEm: this.criadoEm,
             tutorialVisto: this.tutorialVisto, mudo: this.mudo };
  }
};
