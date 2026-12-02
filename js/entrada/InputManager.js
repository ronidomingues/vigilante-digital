/* ==========================================================================
   InputManager - abstracao de entrada (RNF-33, padrao Strategy).
   --------------------------------------------------------------------------
   Nenhuma classe do jogo le tecla ou toque diretamente: elas perguntam ao
   InputManager "qual direcao?" ou "o comando X foi acionado?". Quem traduz
   evento do navegador em comando sao as fontes (TecladoInput, ToqueInput).
   Assim o conflito da Ata E01 (ementa pede teclado, publico usa celular)
   se resolve sem nenhum if espalhado pelo jogo.
   ========================================================================== */
var VD = VD || {};

VD.InputManager = class InputManager {
  constructor() {
    this.comandos = new Map();   /* Comando -> boolean (pressionado agora) */
    this.fontes = [];
    this.ouvintes = [];          /* recebem cada acionamento discreto */
  }

  registrarFonte(fonte) {
    this.fontes.push(fonte);
    fonte.conectar(this);
  }

  /* Chamado pelas fontes. `pressionado` = true na descida, false na subida. */
  definir(comando, pressionado) {
    const antes = this.comandos.get(comando) === true;
    this.comandos.set(comando, pressionado);
    if (pressionado && !antes) this.emitir(comando);
  }

  /* Acionamento sem estado de "segurar" (ex.: qualquer tecla fecha o cartao). */
  emitir(comando) {
    this.ouvintes.forEach(function (fn) { fn(comando); });
  }

  aoAcionar(fn) {
    this.ouvintes.push(fn);
  }

  /* RF-51: o navegador so libera o audio depois de um gesto do jogador. Como
     so o InputManager ouve teclado e toque (RNF-33, AR-01), e ele quem avisa
     do primeiro gesto; o aviso acontece uma vez e os ouvintes saem. */
  aoPrimeiroGesto(alvo, fn) {
    const tipos = ["pointerdown", "keydown"];
    function uma() {
      tipos.forEach(function (t) { alvo.removeEventListener(t, uma, true); });
      fn();
    }
    tipos.forEach(function (t) { alvo.addEventListener(t, uma, true); });
  }

  estaPressionado(comando) {
    return this.comandos.get(comando) === true;
  }

  /* Vetor de direcao a partir dos comandos segurados; diagonal e normalizada
     depois, pelo Avatar (RF-16). */
  obterDirecao() {
    const C = VD.Comando;
    let x = 0, y = 0;
    if (this.estaPressionado(C.ESQUERDA)) x -= 1;
    if (this.estaPressionado(C.DIREITA)) x += 1;
    if (this.estaPressionado(C.CIMA)) y -= 1;
    if (this.estaPressionado(C.BAIXO)) y += 1;
    return new VD.Vetor2D(x, y);
  }

  /* Solta tudo: usado ao abrir o cartao, pausar ou trocar de tela, para o
     avatar nao continuar andando sozinho com uma tecla "presa". */
  limpar() {
    this.comandos.clear();
  }
};
