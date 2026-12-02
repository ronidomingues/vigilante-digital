# DIAGRAMA DE CASOS DE USO + ESPECIFICAÇÕES

| Campo | Valor |
|---|---|
| **Produto** | Vigilante Digital |
| **Versão** | 1.0 |
| **Data** | 08/09/2026 |
| **Autor** | 🎩 `[AS]` |
| **Pacote EAP** | 1.3.1.1 |
| **Notação** | UML 2.5 (OMG) |

---

## 📚 AULA — Caso de Uso: o diagrama mais mal utilizado da UML

### O que é

> **Caso de Uso** = um **objetivo completo** que um ator alcança usando o sistema.

A palavra decisiva é **objetivo**. Não é tela, não é botão, não é função técnica.

| ❌ Não é caso de uso | ✅ É caso de uso | Por quê |
|---|---|---|
| "Clicar no botão Jogar" | "Jogar uma partida" | Clicar não é objetivo; é passo |
| "Validar apelido" | "Criar perfil" | Validar é regra interna, não objetivo do ator |
| "Tela de ranking" | "Consultar meu desempenho" | Tela é interface; objetivo é saber como fui |
| "Salvar no localStorage" | (não é caso de uso) | Ator nenhum quer "salvar no localStorage" |

> 🔥 **O teste do café:** se o ator faz isso e vai tomar um café satisfeito, é caso de uso.
> Se ele precisa fazer mais três coisas antes de ficar satisfeito, você modelou um **passo**,
> não um caso de uso.

### Os elementos da notação

| Elemento | Símbolo | Significado |
|---|---|---|
| **Ator** | boneco palito | Quem interage com o sistema (pessoa, sistema externo ou tempo) |
| **Caso de uso** | elipse | Objetivo alcançado |
| **Fronteira** | retângulo | Limite do sistema — **o que está dentro e fora** |
| **Associação** | linha | Ator participa do caso de uso |
| `<<include>>` | seta tracejada | O caso de uso **sempre** executa outro (obrigatório) |
| `<<extend>>` | seta tracejada | O caso de uso **pode** executar outro (condicional) |
| Generalização | seta com triângulo | Herança entre atores ou casos |

> ⚠️ **`include` × `extend` — a confusão mais comum da UML:**
>
> | | `<<include>>` | `<<extend>>` |
> |---|---|---|
> | Ocorre | **Sempre** | **Às vezes** (sob condição) |
> | Direção da seta | Do **base** para o **incluído** | Do **extensor** para o **base** |
> | Analogia | "Sacar dinheiro" **sempre** inclui "Autenticar" | "Sacar dinheiro" **pode** estender para "Emitir comprovante" |
>
> A direção da seta do `extend` é contraintuitiva e é o erro nº 1 em provas de UML:
> ela aponta **para o caso base**, porque quem conhece a condição é o extensor.

---

## 1. ATORES

| ID | Ator | Tipo | Descrição | Persona |
|---|---|---|---|---|
| **A1** | **Jogador** | Primário, humano | Pessoa que joga para aprender a reconhecer golpes | Marlene, Antônio |
| **A2** | **Jogador Iniciante** | Especialização de A1 | Primeira vez no jogo; ainda não viu o tutorial | Marlene |
| **A3** | **Jogador Recorrente** | Especialização de A1 | Já tem perfil e histórico | Antônio |
| **A4** | **Tempo (Timer)** | Secundário, não humano | Dispara o fim da partida | — |
| **A5** | **Armazenamento Local** | Secundário, sistema | `localStorage` do navegador | — |

> 📚 **Por que "Tempo" e "Armazenamento" são atores?**
> Um ator é **qualquer entidade externa ao sistema que interage com ele** — não precisa ser gente.
> O tempo dispara o fim da partida sem que ninguém clique. O `localStorage` é um sistema externo
> ao nosso código.
>
> **Modelar isso não é preciosismo:** força você a lembrar que essas interações **podem falhar**.
> Foi assim que surgiram RF-44 e RNF-36 (o jogo funciona se o `localStorage` estiver indisponível).

---

