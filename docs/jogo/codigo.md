# O jogo Vigilante Digital — explicação do código

Para quem vai manter o jogo. Os blocos, funções e classes são citados pelo nome; os
requisitos (RF, RNF) e as regras de negócio (RN) são os da documentação do projeto
([requisitos funcionais](../analise/requisitos/03-requisitos-funcionais.md),
[não funcionais](../analise/requisitos/04-requisitos-nao-funcionais.md) e
[catálogo de regras de negócio](../regras/01-catalogo-de-regras-de-negocio.md)).

## 1. Estrutura

```
index.html                 todas as telas + a ordem de carga dos scripts
css/tokens.css             cores, fontes e medidas (GERADO por ferramentas/gerar_tokens.py)
css/jogo.css               o estilo das telas; só usa as variáveis de tokens.css
js/
├── dominio/               DADOS: sinais, fases, mensagens (validados por ferramentas/validar_conteudo.py)
├── nucleo/                constantes.js, Vetor2D, Retangulo, DetectorColisao
├── modelo/                Jogador, SinalDeAlerta, Mensagem, Fase, DesempenhoPorSinal, Partida
├── grafico/               Sprite, Avatar, Cenario, Recursos, AjusteDeCanvas
├── entrada/               InputManager, TecladoInput, ToqueInput
├── servicos/              Repositorio (localStorage), GerenciadorAudio
├── interface/             CartaoEducativo, Interface, PainelResultados, AcoesDaTela
├── controle/              ControlePartida, ControleTutorial
├── Jogo.js                máquina de estados + game loop
└── main.js                ponto de entrada
testes/
├── regras.test.js         26 testes das regras, em Node, sem navegador
└── navegador.js           49 verificações de ponta a ponta num Chromium
```

Uma classe por arquivo, nenhum arquivo com mais de 200 linhas (RNF-32), nomes em português (RNF-34).

### Decisão: scripts clássicos, e não módulos ES

O jogo precisa abrir por duplo clique no `index.html` (RNF-22). Navegadores bloqueiam
`<script type="module">` e `fetch()` em `file://`. Por isso:

- cada arquivo é um script clássico que pendura a sua classe no objeto global `VD`
  (`var VD = VD || {}; VD.Avatar = class Avatar { … }`);
- a **ordem** das tags `<script>` no `index.html` é a ordem das dependências: dados →
  núcleo → modelo → gráfico → entrada → serviços → interface → controle → `Jogo` → `main`;
- os dados ficam em `.js`, e não em `.json`, pelo mesmo motivo.

## 2. Como as peças conversam

```
 main.js ──cria──► Jogo ──┬── Interface, PainelResultados, CartaoEducativo (HTML)
                          ├── AcoesDaTela                   (botões data-acao)
                          ├── ControlePartida, ControleTutorial
                          ├── Recursos, AjusteDeCanvas      (cores, imagens, tamanho)
                          ├── Repositorio                   (localStorage)
                          ├── GerenciadorAudio              (sons)
                          ├── InputManager ◄── TecladoInput, ToqueInput
                          └── Partida ──┬── Fase (+ banco de mensagens)
                                        ├── Avatar ── Sprite
                                        ├── Cenario
                                        └── Mensagem[] ── SinalDeAlerta
```

A regra que organiza tudo: a **Partida** só conhece regras. Ela recebe o tempo e a direção
e devolve eventos (`ACERTO`, `ERRO`, `FIM`). Quem reage aos eventos (toca o som, abre o
cartão, grava) é o **ControlePartida**, a pedido do Jogo. Por isso a Partida é testável no
Node, sem navegador.

## 3. Núcleo (`js/nucleo/`)

### `constantes.js`

| Objeto | O que guarda |
|---|---|
| `VD.TipoMensagem`, `VD.Direcao`, `VD.Comando`, `VD.EstadoJogo`, `VD.ResultadoPartida` | As enumerações do diagrama de classes, congeladas com `Object.freeze` |
| `VD.CONFIG` | Os números do motor: vidas (3), pontos por acerto (10), velocidade do avatar (170 px/s), tempo de vida da mensagem (8 s), máximo de mensagens (4, ou 3 em tela estreita), retenção (50 partidas), tamanho do ranking (5), atraso para fechar o cartão por tecla (600 ms) |

