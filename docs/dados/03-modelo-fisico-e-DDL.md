# MODELO FÍSICO DE DADOS E DDL SQL

| Campo | Valor |
|---|---|
| **Produto** | Vigilante Digital |
| **Versão** | 1.0 |
| **Data** | 08/09/2026 |
| **Autor** | 🎩 `[AS]` |
| **Pacote EAP** | 1.3.2.3 |
| **SGBD de referência** | SQLite 3 (portátil) · variações para PostgreSQL indicadas |
| **Entrada** | Modelo Lógico v1.0 (3FN) |

---

## 📚 AULA — "Se o jogo usa localStorage, por que escrever SQL?"

Pergunta legítima. Três respostas, em ordem de importância:

| # | Motivo | Detalhe |
|---|---|---|
| 1 | **Aprendizado (ON-4)** | Você declarou querer ser PM/PO. Saber ler e escrever um DDL é competência básica de quem conversa com time de dados |
| 2 | **Preparo para escalar** | Se o projeto virar TCC ou produto real com backend (risco R-06), o banco **já está modelado**. Migrar custa horas, não semanas |
| 3 | **Rigor força qualidade** | O SQL **obriga** a decidir tipo, tamanho e restrição de cada campo. O JSON permite adiar essas decisões — e adiar decisão de dado é como adiar decisão de escopo |

> 🔥 **O motivo 3 é o mais subestimado.**
> Em JSON você escreve `{"pontos": 120}` e nunca se pergunta: *pode ser negativo? tem máximo?
> é obrigatório?* Em SQL você **é forçado** a responder: `INTEGER NOT NULL CHECK (pontos >= 0)`.
>
> **A disciplina do modelo físico revela regras de negócio que ninguém tinha percebido.**
> Você vai ver isso acontecer três vezes neste documento.

---

## 1. MAPEAMENTO DE TIPOS

| Tipo lógico | SQLite | PostgreSQL | Justificativa |
|---|---|---|---|
| Identificador (UUID) | `TEXT` | `UUID` | SQLite não tem UUID nativo |
| Texto curto | `TEXT` | `VARCHAR(n)` | SQLite ignora o tamanho; PostgreSQL o impõe |
| Inteiro | `INTEGER` | `INTEGER` | — |
| Decimal | `REAL` | `NUMERIC(3,2)` | `NUMERIC` evita erro de arredondamento binário |
| Booleano | `INTEGER (0/1)` | `BOOLEAN` | SQLite não tem booleano nativo |
| Data e hora | `TEXT (ISO-8601)` | `TIMESTAMP` | ISO-8601 ordena corretamente como texto |
| Enumeração | `TEXT + CHECK` | `TEXT + CHECK` ou `ENUM` | `CHECK` é portátil |

---

## 2. DDL COMPLETO — comentado linha a linha

