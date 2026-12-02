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
    const limpo = (apelido || "").trim();
    if (limpo.length === 0) return "Escreva um apelido para continuar.";
    if (limpo.length < 2) return "O apelido precisa ter pelo menos 2 letras.";
    if (limpo.length > 20) return "O apelido pode ter no máximo 20 letras.";
    const igual = (existentes || []).some(function (a) {
      return a.toLocaleLowerCase("pt-BR") === limpo.toLocaleLowerCase("pt-BR");
    });
    if (igual) return "Já existe alguém com esse apelido. Escolha o seu nome na lista acima ou use outro apelido.";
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
