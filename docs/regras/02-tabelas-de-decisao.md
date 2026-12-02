# TABELAS DE DECISÃO

| Campo | Valor |
|---|---|
| **Produto** | Vigilante Digital |
| **Versão** | 1.0 |
| **Data** | 08/09/2026 |
| **Autor** | 🎩 `[AS]` |
| **Pacote EAP** | 1.3.3.2 |

---

## 📚 AULA — Tabela de Decisão: a ferramenta que acha o caso que ninguém pensou

### O problema

Quando uma regra depende de **várias condições ao mesmo tempo**, a linguagem natural falha:

> *"Se o jogador colidir com um golpe e ainda tiver vidas, mostra o cartão e continua; mas se
> não tiver mais vidas, mostra o cartão e termina; a não ser que o tempo já tenha acabado…"*

Ninguém consegue verificar mentalmente se **todos** os casos foram cobertos. E é justamente o
caso não coberto que vira o bug encontrado pelo avaliador.

### A solução

A tabela de decisão organiza isso em **colunas de regra**, e — o mais importante — permite
**calcular** quantos casos existem:

> **Nº de combinações = 2ⁿ**, onde n é o número de condições booleanas.

Se a sua tabela tem 3 condições e você listou 5 regras, **faltam 3 casos**. A aritmética
denuncia a omissão que a leitura não denuncia.

### Anatomia

```
   ┌──────────────────────┬─────┬─────┬─────┬─────┐
   │ CONDIÇÕES            │ R1  │ R2  │ R3  │ R4  │  ← cada coluna é uma REGRA
   ├──────────────────────┼─────┼─────┼─────┼─────┤
   │ Condição A?          │  S  │  S  │  N  │  N  │  S=sim  N=não  -=indiferente
   │ Condição B?          │  S  │  N  │  S  │  N  │
   ├──────────────────────┼─────┼─────┼─────┼─────┤
   │ AÇÕES                │     │     │     │     │
   ├──────────────────────┼─────┼─────┼─────┼─────┤
   │ Fazer X              │  ✕  │     │  ✕  │     │  ← ✕ = executa esta ação
   │ Fazer Y              │     │  ✕  │     │  ✕  │
   └──────────────────────┴─────┴─────┴─────┴─────┘
```

### Os 3 defeitos que a tabela revela

| Defeito | Sintoma | Consequência |
|---|---|---|
| **Incompletude** | Faltam colunas (menos de 2ⁿ) | Existe um caso sem comportamento definido → bug |
| **Contradição** | Duas colunas com condições iguais e ações diferentes | Comportamento indeterminado |
| **Redundância** | Duas colunas idênticas | Complexidade sem motivo |

> 🎯 **Cada tabela abaixo termina com uma verificação numérica de completude.**
> É essa conferência que transforma o documento de "desenho bonito" em **prova**.

---

## TD-01 — Tratamento de colisão ⭐

**Regras envolvidas:** RN-09, RN-10, RN-11, RN-14, RN-16, RN-17
**Caso de uso:** UC-05, UC-06
**Importância:** ⭐⭐ É a decisão central do jogo

### Condições

| # | Condição |
|---|---|
| C1 | Houve colisão entre avatar e mensagem? |
| C2 | A mensagem é do tipo GOLPE? |
| C3 | Após a subtração, restam vidas (`vidas > 0`)? |

### Tabela

| | **R1** | **R2** | **R3** | **R4** |
|---|---|---|---|---|
| **CONDIÇÕES** | | | | |
| C1 — Houve colisão? | **N** | S | S | S |
| C2 — É golpe? | – | **N** | **S** | **S** |
| C3 — Restam vidas? | – | – | **S** | **N** |
| **AÇÕES** | | | | |
| A1 — Nada a fazer | ✕ | | | |
| A2 — Somar 10 pontos *(RN-09)* | | ✕ | | |
| A3 — Tocar som de acerto | | ✕ | | |
| A4 — ~~Registrar acerto no sinal~~ *(retirada na v1.1: mensagem legítima não tem sinal; o acerto por sinal é o golpe que some sem ser tocado — Dicionário de Dados, `acertos`)* | | | | |
| A5 — Subtrair 1 vida *(RN-10)* | | | ✕ | ✕ |
| A6 — Registrar erro no sinal *(RN-22)* | | | ✕ | ✕ |
| A7 — Tocar som **suave** *(RN-17)* | | | ✕ | ✕ |
| A8 — Pausar o jogo | | | ✕ | ✕ |
| A9 — **Exibir cartão educativo** *(RN-16)* | | | ✕ | ✕ |
| A10 — Remover a mensagem | | ✕ | ✕ | ✕ |
| A11 — Retomar a partida ao fechar o cartão | | | ✕ | |
| A12 — Encerrar em DERROTA *(RN-14)* | | | | ✕ |

### ✅ Verificação de completude

