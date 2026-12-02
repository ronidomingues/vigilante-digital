/* ==========================================================================
   Vigilante Digital - Enumeracoes e configuracao do motor
   --------------------------------------------------------------------------
   As enumeracoes espelham a secao 5 do Diagrama de Classes. Object.freeze
   impede que algum trecho do codigo crie, por engano, um estado novo.

   CONFIG reune os numeros do motor que NAO sao conteudo educativo. O que e
   ritmo de fase (intervalo, proporcao, duracao) mora em js/dominio/fases.js,
   porque sera ajustado depois do teste com usuario (AR-04).
   ========================================================================== */
var VD = VD || {};

VD.TipoMensagem = Object.freeze({ LEGITIMA: "LEGITIMA", GOLPE: "GOLPE" });

VD.Direcao = Object.freeze({
  CIMA: "CIMA", BAIXO: "BAIXO", ESQUERDA: "ESQUERDA", DIREITA: "DIREITA", PARADO: "PARADO"
});

VD.Comando = Object.freeze({
  CIMA: "CIMA", BAIXO: "BAIXO", ESQUERDA: "ESQUERDA", DIREITA: "DIREITA",
  CONFIRMAR: "CONFIRMAR", PAUSAR: "PAUSAR"
});

VD.EstadoJogo = Object.freeze({
  MENU: "MENU",                     /* tela de perfil (Tela 1) */
  SELECAO_PERFIL: "SELECAO_PERFIL", /* escolha de fase com perfil ativo (Tela 6) */
  TUTORIAL: "TUTORIAL",
  JOGANDO: "JOGANDO",
  PAUSADO: "PAUSADO",
  FEEDBACK: "FEEDBACK",             /* cartao educativo aberto */
  FIM_DE_PARTIDA: "FIM_DE_PARTIDA",
  RANKING: "RANKING",
  DESEMPENHO: "DESEMPENHO"
});

VD.ResultadoPartida = Object.freeze({
  VITORIA: "VITORIA", DERROTA: "DERROTA", ABANDONADA: "ABANDONADA"
});

VD.CONFIG = Object.freeze({
  VIDAS_INICIAIS: 3,             /* RN-11 */
  PONTOS_POR_ACERTO: 10,         /* RN-09 */
  VELOCIDADE_AVATAR: 170,        /* px/s - calibrada para reacao do publico 50+ (RNF-10) */
  ESCALA_SPRITE: 2,              /* inteira, nunca fracionada (tokens.json) */
  TAMANHO_QUADRO: 32,            /* px de cada quadro do spritesheet */
  TEMPO_DE_VIDA_MENSAGEM: 8,     /* s - RF-24 */
  MAX_MENSAGENS_ATIVAS: 4,
  MAX_MENSAGENS_TELA_PEQUENA: 3,
  RETENCAO_PARTIDAS: 50,         /* RN-20 */
  TAMANHO_RANKING: 5,            /* RF-40 */
  DT_MAXIMO: 0.05,               /* s - evita "teletransporte" apos troca de aba */
  LIMIAR_RECONHECE_BEM: 0.7,     /* taxa a partir da qual o diagnostico elogia */
  ATRASO_FECHAR_CARTAO_MS: 600   /* impede que a tecla segurada feche o cartao sem leitura */
});
