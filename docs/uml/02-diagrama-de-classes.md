# DIAGRAMA DE CLASSES

| Campo | Valor |
|---|---|
| **Produto** | Vigilante Digital |
| **Versão** | 1.0 |
| **Data** | 08/09/2026 |
| **Autor** | 🎩 `[AS]` |
| **Pacote EAP** | 1.3.1.2 |
| **Notação** | UML 2.5 |
| **Atende** | Objetivo Específico 5 da ementa (orientação a objetos) |

---

## 📚 AULA — Como se descobre quais classes existem

### O método clássico: análise textual (Abbott, 1983)

Pegue a descrição do sistema e marque:

| Elemento gramatical | Vira | Exemplo aqui |
|---|---|---|
| **Substantivo** | Candidato a **classe** | jogador, mensagem, fase, partida |
| **Adjetivo / dado** | Candidato a **atributo** | pontos, vidas, tempo |
| **Verbo** | Candidato a **método** | mover, colidir, pontuar |

> ⚠️ **É um método para gerar CANDIDATOS, não para decidir.** Depois vem a filtragem —
> e é ali que está o trabalho de verdade.

### Como filtrar candidatos

| Descarte se… | Exemplo descartado aqui |
|---|---|
| É sinônimo de outro | "avatar" = "jogador" → fica um só |
| É atributo, não classe | "pontuação" → é atributo de Partida |
| Está fora do escopo | "banco", "golpista" → não existem no sistema |
| É evento, não coisa | "colisão" → é o resultado de um método |
| É interface, não conceito | "tela de ranking" → é apresentação |

### Os 4 tipos de relacionamento (do mais fraco ao mais forte)

| Relacionamento | Símbolo | Significado | Se o "todo" morrer, a "parte"… |
|---|---|---|---|
| **Associação** | `───` | "conhece" | continua existindo |
| **Agregação** | `◇───` | "tem um" (todo-parte fraco) | continua existindo |
| **Composição** | `◆───` | "é feito de" (todo-parte forte) | **morre junto** |
| **Herança** | `◁───` | "é um tipo de" | — |

> 🔥 **O teste da composição:** *"se eu destruir o todo, a parte faz sentido sozinha?"*
> - `Partida ◆── Cronometro` → **composição**: cronômetro sem partida não é nada.
> - `Partida ◇── Jogador` → **agregação**: o jogador existe antes e depois da partida.
>
> Errar isso não é detalhe estético: **é o que define quem cria e quem destrói o objeto**,
> e portanto onde ficam os vazamentos de memória e os bugs de ciclo de vida.

### Visibilidade

| Símbolo | Nome | Significado |
|---|---|---|
| `+` | público | Acessível de qualquer lugar |
| `-` | privado | Só dentro da própria classe |
| `#` | protegido | A própria classe e suas filhas |

---

## 1. ANÁLISE TEXTUAL — extração dos candidatos

**Texto-fonte** (Documento de Visão §4):

> *"O **jogador** escolhe seu **apelido**. Um **avatar** se move pela **área de jogo** e coleta
> **mensagens** legítimas, evitando **golpes**. Cada golpe tem um **sinal de alerta**. Ao errar,
> um **cartão** explica o sinal. A **partida** tem **tempo**, **pontos** e **vidas**. O jogo tem
> 3 **fases**. Ao fim, o **resultado** é registrado e o **ranking** é atualizado. O **desempenho**
> por sinal é acumulado."*

| Candidato | Decisão | Justificativa |
|---|---|---|
| jogador | ✅ **Classe** `Jogador` | Tem identidade e persiste |
| apelido | ➡️ Atributo de `Jogador` | É dado, não conceito |
| **avatar** | ✅ **Classe** `Avatar` | ⚠️ Ver análise §1.1 |
| área de jogo | ✅ **Classe** `Cenario` | Tem dimensões e limites |
| mensagem | ✅ **Classe** `Mensagem` | Conceito central |
| golpe | ➡️ **Atributo** `tipo` de `Mensagem` | Ver análise §1.2 |
| sinal de alerta | ✅ **Classe** `SinalDeAlerta` | Tem identidade própria (S1–S5) e é referenciado |
| cartão | ✅ **Classe** `CartaoEducativo` | Comportamento e ciclo de vida próprios |
| partida | ✅ **Classe** `Partida` | Conceito central |
| tempo, pontos, vidas | ➡️ Atributos de `Partida` | São estado da partida |
| fase | ✅ **Classe** `Fase` | Tem configuração própria |
| resultado | ➡️ Atributo de `Partida` | Enumeração |
| ranking | ➡️ Responsabilidade de `Repositorio` | É consulta, não coisa |
| desempenho | ✅ **Classe** `DesempenhoPorSinal` | ⭐ **Associativa** |

