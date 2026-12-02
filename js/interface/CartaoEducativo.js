/* ==========================================================================
   CartaoEducativo - o proposito do produto (RF-25 a RF-28, RN-16).
   --------------------------------------------------------------------------
   Estrutura pedagogica fixa (Wireframes, Tela 4):
     1. o que aconteceu   "Esta era falsa"
     2. qual a mensagem   repete o texto (ancora o aprendizado)
     3. qual o sinal      nomeia o padrao - e o que se memoriza
     4. por que           a explicacao em linguagem do dia a dia
     5. confirmacao       "Entendi" - a pessoa fecha ativamente

   E desenhado em HTML, e nao no canvas, de proposito: leitor de tela,
   zoom de 200% (RNF-07) e foco do teclado funcionam sem esforco.
   Nada aqui pisca nem acusa (RF-28, RN-17).
   ========================================================================== */
var VD = VD || {};

VD.CartaoEducativo = class CartaoEducativo {
  constructor(documento) {
    const $ = function (id) { return documento.getElementById(id); };
    this.raiz = $("cartao");
    this.remetente = $("cartao-remetente");
    this.texto = $("cartao-texto");
    this.nomeSinal = $("cartao-sinal");
    this.icone = $("cartao-icone");
    this.explicacao = $("cartao-explicacao");
    this.vidas = $("cartao-vidas");
    this.botao = $("cartao-entendi");
    this.sinal = null;
    this.visivel = false;
    this.abertoEm = 0;
    this.aoFechar = null;

    const self = this;
    this.botao.addEventListener("click", function () { self.fechar(); });
    /* "toque na tela": tocar fora da caixa tambem fecha */
    this.raiz.addEventListener("click", function (e) {
      if (e.target === self.raiz) self.tentarFechar();
    });
  }

  /* mensagem: Mensagem do tipo GOLPE; vidas: vidas que sobraram */
  exibir(mensagem, vidas, aoFechar) {
    this.sinal = mensagem.sinal;
    this.remetente.textContent = "De: " + mensagem.remetente;
    this.texto.textContent = mensagem.texto;
    this.nomeSinal.textContent = this.sinal.nome;
    this.icone.style.backgroundPosition = (-64 * this.sinal.indice) + "px 0";
    this.explicacao.textContent = this.sinal.obterExplicacao();
    this.vidas.textContent = vidas === 0
      ? "Suas vidas acabaram nesta partida. Ao fechar este cartão, você vê o resumo."
      : (vidas === 1 ? "Resta 1 vida." : "Restam " + vidas + " vidas.");
    this.aoFechar = aoFechar;
    this.visivel = true;
    this.abertoEm = Date.now();
    this.raiz.hidden = false;
    this.botao.focus();
  }

  /* Tecla qualquer so fecha depois de um instante: quem estava segurando a
     seta para andar nao pode fechar o cartao sem ter lido. */
  tentarFechar() {
    if (this.visivel && Date.now() - this.abertoEm >= VD.CONFIG.ATRASO_FECHAR_CARTAO_MS) this.fechar();
  }

  fechar() {
    if (!this.visivel) return;
    this.visivel = false;
    this.raiz.hidden = true;
    const callback = this.aoFechar;
    this.aoFechar = null;
    if (callback) callback();
  }

  estaVisivel() {
    return this.visivel;
  }
};
