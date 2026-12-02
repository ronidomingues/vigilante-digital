# ENTREVISTA 03 — ROTEIRO E ATA (Elicitação Técnica / Dados)

| Campo | Valor |
|---|---|
| **Código** | E03 |
| **Data** | 08/09/2026 |
| **Tipo** | Entrevista estruturada — nível técnico / persistência de dados |
| **Entrevistador** | 🎩 `[AS]` |
| **Entrevistado** | ST-01 Ronivaldo (Cliente) |
| **Objetivo** | Determinar o que o sistema persiste, com que granularidade, e as regras de retenção |
| **Bloqueia** | Modelo Conceitual, Lógico e Físico; Dicionário de Dados; Diagrama de Classes |
| **Status** | ✅ Concluída |

---

## 📚 AULA — Por que a entrevista de DADOS é a última e a mais técnica

O funil de elicitação, completo:

```
 E01 ESTRATÉGICA ──▶ E02 FUNCIONAL ──▶ E03 TÉCNICA/DADOS
 "por que existe?"    "como se comporta?"  "o que ele LEMBRA?"
       ↓                    ↓                     ↓
   TAP, Escopo          Requisitos, UML      Modelo de Dados
```

**A pergunta central da E03 é sempre a mesma, em qualquer projeto:**

> *"O que este sistema precisa LEMBRAR depois que a tela fecha?"*

Tudo que ele precisa lembrar vira **entidade**. Tudo que ele calcula na hora e esquece **não vira
tabela**. Essa única pergunta separa o que é dado do que é lógica — e errar essa separação é a
causa nº 1 de modelo de dados inchado.

> 🔥 **Erro clássico de analista júnior:** modelar dados a partir das **telas**. A tela mostra
> "pontuação"; o júnior cria a coluna `pontuacao`. Mas pontuação pode ser **derivada** (soma dos
> acertos) e não precisar de coluna nenhuma. **Modele o que é fato, não o que é exibição.**
> Tela muda toda semana; fato não muda.

---

## 1. ROTEIRO E RESPOSTAS

| # | Pergunta | Por que perguntei | Resposta |
|---|---|---|---|
| **T1** | Múltiplos jogadores no mesmo navegador? | Define a cardinalidade da entidade JOGADOR. Se for sempre 1, a entidade é degenerada | **Sim — vários perfis no mesmo dispositivo** |
| **T2** | O que guardar de cada partida? | Define se existe a entidade PARTIDA e sua granularidade | **Histórico completo de partidas** |
| **T3** | Rastrear desempenho por tipo de sinal (S1–S5)? | Define se há relacionamento N:N (tabela associativa) | **Sim, com tela de diagnóstico ao jogador** |
| **T4** | Permitir apagar os dados? | Requisito de LGPD e de coerência ética do produto | **Sim — botão de apagar + aviso de privacidade** |

---

## 2. INTERPRETAÇÃO DO ANALISTA

### 2.1. T1 — a resposta que salva a modelagem de dados

Se a resposta fosse "um jogador por navegador", a entidade `JOGADOR` teria **sempre um único
registro**. Em modelagem de dados, isso se chama **entidade degenerada** — existe no papel, mas
não tem vida relacional. Todo o exercício de chave estrangeira, cardinalidade e junção viraria
teatro.

Com **N jogadores por dispositivo**, surge cardinalidade real:

```
   DISPOSITIVO ──1:N──▶ JOGADOR ──1:N──▶ PARTIDA
```

**Realismo do cenário:** o público 50+ frequentemente compartilha computador — em casa, em centro
de convivência, em telecentro. A escolha do cliente não é só melhor para aprender modelagem;
**é mais fiel ao uso real**.

### 2.2. T2 — a diferença entre "recorde" e "histórico"

