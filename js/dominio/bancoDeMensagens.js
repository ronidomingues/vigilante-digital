/* ==========================================================================
   Vigilante Digital - Banco de conteudo educativo
   --------------------------------------------------------------------------
   Espelha a tabela `mensagem` de docs/dados/03-modelo-fisico-e-DDL.md

   AR-04 / RNF-31: ESTE ARQUIVO CONTEM APENAS DADOS. Nenhuma funcao, nenhuma
   regra, nenhum acesso ao DOM. O motivo e gestao de risco (R-05): se o
   orientador rejeitar o tema, trocar o conteudo educativo custa editar este
   arquivo - nao reescrever o jogo.

   RESTRICOES HERDADAS DO DDL (verificadas por ferramentas/validar_conteudo.py):
     - tipo em ('LEGITIMA','GOLPE')                    ck_mensagem_tipo
     - GOLPE  => codigo_sinal NAO nulo                 ck_mensagem_sinal  <-- RN-06
     - LEGITIMA => codigo_sinal nulo                   ck_mensagem_sinal
     - length(texto) entre 10 e 200                    ck_mensagem_texto
     - numero_fase existe em fases                     fk_mensagem_fase
     - codigo_sinal existe em sinaisDeAlerta           fk_mensagem_sinal
     - id_mensagem unico                               pk_mensagem

   RF-29: minimo 21 mensagens, >=7 por fase, >=10 golpes e >=10 legitimas.
   RF-30 / RE-12: NENHUM nome, marca ou identidade visual de instituicao real.
     Todos os remetentes abaixo sao ficticios e foram inventados para o projeto:
       Banco Aurora . Loja Estrela . Farmacia Bom Dia . Rede Amigos
       Mensagem Rapida . Prefeitura de Vila Nova . Sorteio Nacional
     Esta e a razao de o jogo nao poder ser confundido com material oficial
     de banco nenhum - e tambem a razao de nao haver risco juridico de marca.
   ========================================================================== */
var VD = VD || {};

