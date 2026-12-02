/* ==========================================================================
   Vigilante Digital - Configuracao das 3 fases
   --------------------------------------------------------------------------
   Espelha a tabela `fase` de docs/04-modelagem-dados/03-modelo-fisico-e-DDL.md

   Fase 1 e MUST (RF-32). Fases 2 e 3 sao SHOULD (RF-31, DEC-15) e sao a
   valvula de escape de escopo do gatilho de M4.

   POR QUE ESTES NUMEROS SAO DADO, E NAO CONSTANTE NO CODIGO:
   `intervalo_geracao_ms` SERA ajustado depois do teste com usuario 50+ (M6).
   Valor que se sabe que vai mudar por feedback nao pode estar escondido
   dentro de uma classe.

   RESTRICOES HERDADAS DO DDL:
     - numero entre 1 e 3               ck_fase_numero
     - duracao_segundos entre 30 e 300  ck_fase_duracao  (RF-33: ~90s)
     - proporcao_golpes > 0 e < 1       ck_fase_proporcao
     - intervalo_geracao_ms >= 1500     ck_fase_intervalo (RNF-10, publico 50+)
   ========================================================================== */
var VD = VD || {};

/* @dados:inicio */
VD.fases = [
  {
    "numero": 1,
    "nome": "Mensagens",
    "ambiente": "Aplicativo de mensagens do celular",
    "duracao_segundos": 90,
    "intervalo_geracao_ms": 2400,
    "proporcao_golpes": 0.40,
    "prioridade": "MUST",
    "sinais_predominantes": ["S1", "S5"]
  },
  {
    "numero": 2,
    "nome": "Redes Sociais",
    "ambiente": "Mural de uma rede social",
    "duracao_segundos": 90,
    "intervalo_geracao_ms": 2000,
    "proporcao_golpes": 0.45,
    "prioridade": "SHOULD",
    "sinais_predominantes": ["S3", "S4"]
  },
  {
    "numero": 3,
    "nome": "E-mail e Banco",
    "ambiente": "Caixa de entrada de e-mail",
    "duracao_segundos": 90,
    "intervalo_geracao_ms": 1800,
    "proporcao_golpes": 0.50,
    "prioridade": "SHOULD",
    "sinais_predominantes": ["S2", "S4", "S5"]
  }
];
/* @dados:fim */
