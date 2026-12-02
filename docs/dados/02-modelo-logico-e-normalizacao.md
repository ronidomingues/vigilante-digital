# MODELO LÓGICO DE DADOS E NORMALIZAÇÃO

| Campo | Valor |
|---|---|
| **Produto** | Vigilante Digital |
| **Versão** | 1.0 |
| **Data** | 08/09/2026 |
| **Autor** | 🎩 `[AS]` |
| **Pacote EAP** | 1.3.2.2 |
| **Entrada** | Modelo Conceitual v1.0 |

---

## 📚 AULA — Normalização explicada de um jeito que faz sentido

### O que é

**Normalização** = processo de organizar as tabelas para eliminar **redundância** e evitar
**anomalias**. Foi criada por **Edgar F. Codd** (IBM, 1970), o pai do modelo relacional.

### As 3 anomalias que a normalização previne

Imagine esta tabela **mal modelada** (tudo junto):

| id_partida | apelido | tutorial_visto | fase_nome | fase_duracao | pontos |
|---|---|---|---|---|---|
| P1 | Marlene | true | Mensagens | 90 | 120 |
| P2 | Marlene | true | Mensagens | 90 | 150 |
| P3 | Antônio | true | Redes Sociais | 90 | 200 |

| Anomalia | O que acontece | Exemplo nesta tabela |
|---|---|---|
| 🔴 **de INSERÇÃO** | Não consigo cadastrar X sem ter Y | **Não consigo criar um perfil novo sem que ele jogue uma partida** — não há onde guardar "Marlene" sozinha. Isso **quebra o caso de uso UC-01** |
| 🔴 **de ATUALIZAÇÃO** | Preciso mudar o mesmo dado em vários lugares | Mudar `fase_duracao` de 90 para 60 exige alterar **todas** as linhas. Se uma escapar, o banco fica inconsistente |
| 🔴 **de EXCLUSÃO** | Apagar X apaga Y sem querer | Apagar a partida P3 **apaga o Antônio** e apaga também a informação de que existe uma fase "Redes Sociais" |

> 🔥 **A anomalia de exclusão é a mais assustadora:** você apaga uma coisa e **perde outra que
> nem sabia que estava ali**. É a origem de "sumiu do sistema e ninguém sabe por quê".

### As formas normais

```
   Tabela desorganizada
          ↓
   ┌─────────────────────────────────────────────────────┐
   │ 1FN — Primeira Forma Normal                          │
   │ "Todo campo tem um único valor" (atômico)            │
   │ Sem listas, sem grupos repetitivos                   │
   └────────────────────┬────────────────────────────────┘
                        ↓
   ┌─────────────────────────────────────────────────────┐
   │ 2FN — Segunda Forma Normal                           │
   │ Está em 1FN + "todo atributo depende da chave INTEIRA"│
   │ (só importa quando a chave é COMPOSTA)               │
   └────────────────────┬────────────────────────────────┘
                        ↓
   ┌─────────────────────────────────────────────────────┐
   │ 3FN — Terceira Forma Normal                          │
   │ Está em 2FN + "nenhum atributo depende de outro      │
   │ atributo não-chave" (sem dependência transitiva)     │
   └─────────────────────────────────────────────────────┘
```

> 📚 **O mnemônico clássico (e ele realmente funciona):**
> *"Todo atributo depende da chave (1FN), da chave inteira (2FN), e de nada além da chave (3FN)."*
> — *"the key, the whole key, and nothing but the key, so help me Codd."*

---

## 1. CONVERSÃO MER → MODELO LÓGICO

> 📚 **Regras mecânicas de conversão** (memorize — cai em prova e resolve 90% dos casos):
>
> | No MER | Vira no modelo lógico |
> |---|---|
> | Entidade | **Tabela** |
> | Atributo | **Coluna** |
> | Identificador | **Chave primária (PK)** |
> | Relacionamento **1:N** | **FK no lado N** |
> | Relacionamento **1:1** | FK em qualquer lado (ou funde as tabelas) |
> | Relacionamento **N:N** | ⭐ **Tabela associativa própria** |
> | Atributo multivalorado | Tabela separada |
> | Atributo composto | Decompõe em várias colunas |

### 1.1. Aplicação

