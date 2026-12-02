# FLUXO DE PROCESSO EM BPMN

| Campo | Valor |
|---|---|
| **Produto** | Vigilante Digital |
| **Versão** | 1.0 |
| **Data** | 08/09/2026 |
| **Autor** | 🎩 `[AS]` |
| **Pacote EAP** | 1.3.3.3 |
| **Notação** | BPMN 2.0 (OMG) |

---

## 📚 AULA — BPMN: por que mais uma notação de fluxo?

Você já viu um diagrama de atividades (UML) neste projeto. Por que fazer BPMN também?

| | **Diagrama de Atividades (UML)** | **BPMN** |
|---|---|---|
| Origem | Engenharia de software | **Gestão de processos de negócio** |
| Público | Analistas e desenvolvedores | **Gestores, analistas de negócio, auditores** |
| Foco | Fluxo interno do sistema | **Processo do negócio**, incluindo o que acontece fora do software |
| Executável? | Não | ✅ Sim (em motores BPM) |
| Onde você vai usar como PO/PM | Raramente | **Frequentemente** |

> 🎯 **Por que isto importa para o SEU objetivo de carreira:**
> Como desenvolvedor, você usa UML. Como **Product Owner ou Product Manager**, você vai
> **modelar processos de negócio** — e a notação padrão para isso, em praticamente toda empresa
> média ou grande, é **BPMN**. É a linguagem que a área de negócio, o auditor e o consultor
> entendem.
>
> **Saber ler e desenhar BPMN é competência esperada de PO/PM.** Não é opcional.

### Elementos essenciais

| Elemento | Notação | Significado |
|---|---|---|
| **Evento de início** | ○ círculo fino | O que dispara o processo |
| **Evento intermediário** | ◎ círculo duplo | Acontece durante |
| **Evento de fim** | ● círculo grosso | Encerra o processo |
| **Tarefa** | ▭ retângulo arredondado | Trabalho realizado |
| **Gateway exclusivo (XOR)** | ◇ com X | Escolhe **um** caminho |
| **Gateway paralelo (AND)** | ◇ com + | Segue **todos** os caminhos |
| **Gateway baseado em evento** | ◇ com ⬡ | Espera o **primeiro** evento que ocorrer |
| **Pool** | caixa grande | Um participante do processo |
| **Lane** | faixa dentro do pool | Papel dentro do participante |
| **Fluxo de sequência** | → seta cheia | Ordem das atividades |
| **Fluxo de mensagem** | ⇢ seta tracejada | Comunicação **entre pools** |

> ⚠️ **A regra que todo iniciante erra:** dentro de um pool usa-se **fluxo de sequência** (seta
> cheia). Entre pools diferentes, **obrigatoriamente** fluxo de mensagem (seta tracejada).
> Pools não compartilham sequência — cada um tem o seu próprio fluxo.

---

## 1. PROCESSO DE NEGÓCIO: "Capacitar cidadão a reconhecer golpes digitais"

> 🎯 **Repare no nome do processo.** Não é *"jogar uma partida"* — isso seria o processo do
> **software**. O processo de **negócio** é a **capacitação**, e o jogo é apenas o meio.
>
> 📚 **Esta distinção é a essência do pensamento de PO/PM:**
> - Pensamento de dev: *"o processo é: abrir o jogo, jogar, ver o placar"*
> - Pensamento de PO: *"o processo é: uma pessoa vulnerável se torna capaz de se defender"*
>
> **O software é uma etapa do processo, não o processo inteiro.** E é justamente o que está
> **fora** do software (como a pessoa descobre o jogo, o que ela faz depois) que determina se o
> produto gera impacto real.

