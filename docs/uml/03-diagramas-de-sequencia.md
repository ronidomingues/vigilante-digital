# DIAGRAMAS DE SEQUÊNCIA

| Campo | Valor |
|---|---|
| **Produto** | Vigilante Digital |
| **Versão** | 1.0 |
| **Data** | 08/09/2026 |
| **Autor** | 🎩 `[AS]` |
| **Pacote EAP** | 1.3.1.3 |
| **Notação** | UML 2.5 |

---

## 📚 AULA — Diagrama de Sequência: o diagrama do TEMPO

### O que ele mostra que os outros não mostram

| Diagrama | Mostra |
|---|---|
| Casos de Uso | **O quê** o sistema faz |
| Classes | **Como** o sistema é organizado (estrutura estática) |
| **Sequência** | **EM QUE ORDEM** as coisas acontecem (comportamento dinâmico) |

> 🔥 **O diagrama de classes é uma fotografia. O de sequência é um filme.**
> Você pode ter um diagrama de classes perfeito e ainda assim um sistema que não funciona,
> porque as mensagens trocadas na ordem errada produzem estado inválido.

### Elementos

| Elemento | Notação | Significado |
|---|---|---|
| **Lifeline** (linha de vida) | linha vertical tracejada | Existência do objeto no tempo |
| **Barra de ativação** | retângulo estreito na lifeline | O objeto está executando |
| **Mensagem síncrona** | seta cheia `──▶` | Chamada que **espera** resposta |
| **Mensagem assíncrona** | seta aberta `──>` | Não espera |
| **Retorno** | seta tracejada `◀╌╌` | Resposta |
| **Autochamada** | seta que volta ao próprio objeto | Método chamando outro do mesmo objeto |
| `alt` | fragmento | Alternativa (if/else) |
| `loop` | fragmento | Repetição |
| `opt` | fragmento | Opcional (if sem else) |

> ⚠️ **Erro comum:** desenhar sequência para **tudo**. Não faça isso.
> Diagrama de sequência é **caro de manter** e fica desatualizado rápido.
> **Faça apenas para os 3 a 5 cenários mais críticos ou mais complexos** — aqueles em que a
> ordem realmente importa ou em que a implementação tem risco de errar.

**Cenários escolhidos aqui e por quê:**

| # | Cenário | Por que merece um diagrama |
|---|---|---|
| DS-01 | Loop principal do jogo | É o coração técnico; erro aqui quebra tudo |
| DS-02 | Colisão com golpe + feedback educativo | É o **propósito do produto** (UC-06) |
| DS-03 | Fim de partida e persistência | Envolve sistema externo (`localStorage`) e tem exceções |
| DS-04 | Entrada abstraída (teclado × toque) | Demonstra o padrão Strategy resolvendo o conflito da E01 |

---

## DS-01 — Loop principal do jogo

**Cenário:** um quadro (*frame*) de animação. Repete ~60 vezes por segundo.
**Atende:** RF-15, RNF-15, RNF-16 · Objetivo Específico 6 da ementa

```mermaid
sequenceDiagram
    autonumber
    participant NAV as Navegador
    participant JOGO as Jogo
    participant IN as InputManager
    participant PART as Partida
    participant AV as Avatar
    participant COL as DetectorColisao
    participant CEN as Cenario

    NAV->>JOGO: requestAnimationFrame(tempoAtual)
    activate JOGO
    JOGO->>JOGO: delta = tempoAtual - ultimoTempo
    Note over JOGO: delta-time garante que o movimento<br/>independa da taxa de quadros (RF-15)

    JOGO->>IN: obterDirecao()
    activate IN
    IN-->>JOGO: Vetor2D(x, y) normalizado
    deactivate IN

    JOGO->>PART: atualizar(delta, direcao)
    activate PART

    PART->>AV: mover(direcao, delta)
    activate AV
    AV->>AV: posicao += direcao * velocidade * delta
    AV->>CEN: obterLimites()
    CEN-->>AV: Retangulo
    AV->>AV: limitarAoCenario()
    deactivate AV

    PART->>PART: atualizarTempoRestante(delta)

    opt intervalo de geração atingido
        PART->>PART: gerarNovaMensagem()
    end

    PART->>PART: verificarColisoes()
    loop para cada mensagem ativa
        PART->>COL: aabb(retanguloAvatar, retanguloMensagem)
        activate COL
        COL-->>PART: boolean
        deactivate COL
        alt houve colisão
            PART->>PART: tratarColisao(mensagem)
            Note over PART: ver DS-02
        end
    end
    deactivate PART

    JOGO->>JOGO: desenhar()
    activate JOGO
    JOGO->>CEN: desenhar(ctx)
    JOGO->>PART: desenharElementos(ctx)
    JOGO->>JOGO: desenharHUD(pontos, vidas, tempo)
    deactivate JOGO

    JOGO->>NAV: requestAnimationFrame(loop)
    deactivate JOGO
```