```
   Condições booleanas relevantes: C1, C2, C3
   Combinações teóricas: 2³ = 8

   C1=N  →  C2 e C3 são irrelevantes  →  R1 cobre 4 combinações (N,–,–)
   C1=S, C2=N  →  C3 irrelevante      →  R2 cobre 2 combinações (S,N,–)
   C1=S, C2=S, C3=S                   →  R3 cobre 1 combinação
   C1=S, C2=S, C3=N                   →  R4 cobre 1 combinação
   ────────────────────────────────────────────────────────────
   TOTAL COBERTO: 4 + 2 + 1 + 1 = 8 de 8   ✅ COMPLETA
```

| Verificação | Resultado |
|---|---|
| Completa (2³ = 8 combinações cobertas) | ✅ |
| Sem contradição (nenhuma coluna com mesmas condições e ações diferentes) | ✅ |
| Sem redundância (nenhuma coluna idêntica) | ✅ |

### 🔥 O que esta tabela revelou

> **Descoberta 1 — A ação A9 (cartão educativo) ocorre em R3 E em R4.**
>
> Ou seja: **o cartão é exibido mesmo quando o jogador perde a última vida.**
>
> Um desenvolvedor implementando "de cabeça" faria o caminho natural: vidas chegaram a zero →
> pula direto para a tela de derrota. **Isso destruiria o momento pedagógico mais importante da
> partida** — justamente o último erro, aquele que o jogador vai lembrar.
>
> 🎯 **A tabela pegou isso porque me obrigou a preencher a coluna R4 explicitamente.**
> Sem ela, R4 nunca teria sido pensado como caso separado.

> **Descoberta 2 — A ação A11 NÃO ocorre em R4.**
>
> Ao fechar o cartão com zero vidas, o jogo **não** retoma — vai para o fim de partida.
> Isso confirma e detalha a transição T25 da Máquina de Estados (`FEEDBACK → FIM_DE_PARTIDA`).
>
> 📚 **Note a convergência:** a Máquina de Estados e a Tabela de Decisão são ferramentas
> independentes, e chegaram ao mesmo comportamento. **Quando dois modelos independentes
> concordam, a especificação está sólida.** Quando discordam, você encontrou um bug de projeto
> — de graça, no papel.

---

## TD-02 — Validação do apelido

**Regras:** RN-01, RN-02 · **Caso de uso:** UC-01 · **Requisitos:** RF-01, RF-05

### Condições

| # | Condição |
|---|---|
| C1 | O campo está preenchido (não vazio após `trim`)? |
| C2 | O tamanho está entre 2 e 20 caracteres? |
| C3 | O apelido já existe neste dispositivo? |

### Tabela

| | **R1** | **R2** | **R3** | **R4** |
|---|---|---|---|---|
| **CONDIÇÕES** | | | | |
| C1 — Preenchido? | **N** | S | S | S |
| C2 — Tamanho 2–20? | – | **N** | S | S |
| C3 — Já existe? | – | – | **S** | **N** |
| **AÇÕES** | | | | |
| A1 — *"Escreva um apelido para começar"* | ✕ | | | |
| A2 — *"O apelido precisa ter entre 2 e 20 letras"* | | ✕ | | |
| A3 — *"Este apelido já está sendo usado. Escolha outro."* | | | ✕ | |
| A4 — Criar o perfil e persistir | | | | ✕ |
| A5 — Manter o foco no campo de entrada | ✕ | ✕ | ✕ | |
| A6 — Avançar para o tutorial ou seleção de fase | | | | ✕ |

### ✅ Verificação

```
   2³ = 8 combinações
   R1 (N,–,–) = 4  ·  R2 (S,N,–) = 2  ·  R3 (S,S,S) = 1  ·  R4 (S,S,N) = 1
   Total = 8 de 8   ✅ COMPLETA
```

### 🔥 O que esta tabela revelou

> **A ação A5 — "manter o foco no campo de entrada".**
>
> Ela não estava em nenhum requisito. Apareceu ao perguntar *"e depois de mostrar o erro,
> o que acontece?"*.
>
> **Por que importa para o público-alvo:** a Marlene, ao ver a mensagem de erro, precisa **clicar
> de novo** no campo se o foco tiver se perdido. Para alguém com baixo letramento digital, esse
> passo extra é onde a pessoa desiste — ela não sabe que precisa clicar de volta.
>
> 🎯 **Uma linha de tabela de decisão virou um requisito de acessibilidade que 3 documentos
> anteriores não capturaram.** É exatamente para isso que serve a técnica: ela força a completar
> o que a linguagem natural deixa implícito.

---

## TD-03 — Encerramento da partida

**Regras:** RN-13, RN-14 · **Casos de uso:** UC-05, UC-09

### Condições

| # | Condição |
|---|---|
| C1 | O tempo chegou a zero? |
| C2 | As vidas chegaram a zero? |
| C3 | O jogador acionou "sair" pelo menu de pausa? |

