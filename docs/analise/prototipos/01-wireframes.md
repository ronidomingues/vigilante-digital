# WIREFRAMES DAS TELAS

| Campo | Valor |
|---|---|
| **Produto** | Vigilante Digital |
| **Versão** | 1.0 |
| **Data** | 08/09/2026 |
| **Autor** | 🎩 `[AS/PO]` |
| **Pacote EAP** | 1.3.4.1 |

---

## 📚 AULA — Wireframe, Mockup e Protótipo: são coisas diferentes

| | **Wireframe** | **Mockup** | **Protótipo** |
|---|---|---|---|
| Mostra | **Estrutura** e hierarquia | Estrutura + **visual** (cor, fonte, imagem) | Estrutura + visual + **comportamento** |
| Fidelidade | Baixa (caixas e rótulos) | Média/alta | Alta |
| Custo | Minutos | Horas | Dias |
| Serve para | Discutir **o que fica onde** | Discutir **aparência** | Testar **usabilidade** |
| Cor | ❌ **Deliberadamente sem cor** | ✅ | ✅ |

> 🔥 **Por que wireframe é propositalmente feio:**
> Se você mostra ao cliente uma tela colorida e bonita, ele comenta **a cor do botão**.
> Se você mostra caixas cinzas, ele comenta **o fluxo e o que falta**.
>
> **A feiura do wireframe é uma técnica de condução de reunião**, não preguiça. Ela força a
> conversa a acontecer no nível certo — e nessa fase do projeto, o nível certo é estrutura,
> não estética.

### Regras aplicadas nestes wireframes

| # | Regra | Origem |
|---|---|---|
| 1 | Toda tela em **duas larguras**: desktop (≥768px) e mobile (320–480px) | DEC-05 · RNF-21 |
| 2 | Todo elemento anotado com o **requisito que o justifica** | Rastreabilidade |
| 3 | Alvos táteis com dimensão declarada (**≥48×48px**) | RNF-05 |
| 4 | Tamanhos de fonte declarados | RNF-03, RNF-04 |
| 5 | Nenhuma cor — só estrutura | Técnica de wireframe |

---

## TELA 1 — Seleção / Criação de Perfil

**Casos de uso:** UC-01, UC-02 · **Histórias:** US-01, US-02, US-04 · **Estado:** `SELECAO_PERFIL`

### 🖥️ Desktop

```
╔══════════════════════════════════════════════════════════════════════╗
║                                                                      ║
║                     ┌────────────────────────┐                       ║
║                     │    VIGILANTE DIGITAL   │  ← título, 40px       ║
║                     └────────────────────────┘                       ║
║              Aprenda a reconhecer golpes na internet                 ║
║                       ← subtítulo, 24px (RNF-04)                     ║
║                                                                      ║
║   ┌────────────────────────────────────────────────────────────┐    ║
║   │  Quem vai jogar?                          ← rótulo, 24px    │    ║
║   │                                                             │    ║
║   │   ┌──────────────────┐   ┌──────────────────┐              │    ║
║   │   │    Marlene       │   │    Antonio       │  ← RF-03      │    ║
║   │   │   (perfil)       │   │   (perfil)       │    64px alt.  │    ║
║   │   └──────────────────┘   └──────────────────┘    (RNF-05)   │    ║
║   │                                                             │    ║
║   │   ─────────────── ou ───────────────                        │    ║
║   │                                                             │    ║
║   │   Escrever um apelido novo:              ← rótulo, 24px      │    ║
║   │   ┌───────────────────────────────────┐                     │    ║
║   │   │                                   │  ← input, 24px      │    ║
║   │   └───────────────────────────────────┘    RF-01, RN-01     │    ║
║   │   [ mensagem de erro aparece aqui, 24px ]  ← TD-02          │    ║
║   │                                                             │    ║
║   │              ┌──────────────────────┐                       │    ║
║   │              │      COMEÇAR         │  ← 64px alt.          │    ║
║   │              └──────────────────────┘                       │    ║
║   └────────────────────────────────────────────────────────────┘    ║
║                                                                      ║
║   Seus dados ficam só neste aparelho. Nada é enviado pela            ║
║   internet.                              ← RF-45, aviso, 18px        ║
║                                                                      ║
║   [ Ver ranking ]                                                    ║
║      UC-10    (Meu desempenho e Apagar meus dados: tela 6)           ║
╚══════════════════════════════════════════════════════════════════════╝
```