## 2. DIAGRAMA DE CASOS DE USO

```
                    SISTEMA: VIGILANTE DIGITAL
  ┌───────────────────────────────────────────────────────────────────────┐
  │                                                                       │
  │        ╭──────────────────╮                                           │
  │        │  UC-01           │                                           │
  │        │  Criar perfil    │                                           │
  │        ╰──────────────────╯                                           │
  │                 ▲                                                     │
  │        ╭──────────────────╮                                           │
  │        │  UC-02           │                                           │
  │   ┌────│  Selecionar      │                                           │
  │   │    │  perfil          │                                           │
  │   │    ╰──────────────────╯                                           │
  │   │                                                                   │
  │   │    ╭──────────────────╮       <<include>>    ╭──────────────────╮ │
  │   │    │  UC-03           │─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─▶│  UC-08           │ │
  │   │    │  Fazer o         │                     │  Aprender um     │ │
  │   │    │  tutorial        │                     │  sinal de alerta │ │
  │   │    ╰──────────────────╯                     ╰──────────────────╯ │
  │   │             ▲                                        ▲            │
  │   │             │ <<extend>>                             │            │
  │   │    ╭──────────────────╮                              │            │
  │   │    │  UC-04           │                              │            │
  │   │    │  Pular tutorial  │                   <<include>>│            │
  │   │    ╰──────────────────╯                              │            │
  │   │                                                      │            │
  │   │    ╭──────────────────╮      <<include>>   ╭──────────────────╮   │
  │   ├────│  UC-05           │─ ─ ─ ─ ─ ─ ─ ─ ─ ▶│  UC-06           │   │
  │   │    │  Jogar uma       │                   │  Receber feedback│   │
  │   │    │  partida         │                   │  educativo       │   │
  │   │    ╰──────────────────╯                   ╰──────────────────╯   │
  │   │        │        ▲   │                                            │
  │   │        │        │   │ <<include>>                                │
  │   │        │        │   └─ ─ ─ ─ ─ ─▶ ╭──────────────────╮           │
  │   │        │        │                 │  UC-09           │           │
  │   │        │        │                 │  Registrar       │───────────┼──▶ (A5)
  │   │        │        │                 │  resultado       │           │
  │   │        │        │                 ╰──────────────────╯           │
  │   │        │        │                                                │
  │   │        │        └──────── (A4) Tempo esgota                      │
  │   │        │ <<extend>>                                              │
  │   │        ▼                                                         │
  │   │    ╭──────────────────╮                                          │
  │   │    │  UC-07           │                                          │
  │   │    │  Pausar partida  │                                          │
  │   │    ╰──────────────────╯                                          │
  │   │                                                                  │
  │   │    ╭──────────────────╮   ╭──────────────────╮  ╭──────────────╮ │
  │   ├────│  UC-10           │   │  UC-11           │  │  UC-12       │ │
  │   │    │  Consultar       │   │  Consultar meu   │  │  Apagar meus │ │
  │   │    │  ranking         │   │  desempenho      │  │  dados       │ │
  │   │    ╰──────────────────╯   ╰──────────────────╯  ╰──────────────╯ │
  │   │                                                                  │
  └───┼──────────────────────────────────────────────────────────────────┘
      │
      │        ╭─────────╮
      └────────┤ JOGADOR │ (A1)
               ╰────┬────╯
                    │ generalização
          ┌─────────┴─────────┐
    ╭─────┴──────╮      ╭─────┴──────╮
    │ JOGADOR    │      │ JOGADOR    │
    │ INICIANTE  │(A2)  │ RECORRENTE │(A3)
    ╰────────────╯      ╰────────────╯
```

### 2.1. Versão renderizável (Mermaid)