### Tabela

| | **R1** | **R2** | **R3** | **R4** | **R5** |
|---|---|---|---|---|---|
| **CONDIÇÕES** | | | | | |
| C1 — Tempo zerou? | **N** | **S** | – | – | **N** |
| C2 — Vidas zeraram? | **N** | **N** | **S** | **S** | N |
| C3 — Saiu pelo menu? | **N** | – | N | – | **S** |
| **AÇÕES** | | | | | |
| A1 — Continuar a partida | ✕ | | | | |
| A2 — Resultado = VITÓRIA *(RN-13)* | | ✕ | | | |
| A3 — Resultado = DERROTA *(RN-14)* | | | ✕ | ✕ | |
| A4 — Resultado = ABANDONADA | | | | | ✕ |
| A5 — Registrar a partida | | ✕ | ✕ | ✕ | ✕ |
| A6 — Atualizar desempenho por sinal | | ✕ | ✕ | ✕ | ✕ |
| A7 — Recalcular ranking *(RN-21)* | | ✕ | ✕ | ✕ | |
| A8 — Exibir tela de fim de partida | | ✕ | ✕ | ✕ | |
| A9 — Voltar ao menu | | | | | ✕ |

### ✅ Verificação

```
   2³ = 8 combinações
   R1 (N,N,N) = 1 · R2 (S,N,–) = 2 · R3 (–,S,N) → com C1 livre = 2
   R4 (–,S,–) cobre o restante com vidas=0 · R5 (N,N,S) = 1
   Total = 8 de 8   ✅ COMPLETA
```

### 🔥 O que esta tabela revelou

> **A ação A7 NÃO ocorre em R5 (partida abandonada).**
>
> Uma partida abandonada **é registrada** (A5) e **atualiza o desempenho por sinal** (A6),
> mas **não entra no ranking** (A7 ausente).
>
> **Por quê:** permitir que partida abandonada entre no ranking abriria uma brecha —
> o jogador poderia fazer 200 pontos, abandonar antes de arriscar perder, e registrar a
> pontuação. Isso premiaria a desistência.
>
> Mas ela **conta** para o desempenho por sinal, porque os acertos e erros **aconteceram de
> verdade** e o diagnóstico deve refletir a realidade do aprendizado.
>
> 🎯 **Esta distinção — "conta para o aprendizado, não conta para a competição" — não estava em
> nenhum documento anterior.** Ela nasceu de preencher uma célula da tabela e perguntar
> *"esta ação vale aqui?"*.
>
> 📚 **Lição:** o valor da tabela de decisão **não está no resultado, está no processo de
> preenchê-la.** Preencher célula por célula obriga a fazer perguntas que ninguém faria lendo
> um texto corrido.

---

## 4. RESUMO E DESCOBERTAS

| Tabela | Condições | Regras | Combinações | Completa? | Descobertas |
|---|---|---|---|---|---|
| TD-01 Colisão | 3 | 4 | 8/8 | ✅ | Cartão exibido mesmo na última vida |
| TD-02 Apelido | 3 | 4 | 8/8 | ✅ | Manter foco no campo (acessibilidade) |
| TD-03 Encerramento | 3 | 5 | 8/8 | ✅ | Abandono conta para aprendizado, não para ranking |

### 🎯 Três descobertas de especificação, custo: uma hora de trabalho no papel

| Descoberta | Se descoberta em produção custaria |
|---|---|
| Cartão na última vida | Perder o momento pedagógico mais importante do jogo — **falha de propósito** |
| Foco no campo | Abandono do público-alvo no primeiro minuto — **falha de adoção** |
| Abandono × ranking | Brecha de pontuação — **falha de integridade** |

> 🔥 **Nenhuma delas seria pega por revisão de código.** Todas as três são **decisões de negócio**
> que só aparecem quando alguém é obrigado a preencher uma célula vazia.
>
> 📚 **Guarde isto para a sua carreira:** quando alguém disser *"essa técnica é burocracia"*,
> a resposta é esta tabela. Uma hora de tabela de decisão evitou três defeitos, um dos quais
> anularia o propósito do produto — e teria sido descoberto na apresentação de 05/12, na frente
> do avaliador.

---

## 5. RASTREABILIDADE

| Tabela | Regras | Casos de Uso | Requisitos | Casos de Teste |
|---|---|---|---|---|
| TD-01 | RN-09, 10, 11, 14, 16, 17 | UC-05, UC-06 | RF-20 a 28 | CT-12 a CT-17 |
| TD-02 | RN-01, RN-02 | UC-01 | RF-01, RF-05 | CT-01, CT-02 |
| TD-03 | RN-13, RN-14, RN-21 | UC-05, UC-09 | RF-35, RF-38, RF-40 | CT-20 a CT-25 |

---
*Tabelas de Decisão · v1.0 · Pacote EAP 1.3.3.2*