### Análise do DS-01

| Observação | Consequência de projeto |
|---|---|
| `delta` é calculado **antes** de tudo | Sem isso, o jogo roda mais rápido em monitor de 144Hz que em um de 60Hz — bug clássico |
| `atualizar()` e `desenhar()` são **separados** | Padrão *Game Loop*. Permite pular quadros de desenho sem perder lógica |
| O `Jogo` **pergunta** ao `InputManager`, não recebe evento | O jogo lê o **estado** da entrada, não reage a eventos. Isso torna o comportamento determinístico por quadro |
| Colisão é verificada **depois** do movimento | Ordem obrigatória — verificar antes usaria posição desatualizada |

> 🎯 **Repare no passo 4:** o `Jogo` chama `IN.obterDirecao()` e recebe um vetor.
> **Ele nunca pergunta "a seta para cima está pressionada?"** — essa pergunta é do
> `InputManager`. É o padrão Strategy funcionando: o jogo não sabe se a direção veio de teclado
> ou de toque, e **não precisa saber**.

---

## DS-02 — Colisão com golpe e feedback educativo ⭐

**Cenário:** o jogador encosta numa mensagem fraudulenta.
**Atende:** UC-06, RF-22, RF-25 a RF-28 · História **US-14**
**Importância:** ⭐⭐ **É o propósito do produto**

```mermaid
sequenceDiagram
    autonumber
    participant PART as Partida
    participant MSG as Mensagem
    participant SIN as SinalDeAlerta
    participant CART as CartaoEducativo
    participant AUD as GerenciadorAudio
    participant DES as DesempenhoPorSinal
    participant JOG as Jogo

    PART->>MSG: ehGolpe()
    activate MSG
    MSG-->>PART: true
    deactivate MSG

    PART->>PART: vidas = vidas - 1
    Note over PART: RN-10 — subtrai exatamente 1 vida

    PART->>MSG: obterSinal()
    activate MSG
    MSG->>SIN: (referência)
    MSG-->>PART: SinalDeAlerta
    deactivate MSG

    PART->>DES: incrementarErro(idJogador, codigoSinal)
    Note over DES: alimenta a tela de diagnóstico (RF-42)

    PART->>AUD: tocar("erro_suave")
    Note over AUD: RN-17 — som NÃO agressivo (DEC-13)

    PART->>JOG: trocarEstado(FEEDBACK)
    activate JOG
    Note over JOG: pausa o loop de atualização,<br/>mas mantém o de desenho
    deactivate JOG

    PART->>CART: exibir(sinal)
    activate CART
    CART->>SIN: obterExplicacao()
    activate SIN
    SIN-->>CART: "Mensagens que dizem que algo vai<br/>acontecer AGORA querem que você<br/>não pense. Desconfie da pressa."
    deactivate SIN
    CART->>CART: renderizar(fonte >= 24px, contraste >= 4.5:1)
    Note over CART: RNF-04, RNF-01<br/>Exibido em <= 300ms (RNF-18)
    deactivate CART

    PART->>PART: remover(mensagem)

    Note over CART: aguarda tecla ou toque (RF-27)

    CART->>JOG: fechar()
    activate JOG
    alt vidas > 0
        JOG->>JOG: trocarEstado(JOGANDO)
        Note over JOG: retoma a partida
    else vidas == 0
        JOG->>JOG: trocarEstado(FIM_DE_PARTIDA)
        Note over JOG: RN-14 — derrota. Ver DS-03
    end
    deactivate JOG
```

### 🎯 Análise do DS-02 — as 5 decisões escondidas neste diagrama