| | Só o recorde | **Histórico completo** |
|---|---|---|
| Estrutura | 1 número por jogador/fase | 1 registro por partida jogada |
| Entidade PARTIDA | ❌ não existe | ✅ existe, com FK para JOGADOR e FASE |
| Permite mostrar evolução | ❌ | ✅ "sua 5ª partida foi melhor que a 1ª" |
| Normalização | trivial | ✅ exercício real de 1FN→3FN |

> 📚 **Conceito-chave: dado ATÔMICO × dado DERIVADO.**
> "Melhor pontuação" é **derivado** — pode ser calculado (`MAX(pontos)`) a partir do histórico.
> "Pontuação da partida X" é **atômico** — não dá para reconstruir se você não guardou.
>
> **Regra profissional:** guarde o atômico, calcule o derivado.
> Se você guarda só o derivado, **perde informação para sempre**. Se guarda o atômico, pode
> derivar qualquer coisa depois — inclusive coisas que você ainda não sabe que vai querer.
>
> ⚠️ **Contrapeso honesto:** o atômico ocupa mais espaço. `localStorage` tem ~5 MB. Por isso
> introduzo a **regra de retenção RN-15** (§3, DEC-19).

### 2.3. T3 — 🔥 a resposta que cria a tabela associativa

**Este é o achado técnico mais importante da E03.**

A pergunta *"o jogador erra mais golpes de urgência ou de link falso?"* não pode ser respondida
por nenhuma tabela isolada. Ela exige cruzar **JOGADOR** com **SINAL**:

```
   JOGADOR ──N:N──▶ SINAL_DE_ALERTA
                │
                ▼
    Um jogador tem desempenho em VÁRIOS sinais
    Um sinal é enfrentado por VÁRIOS jogadores
```

E relacionamento N:N **não existe** em banco relacional — ele **precisa** ser decomposto em uma
**tabela associativa** (também chamada de tabela de junção, entidade associativa ou entidade fraca):

```
   JOGADOR ──1:N──▶ DESEMPENHO_POR_SINAL ◀──N:1── SINAL_DE_ALERTA
                     ├─ id_jogador (FK)
                     ├─ id_sinal   (FK)
                     ├─ acertos    ◀── ATRIBUTO DO RELACIONAMENTO
                     └─ erros      ◀── ATRIBUTO DO RELACIONAMENTO
```

> 🎯 **Por que isto importa tanto para o seu aprendizado:** a tabela associativa **com atributos
> próprios** é o conceito que mais separa quem entende modelagem de quem decorou. Os atributos
> `acertos` e `erros` **não pertencem ao jogador** (ele tem desempenho em vários sinais) nem
> **ao sinal** (ele é enfrentado por vários jogadores). Eles pertencem **ao encontro entre os dois**.
>
> Sem a resposta T3, este projeto teria um modelo só com relacionamentos 1:N — o tipo de modelo
> que qualquer pessoa desenha por intuição. **Com T3, ele tem um modelo que exige entender teoria.**

**Valor educativo do produto (não só do aprendizado):** a tela de diagnóstico transforma o jogo
de "passatempo" em **ferramenta de autoconhecimento**. Dizer a alguém *"você reconhece bem golpes
de link falso, mas cai em urgência artificial"* é infinitamente mais útil que dizer *"você fez
340 pontos"*.

### 2.4. T4 — coerência ética como requisito

> 📚 **Aula de responsabilidade profissional:**
> Um produto que ensina *"cuidado com quem pede seus dados"* e não permite ao usuário controlar
> os próprios dados é **incoerente na prática**. E o público-alvo é justamente quem menos consegue
> perceber essa incoerência — o que a torna pior, não melhor.

| Aspecto | Implementação |
|---|---|
| Base legal | Não há tratamento de dado pessoal na acepção da LGPD (sem controlador, sem transmissão, dado no dispositivo do titular) |
| Ainda assim | Implementa-se o direito de eliminação (espírito do Art. 18, VI) **por coerência**, não por obrigação |
| Aviso de privacidade | Texto curto, fonte ≥18px: *"Seu apelido e seus resultados ficam guardados só neste computador. Nada é enviado pela internet."* |
| Botão | "Apagar meus dados" — com confirmação |