### 1.1. 🔍 Decisão de projeto: `Jogador` × `Avatar` — por que são DUAS classes?

Esta é a decisão de modelagem mais importante do diagrama, e a mais fácil de errar.

| | `Jogador` | `Avatar` |
|---|---|---|
| O que representa | A **pessoa** (perfil) | O **boneco na tela** |
| Vive | Entre sessões (persistido) | Durante uma partida |
| Tem | apelido, histórico, desempenho | posição x/y, velocidade, direção, sprite |
| Se eu apagar | Perco o perfil | Nada — é recriado na próxima partida |

> 🎯 **Se eu juntasse tudo em uma classe `Jogador`, ela teria `apelido` e `posicaoX` no mesmo
> objeto.** Isso viola o **Princípio da Responsabilidade Única (SRP)**: uma classe teria dois
> motivos para mudar — regras de perfil e regras de movimento.
>
> **Sintoma prático do erro:** ao salvar o perfil no `localStorage`, você salvaria a posição x/y
> do boneco — dado sem sentido nenhum para persistir. **Quando o modelo está errado, a
> persistência fica esquisita.** Persistência esquisita é quase sempre sintoma de modelo ruim.

### 1.2. 🔍 Decisão de projeto: "golpe" é classe ou atributo?

**Opção A — herança:** `Mensagem` → `MensagemLegitima` e `MensagemGolpe`.
**Opção B — atributo:** `Mensagem` com `tipo: TipoMensagem`.

| Critério | Opção A (herança) | Opção B (atributo) ✅ |
|---|---|---|
| Comportamento difere? | Precisaria diferir para justificar | **Não difere** — ambas se movem, colidem e desenham igual |
| Muda em tempo de execução? | Impossível trocar de classe | Trivial |
| Complexidade | 3 classes | 1 classe + enum |
| Carregamento do banco de conteúdo | Exige fábrica para decidir a classe | Direto |

**Decisão: Opção B.**

> 📚 **Regra prática que vale para a sua carreira inteira:**
> **use herança quando o COMPORTAMENTO difere; use atributo quando só o DADO difere.**
>
> Aqui, uma mensagem legítima e um golpe fazem **exatamente as mesmas coisas** — a única
> diferença é o que acontece **na colisão**, e isso é responsabilidade da `Partida`, não da
> `Mensagem`. Herança desnecessária é a forma mais comum de complexidade acidental em POO.

---

## 2. DIAGRAMA DE CLASSES