```mermaid
flowchart TD
    subgraph POOL1["🏛️ POOL: Projeto de Extensão (UNISUAM)"]
        E1(("○<br/>Necessidade<br/>identificada")) --> T1["Pesquisar golpes<br/>mais comuns<br/>contra 50+"]
        T1 --> T2["Produzir conteúdo<br/>educativo<br/>(5 sinais)"]
        T2 --> T3["Desenvolver<br/>o jogo"]
        T3 --> T4["Publicar<br/>gratuitamente"]
        T4 --> E2(("◎<br/>Jogo<br/>disponível"))
    end

    subgraph POOL2["👨‍👩‍👧 POOL: Rede de apoio (família / educador)"]
        F1(("○<br/>Preocupação com<br/>familiar vulnerável")) --> F2["Descobrir<br/>o jogo"]
        F2 --> F3["Compartilhar o link<br/>com o familiar"]
        F3 --> F4(("●<br/>Link<br/>enviado"))
    end

    subgraph POOL3["👤 POOL: Cidadão 50+"]
        C1(("○<br/>Recebe<br/>o link")) --> C2["Abrir o jogo<br/>no navegador"]
        C2 --> C3["Criar apelido"]
        C3 --> G1{"◇ XOR<br/>Primeira vez?"}

        G1 -->|Sim| C4["Fazer o tutorial:<br/>aprender os 5 sinais"]
        G1 -->|Não| G2{ }
        C4 --> G2
        G2 --> C5["Escolher uma fase"]
        C5 --> C6["Jogar:<br/>coletar legítimas,<br/>evitar golpes"]

        C6 --> G3{"◇ XOR<br/>Encostou<br/>num golpe?"}
        G3 -->|Sim| C7["📖 LER O CARTÃO:<br/>qual era o sinal"]
        C7 --> C8["Associar o sinal<br/>à situação real"]
        C8 --> G4{ }
        G3 -->|Não| G4
        G4 --> G5{"◇ XOR<br/>Partida<br/>terminou?"}
        G5 -->|Não| C6
        G5 -->|Sim| C9["Ver pontuação<br/>e diagnóstico"]

        C9 --> G6{"◇ XOR<br/>Jogar<br/>de novo?"}
        G6 -->|Sim| C5
        G6 -->|Não| C10(("◎<br/>Sessão<br/>encerrada"))
    end

    subgraph POOL4["🌍 POOL: Vida real (após o jogo)"]
        V1(("○<br/>Recebe mensagem<br/>suspeita de verdade")) --> V2["Reconhecer<br/>o sinal aprendido"]
        V2 --> G7{"◇ XOR<br/>Identificou<br/>o golpe?"}
        G7 -->|Sim| V3["Não clicar<br/>e apagar"]
        G7 -->|Não| V4["⚠️ Vítima<br/>do golpe"]
        V3 --> V5(("●<br/>🎯 IMPACTO<br/>REALIZADO"))
        V4 --> V6(("●<br/>Impacto não<br/>realizado"))
    end

    E2 -.->|"disponibiliza"| F2
    F4 -.->|"envia link"| C1
    C10 -.->|"conhecimento<br/>adquirido"| V1

    style C7 fill:#fff3cd,stroke:#856404,stroke-width:3px
    style V5 fill:#d4edda,stroke:#155724,stroke-width:3px
    style V4 fill:#f8d7da,stroke:#721c24,stroke-width:2px
```

---

## 2. ANÁLISE DO PROCESSO

### 2.1. 🎯 O Pool 4 é o mais importante — e está inteiramente fora do software

```
   POOL 1 (Projeto)  →  constrói o jogo
   POOL 2 (Família)  →  leva o jogo até a pessoa
   POOL 3 (Cidadão)  →  joga o jogo
   POOL 4 (VIDA REAL) →  ⭐ É AQUI QUE O VALOR ACONTECE
```

> 🔥 **Nenhuma linha de código roda no Pool 4.** E ele é o único pool onde o objetivo do projeto
> se realiza. Todo o resto — 161 horas de trabalho, 40 documentos, 92 requisitos — existe para
> aumentar a probabilidade de uma única coisa: **que o gateway G7 resulte em "Sim"**.
>
> 📚 **Lição de Product Management, e talvez a mais importante deste projeto inteiro:**
>
> | Pergunta de desenvolvedor | Pergunta de PO |
> |---|---|
> | *"O jogo funciona?"* | *"A pessoa reconhece o golpe **depois**?"* |
> | Mede: bugs, FPS, cobertura | Mede: **mudança de comportamento** |
> | Sucesso = entregou | Sucesso = **impactou** |
>
> É por isso que a métrica **MP-2** do Documento de Visão é *"o usuário consegue nomear ≥2 sinais
> após jogar"* — e **não** "o usuário fez muitos pontos". Pontuação alta mede engajamento;
> nomear o sinal mede **aprendizado transferido**.

### 2.2. A tarefa C7 é o ponto de conversão do processo

```
   C6 (jogar) ──▶ C7 (LER O CARTÃO) ──▶ C8 (associar à vida real)
                        ▲
                        │
        Sem esta tarefa, o Pool 3 e o Pool 4 ficam DESCONECTADOS.
        A pessoa jogaria, se divertiria, e não aprenderia nada.
```