O ritmo das fases **não** fica aqui: ele é dado, em `js/dominio/fases.js`.

### `Vetor2D`

Par `(x, y)` imutável: `somar`, `escalar`, `magnitude`, `normalizar`. O `normalizar` existe
por causa do RF-16: sem ele, andar na diagonal seria √2 ≈ 1,41 vez mais rápido.

### `Retangulo` e `DetectorColisao`

`Retangulo` é a caixa `(x, y, largura, altura)`; `expandir(margem)` devolve uma caixa
maior, usada para afastar mensagens umas das outras e do avatar.

`DetectorColisao.aabb(a, b)` (RF-20): dois retângulos alinhados aos eixos colidem quando
se sobrepõem no eixo X **e** no eixo Y. Encostar só na borda não conta.

## 4. Modelo (`js/modelo/`)

### `Jogador`

O perfil da pessoa (`id`, `apelido`, `criadoEm`, `tutorialVisto`, `mudo`). Não confundir
com o `Avatar`, o boneco: o jogador vive entre sessões, o avatar só durante a partida.

| Método | Faz |
|---|---|
| `Jogador.novoId()` | UUID com `crypto.randomUUID`; sem contexto seguro (alguns navegadores em `file://`), usa um id de reserva |
| `Jogador.validarApelido(apelido, existentes)` | RN-01, RN-02 e TD-02: devolve `null` se o apelido serve, ou a frase do catálogo de regras ("O apelido precisa ter entre 2 e 20 letras" ou "Este apelido já está sendo usado. Escolha outro."). Ignora espaços nas pontas; a unicidade é exata, como `UNIQUE(apelido)` no DDL |
| `paraDados()` | O objeto que vai para `vd_jogadores` |

### `SinalDeAlerta`

Embrulha um item de `VD.sinaisDeAlerta`. `indice` é a coluna do ícone em
`assets/sprites/sinais.png`. `SinalDeAlerta.catalogo(lista)` monta `{S1: …, S5: …}`.

### `Mensagem`

Uma mensagem **ativa** na tela. Golpe é atributo (`tipo`), não subclasse: as duas se
comportam igual, só o efeito da colisão muda, e isso é da Partida.

| Método | Faz |
|---|---|
| `Mensagem.medir(ctx, modelo, larguraMax, fonte)` | Mede e quebra o texto **uma vez**, na criação: remetente em 1 linha, texto em até 3. Devolve o `layout` (largura, altura, linhas) |
| `Mensagem.quebrar(ctx, texto, largura, maxLinhas)` | Quebra por palavras; palavra maior que a linha (um e-mail) é partida; o excesso vira reticências |
| `envelhecer(dt)`, `expirou()` | Tempo de vida (RF-24) |
| `obterRetangulo()` | A caixa de colisão |
| `desenhar(ctx, cores, imagens)` | Cartão branco com ícone, borda inteira e arredondada (legítima) ou tracejada, mais grossa e de canto reto (golpe, como pede o Guia de Estilo) e cor: três canais, a cor por último (RNF-06). No último segundo fica translúcida, sem piscar (RNF-12) |

### `Fase`

Lê a configuração de `js/dominio/fases.js` e filtra o banco de mensagens da fase.
`sortearMensagem(idsEmUso, aleatorio)` primeiro sorteia o **tipo** pela
`proporcao_golpes` e depois uma mensagem desse tipo que não esteja na tela nem tenha acabado
de sair. O parâmetro `aleatorio` permite trocar `Math.random` por uma sequência fixa nos testes.

### `DesempenhoPorSinal`

A classe associativa entre jogador e sinal: `acertos` são os golpes daquele sinal que a
pessoa **evitou** (deixou sumir), `erros` os golpes em que encostou. `taxaAcerto()` devolve
`null` quando o sinal ainda não apareceu: "sem dado" é diferente de 0%.

