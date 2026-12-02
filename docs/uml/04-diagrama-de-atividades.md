# DIAGRAMA DE ATIVIDADES

| Campo | Valor |
|---|---|
| **Produto** | Vigilante Digital |
| **Versão** | 1.0 |
| **Data** | 08/09/2026 |
| **Autor** | 🎩 `[AS]` |
| **Pacote EAP** | 1.3.1.4 |
| **Notação** | UML 2.5 |

---

## 📚 AULA — Atividades × Sequência: quando usar cada um?

| | **Diagrama de Sequência** | **Diagrama de Atividades** |
|---|---|---|
| Foco | **Quem** troca mensagem com **quem** | **O quê** acontece, em que **ordem lógica** |
| Eixo principal | Objetos (colunas) e tempo (vertical) | Fluxo de trabalho |
| Bom para | Detalhar interação técnica entre classes | Entender o **processo do ponto de vista de quem participa** |
| Público | Desenvolvedor | **Desenvolvedor e cliente** |
| Equivalente antigo | — | Fluxograma (mas com paralelismo e raias) |

> 🎯 **A grande vantagem do diagrama de atividades: o CLIENTE ENTENDE.**
> Você pode mostrar este diagrama ao orientador ou à Marlene e eles vão acompanhar.
> Um diagrama de sequência, não.

### Elementos

| Elemento | Notação | Significado |
|---|---|---|
| Nó inicial | ● preto | Começo |
| Nó final | ◉ | Fim |
| Ação | retângulo arredondado | Passo do processo |
| **Decisão** | losango (1 entrada, N saídas) | Escolha condicional |
| **Junção (merge)** | losango (N entradas, 1 saída) | Caminhos se reencontram |
| **Fork** | barra grossa (1 → N) | Início de paralelismo |
| **Join** | barra grossa (N → 1) | Fim de paralelismo |
| **Raia (swimlane)** | faixa | Quem é responsável por cada ação |

> ⚠️ **Decisão × Junção:** ambos são losangos, e confundi-los é o erro mais comum.
> **Decisão** = *"escolha um caminho"* (1 entra, N saem, com guardas `[condição]`).
> **Junção** = *"os caminhos voltam a ser um"* (N entram, 1 sai, **sem** guardas).

---

## 1. DA-01 — Fluxo completo de uma partida

**Escopo:** do momento em que o jogador abre o jogo até o registro do resultado.
**Atende:** UC-01, UC-02, UC-03, UC-04, UC-05, UC-06, UC-09

```mermaid
flowchart TD
    INICIO([●]) --> A1[/"Abrir o jogo"/]
    A1 --> A2["Carregar perfis salvos"]
    A2 --> D1{"Existe algum<br/>perfil salvo?"}

    D1 -->|Não| A3["Exibir formulário<br/>de novo apelido"]
    D1 -->|Sim| A4["Exibir lista de perfis<br/>+ opção 'Novo jogador'"]

    A3 --> A5["Jogador digita apelido"]
    A5 --> D2{"Apelido válido?<br/>RN-01, RN-02"}
    D2 -->|Não| A6["Exibir motivo<br/>em linguagem simples"]
    A6 --> A5
    D2 -->|Sim| A7["Criar e salvar perfil"]

    A4 --> A8["Jogador escolhe perfil"]
    A7 --> M1{ }
    A8 --> M1
    M1 --> A9["Definir perfil ativo"]

    A9 --> D3{"Tutorial já<br/>foi visto?"}
    D3 -->|Não| A10["Iniciar tutorial"]
    D3 -->|Sim| M2{ }

    A10 --> A11["Ensinar movimento<br/>na prática"]
    A11 --> A12["Apresentar sinais<br/>S1 a S5, um por vez"]
    A12 --> A13["Marcar tutorial<br/>como visto"]
    A10 -.->|"Jogador clica<br/>'Pular tutorial'"| A13
    A13 --> M2
    M2 --> A14["Exibir escolha de fase"]

    A14 --> A15["Jogador escolhe a fase"]
    A15 --> A16["Iniciar partida:<br/>3 vidas, 90s, 0 pontos"]

    A16 --> FORK1[" "]

    FORK1 --> B1["Contar o tempo<br/>regressivamente"]
    FORK1 --> B2["Gerar mensagens<br/>periodicamente"]
    FORK1 --> B3["Ler entrada e<br/>mover o avatar"]

    B3 --> D4{"Houve colisão?"}
    D4 -->|Não| B3
    D4 -->|Sim| D5{"A mensagem<br/>é golpe?"}

    D5 -->|"Não<br/>(legítima)"| C1["Somar pontos<br/>RN-09"]
    C1 --> C2["Tocar som de acerto"]
    C2 --> C3["Registrar acerto<br/>no sinal correspondente"]
    C3 --> B3

    D5 -->|"Sim<br/>(golpe)"| E1["Subtrair 1 vida<br/>RN-10"]
    E1 --> E2["Registrar erro<br/>no sinal"]
    E2 --> E3["Tocar som suave<br/>RN-17"]
    E3 --> E4["PAUSAR o jogo"]
    E4 --> E5["Exibir cartão educativo<br/>com o sinal de alerta"]
    E5 --> E6["Aguardar tecla<br/>ou toque"]
    E6 --> D6{"Ainda tem<br/>vidas?"}
    D6 -->|Sim| E7["Retomar a partida"]
    E7 --> B3
    D6 -->|Não| JOIN1[" "]

    B1 --> D7{"Tempo<br/>acabou?"}
    D7 -->|Não| B1
    D7 -->|Sim| JOIN1

    B2 --> B2

    JOIN1 --> F1["Encerrar a partida"]
    F1 --> D8{"Terminou com<br/>vidas > 0?"}
    D8 -->|Sim| F2["Resultado = VITÓRIA<br/>RN-13"]
    D8 -->|Não| F3["Resultado = DERROTA<br/>RN-14"]

    F2 --> M3{ }
    F3 --> M3
    M3 --> G1["Montar registro<br/>da partida"]
    G1 --> G2["Aplicar retenção<br/>de 50 partidas · RN-20"]
    G2 --> G3["Atualizar desempenho<br/>por sinal"]
    G3 --> G4["Recalcular ranking<br/>top 5 · RN-21"]
    G4 --> D9{"localStorage<br/>disponível?"}
    D9 -->|Sim| G5["Salvar no navegador"]
    D9 -->|Não| G6["Manter em memória<br/>e avisar uma vez · RF-44"]
    G5 --> M4{ }
    G6 --> M4
    M4 --> H1["Exibir tela de fim:<br/>pontos, resultado, ranking"]
    H1 --> D10{"Jogar<br/>de novo?"}
    D10 -->|Sim| A14
    D10 -->|Não| FIM([◉])
```

