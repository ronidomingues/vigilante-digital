# DIAGRAMA DE MÁQUINA DE ESTADOS

| Campo | Valor |
|---|---|
| **Produto** | Vigilante Digital |
| **Versão** | 1.1 (alinhada ao jogo implementado em 02/12/2026) |
| **Data** | 08/09/2026 |
| **Autor** | 🎩 `[AS]` |
| **Pacote EAP** | 1.3.1.5 |
| **Notação** | UML 2.5 (Statechart, Harel) |

---

## 📚 AULA — Por que TODO jogo precisa de uma máquina de estados

### O problema que ela resolve

Sem máquina de estados, o código de um jogo vira isto:

```javascript
// ❌ O inferno das flags booleanas
if (!estaPausado && !estaNoMenu && !mostrandoCartao && !estaNoTutorial && jogoIniciado) {
    atualizarJogo();
}
```

Com 5 flags booleanas existem **2⁵ = 32 combinações possíveis** — e a maioria é **inválida**
(estar pausado *e* no menu ao mesmo tempo, por exemplo). O bug clássico: o jogador aperta ESC
durante o cartão educativo e o jogo entra num estado que ninguém previu.

Com máquina de estados:

```javascript
// ✅ Um estado por vez, sempre válido
switch (this.estado) {
    case EstadoJogo.JOGANDO: this.atualizarPartida(delta); break;
    case EstadoJogo.FEEDBACK: this.atualizarCartao(delta); break;
}
```

> 🔥 **A máquina de estados torna os estados inválidos IMPOSSÍVEIS DE REPRESENTAR.**
> Isso é infinitamente melhor que testá-los: você não corrige o bug — **você elimina a
> possibilidade de o bug existir**.
>
> 📚 O nome disso é *"make illegal states unrepresentable"*, e é um dos princípios mais
> poderosos de projeto de software. Vale muito além de jogos.

### Elementos

| Elemento | Notação | Significado |
|---|---|---|
| Estado inicial | ● | Onde a máquina começa |
| Estado | retângulo arredondado | Situação estável do sistema |
| Transição | seta com rótulo | Mudança de estado |
| **Gatilho** | `evento` | O que provoca a transição |
| **Guarda** | `[condição]` | Só transita se verdadeiro |
| **Ação** | `/ação` | Executada durante a transição |
| `entry` / `exit` | dentro do estado | Ação ao entrar / ao sair |
| Estado final | ◉ | Fim |

**Formato completo de uma transição:** `evento [guarda] / ação`

---

## 1. DIAGRAMA DE ESTADOS DO JOGO

> ⚠️ **Versão 1.1 — a máquina do jogo implementado.** A versão 1.0 previa 13 estados
> (com CARREGANDO, CRIACAO_PERFIL, um MENU intermediário e PRIVACIDADE). O jogo implementou
> os **9 estados** do Diagrama de Classes (`VD.EstadoJogo`), e esta versão descreve o que
> existe. Dois nomes enganam e foram mantidos por serem os do código:
> **`MENU` é a tela de perfil** (escolher ou criar o apelido) e **`SELECAO_PERFIL` é a
> escolha de fase**, com o perfil já escolhido. A criação de perfil é o formulário da tela
> de perfil; o aviso de privacidade é um parágrafo da mesma tela; as imagens carregam sem
> estado próprio (quem desenha as busca quando existirem).