| Relacionamento do MER | Cardinalidade | Regra aplicada | Resultado |
|---|---|---|---|
| JOGADOR realiza PARTIDA | 1:N | FK no lado N | `PARTIDA.id_jogador` |
| FASE é cenário de PARTIDA | 1:N | FK no lado N | `PARTIDA.numero_fase` |
| FASE contém MENSAGEM | 1:N | FK no lado N | `MENSAGEM.numero_fase` |
| SINAL caracteriza MENSAGEM | 1:N (0,1 do lado da msg) | FK **anulável** no lado N | `MENSAGEM.codigo_sinal NULL` |
| JOGADOR × SINAL (desempenho) | **N:N** | ⭐ Tabela associativa | `DESEMPENHO_POR_SINAL` |

---

## 2. NORMALIZAÇÃO PASSO A PASSO

> 🎯 **Vou partir deliberadamente de uma tabela ERRADA e normalizá-la à sua frente.**
> Mostrar o modelo já correto ensina o resultado; mostrar o processo ensina o **método**.
> É o método que você vai precisar quando estiver sozinho num projeto real.

### 🔴 PASSO 0 — A tabela não normalizada (0FN)

Suponha que um desenvolvedor apressado tenha criado uma única tabela:

**`PARTIDA_TUDO` (0FN)**

| id_partida | apelido | tutorial_visto | fase_nome | fase_duracao | pontos | sinais_errados | data_hora |
|---|---|---|---|---|---|---|---|
| P1 | Marlene | true | Mensagens | 90 | 120 | **S1, S1, S4** | 01/12 10:00 |
| P2 | Marlene | true | Mensagens | 90 | 150 | **S1** | 02/12 10:00 |
| P3 | Antônio | true | Redes Sociais | 90 | 200 | **S3, S4** | 02/12 14:00 |

**Problemas visíveis:**

| # | Problema | Forma normal violada |
|---|---|---|
| 1 | `sinais_errados` contém **uma lista** numa única célula | 🔴 1FN |
| 2 | `apelido` e `tutorial_visto` se repetem em toda partida do mesmo jogador | 🔴 2FN/3FN |
| 3 | `fase_duracao` depende de `fase_nome`, não da partida | 🔴 3FN |
| 4 | Impossível cadastrar jogador que ainda não jogou | 🔴 anomalia de inserção |

---

### ✅ PASSO 1 — Primeira Forma Normal (1FN)

> **Regra 1FN:** todo atributo deve ser **atômico** (um único valor indivisível).
> Proibido: listas, conjuntos, campos repetidos (`sinal1`, `sinal2`, `sinal3`).

**O problema:** `sinais_errados = "S1, S1, S4"` é uma lista dentro de uma célula.

**Por que isso é grave na prática:**

| Pergunta simples | Com lista na célula | Atômico |
|---|---|---|
| "Quantas vezes a Marlene errou S1?" | `LIKE '%S1%'` — e aí "S15" também casaria 🔴 | `COUNT(*) WHERE sinal='S1'` ✅ |
| "Quais jogadores erraram S4?" | Varrer todas as strings 🔴 | `WHERE sinal='S4'` ✅ |
| Integridade referencial | ❌ Impossível — não dá para ter FK dentro de string | ✅ FK funciona |

> ⚠️ **A tentação da "solução" errada:** criar `sinal_errado_1`, `sinal_errado_2`,
> `sinal_errado_3`. **Isso NÃO resolve** — é um *grupo repetitivo*, também proibido pela 1FN.
> Além de continuar violando, você criou um limite arbitrário: e se o jogador errar 4 vezes?

**Correção — extrair para uma tabela própria:**

**`PARTIDA_1FN`**
| id_partida | apelido | tutorial_visto | fase_nome | fase_duracao | pontos | data_hora |
|---|---|---|---|---|---|---|
| P1 | Marlene | true | Mensagens | 90 | 120 | 01/12 10:00 |
| P2 | Marlene | true | Mensagens | 90 | 150 | 02/12 10:00 |
| P3 | Antônio | true | Redes Sociais | 90 | 200 | 02/12 14:00 |

**`ERRO_NA_PARTIDA_1FN`** *(nova tabela)*
| id_partida | codigo_sinal | ocorrencias |
|---|---|---|
| P1 | S1 | 2 |
| P1 | S4 | 1 |
| P2 | S1 | 1 |
| P3 | S3 | 1 |
| P3 | S4 | 1 |

✅ **1FN alcançada.** Todo campo tem exatamente um valor.

---

### ✅ PASSO 2 — Segunda Forma Normal (2FN)