```mermaid
flowchart LR
    A1(["👤 Jogador"])
    A2(["👤 Jogador Iniciante"])
    A3(["👤 Jogador Recorrente"])
    A4(["⏱️ Tempo"])
    A5(["💾 Armazenamento Local"])

    subgraph SIS["SISTEMA: VIGILANTE DIGITAL"]
        UC01(["UC-01<br/>Criar perfil"])
        UC02(["UC-02<br/>Selecionar perfil"])
        UC03(["UC-03<br/>Fazer o tutorial"])
        UC04(["UC-04<br/>Pular tutorial"])
        UC05(["UC-05<br/>Jogar uma partida"])
        UC06(["UC-06<br/>Receber feedback educativo"])
        UC07(["UC-07<br/>Pausar partida"])
        UC08(["UC-08<br/>Aprender um sinal de alerta"])
        UC09(["UC-09<br/>Registrar resultado"])
        UC10(["UC-10<br/>Consultar ranking"])
        UC11(["UC-11<br/>Consultar meu desempenho"])
        UC12(["UC-12<br/>Apagar meus dados"])
    end

    A2 --> A1
    A3 --> A1
    A1 --- UC01
    A1 --- UC02
    A2 --- UC03
    A1 --- UC05
    A1 --- UC10
    A1 --- UC11
    A1 --- UC12
    A4 --- UC05
    UC09 --- A5

    UC03 -. include .-> UC08
    UC04 -. extend .-> UC03
    UC05 -. include .-> UC06
    UC05 -. include .-> UC09
    UC06 -. include .-> UC08
    UC07 -. extend .-> UC05
```

---

## 3. ESPECIFICAÇÃO DOS CASOS DE USO

> 📚 **O diagrama sozinho vale pouco.** Ele mostra *que* casos existem, não *como* funcionam.
> A especificação textual é onde está 90% do valor — e é a parte que a maioria dos analistas
> júnior pula, entregando um desenho bonito e inútil.

---

### `UC-01` — Criar perfil

| Campo | Valor |
|---|---|
| **Ator principal** | A1 Jogador |
| **Objetivo** | Registrar um apelido para que o sistema guarde os resultados separadamente |
| **Pré-condição** | O jogo está aberto na tela inicial |
| **Pós-condição de sucesso** | Perfil criado e definido como ativo; registro persistido |
| **Requisitos** | RF-01, RF-02, RF-05 · História: US-01 |

**Fluxo principal (FP)**
| # | Ator | Sistema |
|---|---|---|
| 1 | | Exibe a tela inicial com o campo de apelido e a lista de perfis existentes |
| 2 | Digita um apelido | |
| 3 | Aciona "Começar" | |
| 4 | | Valida o apelido *(ver RN-01, RN-02)* |
| 5 | | Cria o perfil e o define como ativo |
| 6 | | Persiste o perfil *(inclui UC-09 parcialmente)* |
| 7 | | Exibe saudação e avança para o tutorial (se primeira vez) ou para a escolha de fase |

**Fluxos alternativos (FA)**
| ID | Condição | Comportamento |
|---|---|---|
| FA-01.1 | Apelido vazio | Exibe "Escreva um apelido para começar" (fonte ≥24px); retorna ao passo 2 |
| FA-01.2 | Apelido com menos de 2 ou mais de 20 caracteres | Exibe "O apelido precisa ter entre 2 e 20 letras"; retorna ao passo 2 |
| FA-01.3 | Apelido já existente | Exibe "Este apelido já está sendo usado. Escolha outro."; retorna ao passo 2 |

**Fluxos de exceção (FE)**
| ID | Condição | Comportamento |
|---|---|---|
| FE-01.1 | `localStorage` indisponível | Cria o perfil apenas em memória; exibe "Seus resultados não serão guardados neste navegador"; **o jogo continua** *(RF-44)* |

---

### `UC-05` — Jogar uma partida ⭐

| Campo | Valor |
|---|---|
| **Ator principal** | A1 Jogador |
| **Ator secundário** | A4 Tempo |
| **Objetivo** | Coletar mensagens legítimas e evitar golpes, aprendendo a distingui-los |
| **Pré-condição** | Existe perfil ativo; tutorial visto ou pulado; fase escolhida |
| **Pós-condição de sucesso** | Partida concluída; resultado registrado; desempenho por sinal atualizado |
| **Requisitos** | RF-11 a RF-24, RF-33 a RF-37 · Histórias: US-08 a US-13 |

