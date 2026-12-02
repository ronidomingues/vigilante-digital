# DIAGRAMAS DE COMPONENTES E DE IMPLANTAÇÃO

| Campo | Valor |
|---|---|
| **Produto** | Vigilante Digital |
| **Versão** | 1.0 |
| **Data** | 08/09/2026 |
| **Autor** | 🎩 `[AS]` |
| **Pacote EAP** | 1.3.1.6 |
| **Notação** | UML 2.5 |

---

## 📚 AULA — Os dois diagramas de arquitetura

| | **Componentes** | **Implantação** |
|---|---|---|
| Mostra | Como o software é **organizado em módulos** | **Onde** o software roda |
| Responde | "Quais partes existem e como conversam?" | "Em que máquina fica cada parte?" |
| Nível | Lógico | Físico |
| Elemento principal | Componente e interface | **Nó** (`<<device>>`, `<<execution environment>>`) |

> 🎯 **Por que ambos importam mesmo num projeto pequeno:**
> - **Componentes** define a **estrutura de pastas** e quem pode chamar quem. Sem ele, o
>   `Avatar` acaba chamando o `localStorage` diretamente — e a arquitetura apodrece em duas semanas.
> - **Implantação** define **onde o jogo vai rodar na apresentação de 05/12** — que é
>   diretamente a mitigação do risco **R-09**.

---

## 1. DIAGRAMA DE COMPONENTES

```mermaid
flowchart TB
    subgraph APRES["📺 CAMADA DE APRESENTAÇÃO"]
        HTML["index.html<br/><i>estrutura semântica</i>"]
        CSS["estilo.css<br/><i>layout responsivo, WCAG AA</i>"]
        TELAS["telas.js<br/><i>menu, perfil, ranking,<br/>desempenho, privacidade</i>"]
        HUD["hud.js<br/><i>pontos, vidas, tempo</i>"]
        CARTAO["cartaoEducativo.js<br/><i>⭐ feedback educativo</i>"]
    end

    subgraph ENTRADA["🎮 CAMADA DE ENTRADA"]
        IM["inputManager.js"]
        TEC["tecladoInput.js"]
        TOQ["toqueInput.js"]
    end

    subgraph NUCLEO["⚙️ NÚCLEO DO JOGO"]
        JOGO["jogo.js<br/><i>loop, máquina de estados</i>"]
        PARTIDA["partida.js<br/><i>regras da partida</i>"]
        AVATAR["avatar.js"]
        SPRITE["sprite.js"]
        MENSAGEM["mensagem.js"]
        CENARIO["cenario.js"]
        COLISAO["detectorColisao.js"]
    end

    subgraph DOMINIO["📚 DOMÍNIO E CONTEÚDO"]
        SINAIS["sinaisDeAlerta.js<br/><i>S1 a S5 + explicações</i>"]
        FASES["fases.js<br/><i>configuração das 3 fases</i>"]
        CONTEUDO["bancoDeMensagens.js<br/><i>21+ mensagens · RNF-31</i>"]
        REGRAS["regrasDeNegocio.js<br/><i>RN-01 a RN-18</i>"]
    end

    subgraph PERSIST["💾 CAMADA DE PERSISTÊNCIA"]
        REPO["repositorio.js<br/><i>Facade sobre localStorage</i>"]
        MODELOS["modelos.js<br/><i>Jogador, Partida, Desempenho</i>"]
    end

    subgraph INFRA["🔊 INFRAESTRUTURA"]
        AUDIO["gerenciadorAudio.js"]
        ASSETS["assets/<br/><i>sprites, ícones, sons</i>"]
    end

    LS[("localStorage<br/>do navegador")]

    HTML --> CSS
    HTML --> JOGO
    JOGO --> TELAS
    JOGO --> IM
    JOGO --> PARTIDA
    JOGO --> REPO
    JOGO --> AUDIO
    JOGO --> CENARIO

    IM --> TEC
    IM --> TOQ

    PARTIDA --> AVATAR
    PARTIDA --> MENSAGEM
    PARTIDA --> COLISAO
    PARTIDA --> CARTAO
    PARTIDA --> HUD
    PARTIDA --> REGRAS
    PARTIDA --> FASES

    AVATAR --> SPRITE
    MENSAGEM --> SINAIS
    CARTAO --> SINAIS
    FASES --> CONTEUDO
    CONTEUDO --> SINAIS

    REPO --> MODELOS
    REPO --> LS

    SPRITE --> ASSETS
    AUDIO --> ASSETS

    style CARTAO fill:#fff3cd,stroke:#856404,stroke-width:3px
    style REPO fill:#d1ecf1,stroke:#0c5460,stroke-width:2px
    style IM fill:#d4edda,stroke:#155724,stroke-width:2px
    style CONTEUDO fill:#f8d7da,stroke:#721c24,stroke-width:2px
```

