/* ==========================================================================
   Fase - configuracao de uma fase + o banco de mensagens dela.
   Os numeros (duracao, intervalo, proporcao) sao DADO, vindo de
   js/dominio/fases.js: ajustar a dificuldade nao exige tocar no codigo.
   ========================================================================== */
var VD = VD || {};

VD.Fase = class Fase {
  constructor(dados, banco) {
    this.numero = dados.numero;
    this.nome = dados.nome;
    this.ambiente = dados.ambiente;
    this.duracaoSegundos = dados.duracao_segundos;
    this.intervaloGeracao = dados.intervalo_geracao_ms / 1000;   /* em segundos */
    this.proporcaoGolpes = dados.proporcao_golpes;
    this.bancoDeMensagens = banco.filter(function (m) { return m.numero_fase === dados.numero; });
    this.ultimoSorteado = null;
  }

  /* Sorteia o tipo pela proporcao da fase e, dentro do tipo, uma mensagem
     que nao esteja na tela agora nem tenha acabado de sair (variedade).
     `aleatorio` pode ser trocado nos testes por uma funcao previsivel. */
  sortearMensagem(idsEmUso, aleatorio) {
    const rnd = aleatorio || Math.random;
    const tipo = rnd() < this.proporcaoGolpes ? VD.TipoMensagem.GOLPE : VD.TipoMensagem.LEGITIMA;
    const ocupados = idsEmUso || [];
    const ultimo = this.ultimoSorteado;
    let candidatas = this.bancoDeMensagens.filter(function (m) {
      return m.tipo === tipo && ocupados.indexOf(m.id_mensagem) < 0 && m.id_mensagem !== ultimo;
    });
    if (candidatas.length === 0) {
      candidatas = this.bancoDeMensagens.filter(function (m) {
        return ocupados.indexOf(m.id_mensagem) < 0;
      });
    }
    if (candidatas.length === 0) return null;
    const escolhida = candidatas[Math.floor(rnd() * candidatas.length)];
    this.ultimoSorteado = escolhida.id_mensagem;
    return escolhida;
  }

  obterConfiguracao() {
    return { numero: this.numero, nome: this.nome, duracaoSegundos: this.duracaoSegundos,
             intervaloGeracao: this.intervaloGeracao, proporcaoGolpes: this.proporcaoGolpes };
  }
};