/* @dados:inicio */
VD.bancoDeMensagens = [

  /* ---------- FASE 1 - Mensagens (S1 urgencia, S5 remetente) ---------- */
  {
    "id_mensagem": "m-f1-001", "numero_fase": 1, "tipo": "GOLPE", "codigo_sinal": "S1",
    "remetente": "Banco Aurora",
    "texto": "SUA CONTA SERÁ BLOQUEADA EM 2 HORAS! Regularize agora para não perder o acesso."
  },
  {
    "id_mensagem": "m-f1-002", "numero_fase": 1, "tipo": "GOLPE", "codigo_sinal": "S5",
    "remetente": "aurora.seguranca@email-gratis.com",
    "texto": "Comunicado do Banco Aurora sobre movimentação suspeita na sua conta."
  },
  {
    "id_mensagem": "m-f1-003", "numero_fase": 1, "tipo": "GOLPE", "codigo_sinal": "S1",
    "remetente": "Central de Benefícios",
    "texto": "ÚLTIMO AVISO: seu benefício será cancelado hoje se você não confirmar até as 18h."
  },
  {
    "id_mensagem": "m-f1-004", "numero_fase": 1, "tipo": "GOLPE", "codigo_sinal": "S5",
    "remetente": "Número desconhecido",
    "texto": "Oi mãe, perdi meu celular e esse aqui é meu número novo. Preciso falar com a senhora."
  },
  {
    "id_mensagem": "m-f1-005", "numero_fase": 1, "tipo": "LEGITIMA", "codigo_sinal": null,
    "remetente": "Ana (filha)",
    "texto": "Mãe, cheguei bem em casa. Falo com a senhora à noite."
  },
  {
    "id_mensagem": "m-f1-006", "numero_fase": 1, "tipo": "LEGITIMA", "codigo_sinal": null,
    "remetente": "Farmácia Bom Dia",
    "texto": "Bom dia! Confirmando a entrega do seu pedido para quinta-feira, das 14h às 18h."
  },
  {
    "id_mensagem": "m-f1-007", "numero_fase": 1, "tipo": "LEGITIMA", "codigo_sinal": null,
    "remetente": "Loja Estrela",
    "texto": "Sua encomenda saiu para entrega hoje. Nenhuma ação é necessária da sua parte."
  },
  {
    "id_mensagem": "m-f1-008", "numero_fase": 1, "tipo": "LEGITIMA", "codigo_sinal": null,
    "remetente": "Dona Ivete (vizinha)",
    "texto": "Lembrete: a caminhada do grupo é sábado às 7h, na praça de sempre."
  },

  /* ---------- FASE 2 - Redes Sociais (S3 vantagem, S4 link) ---------- */
  {
    "id_mensagem": "m-f2-001", "numero_fase": 2, "tipo": "GOLPE", "codigo_sinal": "S3",
    "remetente": "Sorteio Nacional",
    "texto": "PARABÉNS! Você foi sorteado e ganhou R$ 5.000,00. Clique para resgatar seu prêmio."
  },
  {
    "id_mensagem": "m-f2-002", "numero_fase": 2, "tipo": "GOLPE", "codigo_sinal": "S4",
    "remetente": "Perfil Amigo",
    "texto": "Descubra quem visitou o seu perfil esta semana: bit.ly/ver-quem-visitou"
  },
  {
    "id_mensagem": "m-f2-003", "numero_fase": 2, "tipo": "GOLPE", "codigo_sinal": "S3",
    "remetente": "Promoções da Sorte",
    "texto": "Ganhe um celular novo respondendo 3 perguntas simples. Restam 2 aparelhos, só hoje!"
  },
  {
    "id_mensagem": "m-f2-004", "numero_fase": 2, "tipo": "GOLPE", "codigo_sinal": "S4",
    "remetente": "Crédito Rápido",
    "texto": "Aposentado tem dinheiro liberado. Consulte em: emprestimo-faci1.xyz/liberado"
  },
  {
    "id_mensagem": "m-f2-005", "numero_fase": 2, "tipo": "LEGITIMA", "codigo_sinal": null,
    "remetente": "Rede Amigos",
    "texto": "Sua prima Marta comentou na foto que você publicou ontem."
  },
  {
    "id_mensagem": "m-f2-006", "numero_fase": 2, "tipo": "LEGITIMA", "codigo_sinal": null,
    "remetente": "Rede Amigos",
    "texto": "O álbum de fotos do aniversário da Clara foi compartilhado com você."
  },
  {
    "id_mensagem": "m-f2-007", "numero_fase": 2, "tipo": "LEGITIMA", "codigo_sinal": null,
    "remetente": "Rede Amigos",
    "texto": "O grupo Receitas da Vovó tem 3 publicações novas desde a sua última visita."
  },
  {
    "id_mensagem": "m-f2-008", "numero_fase": 2, "tipo": "LEGITIMA", "codigo_sinal": null,
    "remetente": "Rede Amigos",
    "texto": "Hoje é aniversário do seu vizinho Carlos. Que tal mandar uma mensagem?"
  },

  /* ---------- FASE 3 - E-mail e Banco (S2 senha, S4 link, S5 remetente) ---------- */
  {
    "id_mensagem": "m-f3-001", "numero_fase": 3, "tipo": "GOLPE", "codigo_sinal": "S2",
    "remetente": "Banco Aurora - Suporte",
    "texto": "Para liberar seu acesso, responda esta mensagem informando sua senha de 6 dígitos."
  },
  {
    "id_mensagem": "m-f3-002", "numero_fase": 3, "tipo": "GOLPE", "codigo_sinal": "S2",
    "remetente": "Central Antifraude",
    "texto": "Detectamos uma compra suspeita. Informe o código que enviamos por mensagem para cancelar."
  },
  {
    "id_mensagem": "m-f3-003", "numero_fase": 3, "tipo": "GOLPE", "codigo_sinal": "S4",
    "remetente": "Cobrança Online",
    "texto": "Segunda via do seu boleto em anexo: boleto-2via.com.br-pagamento.net/abrir"
  },
  {
    "id_mensagem": "m-f3-004", "numero_fase": 3, "tipo": "GOLPE", "codigo_sinal": "S5",
    "remetente": "prefeitura.vilanova@provedor-gratuito.com",
    "texto": "Comunicado oficial da Prefeitura de Vila Nova sobre a revisão do seu cadastro."
  },
  {
    "id_mensagem": "m-f3-005", "numero_fase": 3, "tipo": "LEGITIMA", "codigo_sinal": null,
    "remetente": "Banco Aurora",
    "texto": "Seu extrato mensal já está disponível no aplicativo. Nunca pedimos senha por mensagem."
  },
  {
    "id_mensagem": "m-f3-006", "numero_fase": 3, "tipo": "LEGITIMA", "codigo_sinal": null,
    "remetente": "Banco Aurora",
    "texto": "Compra aprovada em Loja Estrela: R$ 87,40. Em caso de dúvida, ligue para o número do seu cartão."
  },
  {
    "id_mensagem": "m-f3-007", "numero_fase": 3, "tipo": "LEGITIMA", "codigo_sinal": null,
    "remetente": "Banco Aurora",
    "texto": "Sua fatura fecha em 5 dias. Consulte o valor pelo aplicativo ou na agência."
  },
  {
    "id_mensagem": "m-f3-008", "numero_fase": 3, "tipo": "LEGITIMA", "codigo_sinal": null,
    "remetente": "Banco Aurora",
    "texto": "Seu atendimento na agência está confirmado para terça-feira, às 10h."
  }

];
/* @dados:fim */