### 1.1. Interfaces expostas por componente

| Componente | Interface pública | Quem consome |
|---|---|---|
| `inputManager.js` | `obterDirecao()`, `estaPressionado(cmd)`, `registrarFonte(f)` | `jogo.js` |
| `repositorio.js` | `salvarJogador`, `listarJogadores`, `salvarPartida`, `obterRanking`, `obterDesempenho`, `apagarTudo` | `jogo.js`, `telas.js` |
| `detectorColisao.js` | `aabb(retA, retB)` *(estático)* | `partida.js` |
| `sinaisDeAlerta.js` | `obterSinal(codigo)`, `listarTodos()` | `mensagem.js`, `cartaoEducativo.js` |
| `regrasDeNegocio.js` | `calcularPontos()`, `validarApelido()`, `aplicarRetencao()` | `partida.js`, `repositorio.js` |
| `gerenciadorAudio.js` | `inicializar()`, `tocar(nome)`, `alternarMudo()` | `jogo.js`, `partida.js` |

### 1.2. 🔒 Regras de dependência (a arquitetura em 6 linhas)

| # | Regra | Requisito | Como verificar |
|---|---|---|---|
| **AR-01** | Somente o `InputManager` registra ouvintes de teclado ou toque | **RNF-33** | `grep -rn "addEventListener('key\|touchstart" js/` deve retornar apenas `tecladoInput.js` e `toqueInput.js` |
| **AR-02** | Somente o `Repositorio` acessa o `localStorage` | RNF-27 | `grep -rn "localStorage" js/` deve retornar apenas `repositorio.js` |
| **AR-03** | O núcleo do jogo **não** conhece a camada de apresentação | RNF-32 | `partida.js` não referencia `document.getElementById` |
| **AR-04** | O conteúdo educativo fica em arquivo de dados, **fora** do código | **RNF-31** | `bancoDeMensagens.js` contém apenas dados |
| **AR-05** | Nenhum componente faz requisição de rede | RF-48, RNF-23, RNF-26 | `grep -rn "fetch\|XMLHttpRequest\|WebSocket" js/` não encontra uso em código executável (hoje acusa só um comentário em `GerenciadorAudio.js`) |
| **AR-06** | Nenhum arquivo usa módulo ES (`import`/`export`). Todo script é clássico, sobre o namespace global `VD` | **RNF-22** | `grep -rnE "^\s*(import\|export)\s" js/` retorna vazio |

> 🔥 **Note que TODAS as 6 regras têm um comando `grep` de verificação.**
> Regra de arquitetura sem forma de verificar é intenção, não regra — e intenção não sobrevive
> a uma sexta-feira à noite perto do prazo.
>
#### 🚨 AR-06 — a regra que quase custou uma reescrita (SM-009, 14/09/2026)

**RNF-22 exige que o jogo abra por duplo clique em `index.html`, via `file://`.**
Nenhum documento dizia como os arquivos JavaScript conversariam entre si — e essa
omissão esconde uma incompatibilidade dura:

| Recurso | Sob `http://` | Sob `file://` |
|---|---|---|
| `<script type="module">` com `import`/`export` | ✅ funciona | ❌ **bloqueado** (CORS: origem `null`) |
| `fetch("dados.json")` | ✅ funciona | ❌ **bloqueado** |
| `<script src="...">` clássico | ✅ funciona | ✅ funciona |

**Consequências, já aplicadas:**

1. **Nada de módulo ES.** Scripts clássicos, carregados em ordem no `index.html`,
   compartilhando um único namespace global `VD`.
2. **O conteúdo educativo é `.js`, não `.json`.** `bancoDeMensagens.js` declara um
   literal que é **JSON válido** dentro de um arquivo `.js`: o navegador o lê como
   script (sem `fetch`), e `ferramentas/validar_conteudo.py` o lê como dado.

> 🔥 **Por que isto importa mais do que parece.** Módulo ES é o padrão que todo
> tutorial ensina hoje. A equipe escreveria `export class Avatar` no primeiro
> arquivo, seguiria por trinta, e descobriria o problema **ao testar por `file://`** —
> provavelmente em novembro, montando o Plano B da apresentação. Aí a correção não
> é trocar uma linha: é reescrever o topo e a base de cada arquivo, sob prazo.
>
> 🎯 **E repare de onde veio o achado:** não de ler o código (não há código), mas de
> escrever o **arquivo de dados** e perguntar *"como isso vai ser carregado numa
> máquina sem servidor?"*. A pergunta que encontra esse tipo de defeito não é
> "está certo?", é **"em que ambiente exato isso vai rodar?"**.
>
> 📚 Note também a cadeia completa: `R-09` (falha na demo) → `RNF-22` (rodar offline)
> → `AR-06` (sem módulo ES) → formato do arquivo de conteúdo. **Um risco de gestão
> determinou a sintaxe do código.** É esta a razão de a arquitetura ser decidida
> depois dos riscos, e não antes.

> 🎯 **Estas 6 linhas podem virar um script de CI.** Numa empresa, isso se chama *fitness
> function* ou *architecture test*: um teste automatizado que falha se a arquitetura for violada.
> É a diferença entre ter arquitetura e ter apenas um desenho de arquitetura.

### 1.3. Por que estas camadas, e não outras

| Camada | Motivo de existir | Consequência se fosse fundida |
|---|---|---|
| Entrada separada do Núcleo | Conflito teclado × toque (Ata E01 §2.2) | Impossível adicionar gamepad sem mexer no jogo |
| Domínio/Conteúdo separado | **R-05** — trocar o tema custa 3h, não o projeto | Trocar tema exigiria reescrever `partida.js` |
| Persistência isolada | **R-06** — se um dia virar backend, muda 1 arquivo | `localStorage` espalhado por 8 arquivos |
| Apresentação separada | Testar regras sem abrir o navegador | Toda regra dependeria do DOM |

---

## 2. DIAGRAMA DE IMPLANTAÇÃO

