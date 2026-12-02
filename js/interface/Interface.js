/* ==========================================================================
   Interface - monta e preenche as telas em HTML.
   --------------------------------------------------------------------------
   Sabe ONDE as coisas aparecem; nao sabe QUANDO (isso e o Jogo) nem as
   REGRAS (isso e a Partida e o Repositorio).

   RNF-30: todo texto que veio do jogador (o apelido) entra por
   textContent, nunca por innerHTML. Um apelido "<script>..." aparece
   como texto e nao e executado.
   ========================================================================== */
var VD = VD || {};

VD.Interface = class Interface {
  constructor(documento) {
    this.doc = documento;
    this.telas = Array.prototype.slice.call(documento.querySelectorAll(".tela"));
  }

  el(id) {
    return this.doc.getElementById(id);
  }

  criar(tag, classe, texto) {
    const e = this.doc.createElement(tag);
    if (classe) e.className = classe;
    if (texto !== undefined) e.textContent = texto;
    return e;
  }

  /* ------------------------------------------------------------ telas */
  mostrar(idTela, focar) {
    this.telas.forEach(function (t) { t.hidden = t.id !== idTela; });
    window.scrollTo(0, 0);
    if (focar !== false) {
      const tela = this.el(idTela);
      const alvo = tela.querySelector("[tabindex='-1']") || tela.querySelector("h1, h2");
      if (alvo) {
        if (!alvo.hasAttribute("tabindex")) alvo.setAttribute("tabindex", "-1");
        alvo.focus({ preventScroll: true });
      }
    }
  }

  anunciar(texto) {
    const regiao = this.el("anuncio");
    regiao.textContent = "";
    setTimeout(function () { regiao.textContent = texto; }, 30);
  }

  /* ------------------------------------------------------------ perfil */
  preencherPerfis(jogadores, aoEscolher) {
    const lista = this.el("lista-perfis");
    lista.textContent = "";
    this.el("bloco-perfis").hidden = jogadores.length === 0;
    this.el("form-apelido").querySelector("label").textContent =
      jogadores.length === 0 ? "Escreva um apelido para começar:" : "Escreva um apelido novo:";
    const self = this;
    jogadores.forEach(function (j) {
      const li = self.criar("li");
      const botao = self.criar("button", "botao secundario", j.apelido);
      botao.type = "button";
      botao.addEventListener("click", function () { aoEscolher(j); });
      li.appendChild(botao);
      lista.appendChild(li);
    });
  }

  mostrarErroApelido(mensagem) {
    const campo = this.el("campo-apelido");
    this.el("erro-apelido").textContent = mensagem || "";
    campo.setAttribute("aria-invalid", mensagem ? "true" : "false");
    if (mensagem) campo.focus();
  }

  /* ------------------------------------------------------------ fases */
  preencherFases(fases, aoEscolher) {
    const lista = this.el("lista-fases");
    lista.textContent = "";
    const self = this;
    fases.forEach(function (f) {
      const li = self.criar("li");
      const botao = self.criar("button", "botao botao-fase");
      botao.type = "button";
      botao.appendChild(self.criar("span", "numero", "Fase " + f.numero));
      botao.appendChild(self.criar("span", "nome", f.nome));
      botao.appendChild(self.criar("span", "ambiente", f.ambiente + " · " + f.duracaoSegundos + " segundos"));
      botao.addEventListener("click", function () { aoEscolher(f); });
      li.appendChild(botao);
      lista.appendChild(li);
    });
  }

  definirApelidoAtivo(apelido) {
    this.el("apelido-ativo").textContent = apelido;
  }

  atualizarBotoesSom(mudo) {
    Array.prototype.forEach.call(this.doc.querySelectorAll("[data-acao='som']"), function (b) {
      b.textContent = mudo ? "Som: desligado" : "Som: ligado";
      b.setAttribute("aria-pressed", mudo ? "true" : "false");
    });
  }

  /* ------------------------------------------------------------ D-pad */
  montarDpad(container) {
    const rotulos = { CIMA: "Andar para cima", BAIXO: "Andar para baixo",
                      ESQUERDA: "Andar para a esquerda", DIREITA: "Andar para a direita" };
    const self = this;
    Object.keys(rotulos).forEach(function (comando) {
      const b = self.criar("button");
      b.type = "button";
      b.dataset.comando = comando;
      b.setAttribute("aria-label", rotulos[comando]);
      container.appendChild(b);
    });
  }

  /* ------------------------------------------------------------ HUD */
  atualizarHud(partida) {
    this.el("hud-vidas").textContent = String(partida.vidas);
    this.el("hud-pontos").textContent = String(partida.pontos);
    this.el("hud-tempo").textContent = VD.Interface.formatarTempo(partida.tempoRestante);
  }

  static formatarTempo(segundos) {
    const s = Math.ceil(segundos);
    const m = Math.floor(s / 60);
    const r = s % 60;
    return m + ":" + (r < 10 ? "0" : "") + r;
  }

  /* ------------------------------------------------------------ tutorial */
  mostrarPassoTutorial(passo, total, sinal, podeAvancar) {
    this.el("passo-tutorial").textContent = "Passo " + (passo + 1) + " de " + total;
    const bolinhas = this.el("bolinhas-tutorial");
    bolinhas.textContent = "";
    for (let i = 0; i < total; i++) {
      bolinhas.appendChild(this.criar("li", i <= passo ? "feita" : ""));
    }
    const pratica = passo === 0;
    this.el("tutorial-pratica").hidden = !pratica;
    this.el("tutorial-sinal").hidden = pratica;
    const titulo = this.el("titulo-tutorial");
    if (pratica) {
      titulo.textContent = "Primeiro, aprenda a andar";
    } else {
      titulo.textContent = "Sinal de golpe " + passo + " de 5: " + sinal.nome;
      this.el("icone-sinal-tutorial").style.backgroundPosition = (-64 * sinal.indice) + "px 0";
      this.el("explicacao-tutorial").textContent = sinal.explicacao;
      this.el("exemplo-tutorial").textContent = sinal.exemplo;
    }
    const botao = this.el("botao-proximo");
    botao.textContent = passo === total - 1 ? "Escolher a fase" : "Próximo";
    this.liberarProximo(podeAvancar);
    titulo.focus({ preventScroll: true });
  }

  liberarProximo(pode) {
    const botao = this.el("botao-proximo");
    botao.disabled = !pode;
    this.el("instrucao-pratica").textContent = pode
      ? "Muito bem! Agora aperte “Próximo”."
      : "Use as setas do teclado (ou as teclas W, A, S, D) para andar. No celular, toque nas setas da tela. Experimente agora.";
  }
};