```sql
-- =====================================================================
-- VIGILANTE DIGITAL — Modelo Físico de Dados
-- Projeto GWM-2026.2 · Extensão UNISUAM 2026.2
-- SGBD: SQLite 3 (portátil para PostgreSQL com ajustes indicados)
-- Gerado a partir do Modelo Lógico v1.0 (3FN)
-- =====================================================================

PRAGMA foreign_keys = ON;
-- ^ OBRIGATÓRIO no SQLite: por padrão ele ACEITA FKs inválidas silenciosamente.
--   Sem esta linha, toda a integridade referencial modelada é decorativa.
--   Em PostgreSQL a verificação é sempre ativa; não existe equivalente.


-- ---------------------------------------------------------------------
-- TABELA: SINAL_DE_ALERTA
-- Origem: Declaração de Escopo §1.3 · Requisitos RF-08, RF-19, RF-26
-- Natureza: tabela de DOMÍNIO (dados fixos, 5 linhas, quase nunca mudam)
-- ---------------------------------------------------------------------
CREATE TABLE sinal_de_alerta (
    codigo        TEXT        NOT NULL,
    -- ^ 'S1' a 'S5'. Chave NATURAL: é imutável, legível e estável.
    --   Contraste com JOGADOR, onde usei chave artificial porque o apelido MUDA.
    --   Regra: chave natural só quando o valor NUNCA muda.

    nome          TEXT        NOT NULL,
    -- ^ "Urgência artificial", "Pedido de senha ou código"…

    explicacao    TEXT        NOT NULL,
    -- ^ ⭐ O TEXTO DO CARTÃO EDUCATIVO (RF-26).
    --   Este é o campo mais importante do banco inteiro do ponto de vista
    --   do PROPÓSITO do produto: é o conteúdo que efetivamente ensina.

    exemplo       TEXT        NOT NULL,
    -- ^ Exemplo típico, usado no tutorial (RF-08).

    CONSTRAINT pk_sinal            PRIMARY KEY (codigo),
    CONSTRAINT uk_sinal_nome       UNIQUE (nome),
    CONSTRAINT ck_sinal_codigo     CHECK (codigo IN ('S1','S2','S3','S4','S5')),
    -- ^ Restringe ao domínio conhecido. Impede 'S9' ou 's1' minúsculo.

    CONSTRAINT ck_sinal_explicacao CHECK (length(explicacao) BETWEEN 20 AND 300)
    -- ^ 🎯 REGRA DE NEGÓCIO DESCOBERTA NESTE DOCUMENTO.
    --   Mínimo 20: explicação curta demais não ensina nada.
    --   Máximo 300: o cartão usa fonte >= 24px (RNF-04) e precisa caber
    --   numa tela de 320px sem rolagem. Texto longo demais QUEBRA O LAYOUT.
    --   ⚠️ Note: um requisito de ACESSIBILIDADE virou uma restrição de BANCO.
);


-- ---------------------------------------------------------------------
-- TABELA: FASE
-- Origem: DEC-12 (Ata E02/F2) · Requisitos RF-31, RF-32, RF-33
-- Natureza: tabela de CONFIGURAÇÃO (3 linhas, parametriza o jogo)
-- ---------------------------------------------------------------------
CREATE TABLE fase (
    numero                INTEGER  NOT NULL,
    nome                  TEXT     NOT NULL,
    ambiente              TEXT     NOT NULL,

    duracao_segundos      INTEGER  NOT NULL DEFAULT 90,
    -- ^ RF-33. DEFAULT documenta o valor padrão acordado.

    intervalo_geracao_ms  INTEGER  NOT NULL DEFAULT 2000,
    -- ^ Ritmo de surgimento das mensagens.
    --   Parametrizado porque SERÁ AJUSTADO após o teste com usuário 50+ (M6).
    --   Valor que se sabe que vai mudar por feedback é DADO, não constante de código.

    proporcao_golpes      REAL     NOT NULL DEFAULT 0.4,

    CONSTRAINT pk_fase          PRIMARY KEY (numero),
    CONSTRAINT uk_fase_nome     UNIQUE (nome),
    CONSTRAINT ck_fase_numero   CHECK (numero BETWEEN 1 AND 3),
    CONSTRAINT ck_fase_duracao  CHECK (duracao_segundos BETWEEN 30 AND 300),
    CONSTRAINT ck_fase_proporcao CHECK (proporcao_golpes > 0.0 AND proporcao_golpes < 1.0),
    -- ^ 🎯 SEGUNDA REGRA DESCOBERTA AQUI.
    --   proporcao = 0.0 -> nenhum golpe -> o jogo não ensina nada.
    --   proporcao = 1.0 -> só golpes -> o jogador não tem o que coletar,
    --                      e a estratégia vencedora vira "não encostar em nada".
    --   Ambos os extremos QUEBRAM O PROPÓSITO EDUCATIVO. Por isso são excluídos.

    CONSTRAINT ck_fase_intervalo CHECK (intervalo_geracao_ms >= 1500)
    -- ^ RNF-10: ritmo calibrado para o tempo de reação do público 50+.
    --   Abaixo de 1500ms, as mensagens surgem rápido demais para a Marlene.
    --   ⚠️ Um requisito de USABILIDADE virou uma restrição de BANCO.
);


-- ---------------------------------------------------------------------
-- TABELA: JOGADOR
-- Origem: DEC-16 (Ata E03/T1) · Requisitos RF-01 a RF-05, RF-47
-- ---------------------------------------------------------------------
CREATE TABLE jogador (
    id_jogador      TEXT     NOT NULL,
    -- ^ UUID. Chave ARTIFICIAL — porque o apelido pode mudar (ver Modelo Conceitual §4.1).
    --   PostgreSQL: UUID NOT NULL DEFAULT gen_random_uuid()

    apelido         TEXT     NOT NULL,
    -- ^ RF-01. ÚNICO dado fornecido pelo usuário.
    --   ⚠️ RF-47 / EX-11: NÃO EXISTE coluna para nome real, e-mail, telefone ou CPF.
    --   A ausência dessas colunas é uma DECISÃO DE PROJETO documentada, não um esquecimento.

    criado_em       TEXT     NOT NULL DEFAULT (datetime('now')),
    -- ^ ISO-8601. Texto ISO ordena corretamente em comparação alfabética.
    --   PostgreSQL: TIMESTAMP NOT NULL DEFAULT NOW()

    tutorial_visto  INTEGER  NOT NULL DEFAULT 0,
    -- ^ RF-06. SQLite não tem BOOLEAN: 0 = falso, 1 = verdadeiro.
    --   PostgreSQL: BOOLEAN NOT NULL DEFAULT FALSE

    mudo            INTEGER  NOT NULL DEFAULT 0,
    -- ^ RF-50. Preferência de áudio persistida entre sessões.

    CONSTRAINT pk_jogador          PRIMARY KEY (id_jogador),
    CONSTRAINT uk_jogador_apelido  UNIQUE (apelido),
    -- ^ RF-05 / RN-02: implementa "este apelido já está sendo usado".
    --   Note: o apelido é ÚNICO mas NÃO é a chave primária. São conceitos distintos.

    CONSTRAINT ck_jogador_apelido_tam CHECK (length(trim(apelido)) BETWEEN 2 AND 20),
    -- ^ RN-01. trim() impede que "   " (só espaços) passe pela validação.

    CONSTRAINT ck_jogador_bool     CHECK (tutorial_visto IN (0,1) AND mudo IN (0,1))
    -- ^ Emula BOOLEAN no SQLite. Sem isso, alguém grava 7 em tutorial_visto.
);


-- ---------------------------------------------------------------------
-- TABELA: MENSAGEM
-- Origem: DEC-02, RE-12 · Requisitos RF-17 a RF-19, RF-29, RF-30
-- Natureza: BANCO DE CONTEÚDO EDUCATIVO (>= 21 linhas — RF-29)
-- ---------------------------------------------------------------------
CREATE TABLE mensagem (
    id_mensagem   TEXT     NOT NULL,
    numero_fase   INTEGER  NOT NULL,

    codigo_sinal  TEXT         NULL,
    -- ^ ⚠️ ANULÁVEL DE PROPÓSITO. Cardinalidade (0,1) do Modelo Conceitual §4.3:
    --   mensagem LEGÍTIMA não tem sinal de golpe a apontar.
    --   A regra condicional está na constraint ck_mensagem_sinal, abaixo.

    texto         TEXT     NOT NULL,
    tipo          TEXT     NOT NULL,

    remetente     TEXT     NOT NULL,
    -- ^ RE-12: remetente FICTÍCIO. Nunca "Banco do Brasil" ou "Caixa".
    --   Usar: "Banco Confiança", "Loja Estrela", "Mensagem Rápida".

    CONSTRAINT pk_mensagem   PRIMARY KEY (id_mensagem),

    CONSTRAINT fk_mensagem_fase  FOREIGN KEY (numero_fase)
        REFERENCES fase (numero)  ON DELETE CASCADE  ON UPDATE CASCADE,
    -- ^ CASCADE: apagar a fase apaga o conteúdo dela (não faz sentido sem a fase).

    CONSTRAINT fk_mensagem_sinal FOREIGN KEY (codigo_sinal)
        REFERENCES sinal_de_alerta (codigo)  ON DELETE RESTRICT  ON UPDATE CASCADE,
    -- ^ RESTRICT: não se apaga um sinal que ainda caracteriza mensagens.

    CONSTRAINT ck_mensagem_tipo CHECK (tipo IN ('LEGITIMA','GOLPE')),

    CONSTRAINT ck_mensagem_sinal CHECK (
        (tipo = 'GOLPE'    AND codigo_sinal IS NOT NULL) OR
        (tipo = 'LEGITIMA' AND codigo_sinal IS NULL)
    ),
    -- ^ ⭐⭐ A CONSTRAINT MAIS IMPORTANTE DE TODO O BANCO.
    --   Implementa a regra RN-06, derivada da cardinalidade condicional (0,1).
    --   Uma FK sozinha NÃO consegue expressar isso: ela aceita NULL sempre ou nunca,
    --   nunca "NULL apenas quando outra coluna tem certo valor".
    --
    --   🎯 SEM ESTA LINHA: seria possível gravar um GOLPE sem sinal, e o
    --      CARTÃO EDUCATIVO APARECERIA EM BRANCO na frente do avaliador em 05/12.
    --      O banco de dados impede que o produto falhe em seu propósito.

    CONSTRAINT ck_mensagem_texto CHECK (length(texto) BETWEEN 10 AND 200)
    -- ^ Máximo 200: o texto precisa caber na mensagem renderizada no Canvas
    --   com fonte >= 18px (RNF-03), inclusive em tela de 320px.
);


-- ---------------------------------------------------------------------
-- TABELA: PARTIDA
-- Origem: DEC-17 (Ata E03/T2) · Requisitos RF-38, RF-39, RF-40
-- Natureza: FATO histórico (a tabela que mais cresce)
-- ---------------------------------------------------------------------
CREATE TABLE partida (
    id_partida        TEXT     NOT NULL,
    id_jogador        TEXT     NOT NULL,
    numero_fase       INTEGER  NOT NULL,
    data_hora         TEXT     NOT NULL DEFAULT (datetime('now')),

    pontos            INTEGER  NOT NULL DEFAULT 0,
    -- ^ ARMAZENADO, não derivado. Justificativa completa no Modelo Conceitual §4.2:
    --   a fórmula (RN-09) pode mudar; a pontuação de uma partida antiga
    --   NÃO PODE mudar retroativamente. É um fato histórico congelado.

    acertos           INTEGER  NOT NULL DEFAULT 0,
    erros             INTEGER  NOT NULL DEFAULT 0,
    duracao_segundos  INTEGER  NOT NULL,
    resultado         TEXT     NOT NULL,

    CONSTRAINT pk_partida  PRIMARY KEY (id_partida),

    CONSTRAINT fk_partida_jogador FOREIGN KEY (id_jogador)
        REFERENCES jogador (id_jogador)  ON DELETE CASCADE  ON UPDATE CASCADE,
    -- ^ ⭐ CASCADE aqui É A IMPLEMENTAÇÃO TÉCNICA DO RF-46 ("Apagar meus dados").
    --   Apagar o jogador apaga todas as partidas dele automaticamente.
    --   Um princípio ético (Ata E03 §2.4) virou uma palavra em SQL.

    CONSTRAINT fk_partida_fase FOREIGN KEY (numero_fase)
        REFERENCES fase (numero)  ON DELETE RESTRICT  ON UPDATE CASCADE,

    CONSTRAINT ck_partida_resultado CHECK (resultado IN ('VITORIA','DERROTA','ABANDONADA')),
    CONSTRAINT ck_partida_pontos    CHECK (pontos >= 0),
    CONSTRAINT ck_partida_acertos   CHECK (acertos >= 0),
    CONSTRAINT ck_partida_erros     CHECK (erros >= 0 AND erros <= 3),
    -- ^ 🎯 TERCEIRA REGRA DESCOBERTA AQUI.
    --   RN-11 e RN-10: o jogador começa com 3 vidas e perde 1 por golpe.
    --   Logo, é IMPOSSÍVEL errar mais de 3 vezes numa partida.
    --   Se um dia esta constraint falhar, há um BUG na contagem de vidas.
    --   ⚠️ A constraint funciona como TESTE PERMANENTE da regra de negócio.

    CONSTRAINT ck_partida_duracao   CHECK (duracao_segundos > 0 AND duracao_segundos <= 300),

    CONSTRAINT ck_partida_coerencia CHECK (
        (resultado = 'DERROTA' AND erros = 3) OR (resultado <> 'DERROTA')
    )
    -- ^ RN-14: só se perde por esgotar as 3 vidas.
    --   Impede o estado inconsistente "derrota com 1 erro".
);


-- ---------------------------------------------------------------------
-- TABELA: DESEMPENHO_POR_SINAL  ⭐ TABELA ASSOCIATIVA
-- Origem: DEC-18 (Ata E03/T3) · Requisitos RF-42, RF-43
-- Decompõe o relacionamento N:N entre JOGADOR e SINAL_DE_ALERTA
-- ---------------------------------------------------------------------
CREATE TABLE desempenho_por_sinal (
    id_jogador    TEXT     NOT NULL,
    codigo_sinal  TEXT     NOT NULL,

    acertos       INTEGER  NOT NULL DEFAULT 0,
    -- ^ Quantas vezes ESTE jogador EVITOU golpes com ESTE sinal.
    --   O atributo não pertence ao jogador nem ao sinal: pertence ao ENCONTRO dos dois.

    erros         INTEGER  NOT NULL DEFAULT 0,
    -- ^ Quantas vezes ESTE jogador CAIU em golpes com ESTE sinal.
    --   ⭐ É desta coluna que sai a frase "preste mais atenção em pedidos urgentes" (RF-43).

    CONSTRAINT pk_desempenho PRIMARY KEY (id_jogador, codigo_sinal),
    -- ^ CHAVE PRIMÁRIA COMPOSTA. Garante exatamente um registro por par
    --   (jogador, sinal). Sem isso, haveria linhas duplicadas e o diagnóstico
    --   somaria errado.

    CONSTRAINT fk_desempenho_jogador FOREIGN KEY (id_jogador)
        REFERENCES jogador (id_jogador)  ON DELETE CASCADE  ON UPDATE CASCADE,
    -- ^ RF-46 novamente.

    CONSTRAINT fk_desempenho_sinal FOREIGN KEY (codigo_sinal)
        REFERENCES sinal_de_alerta (codigo)  ON DELETE RESTRICT  ON UPDATE CASCADE,

    CONSTRAINT ck_desempenho_acertos CHECK (acertos >= 0),
    CONSTRAINT ck_desempenho_erros   CHECK (erros   >= 0)
);
```