```mermaid
flowchart TB
    subgraph DEV["💻 &lt;&lt;device&gt;&gt; Máquina de Desenvolvimento"]
        subgraph VSC["&lt;&lt;execution environment&gt;&gt; VS Code"]
            SRC["📁 Código-fonte<br/>index.html, css/, js/, assets/"]
        end
        GIT["&lt;&lt;artifact&gt;&gt; Repositório Git local"]
    end

    subgraph GH["☁️ &lt;&lt;device&gt;&gt; GitHub"]
        REPO_R["&lt;&lt;artifact&gt;&gt; Repositório remoto<br/><i>código + docs/</i>"]
        PAGES["&lt;&lt;execution environment&gt;&gt; GitHub Pages<br/><i>hospedagem estática gratuita</i>"]
    end

    subgraph PC["🖥️ &lt;&lt;device&gt;&gt; Computador do Jogador"]
        subgraph NAV1["&lt;&lt;execution environment&gt;&gt; Navegador (Chrome/Firefox/Edge)"]
            APP1["&lt;&lt;artifact&gt;&gt; Vigilante Digital"]
            CANVAS1["&lt;&lt;component&gt;&gt; Canvas 2D API"]
            LS1[("&lt;&lt;datastore&gt;&gt;<br/>localStorage<br/>~5 MB")]
        end
    end

    subgraph CEL["📱 &lt;&lt;device&gt;&gt; Celular do Jogador"]
        subgraph NAV2["&lt;&lt;execution environment&gt;&gt; Navegador móvel"]
            APP2["&lt;&lt;artifact&gt;&gt; Vigilante Digital"]
            CANVAS2["&lt;&lt;component&gt;&gt; Canvas 2D API"]
            LS2[("&lt;&lt;datastore&gt;&gt;<br/>localStorage")]
        end
    end

    subgraph APRESENT["🎓 &lt;&lt;device&gt;&gt; Máquina da Apresentação (05/12)"]
        subgraph NAV3["&lt;&lt;execution environment&gt;&gt; Navegador"]
            APP3["&lt;&lt;artifact&gt;&gt; Vigilante Digital<br/><i>execução LOCAL via file://</i>"]
        end
        VIDEO["&lt;&lt;artifact&gt;&gt; 🛡️ Vídeo de backup<br/><i>mitigação de R-09</i>"]
    end

    SRC --> GIT
    GIT -->|"git push"| REPO_R
    REPO_R -->|"deploy automático"| PAGES
    PAGES -->|"HTTPS"| APP1
    PAGES -->|"HTTPS"| APP2
    APP1 <--> LS1
    APP2 <--> LS2
    APP1 --> CANVAS1
    APP2 --> CANVAS2
    GIT -.->|"cópia em pen drive<br/>ou download do ZIP"| APP3

    style APP3 fill:#fff3cd,stroke:#856404,stroke-width:3px
    style VIDEO fill:#f8d7da,stroke:#721c24,stroke-width:3px
```

### 2.1. Especificação dos nós

| Nó | Tipo | Especificação | Justificativa |
|---|---|---|---|
| Máquina de Desenvolvimento | `<<device>>` | VS Code + Git + navegadores | RE-03 (ementa exige VS Code) |
| GitHub | `<<device>>` | Repositório remoto + Pages | Custo R$ 0 (RE-06); atende OBJ-6 (portfólio) |
| Computador do Jogador | `<<device>>` | Navegador com Canvas 2D e `localStorage` | RNF-20 |
| Celular do Jogador | `<<device>>` | Navegador móvel, largura ≥320px | DEC-05, RNF-21 |
| **Máquina da Apresentação** | `<<device>>` | ⚠️ **Máquina desconhecida, possivelmente sem internet** | **R-09** |

### 2.2. 🛡️ A decisão de implantação que existe só por causa de um risco

```
   ┌─────────────────────────────────────────────────────────────┐
   │  RISCO R-09: falha técnica na apresentação de 05/12          │
   │  Probabilidade 3 · Impacto 4 · Exposição 12 🟠               │
   └──────────────────────────┬──────────────────────────────────┘
                              ▼
   ┌─────────────────────────────────────────────────────────────┐
   │  TRÊS CAMADAS DE REDUNDÂNCIA NA IMPLANTAÇÃO                  │
   ├─────────────────────────────────────────────────────────────┤
   │  Plano A: abrir pela URL do GitHub Pages     (precisa de net)│
   │  Plano B: abrir index.html via file://       (RNF-22 — offline)│
   │  Plano C: exibir o vídeo de backup gravado   (nada pode falhar)│
   └─────────────────────────────────────────────────────────────┘
```

