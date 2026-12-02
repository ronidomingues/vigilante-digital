/* ==========================================================================
   Mensagem - uma mensagem ATIVA na area de jogo.
   --------------------------------------------------------------------------
   "Golpe" e atributo (tipo), nao subclasse: legitima e golpe se movem,
   colidem e se desenham igual; so o efeito da colisao muda, e isso e
   responsabilidade da Partida (Diagrama de Classes 1.2).

   O desenho segue o RNF-06 - tres canais redundantes, a cor por ultimo:
     LEGITIMA -> icone de visto + borda continua + verde
     GOLPE    -> icone de exclamacao + borda tracejada + vermelho
   ========================================================================== */
var VD = VD || {};

VD.Mensagem = class Mensagem {
  /* modelo: item de VD.bancoDeMensagens; sinal: SinalDeAlerta ou null */
  constructor(modelo, sinal, posicao, layout, tempoDeVida) {
    this.id = modelo.id_mensagem;
    this.remetente = modelo.remetente;
    this.texto = modelo.texto;
    this.tipo = modelo.tipo;
    this.sinal = sinal;
    this.posicao = posicao;
    this.layout = layout;          /* {largura, altura, linhasRemetente, linhasTexto, ...} */
    this.tempoDeVida = tempoDeVida;
    this.idade = 0;
  }

  ehGolpe() {
    return this.tipo === VD.TipoMensagem.GOLPE;
  }

  envelhecer(dt) {
    this.idade += dt;
  }

  expirou() {
    return this.idade >= this.tempoDeVida;
  }

  obterRetangulo() {
    return new VD.Retangulo(this.posicao.x, this.posicao.y, this.layout.largura, this.layout.altura);
  }

  /* ---------------------------------------------------------------- layout
     Mede o texto e quebra em linhas UMA vez, na criacao. Medir a cada quadro
     custaria caro e nao muda nada. */
  static medir(ctx, modelo, larguraMax, fonte) {
    const pad = 12, icone = 32, folga = 8;
    const larguraTexto = larguraMax - 2 * pad - icone - folga;
    ctx.font = "700 " + fonte + "px " + VD.Mensagem.FAMILIA;
    const linhasRemetente = VD.Mensagem.quebrar(ctx, modelo.remetente, larguraTexto, 1);
    ctx.font = "400 " + fonte + "px " + VD.Mensagem.FAMILIA;
    const linhasTexto = VD.Mensagem.quebrar(ctx, modelo.texto, larguraTexto, 3);
    const alturaLinha = Math.round(fonte * 1.3);
    const altura = Math.max(icone, (linhasRemetente.length + linhasTexto.length) * alturaLinha) + 2 * pad;
    return { largura: larguraMax, altura: altura, pad: pad, icone: icone, folga: folga,
             fonte: fonte, alturaLinha: alturaLinha,
             linhasRemetente: linhasRemetente, linhasTexto: linhasTexto };
  }

  /* Quebra por palavras; se passar do limite de linhas, corta com reticencias. */
  static quebrar(ctx, texto, largura, maxLinhas) {
    /* palavra maior que a linha inteira (um e-mail, um endereco) e partida
       em pedacos; sem isso ela vazaria para fora do cartao */
    const palavras = [];
    texto.split(/\s+/).forEach(function (p) {
      while (p.length > 1 && ctx.measureText(p).width > largura) {
        let n = p.length - 1;
        while (n > 1 && ctx.measureText(p.slice(0, n)).width > largura) n--;
        palavras.push(p.slice(0, n));
        p = p.slice(n);
      }
      palavras.push(p);
    });
    const linhas = [];
    let atual = "";
    for (let i = 0; i < palavras.length; i++) {
      const tentativa = atual ? atual + " " + palavras[i] : palavras[i];
      if (ctx.measureText(tentativa).width <= largura || !atual) {
        atual = tentativa;
      } else {
        linhas.push(atual);
        atual = palavras[i];
      }
    }
    if (atual) linhas.push(atual);
    if (linhas.length > maxLinhas) {
      const cortadas = linhas.slice(0, maxLinhas);
      let ultima = cortadas[maxLinhas - 1];
      while (ultima.length > 1 && ctx.measureText(ultima + "…").width > largura) {
        ultima = ultima.slice(0, -1);
      }
      cortadas[maxLinhas - 1] = ultima.replace(/\s+$/, "") + "…";
      return cortadas;
    }
    return linhas;
  }

  /* ---------------------------------------------------------------- desenho */
  desenhar(ctx, cores, imagens) {
    const L = this.layout, x = Math.round(this.posicao.x), y = Math.round(this.posicao.y);
    const golpe = this.ehGolpe();
    const corBorda = golpe ? cores.golpe : cores.legitima;

    /* Some devagar no ultimo segundo, sem piscar (RNF-12). */
    const restante = this.tempoDeVida - this.idade;
    ctx.save();
    ctx.globalAlpha = restante < 1 ? Math.max(0.25, restante) : 1;

    ctx.fillStyle = "#FFFFFF";
    ctx.beginPath();
    VD.Mensagem.retanguloArredondado(ctx, x, y, L.largura, L.altura, golpe ? 0 : 8);   /* Guia: golpe com canto reto */
    ctx.fill();

    ctx.lineWidth = golpe ? 4 : 3;
    ctx.strokeStyle = corBorda;
    ctx.setLineDash(golpe ? [10, 6] : []);
    ctx.stroke();
    ctx.setLineDash([]);

    const img = golpe ? imagens.mensagemGolpe : imagens.mensagemLegitima;
    if (img) ctx.drawImage(img, x + L.pad, y + L.pad, L.icone, L.icone);

    const tx = x + L.pad + L.icone + L.folga;
    let ty = y + L.pad;
    ctx.textBaseline = "top";
    ctx.fillStyle = cores.texto;
    ctx.font = "700 " + L.fonte + "px " + VD.Mensagem.FAMILIA;
    L.linhasRemetente.forEach(function (linha) { ctx.fillText(linha, tx, ty); ty += L.alturaLinha; });
    ctx.font = "400 " + L.fonte + "px " + VD.Mensagem.FAMILIA;
    ctx.fillStyle = cores.textoSuave;
    L.linhasTexto.forEach(function (linha) { ctx.fillText(linha, tx, ty); ty += L.alturaLinha; });
    ctx.restore();
  }

  static retanguloArredondado(ctx, x, y, w, h, r) {
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  }
};

VD.Mensagem.FAMILIA = '"Atkinson Hyperlegible", Verdana, Tahoma, sans-serif';