### `Partida`

O coração das regras. Construída com `{jogador, fase, avatar, cenario, sinais, medir,
maxMensagens, margemAvatar, aleatorio}`.

`atualizar(dt, direcao)` faz, nesta ordem:

1. move o avatar (`Avatar.mover`), preso aos limites do cenário;
2. desconta o tempo;
3. envelhece as mensagens; as que expiram saem, e golpe que expirou soma em `acertosPorSinal`;
4. gera mensagem nova quando o relógio passa do `intervaloGeracao` da fase;
5. verifica colisões (`verificarColisoes`);
6. se o tempo acabou com vida, finaliza com `VITORIA` e emite `FIM` — exceto se um golpe foi
   tocado neste mesmo passo: aí o cartão vem primeiro e a vitória sai no passo seguinte,
   quando o jogo volta do cartão (RN-13, TD-01).

| Método | Regra |
|---|---|
| `gerarMensagem()` | Respeita o máximo de mensagens; pede posição livre ao `Cenario` longe das outras e do avatar (RN-08). Sem espaço, pula a geração |
| `verificarColisoes(eventos)` | A mensagem sai da lista **antes** de ser contada, então não há contagem dupla (RF-23). Golpe: para no primeiro, porque o cartão vai pausar o jogo |
| `registrarAcerto` | +10 pontos (RN-09) |
| `registrarErro` | −1 vida, sem perder pontos (RN-10), e soma o erro no sinal |
| `verificarDerrota()` | Chamado pelo Jogo **depois** que o cartão fecha: a derrota só acontece depois que a pessoa leu a explicação do último golpe (RN-14, RN-16) |
| `paraRegistro()` | O objeto de `vd_partidas`, com `erros` limitado a 3 e `duracaoSegundos` entre 1 e 300, como as constraints do DDL |

## 5. Gráfico (`js/grafico/`)

### `Sprite`

Recorta o spritesheet `assets/sprites/avatar.png` (4 × 4 quadros de 32 px; linhas: baixo,
esquerda, direita, cima). `definirAnimacao(direcao)` escolhe a linha; `atualizar(dt)` troca
o quadro a 8 por segundo; parado, fica no quadro 0.

### `Avatar`

| Método | Faz |
|---|---|
| `mover(direcao, dt, limites)` | Normaliza a direção (RF-16), anda `velocidade × dt` (RF-15), soma a distância percorrida (o tutorial usa) e prende aos limites (RF-14) |
| `obterRetangulo()` | Caixa de colisão menor que o desenho: o quadro tem bordas transparentes, e colisão "no ar" pareceria injusta |

### `Cenario`

A área de jogo. `posicaoLivre(largura, altura, ocupados, aleatorio)` sorteia até 40 posições
e devolve a primeira que não encosta em nenhum retângulo ocupado (com margem), ou `null`.
`desenhar(ctx, corBase)` pinta primeiro a cor sólida e depois a textura da fase. A cor por
baixo é obrigatória: o PNG da textura tem pixels transparentes, e sem ela o avatar deixaria
rastro.

## 6. Entrada (`js/entrada/`)

Padrão Strategy: o jogo nunca lê tecla nem toque (RNF-33). Ele pergunta ao `InputManager`.

| Classe | Papel |
|---|---|
| `InputManager` | Guarda os comandos segurados (`definir`, `estaPressionado`), monta a direção (`obterDirecao`), avisa acionamentos discretos aos ouvintes (`aoAcionar`, `emitir`) e solta tudo em `limpar()`. `aoPrimeiroGesto(alvo, fn)` avisa uma vez do primeiro clique ou tecla, para o áudio poder nascer (RF-51) sem outra classe ouvir o teclado |
| `TecladoInput` | Usa `event.code` (posição física: W/A/S/D funcionam em ABNT2 e em teclado americano). Ignora teclas digitadas no campo do apelido. Enter sobre um botão não vira comando (o navegador já clica), mas ainda conta como "qualquer tecla". Ao perder o foco da janela, solta tudo |
| `ToqueInput` | O D-pad. Usa Pointer Events (toque, caneta e mouse com o mesmo código) e `setPointerCapture`, que mantém a seta "segurada" mesmo se o dedo escorregar um pouco |