### 📱 Mobile (320–480px)

```
╔═══════════════════════════╗
║                           ║
║    VIGILANTE DIGITAL      ║ ← 32px
║  Aprenda a reconhecer     ║
║   golpes na internet      ║ ← 20px
║                           ║
║  Quem vai jogar?          ║ ← 22px
║  ┌─────────────────────┐  ║
║  │      Marlene        │  ║ ← 56px alt.
║  └─────────────────────┘  ║
║  ┌─────────────────────┐  ║
║  │      Antonio        │  ║
║  └─────────────────────┘  ║
║                           ║
║  ───────  ou  ───────     ║
║                           ║
║  Apelido novo:            ║
║  ┌─────────────────────┐  ║
║  │                     │  ║ ← 22px
║  └─────────────────────┘  ║
║  [ erro aqui ]            ║
║  ┌─────────────────────┐  ║
║  │      COMEÇAR        │  ║ ← 56px alt.
║  └─────────────────────┘  ║
║                           ║
║  Seus dados ficam só      ║
║  neste aparelho.          ║ ← 18px (piso)
║                           ║
║  [ Ver ranking ]          ║
║                           ║
╚═══════════════════════════╝
```

### Decisões de layout

| Decisão | Justificativa |
|---|---|
| Perfis existentes **antes** do campo de digitação | RF-03 — Marlene não deve precisar lembrar como escreveu. Reconhecer é mais fácil que recordar |
| Aviso de privacidade **na primeira tela** | RF-45 — é a primeira coisa que o público-alvo, que está aprendendo sobre golpes, precisa ver |
| Botões de 64px (desktop) e 56px (mobile) | RNF-05 exige ≥48px; adotei folga porque o público tem menor precisão motora |
| Mensagem de erro **abaixo do campo**, não em pop-up | Pop-up rouba o foco; a mensagem inline mantém o campo focado (TD-02/A5) |

---

## TELA 2 — Tutorial

**Casos de uso:** UC-03, UC-04 · **Histórias:** US-05, US-06, US-07 · **Estado:** `TUTORIAL`

```
╔══════════════════════════════════════════════════════════════════════╗
║  Passo 1 de 6                            ┌────────────────────────┐  ║
║  ●○○○○○                                  │   PULAR TUTORIAL       │  ║
║                                          └────────────────────────┘  ║
║                                     ↑ RF-09 · SEMPRE VISÍVEL         ║
║  ┌────────────────────────────────────────────────────────────────┐  ║
║  │                                                                │  ║
║  │                        [ AVATAR ]                              │  ║
║  │                                                                │  ║
║  │                     ← área de prática →                        │  ║
║  │                                                                │  ║
║  └────────────────────────────────────────────────────────────────┘  ║
║                                                                      ║
║   Use as setas do teclado para andar.                                ║
║   Experimente agora.                       ← 28px · RF-07            ║
║                                                                      ║
║                            ┌───┐                                     ║
║                       ┌───┐│ ↑ │┌───┐    ← ilustração das teclas     ║
║                       │ ← ││ ↓ ││ → │                                ║
║                       └───┘└───┘└───┘                                ║
║                                                                      ║
║              (o passo só avança depois que a pessoa MOVE)            ║
╚══════════════════════════════════════════════════════════════════════╝
```

**Sequência dos 6 passos:**

| Passo | Conteúdo | Requisito |
|---|---|---|
| 1 | **Praticar o movimento** (só avança quando a pessoa move) | RF-07 |
| 2 | Sinal **S1** — Urgência artificial, com exemplo | RF-08 |
| 3 | Sinal **S2** — Pedido de senha ou código | RF-08 |
| 4 | Sinal **S3** — Vantagem boa demais | RF-08 |
| 5 | Sinal **S4** — Link estranho ou encurtado | RF-08 |
| 6 | Sinal **S5** — Remetente que não confere | RF-08 |

> 🎯 **O passo 1 é prático e vem antes de qualquer texto sobre golpes.**
> Isso vem direto da persona Marlene: *"meu filho fala rápido demais e eu não entendo"*.
> Explicar antes de deixar experimentar é exatamente o que a frustra. **Fazer primeiro,
> entender depois.**
>
> E o botão "Pular tutorial" está no canto superior direito **desde o passo 1** — a resolução
> visível do conflito Marlene × Antônio.