---

## 2. DA-02 — Fluxo com raias (quem faz o quê)

> 📚 **Raias (swimlanes)** mostram a **responsabilidade**. É o mesmo processo do DA-01,
> reorganizado para responder *"quem é o dono de cada passo?"*.
> Esta é a versão que se leva para a reunião com o cliente.

```
┌──────────────┬─────────────────────────────┬────────────────────────────┐
│  JOGADOR     │      SISTEMA (Jogo)         │  ARMAZENAMENTO (localStorage)│
├──────────────┼─────────────────────────────┼────────────────────────────┤
│              │                             │                            │
│  ● Abrir     │                             │                            │
│     │        │                             │                            │
│     └───────▶│  Carregar perfis ──────────▶│  Ler "vd_jogadores"        │
│              │           ◀─────────────────│  Retornar lista            │
│              │           │                 │                            │
│              │      ◇ Tem perfil?          │                            │
│  Digitar ◀───│  ─não─▶ Exibir formulário   │                            │
│  apelido     │                             │                            │
│     │        │                             │                            │
│     └───────▶│  ◇ Válido? ─não─▶ Explicar  │                            │
│              │       │sim                  │                            │
│              │       ▼                     │                            │
│              │  Criar perfil ─────────────▶│  Gravar jogador            │
│              │                             │                            │
│  Escolher ◀──│  ─sim─▶ Exibir lista        │                            │
│  perfil      │                             │                            │
│     └───────▶│  Definir perfil ativo       │                            │
│              │       │                     │                            │
│              │  ◇ Tutorial visto?          │                            │
│              │  ─não─▶ Tutorial ──────────▶│  Marcar tutorialVisto      │
│              │       │                     │                            │
│  Escolher ◀──│  Exibir escolha de fase     │                            │
│  fase        │                             │                            │
│     └───────▶│  ╔═══════════════════════╗  │                            │
│              │  ║  INICIAR PARTIDA      ║  │                            │
│              │  ║  ┌──────┬──────┬────┐ ║  │                            │
│  Mover ─────▶│  ║  │Tempo │Gerar │Ler │ ║  │                            │
│  avatar      │  ║  │      │msgs  │entr│ ║  │                            │
│              │  ║  └──┬───┴──┬───┴──┬─┘ ║  │                            │
│              │  ║     │  ◇ Colisão?  │   ║  │                            │
│              │  ║     │  ├─legítima──┤   ║  │                            │
│              │  ║     │  │ +pontos   │   ║  │                            │
│              │  ║     │  ├─golpe─────┤   ║  │                            │
│              │  ║     │  │ −1 vida   │   ║  │                            │
│  Ler cartão ◀│──║─────│──│ CARTÃO    │   ║  │                            │
│  educativo   │  ║     │  │ EDUCATIVO │   ║  │                            │
│     │        │  ║     │  └───────────┘   ║  │                            │
│     └───────▶│  ║  ◇ Fim (tempo ou vidas)║  │                            │
│              │  ╚═══════════╤═══════════╝  │                            │
│              │              ▼              │                            │
│              │  Montar resultado ─────────▶│  Gravar partida            │
│              │  Aplicar retenção (50)      │  Gravar desempenho         │
│              │  Recalcular ranking         │  Gravar ranking            │
│              │              ▼              │                            │
│  Ver ◀───────│  Exibir tela de fim         │                            │
│  resultado   │                             │                            │
│     │        │                             │                            │
│  ◇ De novo? ─┴─sim──▶ (volta à fase)       │                            │
│     │não                                   │                            │
│     ◉                                      │                            │
└──────────────┴─────────────────────────────┴────────────────────────────┘
```