Para acrescentar um controle de videogame, basta uma classe nova com `conectar(gerenciador)`
e `desconectar()` que chame `gerenciador.definir(comando, pressionado)`.

## 7. Serviços (`js/servicos/`)

### `Repositorio`

Fachada sobre o `localStorage`. Nenhuma outra classe sabe que ele existe.

| Chave | Conteúdo |
|---|---|
| `vd_esquema` | `"1.0"`, a versão do formato |
| `vd_jogadores` | Lista de jogadores |
| `vd_partidas` | Lista de partidas, no máximo 50 por jogador |
| `vd_desempenho` | Lista de `{idJogador, codigoSinal, acertos, erros}` |
| `vd_perfil_ativo` | O id do último jogador escolhido |

| Método | Regra |
|---|---|
| `estaDisponivel()` | Grava e apaga uma chave de teste: em alguns navegadores o objeto existe, mas `setItem` falha |
| `ler` / `gravar` | JSON inválido vira o valor padrão (RNF-39). Se gravar falhar (cota cheia), passa a usar a memória |
| `salvarPartida(partida)` | Não grava partida de jogador inexistente (a FK do DDL). Grava, aplica a retenção e acumula o desempenho |
| `aplicarRetencao(todas, idJogador)` | Mantém as 50 mais recentes **deste** jogador; as dos outros ficam (RN-20) |
| `obterRanking(fase, limite)` | Maior pontuação primeiro; no empate, a mais antiga; partida `ABANDONADA` fica fora (RN-21) |
| `acumularDesempenho(partida)` | Um registro por par (jogador, sinal), somando ao que já havia (RN-22). Vale também para partida abandonada |
| `apagarJogador(id)` | RF-46 / RN-23: remove o perfil, as partidas e o desempenho deste jogador, em cascata, e limpa o perfil ativo se for ele. Os outros jogadores ficam |
| `apagarTudo()` | Remove todas as chaves `vd_`. Usado quando `vd_esquema` é de outra versão: os dados são reiniciados |

Sem armazenamento (janela anônima restrita), tudo funciona na memória até fechar a aba, e o
Jogo mostra a faixa de aviso (RF-44).

### `GerenciadorAudio`

Usa `HTMLAudioElement` com os `.wav` de `assets/audio/`, porque `fetch()` (necessário para Web
Audio) não funciona em `file://`. Nada é criado antes de `inicializar()`, que o `main.js` liga
ao `InputManager.aoPrimeiroGesto`: navegadores bloqueiam som antes disso (RF-51). Volume fixo em 60%
(RF-28) e toda reprodução trata a promessa de `play()`, para não sujar o console quando o
navegador recusa o som (RNF-37).

## 8. Interface (`js/interface/`)

### `CartaoEducativo`

É HTML, e não desenho no canvas: leitor de tela, zoom de 200% e foco do teclado funcionam
sem esforço. `exibir(mensagem, vidas, aoFechar)` preenche tudo com `textContent` e foca o botão
**Entendi**. `tentarFechar()` só fecha depois de 600 ms, para quem está segurando a seta não
fechar o cartão sem ler. `fechar()` é idempotente: chamado duas vezes (tecla e clique), age uma vez.

### `Interface`

Monta e preenche as telas. Todo texto do jogador entra por `textContent` (RNF-30: um apelido
`<b>Oi</b>` aparece como texto e não vira HTML).

| Método | Tela |
|---|---|
| `mostrar(idTela)` | Esconde as outras e foca o título (o leitor de tela anuncia a tela nova) |
| `preencherPerfis`, `mostrarErroApelido` | Tela inicial |
| `preencherFases`, `definirApelidoAtivo`, `atualizarBotoesSom` | Escolha da fase |
| `mostrarPassoTutorial`, `liberarProximo` | Instruções |
| `atualizarHud`, `formatarTempo`, `anunciar` | Partida (`anunciar` escreve numa região `aria-live`) |