---

## TELA 3 — Jogo (a tela principal)

**Caso de uso:** UC-05 · **Estado:** `JOGANDO`

### 🖥️ Desktop

```
╔══════════════════════════════════════════════════════════════════════╗
║  Fase 1: Mensagens          ❤❤❤        ⏱ 01:12        ⭐ 120        ║
║       ← RF-31              RF-34        RF-33          RF-36         ║
║                            (vidas)     (tempo)        (pontos)       ║
║  ┌────────────────────────────────────────────────────────────────┐  ║
║  │                                                                │  ║
║  │    ┌──────────────┐                                            │  ║
║  │    │ ✓            │            ┌──────────────┐                │  ║
║  │    │ Oi mae, ta   │            │ ⚠            │                │  ║
║  │    │ tudo bem?    │            │ SUA CONTA    │                │  ║
║  │    └──────────────┘            │ SERA BLOQ... │                │  ║
║  │      ↑ LEGÍTIMA                └──────────────┘                │  ║
║  │      ✓ + borda contínua          ↑ GOLPE                       │  ║
║  │      (RNF-06: não depende        ⚠ + borda tracejada           │  ║
║  │       só de cor)                                               │  ║
║  │                    [AVATAR]                                    │  ║
║  │                       ↑ RF-52 (spritesheet 4 direções)         │  ║
║  │                                                                │  ║
║  │              ┌──────────────┐                                  │  ║
║  │              │ ✓            │                                  │  ║
║  │              │ Sua entrega  │                                  │  ║
║  │              │ chegou       │                                  │  ║
║  │              └──────────────┘                                  │  ║
║  │                                                                │  ║
║  └────────────────────────────────────────────────────────────────┘  ║
║                                                    [ ⏸ Pausar ]      ║
║                                                        RF-37         ║
╚══════════════════════════════════════════════════════════════════════╝
```

### 📱 Mobile (com D-pad tátil)

```
╔═══════════════════════════╗
║ Fase 1   ❤❤❤  01:12  ⭐120║
║ ┌───────────────────────┐ ║
║ │  ┌────────┐           │ ║
║ │  │✓ Oi mae│           │ ║
║ │  └────────┘  ┌───────┐│ ║
║ │              │⚠ SUA  ││ ║
║ │              │ CONTA ││ ║
║ │   [AVATAR]   └───────┘│ ║
║ │                       │ ║
║ │      ┌────────┐       │ ║
║ │      │✓Entrega│       │ ║
║ │      └────────┘       │ ║
║ └───────────────────────┘ ║
║                           ║
║        ┌─────┐            ║
║        │  ↑  │            ║ ← D-pad tátil
║   ┌────┼─────┼────┐       ║   RF-13
║   │ ←  │     │ →  │       ║   cada tecla
║   └────┼─────┼────┘       ║   64×64px
║        │  ↓  │            ║   (RNF-05)
║        └─────┘            ║
║                    [⏸]    ║
╚═══════════════════════════╝
```

### 🎯 A decisão de acessibilidade mais importante desta tela

```
   ❌ ERRADO (depende só de cor):
      mensagem legítima = caixa VERDE
      mensagem golpe    = caixa VERMELHA
      → 8% dos homens (daltônicos) não conseguem jogar

   ✅ CORRETO (RNF-06 — três canais redundantes):
      LEGÍTIMA →  ✓ (ícone)  +  borda contínua (forma)  +  verde (cor)
      GOLPE    →  ⚠ (ícone)  +  borda tracejada (forma) +  vermelho (cor)
      → funciona em preto e branco, funciona com qualquer daltonismo
```

> 📚 **Regra que vale para qualquer produto que você fizer:**
> **a cor é sempre o TERCEIRO canal, nunca o primeiro.**
> Ícone e forma vêm antes. A cor reforça, não informa sozinha.
>
> **Teste rápido:** tire o print da tela, converta para escala de cinza. Se ainda dá para jogar,
> está certo.

---

## TELA 4 — Cartão Educativo ⭐

**Caso de uso:** UC-06 · **História:** US-14 · **Estado:** `FEEDBACK`
**Importância:** ⭐⭐ **É o propósito do produto**