---

## 3. ANÁLISE DO DIAGRAMA

### 3.1. O paralelismo (fork/join) e por que ele importa

```
                    ┌─── Contagem do tempo ────┐
   Iniciar ──FORK──┼─── Geração de mensagens ──┼──JOIN── Encerrar
                    └─── Entrada e movimento ──┘
```

Três atividades acontecem **simultaneamente** durante a partida. O `JOIN` só é atingido quando
**uma** das condições de término ocorre (tempo esgotado **ou** vidas zeradas).

> ⚠️ **Sutileza de notação:** o UML padrão define que o `JOIN` espera **todas** as entradas.
> Aqui, o comportamento desejado é *"a primeira que chegar encerra as demais"*.
> Em UML 2.5 isso se modela com **região interruptível** (*interruptible activity region*).
>
> 🎯 **Registro honesto:** o diagrama acima usa uma simplificação de notação, e estou dizendo
> isso explicitamente. **Simplificação documentada é decisão; simplificação silenciosa é erro.**
> Quem lê precisa saber o que foi simplificado para não implementar errado.

### 3.2. Os 10 pontos de decisão e sua origem

| Decisão | Pergunta | Regra / requisito |
|---|---|---|
| D1 | Existe perfil salvo? | RF-03 |
| D2 | Apelido válido? | RN-01, RN-02 · RF-05 |
| D3 | Tutorial já visto? | RF-06 |
| D4 | Houve colisão? | RF-20 |
| **D5** | **A mensagem é golpe?** | **RF-18 — a decisão central do jogo** |
| D6 | Ainda tem vidas? | RN-14 |
| D7 | Tempo acabou? | RN-13 · RF-33 |
| D8 | Terminou com vidas > 0? | RN-13, RN-14 |
| D9 | `localStorage` disponível? | RF-44 · R-17 |
| D10 | Jogar de novo? | RF-53 |

> 🎯 **D5 é o coração do produto.** Todo o resto do fluxo existe para levar o jogador até essa
> decisão — e para ensiná-lo a tomá-la corretamente **na vida real**, quando não houver um
> losango na tela avisando que há uma escolha a fazer.

### 3.3. O caminho crítico do aprendizado

```
   D5 (é golpe?) ──sim──▶ E4 (pausar) ──▶ E5 (CARTÃO EDUCATIVO) ──▶ E6 (jogador lê)
                                                    ▲
                                    ┌───────────────┘
                                    │
                     ESTE É O ÚNICO PONTO DO FLUXO ONDE
                     O APRENDIZADO EFETIVAMENTE ACONTECE
```

> 📚 **Exercício de análise que você deve praticar:** olhe qualquer diagrama de atividades e
> pergunte *"em que caixa o valor é entregue?"*. Todas as outras caixas são **infraestrutura**
> para essa acontecer.
>
> Aqui, das ~35 atividades do diagrama, **uma** entrega o valor: `E5`.
> Isso não diminui as outras 34 — significa que, se você tiver que sacrificar algo,
> **você já sabe o que jamais pode ser sacrificado.**

---

## 4. RASTREABILIDADE

| Elemento | Casos de Uso | Requisitos | Regras |
|---|---|---|---|
| A1–A9 (identificação) | UC-01, UC-02 | RF-01 a RF-05 | RN-01, RN-02 |
| A10–A13 (tutorial) | UC-03, UC-04 | RF-06 a RF-10 | — |
| B1–B3 (loop paralelo) | UC-05 | RF-11 a RF-17, RF-33 | RN-08 |
| C1–C3 (acerto) | UC-05 | RF-21 | RN-09 |
| E1–E7 (erro + educativo) | **UC-06** | RF-22, RF-25 a RF-28 | RN-10, RN-16, RN-17 |
| F1–F3 (encerramento) | UC-05 | RF-35 | RN-13, RN-14 |
| G1–G6 (persistência) | UC-09 | RF-38 a RF-42, RF-44 | RN-20, RN-21 |
| H1, D10 (fim) | UC-05, UC-10 | RF-40, RF-53 | — |

---
*Diagrama de Atividades · v1.0 · Pacote EAP 1.3.1.4*