### `PainelResultados`

O que a pessoa vê depois de jogar. Usa a `Interface` para criar e achar os elementos.

| Método | Tela |
|---|---|
| `renderizarDiagnostico`, `grupoDiagnostico` | "Como você está indo": percentual, barra e posição na lista (três canais). Primeiro o que a pessoa reconhece bem; o ponto fraco fecha a lista, o pior por último (wireframe 5) |
| `renderizarRanking`, `preencherTelaRanking` | Ranking |
| `preencherFim`, `preencherDesempenho` | Fim e Meu desempenho |

### `AcoesDaTela`

Um único ouvinte de clique no documento despacha pelo atributo `data-acao`; botão novo é uma
linha em `mapa()`. Inclui `trocar-na-pausa` (RF-04: troca de jogador pelo menu de pausa, com a
partida contando como abandonada) e o par `apagar`/`confirmar-apagar`, que chama
`Repositorio.apagarJogador` para o jogador ativo (RN-23).

## 9. `Jogo.js` — estados e game loop

### Máquina de estados

| Estado | Tela | Sai para |
|---|---|---|
| `MENU` | Tela inicial | `TUTORIAL` (perfil novo ou que nunca viu as instruções), `SELECAO_PERFIL`, `RANKING` |
| `TUTORIAL` | Instruções | `SELECAO_PERFIL` (fim ou pular) |
| `SELECAO_PERFIL` | Escolha da fase | `JOGANDO`, `DESEMPENHO`, `RANKING`, `TUTORIAL`, `MENU` |
| `JOGANDO` | Partida | `PAUSADO`, `FEEDBACK`, `FIM_DE_PARTIDA` |
| `PAUSADO` | Partida + caixa de pausa | `JOGANDO`, `SELECAO_PERFIL` (sair), `MENU` (trocar de jogador) |
| `FEEDBACK` | Partida + cartão | `JOGANDO` ou `FIM_DE_PARTIDA` (se as vidas acabaram) |
| `FIM_DE_PARTIDA` | Fim | `JOGANDO` (de novo), `SELECAO_PERFIL` |
| `RANKING`, `DESEMPENHO` | As telas homônimas | A tela de onde vieram |

`trocarEstado(novo)` é o **único** lugar que muda de tela. Ele também solta os comandos
(`entrada.limpar()`), para o avatar não sair andando sozinho com uma tecla "presa".

### Game loop

`loop(agora)` roda a cada quadro, com `requestAnimationFrame`:

1. `dt` = tempo desde o quadro anterior, limitado a 0,05 s (se a aba ficou parada, o jogo
   não dá um salto);
2. em `JOGANDO`: `partidaAtual.atualizar(dt, entrada.obterDirecao())`, atualiza o HUD e
   entrega os eventos ao `ControlePartida.tratarEventos`;
3. desenha a partida (também em pausa e com o cartão aberto, ao fundo);
4. em `TUTORIAL`: `ControleTutorial.atualizar(dt)`, que no passo 1 move e desenha o avatar de
   treino e libera o **Próximo** depois de 120 px andados.

### As classes que o Jogo usa

O `Jogo` só orquestra; cada parte do trabalho tem a sua classe, para nenhuma passar de 200
linhas (RNF-32). Todas recebem o próprio `Jogo` no construtor e leem dele o que precisam.