```
╔══════════════════════════════════════════════════════════════════════╗
║                    (jogo pausado ao fundo, esmaecido)                ║
║                                                                      ║
║   ┌──────────────────────────────────────────────────────────────┐   ║
║   │                                                              │   ║
║   │                    ⚠  Esta era falsa                         │   ║
║   │                        ← 32px · RF-26                        │   ║
║   │   ────────────────────────────────────────────────────────   │   ║
║   │                                                              │   ║
║   │   A mensagem era:                                            │   ║
║   │   ┌────────────────────────────────────────────────────┐     │   ║
║   │   │ "SUA CONTA SERA BLOQUEADA EM 2 HORAS! Clique ja."  │     │   ║
║   │   └────────────────────────────────────────────────────┘     │   ║
║   │                                            ← 22px            │   ║
║   │   O sinal era:  PRESSA DEMAIS                                │   ║
║   │                    ← 28px, destaque                          │   ║
║   │                                                              │   ║
║   │   Mensagens que dizem que algo vai acontecer AGORA           │   ║
║   │   querem que você não pense. Golpista tem pressa.            │   ║
║   │   Banco de verdade não ameaça bloquear sua conta em          │   ║
║   │   duas horas por mensagem.                                   │   ║
║   │                      ← 24px (RNF-04) · máx. 300 car.         │   ║
║   │                                                              │   ║
║   │              ┌──────────────────────────┐                    │   ║
║   │              │      ENTENDI             │  ← 64px            │   ║
║   │              └──────────────────────────┘                    │   ║
║   │        (ou aperte qualquer tecla / toque na tela)            │   ║
║   │                             ← RF-27                          │   ║
║   └──────────────────────────────────────────────────────────────┘   ║
║                                                                      ║
║                   ❤❤♡  ← vidas restantes, atualizado                 ║
╚══════════════════════════════════════════════════════════════════════╝
```

### Regras negativas aplicadas nesta tela

| Elemento **proibido** | Regra | Por quê |
|---|---|---|
| ❌ Tela vermelha piscando | RN-17 | Punição gera abandono no público-alvo |
| ❌ Som agressivo | RN-17 | Persona Marlene: medo de errar |
| ❌ Texto "VOCÊ ERROU" / "GAME OVER" | RN-17 | Linguagem de derrota |
| ❌ Palavra "phishing" | RN-18 | Jargão exclui o público |
| ❌ "É fácil identificar isso" | RN-19 | Condescendência |

| Elemento **obrigatório** | Origem |
|---|---|
| ✅ Botão "ENTENDI" — palavra de compreensão, não de erro | RN-17 |
| ✅ A mensagem original é repetida | Ancora o aprendizado ao que foi visto |
| ✅ O nome do sinal em destaque | É o que precisa ser memorizado |
| ✅ Explicação em linguagem cotidiana | RNF-08 |
| ✅ Fecha por tecla **e** por toque | RF-27 |

> 🎯 **Repare na estrutura pedagógica do cartão — ela não é acidental:**
> ```
>   1. O QUE aconteceu   →  "Esta era falsa"
>   2. QUAL era a mensagem →  repete o texto (ancoragem)
>   3. QUAL era o sinal   →  nomeia o padrão (é o que se memoriza)
>   4. POR QUE é sinal    →  explica o mecanismo do golpe
>   5. CONFIRMAÇÃO        →  "ENTENDI" — a pessoa fecha ativamente
> ```
> Esta é a sequência clássica de **feedback formativo**: identificar → contextualizar → nomear
> → explicar → confirmar. Pular a etapa 3 (nomear) é o erro mais comum em material educativo —
> **sem um nome, o padrão não é reutilizável na vida real.**

---

## TELA 5 — Fim de Partida e Diagnóstico

**Casos de uso:** UC-09, UC-11 · **Histórias:** US-17, US-18, US-20