> **Regra 2FN:** estar em 1FN **e** todo atributo não-chave deve depender da **chave primária inteira**.
> ⚠️ **Só se aplica quando a PK é COMPOSTA.** Se a chave é simples, 1FN → 2FN é automático.

**Analisando `ERRO_NA_PARTIDA_1FN`**, cuja PK é composta `(id_partida, codigo_sinal)`:

| Atributo | Depende de `id_partida`? | Depende de `codigo_sinal`? | Depende dos dois? |
|---|---|---|---|
| `ocorrencias` | Parcialmente | Parcialmente | ✅ **Sim, dos dois** |

✅ Esta tabela **já está em 2FN**.

**Agora vamos ao caso didático clássico.** Suponha que alguém tivesse adicionado `sinal_nome`:

**`ERRO_NA_PARTIDA` (violando a 2FN)**
| id_partida 🔑 | codigo_sinal 🔑 | ocorrencias | **sinal_nome** |
|---|---|---|---|
| P1 | S1 | 2 | Urgência artificial |
| P1 | S4 | 1 | Link estranho |
| P2 | S1 | 1 | **Urgência artificial** ← repetido |
| P3 | S3 | 1 | Vantagem boa demais |

| Análise | Resultado |
|---|---|
| `sinal_nome` depende de `codigo_sinal`? | ✅ **Sim** |
| `sinal_nome` depende de `id_partida`? | ❌ **Não** |
| Conclusão | 🔴 **Dependência PARCIAL** — depende de **parte** da chave |

**Consequência prática:** corrigir "Urgência artificial" para "Pressa artificial" exigiria
alterar **todas** as linhas onde S1 aparece. Se uma escapar, o mesmo sinal terá dois nomes.

**Correção — mover para a tabela do próprio sinal:**

**`ERRO_NA_PARTIDA_2FN`**
| id_partida 🔑 | codigo_sinal 🔑 | ocorrencias |
|---|---|---|
| P1 | S1 | 2 |
| P1 | S4 | 1 |

**`SINAL_DE_ALERTA`** *(o nome mora aqui, uma única vez)*
| codigo 🔑 | nome | explicacao |
|---|---|---|
| S1 | Urgência artificial | Mensagens que dizem que algo vai acontecer AGORA… |
| S4 | Link estranho | Endereços com letras trocadas ou encurtados… |

✅ **2FN alcançada.**

---

### ✅ PASSO 3 — Terceira Forma Normal (3FN)

> **Regra 3FN:** estar em 2FN **e** nenhum atributo não-chave pode depender de **outro atributo
> não-chave** (proibida a **dependência transitiva**).

**Analisando `PARTIDA_1FN`:**

```
   id_partida (PK)  ──▶  fase_nome  ──▶  fase_duracao
        │                    │                 │
        └── chave            └── não-chave     └── não-chave

   fase_duracao depende de fase_nome, que depende de id_partida.
   Isso é uma DEPENDÊNCIA TRANSITIVA:  PK → A → B
```

| Verificação | Resposta |
|---|---|
| `fase_duracao` depende diretamente de `id_partida`? | ❌ **Não** |
| `fase_duracao` depende de `fase_nome`? | ✅ **Sim** |
| Conclusão | 🔴 **Viola a 3FN** |

**O mesmo vale para o jogador:**
```
   id_partida (PK) ──▶ apelido ──▶ tutorial_visto
```

**Consequências práticas dessa violação:**

| Anomalia | Exemplo concreto |
|---|---|
| Atualização | Mudar a duração da fase "Mensagens" de 90s para 60s exige alterar **todas** as partidas dela |
| Inserção | 🔴 **Impossível criar um jogador que ainda não jogou** — quebra o UC-01 |
| Exclusão | Apagar a última partida da fase 2 **apaga a existência da fase 2** |

**Correção — separar em tabelas próprias:**

**`PARTIDA_3FN`**
| id_partida 🔑 | **id_jogador** 🔗 | **numero_fase** 🔗 | pontos | acertos | erros | duracao_segundos | resultado | data_hora |
|---|---|---|---|---|---|---|---|---|
| P1 | J1 | 1 | 120 | 12 | 3 | 90 | VITORIA | 01/12 10:00 |
| P2 | J1 | 1 | 150 | 15 | 1 | 90 | VITORIA | 02/12 10:00 |
| P3 | J2 | 2 | 200 | 20 | 2 | 90 | VITORIA | 02/12 14:00 |