> 📚 **É por isso que RNF-22 (rodar por duplo clique, sem servidor) e RNF-23 (zero dependência
> externa em tempo de execução) são requisitos `MUST`.**
>
> Um desenvolvedor olharia esses requisitos e pensaria *"que exagero, todo mundo tem internet"*.
> Um analista sabe que eles **não existem por necessidade do usuário** — existem porque
> **um risco os gerou**.
>
> 🎯 **Rastreabilidade completa deste requisito, do início ao fim:**
> ```
> R-09 (risco)  →  RNF-22, RNF-23 (requisitos)  →  "zero CDN, zero fetch" (AR-05), "zero módulo ES" (AR-06)
>               →  Plano B do diagrama de implantação  →  Pacote EAP 1.6.3 (vídeo de backup)
> ```
> **Esta cadeia atravessa gestão de riscos, requisitos, arquitetura e cronograma.**
> É exatamente isso que significa "documentação integrada" — e é por isso que os documentos
> não podem ser escritos por pessoas que não conversam entre si.

---

## 3. ESTRUTURA DE PASTAS DERIVADA DO DIAGRAMA

> ⚠️ **Esta é a estrutura planejada.** A estrutura implementada, com os nomes reais dos arquivos,
> está na §5. As camadas foram mantidas; os nomes e o agrupamento mudaram.

```
vigilante-digital/
├── index.html                       ← Camada de Apresentação
├── ATTRIBUTIONS.md                  ← licenças dos assets (Plano de Aquisições)
├── css/
│   ├── estilo.css
│   ├── acessibilidade.css           ← tokens WCAG: contraste, fontes, alvos
│   └── responsivo.css               ← 320px → 1920px
├── js/
│   ├── main.js                      ← ponto de entrada
│   ├── nucleo/
│   │   ├── jogo.js                  ← loop + máquina de estados
│   │   ├── partida.js
│   │   ├── avatar.js
│   │   ├── sprite.js
│   │   ├── mensagem.js
│   │   ├── cenario.js
│   │   └── detectorColisao.js
│   ├── entrada/
│   │   ├── inputManager.js          ← AR-01
│   │   ├── tecladoInput.js
│   │   └── toqueInput.js
│   ├── dominio/
│   │   ├── sinaisDeAlerta.js
│   │   ├── fases.js
│   │   ├── bancoDeMensagens.js      ← AR-04 · apenas dados
│   │   └── regrasDeNegocio.js
│   ├── persistencia/
│   │   ├── repositorio.js           ← AR-02
│   │   └── modelos.js
│   ├── apresentacao/
│   │   ├── telas.js
│   │   ├── hud.js
│   │   └── cartaoEducativo.js       ← ⭐ núcleo educativo
│   └── infra/
│       └── gerenciadorAudio.js
├── assets/
│   ├── sprites/
│   ├── icones/
│   └── audio/
└── docs/                            ← toda a documentação deste projeto
```

> 🎯 **Repare: a estrutura de pastas NÃO foi inventada.** Ela é a projeção direta do diagrama de
> componentes no sistema de arquivos. Cada subpasta de `js/` é uma camada do diagrama.
>
> 📚 **Lição de carreira:** quando alguém perguntar *"como eu organizo as pastas do projeto?"*,
> a resposta profissional não é "por tipo de arquivo" nem "como eu prefiro" — é
> **"pela arquitetura"**. Se a estrutura de pastas não corresponde à arquitetura, ou a
> arquitetura está errada ou ninguém a está seguindo.

---

## 4. RASTREABILIDADE

