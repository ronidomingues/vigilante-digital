# DIAGRAMA DE MÁQUINA DE ESTADOS

| Campo | Valor |
|---|---|
| **Produto** | Vigilante Digital |
| **Versão** | 1.0 |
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

```mermaid
stateDiagram-v2
    [*] --> CARREGANDO

    CARREGANDO --> SELECAO_PERFIL : recursosCarregados / lerPerfisSalvos()
    note right of CARREGANDO
        entry: carregar sprites, sons e
               banco de conteúdo
        exit: liberar tela de carregamento
    end note

    SELECAO_PERFIL --> CRIACAO_PERFIL : novoJogador
    CRIACAO_PERFIL --> CRIACAO_PERFIL : apelidoInvalido / exibirMotivo()
    CRIACAO_PERFIL --> SELECAO_PERFIL : cancelar
    CRIACAO_PERFIL --> MENU : apelidoValido / criarPerfil(), salvar()
    SELECAO_PERFIL --> MENU : perfilEscolhido / definirPerfilAtivo()

    MENU --> TUTORIAL : jogar [tutorialVisto == false]
    MENU --> SELECAO_FASE : jogar [tutorialVisto == true]
    MENU --> TUTORIAL : verTutorial
    MENU --> RANKING : verRanking
    MENU --> DESEMPENHO : verMeuDesempenho
    MENU --> PRIVACIDADE : verPrivacidade
    MENU --> SELECAO_PERFIL : trocarJogador

    TUTORIAL --> SELECAO_FASE : concluido / marcarTutorialVisto()
    TUTORIAL --> SELECAO_FASE : pular / marcarTutorialVisto()

    SELECAO_FASE --> JOGANDO : faseEscolhida / iniciarPartida(3 vidas, 90s)
    SELECAO_FASE --> MENU : voltar

    JOGANDO --> PAUSADO : pausar
    PAUSADO --> JOGANDO : retomar
    PAUSADO --> MENU : sair / abandonarPartida()

    JOGANDO --> FEEDBACK : colidiuComGolpe / decrementarVida(), registrarErro()
    FEEDBACK --> JOGANDO : cartaoFechado [vidas > 0]
    FEEDBACK --> FIM_DE_PARTIDA : cartaoFechado [vidas == 0] / resultado = DERROTA

    JOGANDO --> JOGANDO : colidiuComLegitima / somarPontos(), registrarAcerto()
    JOGANDO --> FIM_DE_PARTIDA : tempoEsgotado [vidas > 0] / resultado = VITORIA

    FIM_DE_PARTIDA --> SELECAO_FASE : jogarDeNovo
    FIM_DE_PARTIDA --> MENU : voltarAoMenu
    note left of FIM_DE_PARTIDA
        entry: salvarPartida(), aplicarRetencao(50),
               atualizarDesempenho(), recalcularRanking()
    end note

    RANKING --> MENU : voltar
    DESEMPENHO --> MENU : voltar
    PRIVACIDADE --> MENU : voltar
    PRIVACIDADE --> SELECAO_PERFIL : apagarDados [confirmado] / limparTudo()

    MENU --> [*] : fecharJogo
```

---

## 2. TABELA DE TRANSIÇÕES (a especificação formal)

> 📚 **A tabela é mais rigorosa que o desenho.** O desenho comunica; a tabela **especifica**.
> É a tabela que o desenvolvedor implementa e que o testador usa para gerar casos de teste.