```mermaid
stateDiagram-v2
    [*] --> MENU : [sem perfil ativo]
    [*] --> SELECAO_PERFIL : [perfil ativo e tutorialVisto]
    [*] --> TUTORIAL : [perfil ativo e não tutorialVisto]

    MENU --> MENU : apelidoInvalido / mostrarErroApelido()
    MENU --> TUTORIAL : apelidoValido / criarJogador()
    MENU --> SELECAO_PERFIL : perfilEscolhido [tutorialVisto]
    MENU --> TUTORIAL : perfilEscolhido [não tutorialVisto]
    MENU --> RANKING : verRanking

    TUTORIAL --> SELECAO_PERFIL : concluido / marcarTutorialVisto()
    TUTORIAL --> SELECAO_PERFIL : pular / marcarTutorialVisto()

    SELECAO_PERFIL --> JOGANDO : faseEscolhida / comecarFase()
    SELECAO_PERFIL --> DESEMPENHO : verMeuDesempenho
    SELECAO_PERFIL --> RANKING : verRanking
    SELECAO_PERFIL --> TUTORIAL : verTutorial
    SELECAO_PERFIL --> MENU : trocarJogador
    SELECAO_PERFIL --> MENU : apagarMeusDados [confirmado] / apagarJogador()

    JOGANDO --> PAUSADO : pausar
    PAUSADO --> JOGANDO : continuar
    PAUSADO --> SELECAO_PERFIL : sair / abandonar()
    PAUSADO --> MENU : trocarJogador / abandonar()

    JOGANDO --> JOGANDO : colidiuComLegitima / somarPontos()
    JOGANDO --> FEEDBACK : colidiuComGolpe / perderVida(), registrarErro()
    FEEDBACK --> JOGANDO : cartaoFechado [vidas > 0]
    FEEDBACK --> FIM_DE_PARTIDA : cartaoFechado [vidas == 0] / resultado = DERROTA
    JOGANDO --> FIM_DE_PARTIDA : tempoEsgotado [vidas > 0 e sem golpe neste passo] / resultado = VITORIA

    FIM_DE_PARTIDA --> JOGANDO : jogarDeNovo / comecarFase(mesma fase)
    FIM_DE_PARTIDA --> SELECAO_PERFIL : escolherOutraFase

    RANKING --> MENU : voltar [veio do perfil]
    RANKING --> SELECAO_PERFIL : voltar [veio da escolha de fase]
    DESEMPENHO --> SELECAO_PERFIL : voltar
```

---

## 2. TABELA DE TRANSIÇÕES (a especificação formal)

> 📚 **A tabela é mais rigorosa que o desenho.** O desenho comunica; a tabela **especifica**.
> É a tabela que o desenvolvedor implementa e que o testador usa para gerar casos de teste.

| # | Estado origem | Evento (gatilho) | Guarda | Ação | Estado destino |
|---|---|---|---|---|---|
| T01 | *(inicial)* | abrir o jogo | `[sem perfil ativo]` | listar perfis | MENU |
| T02 | *(inicial)* | abrir o jogo | `[perfil ativo e tutorialVisto]` | selecionarJogador() | SELECAO_PERFIL |
| T03 | *(inicial)* | abrir o jogo | `[perfil ativo e não tutorialVisto]` | selecionarJogador() | TUTORIAL |
| T04 | MENU | apelidoInformado | `[inválido]` | mostrarErroApelido() | MENU |
| T05 | MENU | apelidoInformado | `[válido]` | criarJogador(), salvar() | TUTORIAL |
| T06 | MENU | perfilEscolhido | `[tutorialVisto]` | definirPerfilAtivo() | SELECAO_PERFIL |
| T07 | MENU | perfilEscolhido | `[não tutorialVisto]` | definirPerfilAtivo() | TUTORIAL |
| T08 | MENU | verRanking | — | preencherTelaRanking() | RANKING |
| T09 | TUTORIAL | concluido | — | marcarTutorialVisto() | SELECAO_PERFIL |
| T10 | TUTORIAL | pular | — | marcarTutorialVisto() | SELECAO_PERFIL |
| T11 | SELECAO_PERFIL | faseEscolhida | — | comecarFase() (3 vidas, 90 s) | JOGANDO |
| T12 | SELECAO_PERFIL | verMeuDesempenho | — | preencherDesempenho() | DESEMPENHO |
| T13 | SELECAO_PERFIL | verRanking | — | preencherTelaRanking() | RANKING |
| T14 | SELECAO_PERFIL | verTutorial | — | — | TUTORIAL |
| T15 | SELECAO_PERFIL | trocarJogador | — | jogador = nenhum | MENU |
| T16 | SELECAO_PERFIL | apagarMeusDados | `[confirmado]` | apagarJogador() (RN-23) | MENU |
| T17 | JOGANDO | pausar (botão, Esc, P ou aba escondida) | — | congelar o tempo | PAUSADO |
| T18 | PAUSADO | continuar | — | — | JOGANDO |
| T19 | PAUSADO | sair | — | abandonar() (TD-03) | SELECAO_PERFIL |
| T20 | PAUSADO | trocarJogador | — | abandonar() (TD-03) | MENU |
| T21 | JOGANDO | colidiuComLegitima | — | somarPontos() | JOGANDO *(autotransição)* |
| T22 | JOGANDO | colidiuComGolpe | — | perderVida(), registrarErro(), tocarSomSuave() | FEEDBACK |
| T23 | FEEDBACK | cartaoFechado | `[vidas > 0]` | — | JOGANDO |
| T24 | FEEDBACK | cartaoFechado | `[vidas == 0]` | resultado = DERROTA, salvarPartida() | FIM_DE_PARTIDA |
| T25 | JOGANDO | tempoEsgotado | `[vidas > 0 e sem golpe neste passo]` | resultado = VITORIA, salvarPartida() | FIM_DE_PARTIDA |
| T26 | FIM_DE_PARTIDA | jogarDeNovo | — | comecarFase(mesma fase) | JOGANDO |
| T27 | FIM_DE_PARTIDA | escolherOutraFase | — | — | SELECAO_PERFIL |
| T28 | RANKING | voltar | — | — | o estado de onde veio (MENU ou SELECAO_PERFIL) |
| T29 | DESEMPENHO | voltar | — | — | SELECAO_PERFIL |