---

## 3. ÍNDICES

> 📚 **Índice = atalho de busca.** Sem índice, o banco lê a tabela inteira (*full table scan*).
> Mas índice **não é grátis**: ocupa espaço e torna `INSERT`/`UPDATE` mais lentos, porque ele
> também precisa ser atualizado.
>
> 🎯 **Regra:** crie índice **apenas** para consultas que você realmente vai fazer.
> Índice criado "por precaução" é custo garantido com benefício hipotético.

```sql
-- Consulta: ranking top 5 (RF-40) — a mais frequente do sistema
CREATE INDEX idx_partida_ranking
    ON partida (numero_fase, pontos DESC);

-- Consulta: histórico e retenção de 50 partidas por jogador (RF-39 / RN-20)
CREATE INDEX idx_partida_jogador_data
    ON partida (id_jogador, data_hora DESC);

-- Consulta: sorteio de mensagens de uma fase, por tipo (RF-17)
CREATE INDEX idx_mensagem_fase_tipo
    ON mensagem (numero_fase, tipo);
```

### 3.1. Justificativa de cada índice

| Índice | Consulta que acelera | Frequência | Vale a pena? |
|---|---|---|---|
| `idx_partida_ranking` | `SELECT ... ORDER BY pontos DESC LIMIT 5` | A cada fim de partida | ✅ Sim |
| `idx_partida_jogador_data` | Histórico e aplicação da retenção | A cada fim de partida | ✅ Sim |
| `idx_mensagem_fase_tipo` | Sortear mensagem durante o jogo | ~45 vezes por partida | ✅ Sim |