**`JOGADOR`**
| id_jogador 🔑 | apelido | criado_em | tutorial_visto | mudo |
|---|---|---|---|---|
| J1 | Marlene | 30/11 09:00 | true | false |
| J2 | Antônio | 01/12 08:00 | true | true |

**`FASE`**
| numero 🔑 | nome | ambiente | duracao_segundos | intervalo_geracao_ms | proporcao_golpes |
|---|---|---|---|---|---|
| 1 | Mensagens | SMS e WhatsApp | 90 | 2000 | 0.40 |
| 2 | Redes Sociais | Feed | 90 | 1800 | 0.50 |
| 3 | E-mail e Banco | Caixa de entrada | 90 | 1600 | 0.60 |

✅ **3FN alcançada.**

**Verificação das anomalias corrigidas:**

| Antes | Agora |
|---|---|
| 🔴 Não dava para criar jogador sem partida | ✅ `INSERT INTO JOGADOR` funciona sozinho |
| 🔴 Mudar duração da fase = alterar N linhas | ✅ Altera **1** linha em `FASE` |
| 🔴 Apagar a última partida apagava a fase | ✅ A fase existe independentemente |

---

## 3. MODELO LÓGICO FINAL (3FN)

```mermaid
erDiagram
    JOGADOR ||--o{ PARTIDA : "id_jogador"
    FASE ||--o{ PARTIDA : "numero_fase"
    FASE ||--|{ MENSAGEM : "numero_fase"
    SINAL_DE_ALERTA |o--o{ MENSAGEM : "codigo_sinal"
    JOGADOR ||--o{ DESEMPENHO_POR_SINAL : "id_jogador"
    SINAL_DE_ALERTA ||--o{ DESEMPENHO_POR_SINAL : "codigo_sinal"

    JOGADOR {
        VARCHAR-36 id_jogador PK
        VARCHAR-20 apelido UK
        TIMESTAMP criado_em
        BOOLEAN tutorial_visto
        BOOLEAN mudo
    }
    FASE {
        INTEGER numero PK
        VARCHAR-40 nome UK
        VARCHAR-60 ambiente
        INTEGER duracao_segundos
        INTEGER intervalo_geracao_ms
        DECIMAL proporcao_golpes
    }
    SINAL_DE_ALERTA {
        CHAR-2 codigo PK
        VARCHAR-60 nome UK
        VARCHAR-300 explicacao
        VARCHAR-200 exemplo
    }
    MENSAGEM {
        VARCHAR-36 id_mensagem PK
        INTEGER numero_fase FK
        CHAR-2 codigo_sinal FK "NULL se LEGITIMA"
        VARCHAR-200 texto
        VARCHAR-10 tipo
        VARCHAR-60 remetente
    }
    PARTIDA {
        VARCHAR-36 id_partida PK
        VARCHAR-36 id_jogador FK
        INTEGER numero_fase FK
        TIMESTAMP data_hora
        INTEGER pontos
        INTEGER acertos
        INTEGER erros
        INTEGER duracao_segundos
        VARCHAR-12 resultado
    }
    DESEMPENHO_POR_SINAL {
        VARCHAR-36 id_jogador PK-FK
        CHAR-2 codigo_sinal PK-FK
        INTEGER acertos
        INTEGER erros
    }
```

---

## 4. VERIFICAÇÃO FORMAL DAS FORMAS NORMAIS

| Tabela | 1FN | 2FN | 3FN | Justificativa |
|---|---|---|---|---|
| `JOGADOR` | ✅ | ✅ | ✅ | PK simples; todos os atributos dependem só de `id_jogador` |
| `FASE` | ✅ | ✅ | ✅ | PK simples; nenhuma dependência transitiva |
| `SINAL_DE_ALERTA` | ✅ | ✅ | ✅ | PK simples; `nome`, `explicacao` e `exemplo` dependem só de `codigo` |
| `MENSAGEM` | ✅ | ✅ | ✅ | PK simples; FKs referenciam, não duplicam |
| `PARTIDA` | ✅ | ✅ | ✅ | PK simples; ver §4.1 |
| `DESEMPENHO_POR_SINAL` | ✅ | ✅ | ✅ | PK composta; `acertos` e `erros` dependem dos **dois** |

### 4.1. 🔍 `PARTIDA` está mesmo em 3FN? A pergunta que um bom revisor faria

> **Objeção:** *"`pontos` não depende de `acertos`? Se `pontos = acertos × 10`, isso não é
> dependência transitiva, violando a 3FN?"*