> 🎯 **A guarda de T25 tem uma segunda condição, `[sem golpe neste passo]`.** Sem ela, um
> golpe tocado no mesmo instante em que o tempo acaba disparava T22 e T25 juntas: o jogo
> abria o cartão já com a partida encerrada e ficava parado em 0:00. Com a guarda, T22
> acontece primeiro e T25 dispara no passo seguinte, quando o cartão fecha (RN-13, TD-01).

---

## 3. AÇÕES DE ENTRADA E SAÍDA

| Estado | `entry` (ao entrar) | `exit` (ao sair) |
|---|---|---|
| *(todos)* | soltar os comandos segurados (`entrada.limpar()`); mostrar ou esconder a caixa de pausa | — |
| MENU | listar perfis salvos; limpar a mensagem de erro | — |
| SELECAO_PERFIL | mostrar o apelido ativo e as fases | — |
| TUTORIAL | reiniciar no passo 1; centralizar o avatar de treino | — |
| **JOGANDO** | (vindo de fora da partida) mostrar a tela e medir o canvas; zerar o relógio do loop | — |
| PAUSADO | focar o botão **Continuar**; o tempo para porque o loop só atualiza em JOGANDO | — |
| **FEEDBACK** | exibir cartão em ≤300ms *(RNF-18)* | — |
| **FIM_DE_PARTIDA** | mostrar pontuação, diagnóstico e ranking | — |
| RANKING | carregar o top 5 de cada fase | — |
| DESEMPENHO | calcular percentuais por sinal | — |

> 🎯 **A persistência acontece num único ponto: `ControlePartida.terminar()`**, chamado pelas
> duas rotas que levam ao fim (T24 derrota e T25 vitória), antes de entrar em FIM_DE_PARTIDA.
> O abandono (T19 e T20) grava pelo `ControlePartida.abandonar()`: entra no histórico e no
> desempenho, nunca no ranking (TD-03).
>
> 📚 Este é o valor prático de concentrar a gravação: ela acontece exatamente uma vez, não
> importa por onde se chegou.

---

## 4. VERIFICAÇÃO FORMAL DA MÁQUINA

> 📚 Máquina de estados se **verifica**, não se admira. Quatro conferências obrigatórias:

### 4.1. Todo estado é alcançável?

