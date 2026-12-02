# MODELO CONCEITUAL DE DADOS (MER) e DER

| Campo | Valor |
|---|---|
| **Produto** | Vigilante Digital |
| **Versão** | 1.0 |
| **Data** | 08/09/2026 |
| **Autor** | 🎩 `[AS]` |
| **Pacote EAP** | 1.3.2.1 |
| **Notação** | Peter Chen (1976) + Pé de Galinha (*Crow's Foot*) |
| **Entrada** | Ata E03 §5 (7 entidades candidatas) |

---

## 📚 AULA — Os 3 níveis de modelagem de dados

Esta é a estrutura clássica (arquitetura ANSI/SPARC, 1975) e ela **existe por um motivo prático**:

```
   ┌────────────────────────────────────────────────────────────────┐
   │ 1. MODELO CONCEITUAL     ← VOCÊ ESTÁ AQUI                      │
   │    "O QUE existe no mundo real?"                               │
   │    Linguagem: do NEGÓCIO. Sem tecnologia nenhuma.              │
   │    Público: cliente, analista, especialista de domínio          │
   │    Elementos: entidades, atributos, relacionamentos, cardinalidade│
   └───────────────────────────┬────────────────────────────────────┘
                               ▼
   ┌────────────────────────────────────────────────────────────────┐
   │ 2. MODELO LÓGICO                                                │
   │    "COMO organizamos isso em TABELAS?"                          │
   │    Linguagem: relacional, mas independente de fabricante        │
   │    Elementos: tabelas, colunas, PK, FK, normalização            │
   └───────────────────────────┬────────────────────────────────────┘
                               ▼
   ┌────────────────────────────────────────────────────────────────┐
   │ 3. MODELO FÍSICO                                                │
   │    "COMO isso vira código no SGBD escolhido?"                   │
   │    Linguagem: SQL do fabricante (PostgreSQL, MySQL, SQLite…)    │
   │    Elementos: tipos, índices, constraints, DDL                  │
   └────────────────────────────────────────────────────────────────┘
```

### 🔥 Por que NÃO pular direto para o modelo físico?

É a tentação de todo desenvolvedor: *"eu já sei que vai ser uma tabela `jogador`, vou direto pro
`CREATE TABLE`"*. Três razões pelas quais isso dá errado:

| Razão | Consequência de pular |
|---|---|
| **O cliente não lê SQL** | Você não consegue validar o modelo com quem entende do negócio → modela errado e descobre tarde |
| **Decisões se misturam** | "É `VARCHAR(20)`" (física) se confunde com "um jogador tem um apelido" (conceitual). Quando o banco mudar, você não sabe o que era regra e o que era limitação técnica |
| **Você modela a tela, não o negócio** | O modelo fica preso ao que a interface de hoje mostra |

> 🎯 **Neste projeto isso é ainda mais visível:** o modelo **conceitual e lógico são relacionais**,
> mas a **implementação é `localStorage` (JSON)**. Se eu tivesse começado pelo JSON, nunca teria
> descoberto a tabela associativa `DESEMPENHO_POR_SINAL`, porque em JSON dá para "jogar tudo num
> objeto aninhado" e o erro fica invisível. **O nível conceitual revela a estrutura da informação
> independentemente de onde ela será guardada.**

---

## 1. ELEMENTOS DO MODELO ENTIDADE-RELACIONAMENTO

| Elemento | Notação Chen | Definição |
|---|---|---|
| **Entidade** | retângulo | Coisa do mundo real sobre a qual guardamos informação |
| **Atributo** | elipse | Propriedade de uma entidade |
| **Atributo identificador** | elipse com nome <u>sublinhado</u> | Distingue uma ocorrência das demais (vira PK) |
| **Relacionamento** | losango | Associação entre entidades |
| **Cardinalidade** | (mín, máx) | Quantas ocorrências participam |
| **Entidade fraca** | retângulo duplo | Não existe sem outra entidade |
| **Atributo multivalorado** | elipse dupla | Aceita vários valores |
| **Atributo derivado** | elipse tracejada | Calculado a partir de outros |

### Como se lê cardinalidade

```
      JOGADOR  ────(1,1)──── ⟨ JOGA ⟩ ────(0,N)────  PARTIDA

   Lê-se nas duas direções:
   → "Uma PARTIDA é jogada por no mínimo 1 e no máximo 1 JOGADOR"   (1,1)
   → "Um JOGADOR joga no mínimo 0 e no máximo N PARTIDAS"            (0,N)
```

> ⚠️ **A cardinalidade MÍNIMA é a que quase todo mundo esquece — e é a mais importante.**
> - Mínimo **0** = participação **opcional** → vira `NULL` permitido no banco
> - Mínimo **1** = participação **obrigatória** → vira `NOT NULL`
>
> Aqui, `JOGADOR (0,N) PARTIDA` significa: **um jogador recém-criado, que nunca jogou, é válido.**
> Se eu tivesse escrito `(1,N)`, eu estaria afirmando que não se pode criar um perfil sem jogar —
> o que quebraria o caso de uso UC-01. **Uma cardinalidade errada quebra um caso de uso.**

---

## 2. IDENTIFICAÇÃO DAS ENTIDADES

> 📚 **O teste da entidade — 4 perguntas.** Se responder "sim" às quatro, é entidade:
> 1. Existe no mundo real (ou no domínio do problema)?
> 2. Tem **identidade própria** (dá para distinguir uma ocorrência de outra)?
> 3. Tem **mais de um atributo** de interesse?
> 4. Precisamos guardar **várias ocorrências** dela?

| Candidata (Ata E03 §5) | P1 | P2 | P3 | P4 | Decisão |
|---|---|---|---|---|---|
| JOGADOR | ✅ | ✅ id/apelido | ✅ | ✅ | ✅ **ENTIDADE** |
| PARTIDA | ✅ | ✅ id | ✅ | ✅ | ✅ **ENTIDADE** |
| FASE | ✅ | ✅ numero | ✅ | ✅ (3) | ✅ **ENTIDADE** |
| MENSAGEM | ✅ | ✅ id | ✅ | ✅ (21+) | ✅ **ENTIDADE** |
| SINAL_DE_ALERTA | ✅ | ✅ codigo | ✅ | ✅ (5) | ✅ **ENTIDADE** |
| DESEMPENHO_POR_SINAL | ✅ | ✅ (composta) | ✅ | ✅ | ✅ **ENTIDADE ASSOCIATIVA** |
| CONFIGURACAO | ⚠️ | ❌ 1 por jogador | ⚠️ | ❌ | ❌ **VIRA ATRIBUTO** de JOGADOR |

### 2.1. Por que CONFIGURACAO foi rejeitada

O candidato `CONFIGURACAO` guardaria: `mudo` (booleano) e `tutorialVisto` (booleano).

| Análise | Conclusão |
|---|---|
| Quantas configurações por jogador? | Exatamente **uma** |
| A configuração existe sem o jogador? | **Não** |
| Ela tem identidade própria? | **Não** — seria identificada pelo próprio jogador |

Relacionamento **1:1 obrigatório em ambos os lados** é o sinal clássico de que **as duas entidades
são, na verdade, uma só**.

> 📚 **Regra prática:** relacionamento 1:1 com participação obrigatória dos dois lados →
> **funda as entidades**. Manter separado só se justifica em dois casos: (a) por segurança
> (isolar dados sensíveis) ou (b) por desempenho (colunas raramente lidas e muito grandes).
> Nenhum dos dois se aplica a dois booleanos.
>
> ✅ **Decisão:** `mudo` e `tutorialVisto` viram **atributos de JOGADOR**.

---

## 3. MODELO CONCEITUAL — Notação Chen

```
                            ┌─────────────┐
                            │ apelido     │
                            └──────┬──────┘
        ┌────────────┐             │      ┌──────────────┐
        │ <u>id_jogador</u> ├────────┐    │      │ criado_em    │
        └────────────┘        │    │      └───────┬──────┘
                              │    │              │
        ┌────────────┐        └────┴──────────────┘
        │tutorial_    ├──────────┐    ╔═══════════════╗
        │visto        │          └────║   JOGADOR     ║
        └────────────┘               ╚═══╤═══════╤═══╝
        ┌────────────┐                   │       │
        │   mudo     ├───────────────────┘       │
        └────────────┘                           │ (0,N)
                                                 │
                                          ╱──────┴──────╲
                                         ⟨    REALIZA    ⟩
                                          ╲──────┬──────╱
                                                 │ (1,1)
                                          ╔══════╧═══════╗       ┌──────────────┐
       ┌────────────┐                     ║   PARTIDA    ║───────┤ data_hora    │
       │<u>id_partida</u>├──────────────────────║              ║       └──────────────┘
       └────────────┘                     ╚══╤════════╤══╝       ┌──────────────┐
       ┌────────────┐                        │        └──────────┤ pontos       │
       │ resultado  ├────────────────────────┘                   └──────────────┘
       └────────────┘                        │ (1,1)             ┌──────────────┐
       ┌────────────┐                        │           ┌───────┤ acertos      │
       │  duracao   ├────────────────────────┤           │       └──────────────┘
       └────────────┘                 ╱──────┴──────╲    │       ┌──────────────┐
                                     ⟨   OCORRE_EM   ⟩   └───────┤ erros        │
                                      ╲──────┬──────╱            └──────────────┘
                                             │ (0,N)
                                      ╔══════╧═══════╗
       ┌────────────┐                 ║     FASE     ║       ┌──────────────┐
       │ <u>numero</u>   ├─────────────────║              ║───────┤ nome         │
       └────────────┘                 ╚══════╤═══════╝       └──────────────┘
       ┌────────────┐                        │               ┌──────────────┐
       │  ambiente  ├────────────────────────┼───────────────┤ duracao_seg  │
       └────────────┘                        │               └──────────────┘
                                             │ (1,1)
                                      ╱──────┴──────╲
                                     ⟨    CONTEM     ⟩
                                      ╲──────┬──────╱
                                             │ (1,N)
                                      ╔══════╧═══════╗
       ┌────────────┐                 ║   MENSAGEM   ║       ┌──────────────┐
       │<u>id_mensagem</u>├─────────────────║              ║───────┤ texto        │
       └────────────┘                 ╚══════╤═══════╝       └──────────────┘
       ┌────────────┐                        │               ┌──────────────┐
       │   tipo     ├────────────────────────┤               │  remetente   │
       └────────────┘                        │               └──────┬───────┘
                                             │ (0,1)                │
                                      ╱──────┴──────╲               │
                                     ⟨  CARACTERIZA  ⟩◀──────────────┘
                                      ╲──────┬──────╱
                                             │ (0,N)
                                      ╔══════╧═══════╗
       ┌────────────┐                 ║SINAL_DE_ALERTA║      ┌──────────────┐
       │ <u>codigo</u>   ├─────────────────║              ║──────┤ nome         │
       └────────────┘                 ╚══════╤═══════╝       └──────────────┘
       ┌────────────┐                        │               ┌──────────────┐
       │ explicacao ├────────────────────────┴───────────────┤ exemplo      │
       └────────────┘                        │               └──────────────┘
                                             │ (0,N)
                                      ╱──────┴──────╲
                                     ⟨  DESEMPENHO   ⟩ ◀── ⭐ RELACIONAMENTO
                                      ╲──────┬──────╱          COM ATRIBUTOS
                                             │ (0,N)              │
                                             │                    │
                                     (liga a JOGADOR)             │
                                                      ┌───────────┴──────┐
                                                      │  acertos, erros  │
                                                      └──────────────────┘
```

### 3.1. Versão Pé de Galinha (Crow's Foot) — renderizável

```mermaid
erDiagram
    JOGADOR ||--o{ PARTIDA : "realiza"
    FASE ||--o{ PARTIDA : "é cenário de"
    FASE ||--|{ MENSAGEM : "contém"
    SINAL_DE_ALERTA |o--o{ MENSAGEM : "caracteriza"
    JOGADOR ||--o{ DESEMPENHO_POR_SINAL : "acumula"
    SINAL_DE_ALERTA ||--o{ DESEMPENHO_POR_SINAL : "é medido em"

    JOGADOR {
        string id_jogador PK "identificador único"
        string apelido UK "2 a 20 caracteres, único"
        datetime criado_em "quando o perfil foi criado"
        boolean tutorial_visto "controla exibição do tutorial"
        boolean mudo "preferência de áudio"
    }

    PARTIDA {
        string id_partida PK
        string id_jogador FK "quem jogou"
        int numero_fase FK "onde jogou"
        datetime data_hora "quando"
        int pontos "pontuação final"
        int acertos "mensagens legítimas coletadas"
        int erros "golpes em que colidiu"
        int duracao_segundos "tempo efetivo de jogo"
        string resultado "VITORIA | DERROTA | ABANDONADA"
    }

    FASE {
        int numero PK "1, 2 ou 3"
        string nome "Mensagens | Redes Sociais | E-mail e Banco"
        string ambiente "contexto visual"
        int duracao_segundos "90"
        int intervalo_geracao_ms "ritmo de surgimento"
        decimal proporcao_golpes "0.0 a 1.0"
    }

    MENSAGEM {
        string id_mensagem PK
        int numero_fase FK "a que fase pertence"
        string codigo_sinal FK "nulo se legítima"
        string texto "conteúdo exibido"
        string tipo "LEGITIMA | GOLPE"
        string remetente "remetente fictício"
    }

    SINAL_DE_ALERTA {
        string codigo PK "S1 a S5"
        string nome "Urgência artificial, etc."
        string explicacao "texto do cartão educativo"
        string exemplo "exemplo típico"
    }

    DESEMPENHO_POR_SINAL {
        string id_jogador PK-FK "parte da chave composta"
        string codigo_sinal PK-FK "parte da chave composta"
        int acertos "quantas vezes evitou este sinal"
        int erros "quantas vezes caiu neste sinal"
    }
```

---

## 4. EXPLICAÇÃO LINHA A LINHA — ENTIDADES

### 🧑 Entidade `JOGADOR`

| Atributo | Tipo conceitual | Obrigatório | Identificador | Justificativa (rastreabilidade) |
|---|---|---|---|---|
| `id_jogador` | Identificador | ✅ | 🔑 **PK** | Toda entidade precisa de identidade estável. **Não uso o apelido como PK** — ver §4.1 |
| `apelido` | Texto (2–20) | ✅ | 🔑 **UK** (única) | RF-01 · O jogador se identifica por ele |
| `criado_em` | Data e hora | ✅ | | Permite ordenar perfis e detectar abandono |
| `tutorial_visto` | Booleano | ✅ | | RF-06 — controla a exibição automática do tutorial |
| `mudo` | Booleano | ✅ | | RF-50 — preferência de áudio persistida |

**Cardinalidades:**
- `JOGADOR (0,N) REALIZA PARTIDA` → um jogador pode nunca ter jogado (**0**) ou ter jogado várias
- `JOGADOR (0,N) DESEMPENHO` → só passa a ter desempenho depois de jogar

#### 4.1. 🔍 Decisão: por que `id_jogador` e não `apelido` como chave primária?

| Critério | `apelido` como PK | `id_jogador` como PK ✅ |
|---|---|---|
| É único? | ✅ Sim (RF-05) | ✅ Sim |
| **É imutável?** | ❌ **Não** — o jogador pode querer mudar | ✅ Sim |
| Se mudar, o que acontece? | 🔴 Todas as FKs em PARTIDA e DESEMPENHO precisam ser atualizadas em cascata | 🟢 Nada |
| Tamanho da FK | 20 caracteres replicados em cada partida | Identificador curto |

> 📚 **Este é o debate clássico: chave natural × chave artificial (*surrogate key*).**
>
> - **Chave natural** = um dado do mundo real que já identifica (CPF, apelido, código de barras)
> - **Chave artificial** = um identificador criado só para ser chave (id, UUID)
>
> **Regra profissional: use chave artificial sempre que a chave natural puder mudar.**
> E a experiência mostra que **quase toda chave natural muda um dia** — CPF é corrigido,
> e-mail é trocado, código de produto é reestruturado.
>
> 🎯 O apelido continua com restrição `UNIQUE` — ele **é** único, só não é a chave.
> **Ser único e ser chave primária são coisas diferentes.**

---

### 🎮 Entidade `PARTIDA`

| Atributo | Tipo conceitual | Obrigatório | Justificativa |
|---|---|---|---|
| `id_partida` | Identificador | ✅ 🔑 PK | — |
| `id_jogador` | Identificador | ✅ 🔗 FK | Cardinalidade (1,1): **toda partida tem exatamente um jogador** |
| `numero_fase` | Inteiro | ✅ 🔗 FK | Cardinalidade (1,1): toda partida ocorre em uma fase |
| `data_hora` | Data e hora | ✅ | RF-38 · permite mostrar evolução ao longo do tempo |
| `pontos` | Inteiro ≥ 0 | ✅ | RF-38 · base do ranking |
| `acertos` | Inteiro ≥ 0 | ✅ | RF-38 |
| `erros` | Inteiro ≥ 0 | ✅ | RF-38 |
| `duracao_segundos` | Inteiro > 0 | ✅ | Tempo efetivo (pode ser < 90 se derrota antecipada) |
| `resultado` | Domínio {VITORIA, DERROTA, ABANDONADA} | ✅ | RN-13, RN-14 |

#### 4.2. 🔍 Decisão: `pontos` é atributo armazenado ou derivado?

Poderia ser calculado: `pontos = acertos × 10`.

| Argumento a favor de derivar (não guardar) | Argumento a favor de guardar ✅ |
|---|---|
| Evita redundância | 🔴 **A fórmula de pontuação pode mudar (RN-09)** |
| Economiza espaço | ✅ Uma partida de outubro deve manter os pontos que valia **em outubro** |

> 🎯 **Decisão: ARMAZENAR.**
>
> 📚 **O princípio por trás disso se chama *"registro do fato histórico"*.**
> Se amanhã a regra RN-09 mudar de 10 para 15 pontos por acerto e `pontos` fosse derivado,
> **todas as partidas antigas teriam sua pontuação alterada retroativamente** — e o ranking
> mudaria sozinho, sem ninguém jogar.
>
> **Regra geral:** dado que resulta de uma **regra que pode mudar** deve ser **congelado no momento
> do fato**. É exatamente por isso que uma nota fiscal guarda o preço do produto em vez de
> apontar para a tabela de preços: o preço de hoje não é o preço de ontem.
>
> **Este é um dos erros de modelagem mais caros do mundo real** — e ele parece uma otimização
> inteligente quando você o comete.

---

### 🗺️ Entidade `FASE`

| Atributo | Justificativa |
|---|---|
| `numero` 🔑 PK | Valores 1, 2, 3. Aqui a chave natural **é imutável e adequada** |
| `nome` | "Mensagens", "Redes Sociais", "E-mail e Banco" (DEC-12) |
| `ambiente` | Contexto visual do cenário |
| `duracao_segundos` | RF-33 — 90s |
| `intervalo_geracao_ms` | Ritmo de surgimento das mensagens (RNF-10 — calibrado para 50+) |
| `proporcao_golpes` | Proporção de golpes vs. legítimas — permite dificuldade progressiva |

> 🎯 **`intervalo_geracao_ms` e `proporcao_golpes` são atributos de DADO, não constantes de código.**
> Isso significa que **ajustar a dificuldade após o teste com usuário 50+ (M6) não exige mexer no
> código** — muda-se um número no arquivo de configuração.
>
> 📚 **Lição:** quando você sabe que um valor **vai ser ajustado por feedback**, ele é **dado**,
> não código. Isso se chama *parametrização*, e é o que permite iterar rápido perto do prazo,
> quando não há mais tempo para refatorar.

---

### 📩 Entidade `MENSAGEM`

| Atributo | Justificativa |
|---|---|
| `id_mensagem` 🔑 PK | — |
| `numero_fase` 🔗 FK | Cardinalidade (1,1) — toda mensagem pertence a uma fase |
| `codigo_sinal` 🔗 FK | ⚠️ **Cardinalidade (0,1)** — ver §4.3 |
| `texto` | O conteúdo exibido ao jogador |
| `tipo` | Domínio {LEGITIMA, GOLPE} — RF-18 |
| `remetente` | Remetente **fictício** — RE-12 proíbe marcas reais |

#### 4.3. 🔍 A cardinalidade (0,1) e o `NULL` que faz sentido

```
   MENSAGEM ────(0,1)──── ⟨ CARACTERIZA ⟩ ────(0,N)──── SINAL_DE_ALERTA

   tipo = LEGITIMA  →  codigo_sinal = NULL   (não há sinal de golpe a apontar)
   tipo = GOLPE     →  codigo_sinal = 'S1'..'S5'  (obrigatório — RF-19)
```

> ⚠️ **Isto gera uma regra de integridade que nenhuma FK sozinha garante:**
>
> ```
>   RN-06: (tipo = 'GOLPE' → codigo_sinal IS NOT NULL)
>       E  (tipo = 'LEGITIMA' → codigo_sinal IS NULL)
> ```
>
> Uma chave estrangeira comum aceita `NULL` **sempre** ou **nunca** — ela não sabe condicionar
> ao valor de outra coluna. Por isso esta regra vira uma **restrição `CHECK`** no modelo físico
> (documento 03).
>
> 🎯 **Lição:** quando você encontra uma cardinalidade condicional no modelo conceitual, ela
> **sempre** vira uma regra de negócio explícita. Se você não a registrar, o banco vai aceitar
> um golpe sem sinal — e o cartão educativo vai aparecer em branco na frente do avaliador.
> **O modelo conceitual é onde esse bug é barato de encontrar.**

---

### ⚠️ Entidade `SINAL_DE_ALERTA`

| Atributo | Justificativa |
|---|---|
| `codigo` 🔑 PK | S1 a S5. Chave natural imutável e legível |
| `nome` | "Urgência artificial", "Pedido de senha"… |
| `explicacao` | ⭐ **Texto exibido no cartão educativo** — RF-26 |
| `exemplo` | Exemplo típico daquele sinal, usado no tutorial |

> 🎯 **Esta é a entidade mais valiosa do modelo do ponto de vista do PROPÓSITO do produto.**
> A coluna `explicacao` é literalmente o conteúdo que ensina o jogador — é o produto
> transformado em dado.
>
> 📚 **E é um caso perfeito de normalização com efeito prático:** 10 mensagens diferentes de
> urgência artificial apontam para **um único** registro `S1`. Melhorar a redação da explicação
> melhora as 10 de uma vez, e é impossível que fiquem inconsistentes entre si.
>
> **Normalização não é teoria acadêmica.** Aqui ela significa: *"a explicação educativa é
> escrita uma vez, revisada uma vez, e está sempre igual em todo lugar"*.

---

### ⭐ Entidade Associativa `DESEMPENHO_POR_SINAL`

| Atributo | Justificativa |
|---|---|
| `id_jogador` 🔑🔗 | Parte da **chave primária composta** + FK |
| `codigo_sinal` 🔑🔗 | Parte da **chave primária composta** + FK |
| `acertos` | Quantas vezes o jogador **evitou** golpes com este sinal |
| `erros` | Quantas vezes o jogador **caiu** em golpes com este sinal |

**Chave primária composta:** `(id_jogador, codigo_sinal)` — garante **um único** registro por par.

**Atributo derivado (não armazenado):** `taxa_acerto = acertos ÷ (acertos + erros)`

> 🎯 **Por que `taxa_acerto` NÃO é armazenada, se `pontos` é?**
>
> Repare que tomei decisões **opostas** para dois atributos derivados. Isso não é incoerência —
> é a aplicação do mesmo princípio a situações diferentes:
>
> | | `pontos` (PARTIDA) | `taxa_acerto` (DESEMPENHO) |
> |---|---|---|
> | Depende de regra que pode mudar? | ✅ Sim (RN-09) | ❌ Não — divisão é divisão |
> | Precisa refletir o momento do fato? | ✅ Sim, é histórico | ❌ Não, é estado atual |
> | **Decisão** | **Armazenar** | **Calcular** |
>
> 📚 **A regra completa:** armazene o derivado quando ele depender de uma **regra volátil** ou
> precisar ser **congelado no tempo**. Calcule quando for **matemática pura sobre dados atuais**.

---

## 5. VERIFICAÇÃO DO MODELO CONCEITUAL

| Verificação | Resultado |
|---|---|
| Toda entidade tem identificador? | ✅ 6/6 |
| Toda cardinalidade tem mínimo e máximo declarados? | ✅ 6/6 relacionamentos |
| Existe entidade isolada (sem relacionamento)? | ✅ Nenhuma |
| Todo relacionamento N:N foi decomposto? | ✅ 1 (`DESEMPENHO_POR_SINAL`) |
| Existe atributo multivalorado? | ✅ Nenhum (já resolvido) |
| Existe atributo composto não decomposto? | ✅ Nenhum |
| Toda entidade rastreia a um requisito? | ✅ 6/6 |

### 5.1. Rastreabilidade entidade × requisito

| Entidade | Requisitos | Decisão de origem |
|---|---|---|
| JOGADOR | RF-01 a RF-05, RF-47 | DEC-16 (E03/T1) |
| PARTIDA | RF-38, RF-39, RF-40 | DEC-17 (E03/T2) |
| FASE | RF-31, RF-32, RF-33 | DEC-12 (E02/F2) |
| MENSAGEM | RF-17 a RF-19, RF-29, RF-30 | DEC-02, RE-12 |
| SINAL_DE_ALERTA | RF-08, RF-19, RF-26 | Declaração de Escopo §1.3 |
| **DESEMPENHO_POR_SINAL** | RF-42, RF-43 | **DEC-18 (E03/T3)** |

---
*Modelo Conceitual · v1.0 · Pacote EAP 1.3.2.1 · Próximo: Modelo Lógico e Normalização*