```mermaid
classDiagram
    class Jogo {
        -Cenario cenario
        -Partida partidaAtual
        -InputManager entrada
        -Repositorio repositorio
        -EstadoJogo estado
        -number ultimoTempo
        +iniciar() void
        +trocarEstado(EstadoJogo) void
        -loop(number) void
        -atualizar(number) void
        -desenhar() void
    }

    class InputManager {
        -Map~string,boolean~ comandos
        -FonteDeEntrada[] fontes
        +registrarFonte(FonteDeEntrada) void
        +estaPressionado(Comando) boolean
        +obterDirecao() Vetor2D
        +limpar() void
    }

    class FonteDeEntrada {
        <<interface>>
        +conectar(InputManager) void
        +desconectar() void
    }

    class TecladoInput {
        -Map~string,Comando~ mapaTeclas
        +conectar(InputManager) void
        +desconectar() void
        -aoPressionar(KeyboardEvent) void
    }

    class ToqueInput {
        -HTMLElement dpad
        +conectar(InputManager) void
        +desconectar() void
        -aoTocar(PointerEvent) void
    }

    class Jogador {
        -string id
        -string apelido
        -Date criadoEm
        -boolean tutorialVisto
        +obterApelido() string
        +marcarTutorialVisto() void
        +validarApelido(string) boolean
    }

    class Avatar {
        -Vetor2D posicao
        -Vetor2D velocidade
        -Direcao direcao
        -Sprite sprite
        -number largura
        -number altura
        +mover(Vetor2D, number) void
        +obterRetangulo() Retangulo
        +desenhar(CanvasRenderingContext2D) void
        -limitarAoCenario(Cenario) void
    }

    class Sprite {
        -HTMLImageElement imagem
        -number larguraQuadro
        -number alturaQuadro
        -number quadroAtual
        -number tempoAcumulado
        +atualizar(number) void
        +desenhar(ctx, x, y) void
        +definirAnimacao(Direcao) void
    }

    class Mensagem {
        -string id
        -string texto
        -TipoMensagem tipo
        -SinalDeAlerta sinal
        -Vetor2D posicao
        -number tempoDeVida
        +obterRetangulo() Retangulo
        +ehGolpe() boolean
        +desenhar(ctx) void
        +expirou() boolean
    }

    class SinalDeAlerta {
        -string codigo
        -string nome
        -string explicacao
        -string exemplo
        +obterExplicacao() string
    }

    class Fase {
        -number numero
        -string nome
        -string ambiente
        -number duracaoSegundos
        -number intervaloGeracao
        -number proporcaoGolpes
        -Mensagem[] bancoDeMensagens
        +sortearMensagem() Mensagem
        +obterConfiguracao() object
    }

    class Partida {
        -string id
        -Jogador jogador
        -Fase fase
        -Avatar avatar
        -Mensagem[] mensagensAtivas
        -number pontos
        -number vidas
        -number tempoRestante
        -Map~string,number~ acertosPorSinal
        -Map~string,number~ errosPorSinal
        -ResultadoPartida resultado
        +iniciar() void
        +atualizar(number) void
        +verificarColisoes() void
        +registrarAcerto(Mensagem) void
        +registrarErro(Mensagem) void
        +terminou() boolean
        +obterResultado() ResultadoPartida
    }

    class DetectorColisao {
        <<utility>>
        +aabb(Retangulo, Retangulo)$ boolean
    }

    class CartaoEducativo {
        -SinalDeAlerta sinal
        -boolean visivel
        +exibir(Mensagem, number vidas, function aoFechar) void
        +tentarFechar() void
        +fechar() void
        +estaVisivel() boolean
    }

    class Cenario {
        -number largura
        -number altura
        -HTMLImageElement fundo
        +obterLimites() Retangulo
        +posicaoLivre(Retangulo[]) Vetor2D
        +desenhar(ctx) void
    }

    class DesempenhoPorSinal {
        -string idJogador
        -string codigoSinal
        -number acertos
        -number erros
        +taxaAcerto() number
        +incrementarAcerto() void
        +incrementarErro() void
    }

    class Repositorio {
        -string CHAVE_ESQUEMA
        +salvarJogador(Jogador) void
        +listarJogadores() Jogador[]
        +salvarPartida(Partida) void
        +listarPartidas(string) Partida[]
        +obterRanking(number) object[]
        +obterDesempenho(string) DesempenhoPorSinal[]
        +apagarTudo() void
        -aplicarRetencao(string) void
        -estaDisponivel() boolean
    }

    class GerenciadorAudio {
        -Map~string,AudioBuffer~ sons
        -boolean mudo
        -boolean inicializado
        +inicializar() void
        +tocar(string) void
        +alternarMudo() void
    }

    Jogo *-- Cenario : composição
    Jogo *-- InputManager : composição
    Jogo o-- Partida : agregação
    Jogo --> Repositorio : usa
    Jogo --> GerenciadorAudio : usa

    InputManager o-- FonteDeEntrada : 1..*
    FonteDeEntrada <|.. TecladoInput : realiza
    FonteDeEntrada <|.. ToqueInput : realiza

    Partida o-- Jogador : 1
    Partida --> Fase : 1
    Partida *-- Avatar : composição
    Partida *-- "0..*" Mensagem : composição
    Jogo *-- CartaoEducativo : composição
    Partida ..> DetectorColisao : usa

    Avatar *-- Sprite : composição
    Mensagem --> "0..1" SinalDeAlerta
    Fase o-- "1..*" Mensagem : banco de conteúdo

    Jogador "1" -- "0..*" DesempenhoPorSinal
    SinalDeAlerta "1" -- "0..*" DesempenhoPorSinal

    Repositorio ..> Jogador
    Repositorio ..> Partida
    Repositorio ..> DesempenhoPorSinal
```

