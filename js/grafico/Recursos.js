/* ==========================================================================
   Recursos - cores e imagens que o canvas usa.
   --------------------------------------------------------------------------
   As cores sao lidas de css/tokens.css: o canvas usa a MESMA fonte de
   verdade que o CSS, sem redigitar nenhum valor (regra do projeto). As
   imagens carregam sozinhas; quem precisa delas as busca quando existirem.
   ========================================================================== */
var VD = VD || {};

VD.Recursos = class Recursos {
  constructor(documento) {
    this.doc = documento;
    this.imagens = {};
    this.cores = {};
  }

  lerCores() {
    const css = getComputedStyle(this.doc.documentElement);
    const ler = function (nome, reserva) { return (css.getPropertyValue(nome) || reserva).trim(); };
    this.cores = {
      texto: ler("--texto", "#1A1A1A"),
      textoSuave: ler("--texto-suave", "#3D3D3D"),
      legitima: ler("--legitima", "#1B5E20"),
      golpe: ler("--golpe", "#8B1A1A"),
      cenario: ler("--cenario", "#E8E2D4"),
      destaque: ler("--destaque", "#0D47A1")
    };
    return this.cores;
  }

  /* aoCarregar(nome, imagem) e chamada para cada imagem que termina de carregar. */
  carregarImagens(aoCarregar) {
    const self = this;
    const arquivos = {
      avatar: "assets/sprites/avatar.png",
      mensagemLegitima: "assets/sprites/mensagem-legitima.png",
      mensagemGolpe: "assets/sprites/mensagem-golpe.png",
      fase1: "assets/sprites/cenario-fase1.png",
      fase2: "assets/sprites/cenario-fase2.png",
      fase3: "assets/sprites/cenario-fase3.png"
    };
    Object.keys(arquivos).forEach(function (nome) {
      const img = new Image();
      img.onload = function () {
        self.imagens[nome] = img;
        if (aoCarregar) aoCarregar(nome, img);
      };
      img.src = arquivos[nome];
    });
  }

  novoAvatar() {
    const sprite = new VD.Sprite(null, VD.CONFIG.TAMANHO_QUADRO, VD.CONFIG.TAMANHO_QUADRO, 8);
    const self = this;
    /* a imagem pode terminar de carregar depois: o sprite a busca quando existir */
    Object.defineProperty(sprite, "imagem", { get: function () { return self.imagens.avatar || null; } });
    return new VD.Avatar(sprite, VD.CONFIG.ESCALA_SPRITE);
  }
};