| # | Decisão visível na sequência | Por quê |
|---|---|---|
| 1 | O **erro é registrado (passo 5) ANTES** do cartão ser exibido | Se o jogador fechar o navegador durante o cartão, o dado de aprendizado já foi contabilizado |
| 2 | O som tocado é `"erro_suave"`, não `"erro"` | **RN-17** — nome do arquivo carrega a decisão de design (DEC-13). O código documenta a intenção |
| 3 | O estado muda para `FEEDBACK`, não para `PAUSADO` | São estados diferentes: `PAUSADO` é escolha do jogador; `FEEDBACK` é imposto pelo sistema. Confundir os dois quebraria o menu de pausa |
| 4 | A explicação vem do `SinalDeAlerta`, não da `Mensagem` | **Reuso:** 10 golpes diferentes de urgência compartilham **uma única** explicação. Se a redação melhorar, melhora em todos de uma vez |
| 5 | A mensagem só é removida **depois** de obter o sinal | Ordem obrigatória: remover antes perderia a referência ao sinal |

> 🔥 **O ponto 4 é a razão pela qual `SinalDeAlerta` é uma classe e não um texto dentro da
> `Mensagem`.** Se a explicação estivesse na mensagem, corrigir a redação de "urgência artificial"
> exigiria editar 10 registros — e um deles ficaria diferente. **Normalização não é só coisa de
> banco de dados; ela vale para o modelo de objetos também.**

---

## DS-03 — Fim de partida e persistência

**Cenário:** o tempo acaba ou as vidas zeram; o resultado é registrado.
**Atende:** UC-09, RF-38, RF-39, RF-40, RF-44 · Histórias US-17, US-19

```mermaid
sequenceDiagram
    autonumber
    participant PART as Partida
    participant JOG as Jogo
    participant REP as Repositorio
    participant LS as localStorage
    participant TELA as TelaFimDePartida

    PART->>PART: terminou()
    activate PART
    alt tempoRestante <= 0 e vidas > 0
        PART->>PART: resultado = VITORIA
        Note over PART: RN-13
    else vidas == 0
        PART->>PART: resultado = DERROTA
        Note over PART: RN-14
    end
    PART-->>JOG: resultado
    deactivate PART

    JOG->>REP: salvarPartida(partida)
    activate REP

    REP->>REP: estaDisponivel()

    alt localStorage disponível
        REP->>REP: montarRegistro(id, idJogador, idFase,<br/>dataHora, pontos, acertos, erros,<br/>duracao, resultado)
        REP->>LS: getItem("vd_partidas")
        activate LS
        LS-->>REP: JSON string
        deactivate LS
        REP->>REP: JSON.parse() com try/catch

        alt JSON inválido
            REP->>REP: reiniciarEstrutura()
            Note over REP: RNF-39 — recuperação de dados corrompidos
        end

        REP->>REP: historico.push(registro)
        REP->>REP: aplicarRetencao(50)
        Note over REP: RN-20 — mantém as 50 mais recentes

        REP->>REP: atualizarDesempenhoPorSinal()
        REP->>REP: recalcularRanking(top 5)
        Note over REP: RN-21

        REP->>LS: setItem("vd_partidas", JSON)
        activate LS
        alt QuotaExceededError
            LS-->>REP: erro
            REP->>REP: aplicarRetencao(40)
            REP->>LS: setItem (nova tentativa)
            Note over REP: FE-09.1
        else sucesso
            LS-->>REP: ok
        end
        deactivate LS

    else localStorage indisponível
        REP->>REP: manterEmMemoria()
        REP-->>JOG: aviso("Seus resultados não serão guardados")
        Note over REP: RF-44 / RNF-36 — o jogo NÃO quebra
    end

    REP-->>JOG: ok
    deactivate REP

    JOG->>TELA: exibir(pontos, resultado, ranking)
    activate TELA
    TELA->>TELA: renderizar botões "Jogar de novo" e "Menu"
    deactivate TELA
```

### Análise do DS-03

> 📚 **Repare quantos caminhos de exceção este diagrama tem: 4.**
> (JSON inválido, cota excedida, `localStorage` indisponível, e o caminho feliz.)
>
> **Diagramas de sequência que só mostram o caminho feliz são inúteis** — o caminho feliz
> qualquer um implementa. O valor do diagrama está exatamente em obrigar o analista a perguntar
> *"e se falhar aqui?"* **antes** de o desenvolvedor descobrir na hora do teste.
>
> 🎯 **Cada `alt` deste diagrama nasceu de um risco registrado:**
> - JSON inválido → RNF-39
> - Cota excedida → FE-09.1
> - Indisponível → **R-17** do registro de riscos
>
> **O registro de riscos virou diagrama de sequência.** É assim que documentos de gestão e de
> análise se conectam de verdade — e não apenas convivem na mesma pasta.