---

## 3. EXPLICAÇÃO LINHA A LINHA DOS RELACIONAMENTOS

| # | Relacionamento | Tipo | Multiplicidade | Justificativa |
|---|---|---|---|---|
| 1 | `Jogo ◆── Cenario` | Composição | 1 : 1 | Sem jogo não há cenário; o cenário é criado e destruído pelo jogo |
| 2 | `Jogo ◆── InputManager` | Composição | 1 : 1 | O gerenciador de entrada só existe enquanto o jogo existe |
| 3 | `Jogo ◇── Partida` | **Agregação** | 1 : 0..1 | ⚠️ A partida pode existir independentemente (é registrada no histórico mesmo depois do jogo fechar) |
| 4 | `InputManager ◇── FonteDeEntrada` | Agregação | 1 : 1..* | Uma ou mais fontes (teclado, toque); podem ser trocadas em tempo de execução |
| 5 | `TecladoInput ▷ FonteDeEntrada` | Realização | — | Implementa a interface — permite adicionar gamepad depois sem tocar no jogo |
| 6 | `Partida ◇── Jogador` | **Agregação** | 0..* : 1 | ⚠️ O jogador **existe antes e depois** da partida. Se a partida acabar, o jogador continua |
| 7 | `Partida ── Fase` | Associação | 0..* : 1 | A partida referencia a fase; a fase não pertence à partida |
| 8 | `Partida ◆── Avatar` | Composição | 1 : 1 | O avatar só faz sentido dentro de uma partida |
| 9 | `Partida ◆── Mensagem` | Composição | 1 : 0..* | As mensagens ativas nascem e morrem com a partida |
| 10 | `Jogo ◆── CartaoEducativo` | Composição | 1 : 1 | O cartão é **HTML**, e não desenho no canvas: leitor de tela, zoom de 200% e foco do teclado funcionam sem esforço. Por isso pertence ao `Jogo`, que o exibe quando a `Partida` emite o evento `ERRO` (v1.1) |
| 11 | `Partida ┄> DetectorColisao` | Dependência | — | Usa apenas o método estático; não guarda referência |
| 12 | `Avatar ◆── Sprite` | Composição | 1 : 1 | O sprite é parte visual do avatar |
| 13 | `Mensagem ── SinalDeAlerta` | Associação | 0..* : 0..1 | ⚠️ `0..1` porque **mensagem legítima não tem sinal**; golpe tem exatamente 1 |
| 14 | `Fase ◇── Mensagem` | Agregação | 1 : 1..* | Banco de conteúdo da fase; as mensagens são modelos, não instâncias ativas |
| 15 | `Jogador ── DesempenhoPorSinal ── SinalDeAlerta` | ⭐ **Associativa** | 1:0..* e 1:0..* | **Decomposição do N:N** — ver §4 |

### 3.1. 🎯 Por que a multiplicidade `0..1` na linha 13 importa muito

```
   Mensagem ────────► SinalDeAlerta
             0..*  0..1
                    ▲
                    └── ZERO quando a mensagem é legítima
                        UM  quando a mensagem é golpe
```

Se eu tivesse escrito `1` em vez de `0..1`, eu estaria afirmando que **toda mensagem tem um
sinal de golpe** — inclusive as legítimas. O modelo ficaria logicamente falso, e a implementação
teria que inventar um `SinalDeAlerta` vazio para as mensagens boas.

> 🔥 **Multiplicidade não é decoração.** Ela é uma **afirmação sobre a realidade** e vira, mais
> adiante, uma restrição `NOT NULL` no banco de dados. Errar aqui produz um `NULL` inexplicável
> três documentos depois — e ninguém vai lembrar de onde ele veio.