**Fluxo principal (FP)**
| # | Ator | Sistema |
|---|---|---|
| 1 | | Carrega a fase, posiciona o avatar e inicia o cronômetro (90s) e as 3 vidas |
| 2 | | Inicia o loop de animação |
| 3 | | Gera mensagens periodicamente, com posições não sobrepostas *(RN-08)* |
| 4 | Move o avatar (teclado ou toque) | |
| 5 | | Atualiza a posição, respeitando os limites da área *(RF-14)* |
| 6 | | Verifica colisões entre avatar e mensagens (AABB) |
| 7 | | Se colidiu → executa o **FA correspondente ao tipo** |
| 8 | | Atualiza o HUD (pontos, vidas, tempo) |
| 9 | | Repete de 3 a 8 até o fim da partida |
| 10 | | Ao término, exibe a tela de fim de partida |
| 11 | | **inclui `UC-09` Registrar resultado** |

**Fluxos alternativos**
| ID | Condição | Comportamento |
|---|---|---|
| **FA-05.1** | Colisão com mensagem **legítima** | Soma pontos *(RN-09)*; remove a mensagem; toca som de acerto; incrementa acertos do sinal correspondente |
| **FA-05.2** | Colisão com mensagem do tipo **golpe** | Subtrai 1 vida *(RN-10)*; remove a mensagem; **inclui `UC-06` Receber feedback educativo**; incrementa erros do sinal |
| FA-05.3 | Tempo esgotado com ≥1 vida | Partida termina em **vitória** *(RN-13)* |
| FA-05.4 | Vidas chegam a zero | Partida termina em **derrota** *(RN-14)* |
| FA-05.5 | Jogador aciona pausa | **estende para `UC-07`** |

**Fluxos de exceção**
| ID | Condição | Comportamento |
|---|---|---|
| FE-05.1 | FPS cai abaixo de 30 | Reduz o número máximo de mensagens simultâneas *(mitiga R-18)* |
| FE-05.2 | Áudio bloqueado pelo navegador | Continua sem som; nenhum erro exibido *(RNF-37)* |

---

### `UC-06` — Receber feedback educativo ⭐⭐

| Campo | Valor |
|---|---|
| **Ator principal** | A1 Jogador |
| **Objetivo** | **Aprender qual sinal identificava aquele golpe** |
| **Pré-condição** | O jogador colidiu com uma mensagem do tipo golpe |
| **Pós-condição** | O jogador viu a explicação; a partida retoma |
| **Requisitos** | RF-25 a RF-28 · História: **US-14** |

> 🎯 **Este é o caso de uso que justifica a existência do produto.**
> Todos os outros existem para que este aconteça. Se `UC-06` for cortado, sobra um jogo de
> coletar caixinhas — tecnicamente correto e educacionalmente inútil.

**Fluxo principal**
| # | Sistema |
|---|---|
| 1 | Pausa o loop do jogo em ≤300ms *(RNF-18)* |
| 2 | Identifica o **sinal de alerta** da mensagem *(RN-16)* |
| 3 | Exibe o cartão: título "Esta era falsa", o nome do sinal e uma explicação curta em linguagem cotidiana |
| 4 | Renderiza o texto com fonte ≥24px e contraste ≥4.5:1 |
| 5 | Aguarda tecla ou toque |
| 6 | Fecha o cartão e retoma a partida |
| 7 | **inclui `UC-08`** — registra que o jogador foi exposto àquele sinal |

**Restrições de comportamento (regras negativas)**
| ID | Restrição | Origem |
|---|---|---|
| RN-17 | **NÃO** emitir som agressivo nem exibir tela vermelha, "GAME OVER" ou linguagem de derrota | DEC-13 · Marlene (medo de errar) |
| RN-18 | **NÃO** usar termo técnico sem tradução cotidiana | RNF-08 |
| RN-19 | **NÃO** usar linguagem condescendente ("é fácil", "simples", "basta") | RNF-13 · Antônio |

---

### `UC-09` — Registrar resultado