> 🎯 **Confirmação por triangulação.** Esta é a **quarta** ferramenta independente que aponta
> para o mesmo elemento:
>
> | Ferramenta | Aponta para |
> |---|---|
> | Backlog | História **US-14** é a mais importante |
> | Casos de Uso | **UC-06** é o propósito do produto |
> | Diagrama de Atividades | Caixa **E5** é onde o aprendizado acontece |
> | **BPMN** | Tarefa **C7** conecta o Pool 3 ao Pool 4 |
>
> 📚 **Quando quatro análises independentes convergem para o mesmo elemento, você encontrou o
> núcleo do seu produto.** É o que jamais pode ser cortado, adiado ou entregue pela metade —
> e agora isso não é intuição, é **conclusão documentada por quatro caminhos**.

### 2.3. Os pontos de falha do processo (fora do software)

| Ponto | Risco | Mitigação possível |
|---|---|---|
| Pool 2 → Pool 3 (F3→C1) | O familiar não compartilha, ou a pessoa não abre o link | **RNF-22** (sem instalação, sem cadastro, abre direto) reduz o atrito ao mínimo |
| C2 → C3 | A pessoa desiste no formulário | **TD-02/A5** (manter foco no campo) + fonte ≥24px |
| C4 (tutorial) | A pessoa desiste no tutorial | Tutorial prático antes de textual (RF-07) + botão pular (RF-09) |
| C7 → C8 | A pessoa lê o cartão mas **não associa** à vida real | Conteúdo realista (RF-29) e linguagem cotidiana (RNF-08) |
| C10 → V1 | O conhecimento não persiste até o momento do golpe real | Repetição (jogar várias vezes) + apenas 5 sinais (limite da memória de trabalho) |

> 🔥 **Repare que os 5 pontos de falha do processo de negócio estão FORA do código** — são de
> adoção, de atrito e de retenção de conhecimento. E todos eles já têm mitigação **projetada
> nos requisitos**.
>
> 📚 **Isto é o que significa "pensar como PO":** o produto não termina no `deploy`. Ele termina
> quando o comportamento muda. Modelar o processo em BPMN é a ferramenta que torna essa cadeia
> **visível** — e portanto gerenciável.

---

## 3. SUBPROCESSO DETALHADO: "Jogar uma partida"

```mermaid
flowchart LR
    S1(("○")) --> A["Carregar fase:<br/>3 vidas, 90s"]
    A --> B["Gerar mensagens<br/>periodicamente"]
    B --> C["Mover avatar<br/>(teclado ou toque)"]
    C --> D{"◇ Colisão?"}
    D -->|Não| E{"◇ Tempo<br/>acabou?"}
    D -->|Sim| F{"◇ É golpe?"}
    F -->|Não| G["+10 pontos<br/>som de acerto"]
    G --> E
    F -->|Sim| H["−1 vida<br/>som suave"]
    H --> I["📖 Exibir cartão<br/>educativo"]
    I --> J{"◇ Vidas > 0?"}
    J -->|Sim| E
    J -->|Não| K["Resultado =<br/>DERROTA"]
    E -->|Não| B
    E -->|Sim| L["Resultado =<br/>VITÓRIA"]
    K --> M["Registrar partida,<br/>desempenho e ranking"]
    L --> M
    M --> N["Exibir resultado<br/>e diagnóstico"]
    N --> S2(("●"))

    style I fill:#fff3cd,stroke:#856404,stroke-width:3px
```

> ✅ **Coerência verificada:** este subprocesso reproduz exatamente a **TD-01** (tabela de
> decisão de colisão), incluindo a descoberta de que o cartão educativo é exibido **antes** de
> verificar se restam vidas — isto é, mesmo na última vida.
>
> 📚 **Conferir a coerência entre modelos é obrigação, não zelo.** Se o BPMN dissesse uma coisa
> e a tabela de decisão outra, o desenvolvedor implementaria a que lesse primeiro — e ninguém
> saberia qual estava certa.

---

## 4. RASTREABILIDADE

| Elemento BPMN | Documento correspondente | Rastreio |
|---|---|---|
| Pool 1 (Projeto) | EAP · Cronograma | Pacotes 1.2 a 1.6 |
| Pool 2 (Rede de apoio) | Personas | Persona **Juliana** |
| Pool 3 (Cidadão) | Casos de Uso · Diagrama de Atividades | UC-01 a UC-11 |
| **Pool 4 (Vida real)** | Documento de Visão §7 | Métricas **MP-2, MP-3** |
| Tarefa C7 | Casos de Uso · Backlog · Regras | **UC-06 · US-14 · RN-16** |
| Gateway G7 | Documento de Visão | **O objetivo final do projeto** |
| Subprocesso "Jogar" | Tabela de Decisão TD-01 | ✅ Coerência verificada |

---
*Fluxo BPMN · v1.0 · Pacote EAP 1.3.3.3 · Bloco de Regras de Negócio COMPLETO*