---

## 4. ⭐ A CLASSE ASSOCIATIVA — `DesempenhoPorSinal`

### 4.1. O problema

Precisamos responder: *"quantas vezes a Marlene errou golpes do tipo urgência artificial?"*

Onde guardar `acertos` e `erros`?

| Tentativa | Por que falha |
|---|---|
| Em `Jogador` | O jogador tem desempenho em **5 sinais diferentes** — precisaria de 10 atributos |
| Em `SinalDeAlerta` | O sinal é enfrentado por **N jogadores** — os dados se misturariam |

**Nenhuma das duas classes é dona da informação.** Ela pertence ao **encontro** entre elas.

### 4.2. A solução

```
    Jogador                                         SinalDeAlerta
   ┌──────────────┐                                ┌──────────────┐
   │ id           │ 1                          1   │ codigo       │
   │ apelido      │────┐                    ┌──────│ nome         │
   └──────────────┘    │                    │      │ explicacao   │
                       │ 0..*        0..*   │      └──────────────┘
                       ▼                    ▼
              ┌────────────────────────────────────┐
              │      DesempenhoPorSinal            │
              │  ─────────────────────────────────  │
              │  - idJogador   (FK)                │
              │  - codigoSinal (FK)                │
              │  - acertos     ◀── atributo do    │
              │  - erros       ◀── RELACIONAMENTO  │
              │  ─────────────────────────────────  │
              │  + taxaAcerto() number             │
              └────────────────────────────────────┘
```

**Chave primária composta:** `(idJogador, codigoSinal)` — cada par existe no máximo uma vez.

> 🎯 **Este é o conceito mais importante de modelagem que você vai ver neste projeto.**
>
> `acertos` e `erros` **não são** do jogador nem do sinal — são do **encontro** entre eles.
> Toda vez que você vir um relacionamento N:N **com dados próprios**, você tem uma classe
> associativa. Exemplos do mundo real:
>
> | Relacionamento N:N | Atributo do encontro | Classe associativa |
> |---|---|---|
> | Aluno × Disciplina | nota, frequência | Matrícula |
> | Produto × Pedido | quantidade, preço unitário | Item do Pedido |
> | Médico × Paciente | data, diagnóstico | Consulta |
> | **Jogador × Sinal** | **acertos, erros** | **DesempenhoPorSinal** |
>
> 📌 Se você entender isto, você entende 80% da modelagem relacional. **Guarde este quadro.**

---

## 5. ENUMERAÇÕES E TIPOS AUXILIARES

```mermaid
classDiagram
    class TipoMensagem {
        <<enumeration>>
        LEGITIMA
        GOLPE
    }
    class Direcao {
        <<enumeration>>
        CIMA
        BAIXO
        ESQUERDA
        DIREITA
        PARADO
    }
    class Comando {
        <<enumeration>>
        CIMA
        BAIXO
        ESQUERDA
        DIREITA
        CONFIRMAR
        PAUSAR
    }
    class EstadoJogo {
        <<enumeration>>
        MENU
        SELECAO_PERFIL
        TUTORIAL
        JOGANDO
        PAUSADO
        FEEDBACK
        FIM_DE_PARTIDA
        RANKING
        DESEMPENHO
    }
    class ResultadoPartida {
        <<enumeration>>
        VITORIA
        DERROTA
        ABANDONADA
    }
    class Vetor2D {
        +number x
        +number y
        +somar(Vetor2D) Vetor2D
        +escalar(number) Vetor2D
        +normalizar() Vetor2D
        +magnitude() number
    }
    class Retangulo {
        +number x
        +number y
        +number largura
        +number altura
    }
```

> 📚 **Por que `Vetor2D` tem `normalizar()`:** para atender ao **RF-16** (movimento diagonal não
> pode ser mais rápido). Sem normalização, mover em diagonal soma dois vetores de módulo 1 e
> resulta em √2 ≈ **1,41× mais rápido**. Isso é um bug clássico de jogos 2D — e o requisito
> existe porque o analista conhecia o bug **antes** de ele acontecer.
>
> 🎯 **Repare no encadeamento:** conhecimento técnico → requisito (RF-16) → método no diagrama
> (`normalizar()`) → teste (cronometrar percurso diagonal). **Assim se previne bug: no papel.**