| Estado | Alcançável por | ✅ |
|---|---|---|
| MENU | T01, T15, T16, T20, T28 | ✅ |
| SELECAO_PERFIL | T02, T06, T09, T10, T19, T27, T28, T29 | ✅ |
| TUTORIAL | T03, T05, T07, T14 | ✅ |
| JOGANDO | T11, T18, T23, T26 | ✅ |
| PAUSADO | T17 | ✅ |
| FEEDBACK | T22 | ✅ |
| FIM_DE_PARTIDA | T24, T25 | ✅ |
| RANKING | T08, T13 | ✅ |
| DESEMPENHO | T12 | ✅ |

**Resultado: 9/9 alcançáveis. Nenhum estado morto.** ✅

### 4.2. Todo estado tem saída? (ausência de *deadlock*)

**Resultado: 9/9 têm ao menos uma transição de saída.** ✅ O jogo termina quando a pessoa
fecha a aba, em qualquer estado; não há estado final explícito.

### 4.3. As guardas são mutuamente exclusivas e exaustivas?

| Par de transições | Guardas | Exclusivas? | Exaustivas? |
|---|---|---|---|
| T01 / T02 / T03 | sem perfil / perfil + visto / perfil + não visto | ✅ | ✅ |
| T04 / T05 | `[inválido]` / `[válido]` | ✅ | ✅ |
| T06 / T07 | `[tutorialVisto]` / `[não tutorialVisto]` | ✅ | ✅ |
| T23 / T24 | `[vidas > 0]` / `[vidas == 0]` | ✅ | ✅ |
| T22 / T25 | golpe neste passo / sem golpe neste passo | ✅ | ✅ (com tempo esgotado e golpe, T22 vem antes e T25 no passo seguinte) |

> ⚠️ **Se as guardas não fossem exclusivas**, duas transições poderiam disparar ao mesmo tempo →
> comportamento indeterminado. Foi exatamente o que aconteceu com T22 e T25 antes da guarda
> `[sem golpe neste passo]`.

### 4.4. Transições impossíveis foram deliberadamente excluídas?

| Transição inexistente | Por que foi excluída |
|---|---|
| JOGANDO → MENU ou SELECAO_PERFIL (direto) | Sair no meio exige passar por PAUSADO — evita perda acidental de progresso |
| FEEDBACK → PAUSADO | O cartão educativo **não pode** ser interrompido — é o núcleo do aprendizado (US-14). Qualquer tecla em FEEDBACK só tenta fechar o cartão |
| TUTORIAL → JOGANDO (direto) | Sempre passa por SELECAO_PERFIL (escolha de fase) — o jogador precisa escolher |
| MENU → DESEMPENHO | O desempenho é de um jogador; sem perfil escolhido, não há de quem mostrar |

> 🔥 **A segunda linha é uma decisão de PRODUTO expressa em notação técnica.**
> Não permitir pausar durante o cartão educativo não é limitação — é **garantir que o momento de
> aprendizado não seja pulado**.
>
> 📚 **Lição:** as transições que você **não** desenha dizem tanto quanto as que você desenha.
> Documente as ausências deliberadas — senão alguém vai "corrigir" o que era intencional.

---

## 5. ESTADOS × REQUISITOS

| Estado | Requisitos | Casos de Uso |
|---|---|---|
| MENU (tela de perfil) | RF-01 a RF-05, RF-45 | UC-01, UC-02 |
| TUTORIAL | RF-06 a RF-10 | UC-03, UC-04 |
| SELECAO_PERFIL (escolha de fase) | RF-04, RF-10, RF-31, RF-32, RF-46 | UC-05, UC-12 |
| **JOGANDO** | RF-11 a RF-24, RF-33 a RF-36 | UC-05 |
| PAUSADO | RF-04, RF-37 | UC-07 |
| **FEEDBACK** | RF-25 a RF-28 | **UC-06** |
| FIM_DE_PARTIDA | RF-35, RF-38 a RF-42, RF-53 | UC-09 |
| RANKING | RF-40, RF-41 | UC-10 |
| DESEMPENHO | RF-42, RF-43 | UC-11 |

✅ **9 estados · 29 transições · 100% rastreados · 0 estados mortos · 0 deadlocks**

---
*Máquina de Estados · v1.1 · Pacote EAP 1.3.1.5*