---

## 3. DECISÕES TOMADAS

| ID | Decisão | Origem | Impacto |
|---|---|---|---|
| **DEC-16** | **N jogadores por dispositivo**, identificados por apelido | T1 | Entidade JOGADOR com cardinalidade real |
| **DEC-17** | **Histórico completo de partidas** persistido | T2 | Entidade PARTIDA com FK para JOGADOR e FASE |
| **DEC-18** | **Rastreio de acertos/erros por sinal** + tela de diagnóstico | T3 | **Tabela associativa** DESEMPENHO_POR_SINAL |
| **DEC-19** | **Retenção: últimas 50 partidas por jogador**; as mais antigas são descartadas | Derivada `[AS]` | Regra de negócio RN-15; protege o limite de ~5 MB do `localStorage` |
| **DEC-20** | **Botão "Apagar meus dados" + aviso de privacidade** | T4 | RNF de privacidade; RN de exclusão |
| **DEC-21** | ⚠️ **Compensação de escopo** — ver §4 | Derivada `[PM]` | **SM-003** |

---

## 4. 🔥 ANÁLISE DE IMPACTO — E A PERGUNTA "O QUE SAI PARA ISSO ENTRAR?"

> 📚 **Este é o momento mais importante de todo o projeto até aqui.** Você acabou de ver na
> prática por que o processo de Controle Integrado de Mudanças existe. Preste muita atenção.

### 4.1. O que as respostas da E03 custam

| Decisão | Esforço adicional |
|---|---|
| DEC-16 — múltiplos perfis (tela de seleção, troca de jogador) | +1 h |
| DEC-17 — histórico de partidas (estrutura + escrita + leitura) | +1 h |
| DEC-18a — rastreio de desempenho por sinal (dados) | +1 h |
| DEC-18b — tela de diagnóstico ao jogador | +2 h |
| DEC-20 — botão apagar + aviso de privacidade | +1 h |
| **TOTAL** | **+6 h** |

### 4.2. O problema

```
   Linha de base atual .................... 161 h
   Capacidade realista do recurso ......... 162 h
   Margem disponível ......................   1 h
   Custo das decisões da E03 ..............  +6 h
   ────────────────────────────────────────────────
   RESULTADO: 167 h contra 162 h  →  🔴 ESTOURO DE 5 h
```

**Um PM iniciante faria uma destas três coisas:**

| Reação | Por que é errada |
|---|---|
| ❌ *"Dá pra encaixar, a gente corre depois"* | Corre com o quê? A margem já era de 1h |
| ❌ *"Não dá, vamos cortar tudo isso"* | Descarta decisões que aumentam o valor do produto |
| ❌ Aceitar em silêncio e descobrir o atraso em novembro | O mais comum, e o pior |

**O que um PM profissional faz:** aplica a **pergunta 2** do formulário de Solicitação de Mudança
(`16-controle-integrado-de-mudancas.md`):

> ### ⚖️ **"O QUE SAI PARA ISSO ENTRAR?"**

### 4.3. A resposta — compensação de escopo

Revisando o escopo `SHOULD` da Declaração de Escopo à luz das novas decisões:

| Item `SHOULD` existente | Situação após E02/E03 | Decisão | Horas |
|---|---|---|---|
| **CA-20 — Enciclopédia de Golpes** (tela consultável com todos os golpes) | 🔴 **Redundante.** A tela de diagnóstico (DEC-18b) já mostra os sinais ao jogador, e de forma **personalizada** — mostra os *dele*, não uma lista genérica | ✂️ **CORTADA** | **−4 h** |
| **CA-19 — 3 níveis de dificuldade progressiva** | 🔴 **Superada.** DEC-12 substituiu "níveis de dificuldade" por **3 fases temáticas**, que já entregam progressão com melhor valor educativo | ✂️ **CORTADA** | **−2 h** |
| | | **Total liberado** | **−6 h** |

### 4.4. Resultado da compensação