Excelente pergunta — e a resposta é **não**, por dois motivos:

| Motivo | Explicação |
|---|---|
| 1. A fórmula pode mudar | **RN-09** pode ser alterada. `pontos` registra o valor **vigente no momento da partida**, não uma função de `acertos` |
| 2. A fórmula pode envolver outros fatores | Bônus por tempo restante, multiplicador de fase — `pontos` não é função só de `acertos` |

> 🎯 **Este caso ilustra algo essencial: normalização é uma ferramenta a serviço da modelagem,
> não uma religião.**
>
> A 3FN proíbe dependência funcional **estrutural e permanente** entre atributos não-chave.
> `pontos` não tem essa dependência — ele registra um **fato histórico**.
>
> 📚 **Isso se chama *desnormalização justificada*** — e a palavra decisiva é **justificada**.
> Desnormalizar sem escrever o motivo é bagunça. Desnormalizar **com justificativa documentada**
> é decisão de projeto. **A diferença entre as duas está inteiramente neste parágrafo aqui.**

---

## 5. INTEGRIDADE REFERENCIAL

> 📚 **Integridade referencial** = garantia de que toda FK aponta para uma linha que **existe**.
> Sem isso, você tem partidas de jogadores que não existem — o que se chama *registro órfão*.

| FK | Referencia | ON DELETE | ON UPDATE | Justificativa |
|---|---|---|---|---|
| `PARTIDA.id_jogador` | `JOGADOR.id_jogador` | **CASCADE** | CASCADE | RF-46: apagar meus dados apaga minhas partidas |
| `PARTIDA.numero_fase` | `FASE.numero` | **RESTRICT** | CASCADE | Não se apaga uma fase que tem partidas registradas |
| `MENSAGEM.numero_fase` | `FASE.numero` | **CASCADE** | CASCADE | Apagar a fase apaga o conteúdo dela |
| `MENSAGEM.codigo_sinal` | `SINAL_DE_ALERTA.codigo` | **RESTRICT** | CASCADE | Não se apaga um sinal usado por mensagens |
| `DESEMPENHO.id_jogador` | `JOGADOR.id_jogador` | **CASCADE** | CASCADE | RF-46 |
| `DESEMPENHO.codigo_sinal` | `SINAL_DE_ALERTA.codigo` | **RESTRICT** | CASCADE | Preserva histórico de desempenho |

### 5.1. Por que CASCADE em uns e RESTRICT em outros

```
   CASCADE  → "se o pai morrer, o filho morre junto"
              Use quando o filho NÃO FAZ SENTIDO sem o pai.
              Ex.: partida de um jogador apagado não significa nada.

   RESTRICT → "não deixo apagar o pai enquanto houver filho"
              Use quando apagar o pai DESTRUIRIA informação válida.
              Ex.: apagar o sinal S1 destruiria o significado de mensagens existentes.
```

> 🎯 **`PARTIDA.id_jogador` com `CASCADE` é a implementação técnica do RF-46 ("Apagar meus dados").**
> O direito de eliminação, que nasceu de uma questão **ética** na Entrevista E03, virou uma
> palavra numa restrição de banco de dados.
>
> **Rastreie a cadeia inteira:** *coerência ética do produto* → *pergunta T4 na entrevista* →
> *decisão DEC-20* → *requisito RF-46* → *história US-26* → **`ON DELETE CASCADE`**.
> Um princípio virou uma cláusula SQL. É assim que documentação boa funciona.

---

## 6. RASTREABILIDADE

| Tabela | Entidade do MER | Requisitos | Regras de negócio |
|---|---|---|---|
| `JOGADOR` | JOGADOR | RF-01 a 05, 47 | RN-01, RN-02 |
| `FASE` | FASE | RF-31 a 33 | RN-12, RN-15 |
| `SINAL_DE_ALERTA` | SINAL_DE_ALERTA | RF-08, 19, 26 | RN-06, RN-16 |
| `MENSAGEM` | MENSAGEM | RF-17 a 19, 29, 30 | RN-05, RN-06, RN-07 |
| `PARTIDA` | PARTIDA | RF-38 a 40 | RN-09 a RN-11, RN-13, RN-14, RN-20 |
| `DESEMPENHO_POR_SINAL` | DESEMPENHO_POR_SINAL | RF-42, 43 | RN-22 |

---
*Modelo Lógico e Normalização · v1.0 · Pacote EAP 1.3.2.2 · Próximo: Modelo Físico e DDL*