| Componente | Classes (doc. 02) | Requisitos | Pacote EAP |
|---|---|---|---|
| `inputManager.js` + fontes | InputManager, TecladoInput, ToqueInput | RF-11, 12, 13 · RNF-33 | 1.4.1.3 |
| `jogo.js` | Jogo | RF-15 · RNF-15 | 1.4.1.2 |
| `partida.js` | Partida | RF-20 a 24, 33 a 37 | 1.4.2.4 |
| `avatar.js`, `sprite.js` | Avatar, Sprite | RF-14 a 16, 52 | 1.4.2.1, 1.4.2.2 |
| `mensagem.js`, `sinaisDeAlerta.js` | Mensagem, SinalDeAlerta | RF-17 a 19 | 1.4.2.3 |
| `bancoDeMensagens.js` | *(dados)* | RF-29, 30 · RNF-31 | 1.4.3.1 |
| `cartaoEducativo.js` | CartaoEducativo | RF-25 a 28 | 1.4.3.2 |
| `repositorio.js`, `modelos.js` | Repositorio, DesempenhoPorSinal | RF-38 a 48 · RNF-27, 36 | 1.4.4.1 |
| `gerenciadorAudio.js` | GerenciadorAudio | RF-49 a 51 | 1.4.6.1 |
| `css/acessibilidade.css` | — | RNF-01 a 07, 11, 12 | 1.4.5.2 |
| `css/responsivo.css` | — | RNF-21, 24 | 1.4.5.1 |

## 5. ESTRUTURA IMPLEMENTADA (02/12/2026)

O jogo seguiu as camadas do diagrama, com outros nomes de pasta e um arquivo por classe
(RNF-32). Esta é a árvore real, e o que cada componente planejado virou.

```
vigilante-digital/
├── index.html                       ← todas as telas (HTML) e a ordem de carga dos scripts
├── css/
│   ├── tokens.css                   ← GERADO de design/tokens.json: cores, fontes, alvos, foco
│   └── jogo.css                     ← layout e responsividade (320px → 1920px)
├── js/
│   ├── main.js                      ← ponto de entrada; desbloqueia o áudio no 1º gesto
│   ├── Jogo.js                      ← loop + máquina de estados
│   ├── nucleo/                      ← constantes.js, Vetor2D.js, Retangulo.js, DetectorColisao.js
│   ├── modelo/                      ← Jogador.js, SinalDeAlerta.js, Mensagem.js, Fase.js,
│   │                                   DesempenhoPorSinal.js, Partida.js
│   ├── grafico/                     ← Sprite.js, Avatar.js, Cenario.js
│   ├── entrada/                     ← InputManager.js (AR-01), TecladoInput.js, ToqueInput.js
│   ├── servicos/                    ← Repositorio.js (AR-02), GerenciadorAudio.js
│   ├── interface/                   ← Interface.js (telas e HUD), CartaoEducativo.js
│   └── dominio/                     ← sinaisDeAlerta.js, fases.js, bancoDeMensagens.js (AR-04)
├── assets/                          ← sprites/, audio/, fontes/, marca/
└── docs/
```

| Componente planejado | Implementado em |
|---|---|
| `estilo.css`, `acessibilidade.css`, `responsivo.css` | `css/tokens.css` (gerado) e `css/jogo.css` |
| `telas.js`, `hud.js` | `js/interface/Interface.js` |
| `cartaoEducativo.js` | `js/interface/CartaoEducativo.js` (HTML, pertence ao `Jogo`) |
| `regrasDeNegocio.js` | Dentro das classes: `Jogador.validarApelido`, `Partida`, `Repositorio.aplicarRetencao` |
| `repositorio.js`, `modelos.js` | `js/servicos/Repositorio.js` e um arquivo por modelo em `js/modelo/` |
| `gerenciadorAudio.js` | `js/servicos/GerenciadorAudio.js` (usado só pelo `Jogo`) |
| `jogo.js`, `partida.js`, `avatar.js`… | `js/Jogo.js`, `js/modelo/Partida.js`, `js/grafico/Avatar.js`… |

As divergências entre o planejado e o implementado (por exemplo, `js/main.js` também ouvir
teclado e toque, fora do `InputManager`) estão no
[relatório de conformidade](../encerramento/04-conformidade-do-jogo.md).

---
*Componentes e Implantação · v1.1 · Pacote EAP 1.3.1.6*
