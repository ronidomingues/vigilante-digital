/* ==========================================================================
   GerenciadorAudio - efeitos sonoros (RF-49, RF-50, RF-51).
   --------------------------------------------------------------------------
   Usa HTMLAudioElement, e nao Web Audio com requisicao de arquivo: ler
   arquivo local por requisicao e bloqueado em file://, e o jogo precisa
   abrir por duplo clique (RNF-22, AR-05). Os .wav sao sintetizados por ferramentas/gerar_audio.py.

   RF-51 / R-16: navegadores bloqueiam som antes do primeiro gesto do
   usuario. Por isso nada e carregado ate inicializar(), chamada quando o
   InputManager avisa do primeiro clique ou tecla.

   RNF-37: se o navegador recusar o som, o jogo segue em silencio, sem
   erro no console - toda reproducao tem a promessa tratada.
   ========================================================================== */
var VD = VD || {};

VD.GerenciadorAudio = class GerenciadorAudio {
  constructor(pasta) {
    this.pasta = pasta || "assets/audio/";
    this.nomes = ["acerto", "erro", "cartao", "clique", "vitoria", "derrota"];
    this.sons = new Map();
    this.mudo = false;
    this.inicializado = false;
  }

  inicializar() {
    if (this.inicializado) return;
    this.inicializado = true;
    if (typeof Audio === "undefined") return;
    const self = this;
    this.nomes.forEach(function (nome) {
      try {
        const audio = new Audio(self.pasta + nome + ".wav");
        audio.preload = "auto";
        audio.volume = 0.6;      /* nunca no maximo: RF-28 proibe som agressivo */
        self.sons.set(nome, audio);
      } catch (e) { /* sem audio: segue em silencio */ }
    });
  }

  tocar(nome) {
    if (this.mudo || !this.inicializado) return;
    const audio = this.sons.get(nome);
    if (!audio) return;
    try {
      audio.currentTime = 0;
      const promessa = audio.play();
      if (promessa && typeof promessa.catch === "function") promessa.catch(function () {});
    } catch (e) { /* idem */ }
  }

  definirMudo(mudo) {
    this.mudo = mudo === true;
  }

  alternarMudo() {
    this.mudo = !this.mudo;
    return this.mudo;
  }
};