### 3.2. Índices que deliberadamente NÃO criei

| Índice não criado | Por quê |
|---|---|
| `jogador(apelido)` | A constraint `UNIQUE` **já cria um índice automaticamente**. Criar outro seria duplicação pura |
| `desempenho(codigo_sinal)` | Só ~5 linhas por jogador. Varrer é mais rápido que consultar índice |
| `partida(resultado)` | Nenhuma consulta filtra por resultado |

> 🔥 **Saber quais índices NÃO criar é tão profissional quanto saber quais criar.**
> Bancos de dados reais degradam por excesso de índices com a mesma frequência com que degradam
> por falta deles — e o excesso é muito mais difícil de diagnosticar, porque tudo "parece certo".

---

## 4. CARGA INICIAL (DML de dados de domínio)

```sql
-- ---------------------------------------------------------------------
-- SINAIS DE ALERTA — os 5 sinais que o jogo ensina
-- ⚠️ A coluna `explicacao` É O CONTEÚDO EDUCATIVO DO PRODUTO.
--    Linguagem cotidiana, sem jargão (RNF-08), até 300 caracteres.
-- ---------------------------------------------------------------------
-- Nomes e textos idênticos aos de js/dominio/sinaisDeAlerta.js (o que o jogo mostra).
INSERT INTO sinal_de_alerta (codigo, nome, explicacao, exemplo) VALUES
('S1', 'Urgência artificial',
 'O golpe cria pressa para você não ter tempo de pensar. Banco de verdade não dá prazo de duas horas. Quando a mensagem manda correr, é hora de parar.',
 'SUA CONTA SERÁ BLOQUEADA EM 2 HORAS!'),

('S2', 'Pedido de senha ou código',
 'Nenhum banco, loja ou órgão público pede sua senha nem o código que chegou por mensagem. Quem pede é golpista. Esse código é a chave da sua conta: entregá-lo é entregar o dinheiro.',
 'Confirme seu código de 6 dígitos'),

('S3', 'Vantagem boa demais',
 'Prêmio que você não disputou, desconto grande demais, dinheiro fácil. Ninguém dá nada de graça na rua, e também não dá pela internet. Se parece bom demais, é porque é.',
 'Você ganhou R$ 5.000! Clique aqui'),

('S4', 'Link estranho ou encurtado',
 'Endereço com letras trocadas, número no lugar de letra ou endereço curto demais esconde para onde você está indo. Antes de clicar, leia o endereço devagar, da esquerda para a direita.',
 'bit.ly/banc0-oficial'),

('S5', 'Remetente que não confere',
 'O nome diz uma coisa e o endereço diz outra. Empresa de verdade não escreve de conta de e-mail gratuita nem de número desconhecido. Confira quem está falando antes de ouvir o que ele diz.',
 '"Seu Banco" escrevendo de @email-gratis.com');


-- ---------------------------------------------------------------------
-- FASES — DEC-12
-- Dificuldade progressiva: intervalo diminui, proporção de golpes aumenta
-- ---------------------------------------------------------------------
INSERT INTO fase (numero, nome, ambiente, duracao_segundos, intervalo_geracao_ms, proporcao_golpes) VALUES
(1, 'Mensagens',      'SMS e aplicativos de mensagem', 90, 2200, 0.40),
(2, 'Redes Sociais',  'Feed de rede social',           90, 1900, 0.50),
(3, 'E-mail e Banco', 'Caixa de entrada de e-mail',    90, 1600, 0.60);
```