| # | Estado origem | Evento (gatilho) | Guarda | Ação | Estado destino |
|---|---|---|---|---|---|
| T01 | *(inicial)* | — | — | — | CARREGANDO |
| T02 | CARREGANDO | recursosCarregados | — | lerPerfisSalvos() | SELECAO_PERFIL |
| T03 | SELECAO_PERFIL | perfilEscolhido | — | definirPerfilAtivo() | MENU |
| T04 | SELECAO_PERFIL | novoJogador | — | — | CRIACAO_PERFIL |
| T05 | CRIACAO_PERFIL | apelidoInformado | `[inválido]` | exibirMotivo() | CRIACAO_PERFIL |
| T06 | CRIACAO_PERFIL | apelidoInformado | `[válido]` | criarPerfil(), salvar() | MENU |
| T07 | CRIACAO_PERFIL | cancelar | `[existe ≥1 perfil]` | — | SELECAO_PERFIL |
| T08 | MENU | jogar | `[tutorialVisto == false]` | — | TUTORIAL |
| T09 | MENU | jogar | `[tutorialVisto == true]` | — | SELECAO_FASE |
| T10 | MENU | verTutorial | — | — | TUTORIAL |
| T11 | MENU | verRanking | — | carregarRanking() | RANKING |
| T12 | MENU | verMeuDesempenho | — | carregarDesempenho() | DESEMPENHO |
| T13 | MENU | verPrivacidade | — | — | PRIVACIDADE |
| T14 | MENU | trocarJogador | — | — | SELECAO_PERFIL |
| T15 | TUTORIAL | concluido | — | marcarTutorialVisto() | SELECAO_FASE |
| T16 | TUTORIAL | pular | — | marcarTutorialVisto() | SELECAO_FASE |
| T17 | SELECAO_FASE | faseEscolhida | — | iniciarPartida() | JOGANDO |
| T18 | SELECAO_FASE | voltar | — | — | MENU |
| T19 | JOGANDO | pausar | — | congelarCronometro() | PAUSADO |
| T20 | PAUSADO | retomar | — | retomarCronometro() | JOGANDO |
| T21 | PAUSADO | sair | — | abandonarPartida() | MENU |
| T22 | JOGANDO | colidiuComLegitima | — | somarPontos(), registrarAcerto() | JOGANDO *(autotransição)* |
| T23 | JOGANDO | colidiuComGolpe | — | decrementarVida(), registrarErro(), tocarSomSuave() | FEEDBACK |
| T24 | FEEDBACK | cartaoFechado | `[vidas > 0]` | — | JOGANDO |
| T25 | FEEDBACK | cartaoFechado | `[vidas == 0]` | resultado = DERROTA | FIM_DE_PARTIDA |
| T26 | JOGANDO | tempoEsgotado | `[vidas > 0]` | resultado = VITORIA | FIM_DE_PARTIDA |
| T27 | FIM_DE_PARTIDA | jogarDeNovo | — | — | SELECAO_FASE |
| T28 | FIM_DE_PARTIDA | voltarAoMenu | — | — | MENU |
| T29 | RANKING / DESEMPENHO / PRIVACIDADE | voltar | — | — | MENU |
| T30 | PRIVACIDADE | apagarDados | `[confirmado]` | limparTudo() | SELECAO_PERFIL |
| T31 | MENU | fecharJogo | — | — | *(final)* |

---

## 3. AÇÕES DE ENTRADA E SAÍDA

| Estado | `entry` (ao entrar) | `exit` (ao sair) |
|---|---|---|
| CARREGANDO | exibir barra de progresso; carregar assets | ocultar tela de carregamento |
| SELECAO_PERFIL | listar perfis salvos | — |
| TUTORIAL | reiniciar passos do tutorial | marcar `tutorialVisto = true` |
| **JOGANDO** | retomar o loop de atualização | pausar o loop de atualização |
| PAUSADO | congelar cronômetro; exibir menu de pausa | ocultar menu; retomar cronômetro |
| **FEEDBACK** | exibir cartão em ≤300ms *(RNF-18)* | ocultar cartão |
| **FIM_DE_PARTIDA** | **salvarPartida(), aplicarRetencao(50), atualizarDesempenho(), recalcularRanking()** | — |
| RANKING | carregar top 5 | — |
| DESEMPENHO | calcular percentuais por sinal | — |

> 🎯 **A `entry` do estado `FIM_DE_PARTIDA` é a decisão de projeto mais importante deste
> diagrama.** Toda a persistência acontece **ali**, num único ponto.
>
> **Por que isso importa:** existem **três** caminhos que levam ao fim de partida (T25 derrota,
> T26 vitória, e futuramente abandono). Se a persistência estivesse espalhada nas transições,
> ela precisaria ser duplicada em cada uma — e alguém esqueceria uma. **Colocando na `entry`,
> ela acontece exatamente uma vez, não importa por onde se chegou.**
>
> 📚 Este é o valor prático de `entry`/`exit`: eles capturam *"o que sempre acontece ao entrar
> neste estado"*, independentemente da rota.

---

## 4. VERIFICAÇÃO FORMAL DA MÁQUINA

> 📚 Máquina de estados se **verifica**, não se admira. Quatro conferências obrigatórias:

### 4.1. Todo estado é alcançável?

| Estado | Alcançável por | ✅ |
|---|---|---|
| CARREGANDO | inicial | ✅ |
| SELECAO_PERFIL | T02, T14, T30 | ✅ |
| CRIACAO_PERFIL | T04 | ✅ |
| MENU | T03, T06, T21, T28, T29 | ✅ |
| TUTORIAL | T08, T10 | ✅ |
| SELECAO_FASE | T09, T15, T16, T27 | ✅ |
| JOGANDO | T17, T20, T24 | ✅ |
| PAUSADO | T19 | ✅ |
| FEEDBACK | T23 | ✅ |
| FIM_DE_PARTIDA | T25, T26 | ✅ |
| RANKING / DESEMPENHO / PRIVACIDADE | T11, T12, T13 | ✅ |

**Resultado: 13/13 alcançáveis. Nenhum estado morto.** ✅

### 4.2. Todo estado tem saída? (ausência de *deadlock*)

**Resultado: 13/13 têm ao menos uma transição de saída.** ✅
*(MENU tem saída para o estado final — o jogo pode ser encerrado.)*

### 4.3. As guardas são mutuamente exclusivas e exaustivas?

| Par de transições | Guardas | Exclusivas? | Exaustivas? |
|---|---|---|---|
| T08 / T09 | `[tutorialVisto == false]` / `[== true]` | ✅ | ✅ |
| T05 / T06 | `[inválido]` / `[válido]` | ✅ | ✅ |
| T24 / T25 | `[vidas > 0]` / `[vidas == 0]` | ✅ | ✅ |

> ⚠️ **Se as guardas não fossem exclusivas**, duas transições poderiam disparar ao mesmo tempo →
> comportamento indeterminado. **Se não fossem exaustivas**, existiria um caso sem transição →
> o jogo travaria. Esta conferência de 3 linhas previne duas classes inteiras de bug.

### 4.4. Transições impossíveis foram deliberadamente excluídas?

| Transição inexistente | Por que foi excluída |
|---|---|
| JOGANDO → MENU (direto) | Sair no meio exige passar por PAUSADO — evita perda acidental de progresso |
| FEEDBACK → PAUSADO | O cartão educativo **não pode** ser interrompido — é o núcleo do aprendizado (US-14) |
| TUTORIAL → JOGANDO (direto) | Sempre passa por SELECAO_FASE — o jogador precisa escolher |
| CARREGANDO → qualquer outro | Nada acontece antes dos recursos carregarem |

> 🔥 **A segunda linha é uma decisão de PRODUTO expressa em notação técnica.**
> Não permitir pausar durante o cartão educativo não é limitação — é **garantir que o momento de
> aprendizado não seja pulado**. A máquina de estados **impõe a intenção pedagógica** ao nível da
> arquitetura, onde ela não pode ser acidentalmente violada por um desenvolvedor distraído.
>
> 📚 **Lição:** as transições que você **não** desenha dizem tanto quanto as que você desenha.
> Documente as ausências deliberadas — senão alguém vai "corrigir" o que era intencional.

---

## 5. ESTADOS × REQUISITOS

| Estado | Requisitos | Casos de Uso |
|---|---|---|
| CARREGANDO | RNF-14 | — |
| SELECAO_PERFIL / CRIACAO_PERFIL | RF-01 a RF-05 | UC-01, UC-02 |
| MENU | RF-04, RF-10 | — |
| TUTORIAL | RF-06 a RF-10 | UC-03, UC-04 |
| SELECAO_FASE | RF-31, RF-32 | UC-05 |
| **JOGANDO** | RF-11 a RF-24, RF-33 a RF-36 | UC-05 |
| PAUSADO | RF-37 | UC-07 |
| **FEEDBACK** | RF-25 a RF-28 | **UC-06** |
| FIM_DE_PARTIDA | RF-35, RF-38 a RF-42, RF-53 | UC-09 |
| RANKING | RF-40, RF-41 | UC-10 |
| DESEMPENHO | RF-42, RF-43 | UC-11 |
| PRIVACIDADE | RF-45, RF-46 | UC-12 |

✅ **13 estados · 31 transições · 100% rastreados · 0 estados mortos · 0 deadlocks**

---
*Máquina de Estados · v1.0 · Pacote EAP 1.3.1.5*