```
╔══════════════════════════════════════════════════════════════════════╗
║                        Fase 1 concluída!                             ║
║                            ← 32px                                    ║
║   ┌──────────────────────────────────────────────────────────────┐   ║
║   │   Sua pontuação:  120 pontos          ← 28px · RF-53         │   ║
║   │   Mensagens boas coletadas:  12                              │   ║
║   │   Golpes em que você encostou:  3                            │   ║
║   └──────────────────────────────────────────────────────────────┘   ║
║                                                                      ║
║   ┌──────────────────────────────────────────────────────────────┐   ║
║   │  COMO VOCÊ ESTÁ INDO            ← RF-43 · US-20              │   ║
║   │                                                              │   ║
║   │  ✓ Você reconhece bem:                                       │   ║
║   │     Pedido de senha ou código      ████████████ 100%         │   ║
║   │     Link estranho ou encurtado     ██████████░░  86%         │   ║
║   │                                                              │   ║
║   │  ⚠ Preste mais atenção em:                                   │   ║
║   │     Urgência artificial            ██████░░░░░░  64%         │   ║
║   │     Remetente que não confere      █████░░░░░░░  50%         │   ║
║   │                                                              │   ║
║   │   (percentual + barra + posição na lista: 3 canais, RNF-06)  │   ║
║   └──────────────────────────────────────────────────────────────┘   ║
║                                                                      ║
║   ┌──────────────────────────────────────────────────────────────┐   ║
║   │  MELHORES PONTUAÇÕES — Fase 1        ← RF-40 · RN-21         │   ║
║   │   1. Antonio ....... 240                                     │   ║
║   │   2. Marlene ....... 180                                     │   ║
║   │   3. Marlene ....... 120  ← você agora                       │   ║
║   └──────────────────────────────────────────────────────────────┘   ║
║                                                                      ║
║      ┌──────────────────┐      ┌──────────────────┐                  ║
║      │  JOGAR DE NOVO   │      │    OUTRA FASE    │                  ║
║      └──────────────────┘      └──────────────────┘                  ║
╚══════════════════════════════════════════════════════════════════════╝
```

> 🎯 **Note a ORDEM dos blocos: pontuação → diagnóstico → ranking.**
>
> A ordem visual comunica a prioridade. Se o ranking viesse antes do diagnóstico, o produto
> estaria dizendo *"o importante é competir"*. Vindo depois, ele diz **"o importante é aprender;
> competir é o bônus"**.
>
> 📚 **Hierarquia visual É decisão de produto.** Onde você coloca cada bloco na tela comunica o
> que importa — de forma muito mais eficaz do que qualquer texto explicando.

---

## 6. MAPA DE NAVEGAÇÃO

```mermaid
flowchart LR
    T1["1. Perfil"] --> T2["2. Tutorial"]
    T1 --> T6["6. Escolha de fase"]
    T2 --> T6
    T6 --> T3["3. Jogo"]
    T3 --> T4["4. Cartão educativo"]
    T4 --> T3
    T3 --> T5["5. Fim + diagnóstico"]
    T4 --> T5
    T5 --> T6
    T3 --> T1
    T6 --> T1
    T1 --> T7["7. Ranking"]
    T6 --> T7
    T6 --> T8["8. Meu desempenho"]
    T7 --> T6
    T8 --> T6
```

> **Atualizado em 02/12/2026 para o jogo implementado.** Não há tela de menu nem de
> privacidade próprias: o aviso de privacidade fica na tela 1, e as opções do jogador
> (**Meu desempenho**, **Ver o tutorial de novo**, **Trocar de jogador** e **Apagar meus
> dados**, que apaga só os dados de quem está jogando — RN-23) ficam na tela 6. Ranking e
> desempenho são telas próprias. A pausa da tela 3 também oferece **Trocar de jogador**
> (RF-04). No fim (tela 5), o botão é **Escolher outra fase**.

✅ **Coerência verificada** com a Máquina de Estados (documento `uml/05`).

---

## 7. RASTREABILIDADE

| Tela | Casos de Uso | Histórias | Requisitos-chave |
|---|---|---|---|
| 1 — Perfil | UC-01, UC-02, UC-12 | US-01 a US-04, US-25, US-26 | RF-01 a 05, 45, 46 |
| 2 — Tutorial | UC-03, UC-04, UC-08 | US-05 a US-07 | RF-06 a 10 |
| 3 — Jogo | UC-05 | US-08 a US-13 | RF-11 a 24, 33 a 36, 52 |
| **4 — Cartão** | **UC-06** | **US-14, US-15** | RF-25 a 28 · RNF-04, 08 |
| 5 — Fim + diagnóstico | UC-09, UC-10, UC-11 | US-17, US-18, US-20 | RF-40, 43, 53 |

---
*Wireframes · v1.0 · Pacote EAP 1.3.4.1*