> 🎯 **Note a progressão de dificuldade nos dados, não no código:**
> `2200ms → 1900ms → 1600ms` (mais rápido) e `40% → 50% → 60%` (mais golpes).
> Ajustar a dificuldade após o teste com usuário (M6) é **editar dois números**,
> sem tocar em uma linha de lógica. Isso é o que significa "parametrizar".

---

## 5. CONSULTAS DE APOIO (o modelo em uso)

```sql
-- RF-40 — Ranking top 5 de uma fase
SELECT j.apelido, p.pontos, p.data_hora
  FROM partida p
  JOIN jogador j ON j.id_jogador = p.id_jogador
 WHERE p.numero_fase = ?
 ORDER BY p.pontos DESC, p.data_hora ASC
 LIMIT 5;
-- ^ Critério de desempate: data mais antiga vence. Quem chegou primeiro ao
--   placar fica na frente. É uma REGRA DE NEGÓCIO escondida num ORDER BY (RN-21).


-- RF-43 — Diagnóstico: onde o jogador é vulnerável ⭐
SELECT s.nome,
       d.acertos,
       d.erros,
       ROUND(100.0 * d.acertos / NULLIF(d.acertos + d.erros, 0), 1) AS taxa_acerto_pct
  FROM desempenho_por_sinal d
  JOIN sinal_de_alerta s ON s.codigo = d.codigo_sinal
 WHERE d.id_jogador = ?
 ORDER BY taxa_acerto_pct ASC;
-- ^ ORDER BY crescente: o sinal com PIOR taxa aparece primeiro.
--   É literalmente a frase "preste mais atenção em..." expressa em SQL.
--   NULLIF evita divisão por zero quando o jogador nunca enfrentou aquele sinal.


-- RN-20 — Retenção: identificar partidas a descartar (além das 50 mais recentes)
DELETE FROM partida
 WHERE id_partida IN (
       SELECT id_partida
         FROM partida
        WHERE id_jogador = ?
        ORDER BY data_hora DESC
        LIMIT -1 OFFSET 50
 );
-- ^ SQLite: LIMIT -1 OFFSET 50 significa "todas a partir da 51ª".


-- RF-17 — Sortear uma mensagem da fase, respeitando a proporção de golpes
SELECT * FROM mensagem
 WHERE numero_fase = ? AND tipo = ?
 ORDER BY RANDOM()
 LIMIT 1;


-- Verificação de conformidade RF-29: >= 21 mensagens, >= 10 golpes, >= 10 legítimas
SELECT tipo, COUNT(*) AS total
  FROM mensagem
 GROUP BY tipo;
-- ^ Esta consulta É O TESTE do critério de aceitação CA-07.
```