```
   Linha de base .......................... 161 h
   + Decisões da E03 ......................  +6 h
   − Escopo SHOULD redundante/superado ....  −6 h
   ────────────────────────────────────────────────
   NOVA LINHA DE BASE .....................  161 h  ✅ INALTERADA
```

| Dimensão | Resultado |
|---|---|
| Esforço | 🟢 **Neutro** (161 h mantidas) |
| Prazo | 🟢 Nenhum impacto |
| **Valor do produto** | 🟢 **AUMENTADO** — diagnóstico personalizado > enciclopédia genérica |
| **Riqueza da modelagem** | 🟢 **AUMENTADA** — surge a tabela associativa |
| Risco | 🟢 Reduz R-01 (escopo `SHOULD` diminuiu) |

### 4.5. 🎯 A lição

> **Escopo em projeto de prazo fixo é um jogo de soma zero.**
>
> Cada coisa que entra exige que outra saia. Isso não é pessimismo — é **aritmética**.
>
> A habilidade que define um bom PO/PM não é dizer "sim" nem dizer "não". É **encontrar a troca
> em que o que entra vale mais do que o que sai**. Aqui, trocamos:
>
> - **saiu:** uma enciclopédia genérica que o jogador provavelmente não abriria
> - **entrou:** um diagnóstico personalizado que responde *"onde EU sou vulnerável?"*
>
> Mesmo custo. Valor muito maior. **Isso é gerenciamento de produto.**
>
> 📌 E note **por que** a troca foi possível: porque o escopo estava **classificado por MoSCoW**
> e **quantificado em horas**. Sem MoSCoW, eu não saberia o que podia sair. Sem estimativa por
> pacote, eu não saberia se a conta fechava. **As ferramentas chatas do planejamento são o que
> tornam possível a decisão inteligente da execução.**

---

## 5. ENTIDADES DE DADOS IDENTIFICADAS (entrada para a modelagem)

| # | Entidade | Origem | Justificativa ("o que o sistema precisa lembrar") |
|---|---|---|---|
| 1 | **JOGADOR** | T1 / DEC-16 | Precisa lembrar quem está jogando entre sessões |
| 2 | **PARTIDA** | T2 / DEC-17 | Precisa lembrar cada jogo realizado para mostrar evolução |
| 3 | **FASE** | DEC-12 | Precisa saber quais fases existem e suas configurações |
| 4 | **MENSAGEM** | DEC-02 | O banco de conteúdo educativo |
| 5 | **SINAL_DE_ALERTA** | §1.3 da Declaração de Escopo | Os 5 sinais (S1–S5) que o jogo ensina |
| 6 | **DESEMPENHO_POR_SINAL** | T3 / DEC-18 | ⭐ **Tabela associativa** — acertos e erros por jogador × sinal |
| 7 | **CONFIGURACAO** | Derivada | Preferências do jogador (áudio, tutorial visto) |

> ⚠️ **Ainda NÃO é o modelo.** Esta é a **lista de candidatas**. A modelagem conceitual vai
> avaliar cada uma: algumas viram entidade, outras viram atributo, outras somem. **Nunca aceite
> a primeira lista como o modelo final** — a análise é o que separa lista de modelo.

---

## 6. PENDÊNCIAS

| ID | Pendência | Status |
|---|---|---|
| PEN-09 | Definir o limite exato de retenção e testar o consumo de `localStorage` | ⏳ Pacote 1.4.4.1 |
| PEN-10 | Redigir o texto do aviso de privacidade em linguagem para 50+ | ✅ Resolvida: "Seus dados ficam só neste aparelho. Nada é enviado pela internet." (`index.html`) |

---

## 7. CONFIRMAÇÃO

| Papel | Nome | Assinatura | Data |
|---|---|---|---|
| Cliente | Ronivaldo D. de Andrade | ☐ Confirmado | ___/___/2026 |
| Analista de Sistemas | — | ✅ Registrado | 08/09/2026 |