---

## DS-04 — Entrada abstraída (padrão Strategy)

**Cenário:** o jogador move o avatar — no desktop com teclado, no celular com toque.
**Atende:** RF-11, RF-12, RF-13, RNF-33 · Resolve o conflito da Ata E01 §2.2

```mermaid
sequenceDiagram
    autonumber
    actor USR as Jogador
    participant TEC as TecladoInput
    participant TOQ as ToqueInput
    participant IN as InputManager
    participant JOGO as Jogo
    participant AV as Avatar

    Note over IN: Inicialização
    IN->>TEC: registrarFonte()
    IN->>TOQ: registrarFonte()
    Note over TOQ: só se detectar dispositivo<br/>de toque ou largura <= 768px

    rect rgb(240, 248, 255)
        Note over USR,TEC: CAMINHO A — Desktop
        USR->>TEC: pressiona seta para a direita
        TEC->>TEC: mapear("ArrowRight") -> Comando.DIREITA
        TEC->>IN: definirComando(DIREITA, true)
    end

    rect rgb(255, 248, 240)
        Note over USR,TOQ: CAMINHO B — Celular
        USR->>TOQ: toca no D-pad, lado direito
        TOQ->>TOQ: mapear(alvo) -> Comando.DIREITA
        TOQ->>IN: definirComando(DIREITA, true)
    end

    Note over IN: A partir daqui os dois caminhos<br/>são IDÊNTICOS

    JOGO->>IN: obterDirecao()
    activate IN
    IN->>IN: montar Vetor2D a partir dos comandos ativos
    IN->>IN: normalizar()
    Note over IN: RF-16 — diagonal não é mais rápida
    IN-->>JOGO: Vetor2D(1, 0)
    deactivate IN

    JOGO->>AV: mover(Vetor2D, delta)
    Note over AV: O Avatar NUNCA soube se veio<br/>de teclado ou de toque (RNF-33)
```

### 🎯 Por que este diagrama é a prova visual do bom design

```
   SEM abstração de entrada:                COM abstração (Strategy):

   Avatar                                    Avatar
     ├── if (tecla == "ArrowRight")            └── mover(direcao)
     ├── else if (tecla == "d")                          ▲
     ├── else if (toque.x > centro)                      │
     └── ...                                    InputManager
                                                    ▲       ▲
   ❌ Avatar conhece teclado E toque              Teclado  Toque
   ❌ Adicionar gamepad = mexer no Avatar
   ❌ Testar exige simular eventos reais       ✅ Avatar não conhece nenhum
                                               ✅ Gamepad = classe nova, zero mudança
                                               ✅ Testar = chamar mover() direto
```

> 📚 **Isto é o Princípio Aberto-Fechado (o "O" de SOLID):** o sistema fica **aberto para
> extensão** (nova fonte de entrada) e **fechado para modificação** (o `Avatar` não muda).
>
> 🔥 **E o mais importante:** este design **não nasceu de vontade de usar padrões**.
> Ele nasceu de um **conflito de requisitos** registrado na Ata E01 §2.2 (o Objetivo Específico 7
> exige teclado; a decisão DEC-05 exige mobile). O padrão foi a **resposta a um problema real**.
>
> **Padrão aplicado sem problema é complexidade. Padrão aplicado a um problema é solução.**

---

## 5. RASTREABILIDADE

| Diagrama | Casos de Uso | Requisitos | Classes | Pacotes EAP |
|---|---|---|---|---|
| DS-01 | UC-05 | RF-15, RNF-15, RNF-16 | Jogo, InputManager, Partida, Avatar, DetectorColisao, Cenario | 1.4.1.2, 1.4.2.1 |
| **DS-02** | **UC-06**, UC-05 | RF-22, 25, 26, 27, 28 · RNF-01, 04, 18 | Partida, Mensagem, SinalDeAlerta, CartaoEducativo, GerenciadorAudio, DesempenhoPorSinal | 1.4.2.4, 1.4.3.2 |
| DS-03 | UC-09 | RF-38, 39, 40, 44 · RNF-36, 39 | Partida, Repositorio | 1.4.4.1, 1.4.4.2 |
| DS-04 | UC-05 | RF-11, 12, 13, 16 · RNF-33 | InputManager, TecladoInput, ToqueInput, Avatar | 1.4.1.3 |

---
*Diagramas de Sequência · v1.0 · Pacote EAP 1.3.1.3*