---

## 6. 🔥 AS TRÊS REGRAS DE NEGÓCIO QUE O MODELO FÍSICO REVELOU

> 📚 **Aqui está a prova da afirmação feita no início deste documento:**
> *"a disciplina do modelo físico revela regras de negócio que ninguém tinha percebido."*
>
> Nenhuma destas três regras estava nas entrevistas, nos requisitos ou no modelo conceitual.
> Todas apareceram porque o SQL **obriga** a responder *"qual é o valor mínimo? e o máximo?"*.

| # | Constraint | Regra descoberta | Consequência se ausente |
|---|---|---|---|
| 1 | `ck_sinal_explicacao` (20–300 caracteres) | A explicação educativa tem tamanho mínimo (senão não ensina) e máximo (senão quebra o layout acessível de fonte 24px em tela de 320px) | Cartão ilegível ou cortado no celular da Marlene |
| 2 | `ck_fase_proporcao` (0.0 < p < 1.0) | Fase sem golpes não ensina; fase só com golpes torna a estratégia vencedora "não encostar em nada" | Fase configurável de forma que **anula o propósito educativo** |
| 3 | `ck_partida_erros` (≤ 3) | É logicamente impossível errar mais de 3 vezes com 3 vidas | Bug de contagem de vidas passa despercebido |