| Classe (arquivo) | Faz |
|---|---|
| `ControlePartida` (`js/controle/`) | `comecar(fase)` mostra a tela, mede o canvas e cria a `Partida`; `medirMensagem(modelo)`: abaixo de `VD.ControlePartida.LARGURA_ESTREITA` (560 px) o cartão ocupa a largura toda, acima vai de 190 a 320 px, fonte de 18 px sempre; `tratarEventos`, `abrirCartao` e `terminar` reagem aos eventos e gravam; `abandonar()` encerra como `ABANDONADA` (TD-03) |
| `ControleTutorial` (`js/controle/`) | `iniciar`, `mostrarPasso`, `avancar`, `concluir` e `atualizar(dt)` (o passo de andar) |
| `AcoesDaTela` (`js/interface/`) | Liga os botões `data-acao` e o formulário do apelido |
| `PainelResultados` (`js/interface/`) | Diagnóstico, ranking, fim e desempenho |
| `Recursos` (`js/grafico/`) | `lerCores()` lê as cores de `css/tokens.css` com `getComputedStyle` (o canvas usa a mesma fonte de verdade do CSS); `carregarImagens`; `novoAvatar()`, cujo sprite busca a imagem por um *getter* e funciona mesmo se ela carregar depois |
| `AjusteDeCanvas` (`js/grafico/`) | `ajustar()` dá aos dois canvas o tamanho real da moldura × `devicePixelRatio` (texto nítido, 18 px de verdade); `observar()` repete isso quando a tela muda |

No próprio `Jogo` ficam `trocarEstado`, `criarJogador`, `selecionarJogador`, `pausar`,
`continuar`, `aoComando`, o `loop` e `desenharPartida`, além de `comecarFase`,
`medirMensagem` e `sairDaPartida`, que delegam ao `ControlePartida`. Quando a aba fica
escondida, o jogo pausa sozinho.

## 10. Como testar

```bash
node --test testes/                    # 26 testes das regras, sem navegador
node testes/navegador.js /tmp/capturas # 49 verificações num Chromium, com capturas de tela
python3 ferramentas/validar_conteudo.py
```

`regras.test.js` carrega os mesmos arquivos do `index.html` num contexto `vm` do Node, com um
`window` mínimo e um `localStorage` falso (que também sabe falhar como numa janela anônima).

`navegador.js` abre o `index.html` por `file://` num Chromium sem janela e o controla pelo
protocolo DevTools, com o `WebSocket` nativo do Node, sem dependência npm. Ele joga as telas
(apelido, tutorial, partida, cartão, pausa, troca de jogador na pausa, vitória, derrota,
ranking, celular de 375 e 320 px, apagar os dados de um jogador), conta os erros do console e as requisições de rede, que precisam ser zero,
e grava capturas de tela. Ele procura o Chromium do Playwright em `~/.cache/ms-playwright`;
outro navegador pode ser indicado na variável `CHROME`. Para colocar um golpe exatamente em
cima do avatar, o teste usa `VD.jogoAtual`, exposto pelo `main.js` para depuração.

## 11. Como estender

| Quero… | Mexa em |
|---|---|
| Mudar o ritmo de uma fase | `intervalo_geracao_ms`, `proporcao_golpes` e `duracao_segundos` em `js/dominio/fases.js`, e rode `validar_conteudo.py` |
| Acrescentar mensagens | `js/dominio/bancoDeMensagens.js` (golpe sempre com `codigo_sinal`; nada de marca real), e rode o validador |
| Mudar uma cor | `design/tokens.json` e `python3 ferramentas/gerar_tokens.py`. Nunca edite `css/tokens.css` |
| Novo controle de entrada | Uma classe em `js/entrada/` com `conectar`/`desconectar`, registrada em `Jogo.iniciar` |
| Nova tela | Uma `<section class="tela">` no `index.html`, um estado em `VD.EstadoJogo` e um `case` em `trocarEstado` |

## 12. Armadilhas

- **Ordem dos scripts.** Uma classe usada antes de ser carregada dá `VD.X is not a constructor`.
- **`file://`.** Não troque por módulos ES nem por `fetch()` de JSON: o duplo clique deixa de funcionar.
- **`innerHTML` com dado do jogador.** Abre brecha de XSS. Use `textContent`.
- **Cor só como canal.** Toda distinção golpe × legítima precisa também de ícone e forma.
- **Testes com arrays do `vm`.** `assert.deepStrictEqual` falha ao comparar um array criado no
  contexto `vm` com `[]` criado no teste (protótipos de "reinos" diferentes); compare tamanhos ou textos.