| Campo | Valor |
|---|---|
| **Ator principal** | A1 Jogador (indireto) |
| **Ator secundário** | A5 Armazenamento Local |
| **Requisitos** | RF-38, RF-39, RF-42, RF-44 · Histórias: US-19, US-20 |

**Fluxo principal**
| # | Sistema |
|---|---|
| 1 | Monta o registro da partida: jogador, fase, data/hora, pontos, acertos, erros, duração, resultado |
| 2 | Adiciona ao histórico do jogador |
| 3 | Aplica a **regra de retenção**: mantém as 50 partidas mais recentes *(RN-20)* |
| 4 | Atualiza o desempenho por sinal (acertos e erros de cada S1–S5) |
| 5 | Recalcula o ranking (top 5) *(RN-21)* |
| 6 | Persiste tudo no `localStorage` |

**Exceções**
| ID | Condição | Comportamento |
|---|---|---|
| FE-09.1 | `localStorage` cheio | Remove as 10 partidas mais antigas e tenta novamente |
| FE-09.2 | `localStorage` indisponível | Mantém em memória até fechar a página; mostra um aviso fixo na tela inicial; **não quebra** *(RF-44)* |
| FE-09.3 | Dados existentes corrompidos | Reinicia a estrutura de dados e registra no console *(RNF-39)* |

---

### Casos de uso restantes (especificação resumida)

| ID | Nome | Ator | FP resumido | Requisitos |
|---|---|---|---|---|
| **UC-02** | Selecionar perfil | A1 | Exibe perfis → jogador escolhe → define como ativo → carrega histórico | RF-03, RF-04 |
| **UC-03** | Fazer o tutorial | A2 | Ensina o movimento na prática → apresenta S1..S5 um por vez → libera o jogo | RF-06 a RF-08, RF-10 |
| **UC-04** | Pular tutorial | A1 | Botão visível desde o 1º segundo → marca tutorial como visto → vai à escolha de fase | RF-09 |
| **UC-07** | Pausar partida | A1 | Congela o loop e o cronômetro → exibe menu → retoma ou sai | RF-37 |
| **UC-08** | Aprender um sinal de alerta | A1 | Exibe nome, exemplo e explicação do sinal → registra exposição | RF-08, RF-26 |
| **UC-10** | Consultar ranking | A1 | Lê o histórico → ordena por pontos → exibe top 5 com apelido | RF-40, RF-41 |
| **UC-11** | Consultar meu desempenho | A3 | Lê o desempenho por sinal → calcula percentuais → exibe pontos fortes e fracos | RF-42, RF-43 |
| **UC-12** | Apagar meus dados | A1 | Exibe confirmação → limpa o `localStorage` → volta à tela inicial | RF-46, RNF-29 |

---

## 4. MATRIZ CASOS DE USO × REQUISITOS × HISTÓRIAS

| UC | Requisitos | Histórias | Prioridade |
|---|---|---|---|
| UC-01 | RF-01, 02, 05 | US-01, US-04 | 🔴 MUST |
| UC-02 | RF-03, 04 | US-02, US-03 | 🔴 MUST |
| UC-03 | RF-06, 07, 08, 10 | US-05, US-06 | 🔴 MUST |
| UC-04 | RF-09 | US-07 | 🔴 MUST |
| **UC-05** | RF-11 a 24, 33 a 37, 52 | US-08 a US-13 | 🔴 MUST |
| **UC-06** | RF-25 a 28 | **US-14, US-15** | 🔴 MUST |
| UC-07 | RF-37 | US-24 | 🟠 SHOULD |
| UC-08 | RF-08, 26 | US-06 | 🔴 MUST |
| UC-09 | RF-38, 39, 42, 44 | US-19 | 🔴 MUST |
| UC-10 | RF-40, 41 | US-18 | 🔴 MUST |
| UC-11 | RF-42, 43 | US-20 | 🟠 SHOULD |
| UC-12 | RF-46 | US-26 | 🔴 MUST |

✅ **12 casos de uso · 100% rastreados a requisitos e histórias · 0 órfãos**

---
*Diagrama de Casos de Uso · v1.0 · Pacote EAP 1.3.1.1*