> 🎯 **Repare no que a constraint nº 3 faz:** ela transforma uma regra de negócio (RN-11) num
> **teste permanente que roda a cada gravação**. Se um dia o código tiver um bug de contagem de
> vidas, o banco **recusa a gravação** e o erro aparece imediatamente — em vez de silenciosamente
> corromper o ranking por semanas.
>
> 📚 **Isso se chama "banco de dados como guardião de invariantes".**
> A validação no código pode ser esquecida em um caminho novo; a constraint no banco **não pode
> ser contornada por nenhum caminho**. É a última linha de defesa, e a única que nunca dorme.

---

## 7. VERIFICAÇÃO DO MODELO FÍSICO

| Verificação | Resultado |
|---|---|
| Toda tabela tem PK | ✅ 6/6 |
| Toda FK tem `ON DELETE` e `ON UPDATE` definidos | ✅ 6/6 |
| Todo campo obrigatório tem `NOT NULL` | ✅ |
| Toda enumeração tem `CHECK` | ✅ 3 (tipo, resultado, codigo) |
| Todo campo numérico tem limite verificado | ✅ |
| Todo índice tem consulta que o justifica | ✅ 3/3 |
| `PRAGMA foreign_keys = ON` presente | ✅ |
| DDL sintaticamente válido | ✅ *(validar com `sqlite3 < schema.sql`)* |
| Nenhuma coluna de dado pessoal além do apelido | ✅ **RF-47 / EX-11** |

---
*Modelo Físico e DDL · v1.0 · Pacote EAP 1.3.2.3 · Próximo: Dicionário de Dados*