---

## 6. PADRÕES DE PROJETO APLICADOS

| Padrão | Onde | Problema que resolve | Rastreabilidade |
|---|---|---|---|
| **Strategy** | `FonteDeEntrada` com `TecladoInput` e `ToqueInput` | Trocar a forma de entrada sem alterar o jogo | Resolve o conflito da Ata E01 §2.2 |
| **Facade** | `Repositorio` | Esconde o `localStorage` do resto do sistema; se um dia virar backend, muda **uma** classe | Mitiga R-06 |
| **Game Loop** | `Jogo.loop()` | Padrão fundamental de jogos: `entrada → atualizar → desenhar` | Obj. Específico 6 |
| **State** | `EstadoJogo` | Comportamento diferente por estado, sem `if` aninhado | Máquina de Estados (doc. 05) |
| **Object Pool** *(opcional)* | Reuso de `Mensagem` | Evita coleta de lixo excessiva | Mitiga R-18 |

> 📚 **Padrão de projeto não é enfeite de currículo.** Cada linha desta tabela existe porque
> **resolve um problema concreto rastreável a uma decisão ou risco**. Se você não consegue
> preencher a coluna "problema que resolve", **não use o padrão** — você está adicionando
> complexidade para parecer sofisticado.

---

## 7. RASTREABILIDADE CLASSE × REQUISITO

| Classe | Requisitos | Pacote EAP |
|---|---|---|
| `Jogo` | RF-15, RNF-15 | 1.4.1.2 |
| `InputManager`, `TecladoInput`, `ToqueInput` | RF-11, 12, 13 · RNF-33 | 1.4.1.3 |
| `Jogador` | RF-01 a 05, 47 | 1.4.6.2 |
| `Avatar`, `Sprite` | RF-14, 15, 16, 52 | 1.4.2.1, 1.4.2.2 |
| `Mensagem`, `SinalDeAlerta` | RF-17, 18, 19, 29, 30 | 1.4.2.3, 1.4.3.1 |
| `Partida` | RF-20 a 24, 33 a 37 | 1.4.2.4 |
| `DetectorColisao` | RF-20, 23 | 1.4.2.4 |
| `CartaoEducativo` | RF-25 a 28 | 1.4.3.2 |
| `Fase` | RF-31, 32 | 1.4.6.2 |
| `DesempenhoPorSinal` | RF-42, 43 | 1.4.4.2 |
| `Repositorio` | RF-38 a 41, 44, 46 · RNF-27, 36 | 1.4.4.1 |
| `GerenciadorAudio` | RF-49, 50, 51 | 1.4.6.1 |
| `Cenario` | RF-14, 17 | 1.4.1.2 |

### 7.1. Classes de apoio da implementação (v1.1)

Para nenhuma classe passar de 200 linhas (RNF-32), o `Jogo` e a interface foram divididos.
As classes abaixo não mudam o modelo: cada uma recebe o `Jogo` (ou a `Interface`) e faz uma
parte do que o `Jogo` faria sozinho.

| Classe | Faz | Requisitos |
|---|---|---|
| `Interface` | Monta e preenche as telas em HTML | RNF-30 |
| `PainelResultados` | Diagnóstico, ranking, fim e desempenho | RF-40, 43, 53 |
| `AcoesDaTela` | Liga os botões da página às ações do jogo | RF-04, 46 |
| `ControlePartida` | Cria a partida, trata os eventos, abre o cartão, grava | RF-25, 35, 38 |
| `ControleTutorial` | Os 6 passos do tutorial | RF-06 a 10 |
| `Recursos` | Cores lidas do CSS, imagens e criação do avatar | RF-52 |
| `AjusteDeCanvas` | Tamanho real dos canvas e limites do avatar | RNF-21 |

✅ **14 classes + 7 classes de apoio + 6 enumerações + 2 tipos auxiliares · 100% rastreadas**

---
*Diagrama de Classes · v1.1 · Pacote EAP 1.3.1.2*
