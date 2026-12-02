# RELATÓRIO DE CONFORMIDADE — O JOGO × A DOCUMENTAÇÃO

| Campo | Valor |
|---|---|
| **Produto** | Vigilante Digital |
| **Projeto** | GWM-2026.2 |
| **Versão** | 1.1 |
| **Data** | 02/12/2026 |
| **Base verificada** | Jogo no commit `cd0e196` (`main`) contra os documentos de `docs/` |
| **Método** | Leitura do código item a item, `node --test testes/` (22 de 22), `node testes/navegador.js` (46 de 46, Chromium, `file://`) e `python3 ferramentas/validar_conteudo.py` (OK) |

> 📚 **Para que serve.** A documentação foi escrita antes do jogo existir. Este relatório
> confere, requisito por requisito, se o que foi produzido faz jus ao que foi especificado,
> e separa três tipos de diferença: **estado desatualizado** (o documento ficou velho e foi
> corrigido), **divergência de decisão** (o jogo fez diferente e alguém precisa decidir qual
> lado vale) e **defeito** (o jogo erra).

Legenda: **Atende** / **Parcial** (atende parcialmente) / **Não atende** / **NV** (não verificado, com o motivo).
Testes: `R` = `testes/regras.test.js` (22 testes), `N` = `testes/navegador.js` (46 verificações).

---

## Situação depois das correções (v1.1, 02/12/2026)

Depois do levantamento (v1.0, nas seções 1 a 8), o Ronivaldo decidiu: **o jogo segue o
documento**; nos cinco pontos em que os próprios documentos discordavam entre si, e nos dois
em que seguir o documento pioraria o jogo (B-6 e B-12), **o documento segue o jogo**. A
aprovação do TAP, do escopo e da EAP foi registrada: o autor é também o patrocinador.

| Seção | Itens | Atende | Parcial | Não atende | NV |
|---|---|---|---|---|---|
| Requisitos funcionais | 53 | 53 | 0 | 0 | 0 |
| Requisitos não funcionais | 39 | 32 | 0 | 1 (RNF-35) | 6 |
| Regras de negócio | 24 | 24 | 0 | 0 | 0 |
| Tabelas de decisão | 3 | 3 | 0 | 0 | 0 |
| Máquina de estados (v1.1, 9 estados) | 9 | 9 | 0 | 0 | 0 |
| Modelagem de dados | 14 | 14 | 0 | 0 | 0 |
| Guia de estilo, marca e wireframes | 23 | 21 | 2 | 0 | 0 |
| Diagrama de classes (classes, enums, tipos) | 25 | 16 | 9 | 0 | 0 |
| Plano de testes (47 casos) | 47 | 27 automatizados | 10 parciais | 10 sem automação | — |

Testes depois das correções: `node --test testes/` 26 de 26 e `node testes/navegador.js` 49 de 49.

| Item | Resolução |
|---|---|
| **C-1** (defeito: tempo zerando junto com um golpe travava a partida) | **Corrigido** em `Partida.atualizar`: com golpe no mesmo passo, o cartão vem primeiro e a vitória sai no passo seguinte. Teste novo em `testes/regras.test.js`; guarda nova na transição T25 da máquina de estados |
| B-1 Fases | Jogo → DDL: 2200/1900/1600 ms, golpes 40/50/60%, ambientes do DDL |
| B-2 Nomes dos sinais | Doc → jogo: DDL (seed gerado de `sinaisDeAlerta.js`), Dicionário, wireframes e plano de testes usam os nomes da Visão |
| B-3 Estados | Doc → jogo: máquina de estados v1.1 com os 9 estados e 29 transições |
| B-4 "Link" | Doc → jogo: RN-18 aceita "link" qualificado ("Link estranho ou encurtado") |
| B-5 Fonte do cartão no celular | Doc → jogo: RNF-04 com 24 px no computador e 22 px até 480 px |
| B-6 Sem localStorage | Doc → jogo: RN-24, RF-44, RNF-36 e o caso de uso descrevem os dados na memória e o aviso fixo |
| B-7 Apagar meus dados | Jogo → doc: `Repositorio.apagarJogador` apaga só o jogador ativo, em cascata; botão na escolha de fase |
| B-8 TD-01 A4 | Doc → jogo: ação retirada da TD-01 (o acerto por sinal é o golpe evitado, como no Dicionário) |
| B-9 Mensagens do apelido | Jogo → doc: textos do catálogo; unicidade exata, como `UNIQUE(apelido)` |
| B-10 Trocar de perfil | Jogo → doc: "Trocar de jogador" também no menu de pausa (RF-04) |
| B-11 Rótulos | Jogo → doc: "Pular tutorial" e "Ver o tutorial de novo" |
| B-12 Cartão em HTML | Doc → jogo: o diagrama de classes põe o cartão no `Jogo` (HTML, acessível) |
| B-13 Classes com mais de 200 linhas | Jogo → doc: `Jogo` e `Interface` divididos; nenhum arquivo de `js/` passa de 200 linhas |
| B-14 Um commit por pacote da EAP | Não se aplica mais (histórico já feito). Fica como desvio aceito; RNF-35 segue "não atende" |
| B-15 Ouvinte fora do InputManager | Jogo → doc: `InputManager.aoPrimeiroGesto` (AR-01, RNF-33) |
| B-16 Estados dos botões e sprites | Jogo → doc: hover escurece 10%, pressionado 20%, desabilitado 50% + cadeado; golpe de canto reto; avatar com 8 cores |
| B-17 Dados | Jogo → doc: ids `m-fN-NNN`, `vd_esquema` de outra versão reinicia os dados, partida de jogador inexistente não é gravada |
| B-18 Ordem do diagnóstico | Jogo → doc: primeiro o que a pessoa reconhece bem, o ponto fraco por último |
| B-19 Validações manuais | Seguem pendentes: Firefox, Edge, zoom de 200%, FPS, tempo de carga, teste com usuário 50+ |
| C-2 Numeração de RNF no código | Corrigida nos comentários e nos rótulos dos testes |
| C-3 Lista de jargão | `validar_conteudo.py` verifica também url, download e spam |
| C-4 Integridade de dados | Ver B-7 e B-17 |
| AR-05 | O comentário que citava `fetch` foi reescrito; o `grep` do documento de componentes não acha nada |

Os parciais que restam no diagrama de classes são diferenças de assinatura (parâmetros e
métodos extras), listadas na §4a; no guia de estilo, o campo de apelido mais alto que o
previsto e o uso do símbolo, e não do logo horizontal, na tela inicial. As seções abaixo são
o **levantamento inicial (v1.0)** e ficam como registro.

---

## Resumo com contagens (levantamento inicial, v1.0)

| Seção | Itens | Atende | Parcial | Não atende | NV |
|---|---|---|---|---|---|
| 1. Requisitos funcionais (RF-01..53) | 53 | 51 | 2 (RF-04, RF-35) | 0 | 0 |
| 2. Requisitos não funcionais (RNF-01..39) | 39 | 28 | 4 (RNF-04, 08, 32, 33) | 1 (RNF-35) | 6 (RNF-07, 09, 14, 15, 20, 24) |
| 3a. Regras de negócio (RN-01..24) | 24 | 20 | 4 (RN-13, 18, 23, 24) | 0 | 0 |
| 3b. Tabelas de decisão (TD-01..03) | 3 | 2 | 1 (TD-01) | 0 | 0 |
| 4a. Diagrama de classes (classes, enums, tipos) | 25 | 14 | 11 | 0 | 0 |
| 4a. Relacionamento `Partida ◆ CartaoEducativo` | 1 | 0 | 0 | 1 | 0 |
| 4b. Máquina de estados (13 estados do doc) | 13 | 7 | 2 | 4 | 0 |
| 4c. Casos de uso (UC-01..12) | 12 | 11 | 1 (UC-08) | 0 | 0 |
| 4d. Componentes / regras AR-01..06 | 6 | 4 | 2 (AR-01, AR-05) | 0 | 0 |
| 5. Modelagem de dados (itens listados na tabela da seção) | 14 | 8 | 4 | 2 | 0 |
| 6. Guia de estilo, marca, paleta, wireframes | 23 | 13 | 8 | 2 | 0 |
| 7. Plano de testes (CT-01..47) | 47 | 26 com teste automatizado | 11 cobertura parcial | 10 sem teste automatizado | CT-47 é manual por natureza (incluído nos 10) |

As afirmações de estado desatualizadas estão na §9 (lista A), as divergências de decisão na lista B e os defeitos na lista C.

---

## 1. Requisitos funcionais

Observação geral: o tutorial e as telas do jogo vivem em `index.html` (seções `tela-*`), preenchidas por `js/interface/Interface.js`; a máquina de estados e os botões vivem em `js/Jogo.js`; as regras da rodada em `js/modelo/Partida.js`.

| ID | Descrição curta | Status | Evidência (arquivo:função) | Observação |
|---|---|---|---|---|
| RF-01 | Formulário de apelido de 2 a 20 caracteres | Atende | `index.html` `#form-apelido` (`maxlength="20"`); `js/modelo/Jogador.js:validarApelido` | Teste: R (RF-05/RN-01), N |
| RF-02 | Múltiplos perfis | Atende | `js/servicos/Repositorio.js:salvarJogador/listarJogadores` | N "RF-02 dois perfis coexistem" |
| RF-03 | Lista de perfis para seleção | Atende | `js/interface/Interface.js:preencherPerfis` | N |
| RF-04 | Troca de perfil a qualquer momento pelo menu | Parcial | `js/Jogo.js:ligarBotoes` (ação `trocar`), botão só em `#tela-fases` | Não há troca durante a partida nem pelo menu de pausa (é preciso "Sair da partida" antes). N só clica no botão, sem checar ranking por perfil |
| RF-05 | Rejeitar apelido vazio ou repetido com motivo | Atende | `Jogador.validarApelido`; `Jogo.criarJogador`; `Interface.mostrarErroApelido` | R, N. Mensagens diferem do texto do doc (ver B-9) |
| RF-06 | Tutorial automático na 1ª partida de cada perfil | Atende | `Jogo.selecionarJogador` (`tutorialVisto`) | N. Abre ao escolher o perfil, não "na primeira partida" (equivalente na prática) |
| RF-07 | Tutorial ensina o movimento antes de qualquer texto sobre golpes | Atende | `Jogo.mostrarPassoTutorial(0)`, `Jogo.loop` (distância > 120 px libera "Próximo") | N |
| RF-08 | 5 sinais, um por vez | Atende | `Jogo.avancarTutorial`, `Interface.mostrarPassoTutorial` | N |
| RF-09 | Botão "Pular" visível desde o início | Atende | `index.html` `data-acao="pular-tutorial"`; `Jogo.concluirTutorial` | N. Rótulo é "Pular instruções" (doc: "Pular tutorial") |
| RF-10 | Rever tutorial pelo menu | Atende | `index.html` `#tela-fases [data-acao="tutorial"]` | Sem teste automatizado |
| RF-11 | Setas movem o avatar | Atende | `js/entrada/TecladoInput.js:mapaTeclas`; `Avatar.mover` | N |
| RF-12 | W, A, S, D | Atende | `TecladoInput.mapaTeclas` (`KeyW/A/S/D`) | Sem teste automatizado |
| RF-13 | D-pad tátil em toque ou largura <= 768 px | Atende | `css/jogo.css` `@media (max-width: 768px), (pointer: coarse)`; `Interface.montarDpad`; `js/entrada/ToqueInput.js` | N verifica que aparece e tem >= 48 px; não verifica o movimento por toque |
| RF-14 | Avatar não ultrapassa os limites | Atende | `Avatar.limitarAoCenario` | R |
| RF-15 | Velocidade constante independente do FPS | Atende | `Avatar.mover` (velocidade x dt); `Jogo.loop` | R (30 x 60 FPS). Ressalva: `CONFIG.DT_MAXIMO` = 0,05 s, abaixo de 20 FPS o avatar anda mais devagar |
| RF-16 | Diagonal normalizada | Atende | `js/nucleo/Vetor2D.js:normalizar` | R |
| RF-17 | Mensagens sem sobreposição | Atende | `js/grafico/Cenario.js:posicaoLivre`; `Partida.gerarMensagem` | R, N |
| RF-18 | Mensagem classificada como legítima ou golpe | Atende | `js/dominio/bancoDeMensagens.js` (`tipo`); `Mensagem.ehGolpe` | R (RF-29/19 só checa golpe com sinal) |
| RF-19 | Todo golpe com exatamente um sinal | Atende | `bancoDeMensagens.js` (`codigo_sinal`); `ferramentas/validar_conteudo.py` | R |
| RF-20 | Colisão AABB | Atende | `js/nucleo/DetectorColisao.js:aabb`; `Partida.verificarColisoes` | R |
| RF-21 | Legítima soma pontos e some | Atende | `Partida.registrarAcerto` (+10) | R, N |
| RF-22 | Golpe subtrai 1 vida e some | Atende | `Partida.registrarErro` | R, N |
| RF-23 | Sem contagem duplicada | Atende | `Partida.verificarColisoes` (remove antes de contar) | R |
| RF-24 | Expiração configurável | Atende | `Mensagem.expirou`; `CONFIG.TEMPO_DE_VIDA_MENSAGEM` (8 s, global) | R |
| RF-25 | Golpe pausa e abre o cartão | Atende | `Jogo.abrirCartao`; estado `FEEDBACK` | N |
| RF-26 | Cartão informa o sinal | Atende | `js/interface/CartaoEducativo.js:exibir` | N (verifica um sinal, não os 5) |
| RF-27 | Fechável por tecla e por toque | Atende | `CartaoEducativo.tentarFechar`, botão "Entendi", toque fora da caixa | N. Fecha por tecla só depois de 600 ms (`ATRASO_FECHAR_CARTAO_MS`) |
| RF-28 | Sem som agressivo nem tela de punição | Atende | `assets/audio/erro.wav` (volume 0,6 em `GerenciadorAudio.inicializar`); título "Fim da partida" | N checa o texto. Som não é verificável automaticamente (NV só para a parte sonora) |
| RF-29 | >= 21 mensagens, >= 7 por fase, >= 10 e >= 10 | Atende | `bancoDeMensagens.js`: 24 (12/12, 8 por fase) | R, `validar_conteudo.py` |
| RF-30 | Sem marca de instituição real | Atende | remetentes fictícios; `validar_conteudo.py` (28 marcas) | Só o validador Python cobre; nada em `testes/` |
| RF-31 | 3 fases | Atende | `js/dominio/fases.js` | N |
| RF-32 | Fase 1 completa e jogável | Atende | `Jogo.comecarFase`, `Partida` | N joga uma partida inteira |
| RF-33 | ~90 s por fase | Atende | `fases.js` (`duracao_segundos: 90`) | R |
| RF-34 | 3 vidas | Atende | `CONFIG.VIDAS_INICIAIS` | R, N |
| RF-35 | Fim por tempo (vitória) ou vidas (derrota) | Parcial | `Partida.atualizar`, `Partida.verificarDerrota`, `Jogo.tratarEventos` | Defeito: se o tempo zera no mesmo quadro de uma colisão com golpe, o jogo trava (item C-1). R e N cobrem os dois desfechos normais |
| RF-36 | HUD com pontos, vidas e tempo | Atende | `Interface.atualizarHud` | N |
| RF-37 | Pausar | Atende | `Jogo.pausar/continuar`; teclas Esc e P; pausa ao esconder a aba | N (Esc) |
| RF-38 | Histórico por partida | Atende | `Partida.paraRegistro`; `Repositorio.salvarPartida` | R, N |
| RF-39 | 50 partidas por jogador | Atende | `Repositorio.aplicarRetencao` | R |
| RF-40 | Ranking com 5 melhores | Atende | `Repositorio.obterRanking` (por fase) | R, N. O doc fala em "5 melhores" no geral; o jogo faz top 5 por fase (RN-21 diz por fase) |
| RF-41 | Ranking persiste | Atende | `Repositorio` (localStorage) | R, N |
| RF-42 | Acertos e erros por sinal | Atende | `Repositorio.acumularDesempenho` | R, N. "Acerto" = golpe evitado por expiração (ver B-8) |
| RF-43 | Tela de diagnóstico | Atende | `Interface.renderizarDiagnostico`, estado `DESEMPENHO` | N |
| RF-44 | Funciona sem localStorage | Atende | `Repositorio.estaDisponivel`, memória de reserva | R. O jogo mantém o ranking na memória (o doc diz "sem ranking") |
| RF-45 | Aviso de privacidade | Atende | `index.html` `.aviso-privacidade` | N. Texto: "Seus dados ficam só neste aparelho. Nada é enviado pela internet." |
| RF-46 | "Apagar meus dados" com confirmação | Atende | `Jogo` ações `apagar`/`confirmar-apagar`; `Repositorio.apagarTudo` | R, N. Apaga os dados de todos os perfis (ver B-7) |
| RF-47 | Nenhum dado pessoal além do apelido | Atende | `Jogador.paraDados` (id, apelido, criadoEm, tutorialVisto, mudo) | Sem teste (revisão de código) |
| RF-48 | Nenhuma requisição de rede | Atende | `grep` sem `fetch/XHR/WebSocket` em código executável | N captura requisições |
| RF-49 | Sons distintos para acerto e erro | Atende | `assets/audio/acerto.wav`, `erro.wav`; `Jogo.tratarEventos` | Sem teste |
| RF-50 | Silenciar áudio | Atende | `GerenciadorAudio.alternarMudo`; botões `data-acao="som"`; `Jogador.mudo` persistido | Sem teste |
| RF-51 | Áudio só após o 1º gesto | Atende | `js/main.js:primeiroGesto` -> `GerenciadorAudio.inicializar` | Sem teste |
| RF-52 | Avatar animado por spritesheet, 4 direções | Atende | `js/grafico/Sprite.js` (`LINHAS`), `assets/sprites/avatar.png` (128x128, 4x4 quadros) | Sem teste |
| RF-53 | Tela de fim com pontos, resultado e jogar de novo | Atende | `Interface.preencherFim`; `index.html` `#tela-fim` | N |

RF sem nenhum teste automatizado em `testes/`: RF-10, 12, 47, 49, 50, 51, 52 (RF-30 só pelo `validar_conteudo.py`; RF-28 só o texto).

---

## 2. Requisitos não funcionais

| ID | Descrição curta | Status | Evidência | Observação |
|---|---|---|---|---|
| RNF-01 | Contraste de texto >= 4,5:1 | Atende | `design/tokens.json`, `css/tokens.css` (razões calculadas por `ferramentas/gerar_tokens.py`) | Todas as cores semânticas >= 6,39:1. Sem teste em `testes/` |
| RNF-02 | Contraste de componentes >= 3:1 | Atende | `--borda` 7,86:1; foco `--destaque` 7,66:1 | idem |
| RNF-03 | Fonte do corpo >= 18 px | Atende | `tokens.css` (`--fonte-minima` 18 px, piso); canvas usa 18 px (`Jogo.medirMensagem`) | Conferido pelo CSS, não por medição em navegador |
| RNF-04 | Textos-chave >= 24 px | Parcial | `--fonte-cartao` 24 px no desktop e 22 px em <= 480 px | O próprio Guia de Estilo prevê 22 px no mobile, contradizendo a letra do RNF-04 (ver B-5). `.cartao-texto` e `.cartao-remetente` herdam 20 px |
| RNF-05 | Alvos >= 48x48 | Atende | `css/jogo.css` `.botao` (min 48/56/64), `.dpad`; N "RNF-05 D-pad 48 px" | N só mede o D-pad |
| RNF-06 | Distinção sem depender de cor | Atende | `Mensagem.desenhar` (ícone + borda contínua/tracejada + cor) | Sem teste sob simulação de daltonismo. Golpe também tem canto arredondado (o Guia de Estilo pede "canto reto") |
| RNF-07 | Legível a 200% de zoom | NV | `css/jogo.css` usa rem e `max-width` | Nenhum teste nem medição |
| RNF-08 | Zero jargão | Parcial | textos de `Interface`, `fases.js`, `sinaisDeAlerta.js` | O sinal S4 se chama "Link estranho ou encurtado"; RN-18 lista "link (isolado)" como proibido (o próprio doc usa "Link estranho" nos wireframes). O `validar_conteudo.py` usa lista de jargão mais curta que a de RN-18 (não inclui url, download, spam, link) |
| RNF-09 | 1ª rodada em <= 3 min por usuário 50+ | NV | exige sessão com pessoa real | Não há registro de sessão no repositório |
| RNF-10 | Ritmo calibrado para 50+, sem exigência < 1,5 s | Atende | `fases.js` intervalos 2400/2000/1800 ms; vida da mensagem 8 s; `CONFIG.VELOCIDADE_AVATAR` 170 | Calibração real depende de teste com usuário (NV) |
| RNF-11 | Foco visível | Atende | `css/tokens.css` `*:focus-visible` (3 px, `--destaque`) | Sem teste |
| RNF-12 | Nada pisca > 3 Hz | Atende | nenhum `@keyframes`; mensagem só esmaece no último segundo (`Mensagem.desenhar`) | Sem teste |
| RNF-13 | Tom respeitoso | Atende | textos revisados por busca (nenhum "é fácil", "basta", "é só") | Sem teste automatizado |
| RNF-14 | Carga <= 3 s a 5 Mbps | NV | tudo local, ~683 KB | Não foi medido |
| RNF-15 | >= 30 FPS por 5 min | NV | loop simples com `requestAnimationFrame` (`Jogo.loop`) | Não foi medido |
| RNF-16 | Resposta ao comando <= 100 ms | Atende | entrada lida a cada quadro (`InputManager.obterDirecao` em `Jogo.loop`) | Por construção |
| RNF-17 | Assets <= 2 MB | Atende | index + css + js + assets somam 683 KB (medido por `du`) | Inclui os `.ttf` |
| RNF-18 | Cartão em <= 300 ms | Atende | `Jogo.tratarEventos` -> `abrirCartao` no mesmo quadro | Por construção; N espera 300 ms e confirma |
| RNF-19 | localStorage <= 1 MB | Atende | retenção de 50 partidas (`CONFIG.RETENCAO_PARTIDAS`) | Estimativa do doc (~55 KB); não medido |
| RNF-20 | Chrome, Firefox e Edge | NV | N roda só em Chromium | Firefox e Edge não testados |
| RNF-21 | 320 a 1920 px sem rolagem horizontal | Atende | N verifica 320 e 375 px | 1920 px não testado |
| RNF-22 | Abre por duplo clique | Atende | scripts clássicos, namespace `VD`, sem módulos; N abre por `file://` | AR-06 verificado: nenhum `import/export` |
| RNF-23 | Zero dependência externa | Atende | fonte em `assets/fontes/*.woff2` (`@font-face` em `tokens.css`) | N: zero requisições |
| RNF-24 | Retrato e paisagem | NV | `css/jogo.css` usa `dvh` e media queries | Sem teste de rotação |
| RNF-25 | Só o apelido | Atende | `Jogador.paraDados` | idem RF-47 |
| RNF-26 | Zero requisições | Atende | N | |
| RNF-27 | Só localStorage | Atende | só `js/servicos/Repositorio.js` cita `localStorage` | Há reserva em memória quando indisponível |
| RNF-28 | Sem cookies/rastreadores | Atende | `grep cookie|sessionStorage|indexedDB` sem resultado | |
| RNF-29 | Eliminação em <= 2 cliques | Atende | `apagar` + `confirmar-apagar` | N "em 2 cliques" |
| RNF-30 | Apelido como texto puro | Atende | `Interface` usa `textContent` | N com `<b>Oi</b>` |
| RNF-31 | Conteúdo em arquivo de dados | Atende | `js/dominio/bancoDeMensagens.js` (só dados) | |
| RNF-32 | Uma classe por arquivo, nenhuma > 200 linhas | Parcial | uma classe por arquivo: sim. Mas `js/Jogo.js` tem 463 linhas e `js/interface/Interface.js` 275 | SHOULD |
| RNF-33 | Só o InputManager lê tecla/toque | Parcial | `js/main.js:comecar` registra `keydown`/`pointerdown` em `window` (desbloqueio do áudio) | Fora do InputManager e das duas fontes; o `grep` do AR-01 acusaria `main.js` |
| RNF-34 | Nomes em português, sem abreviação obscura | Atende | revisão dos identificadores | Subjetivo |
| RNF-35 | Todo pacote da EAP gera >= 1 commit | Não atende | `git log`: 9 commits, todos de 02/12/2026 | Planejado: 59 pacotes. O histórico tem 1 commit grosso para o jogo todo |
| RNF-36 | Tolerância a localStorage indisponível | Atende | `Repositorio.estaDisponivel/gravar` | R. Comentário do código cita "RNF-34" (ver C-2) |
| RNF-37 | Tolerância a falha de áudio | Atende | `GerenciadorAudio.tocar` (try/catch e promessa tratada) | Sem teste. Comentário cita "RNF-35" |
| RNF-38 | Zero erros no console | Atende | N "zero erros no console" | Rótulo no teste: "RNF-35" |
| RNF-39 | Recuperação de JSON corrompido | Atende | `Repositorio.ler` | R. Comentário cita "RNF-36" |

---

## 3. Regras de negócio

### 3a. Catálogo (RN-01..24)

| ID | Descrição curta | Status | Evidência | Observação |
|---|---|---|---|---|
| RN-01 | Apelido 2 a 20 (com trim) | Atende | `Jogador.validarApelido` | Mensagens: doc "O apelido precisa ter entre 2 e 20 letras"; código separa em "pelo menos 2" e "no máximo 20". Conta unidades UTF-16 (emoji conta 2) |
| RN-02 | Apelido único | Atende | `Jogador.validarApelido` (sem distinguir maiúscula/minúscula, pt-BR) | Vive em `Jogador`, não em `Repositorio` como diz o doc; `Repositorio.salvarJogador` não impõe unicidade. Texto da mensagem difere (B-9) |
| RN-03 | Tutorial automático | Atende | `Jogo.selecionarJogador` | |
| RN-04 | "Pular" visível desde o 1º segundo | Atende | `index.html` | |
| RN-05 | Golpe = ao menos 1 sinal | Atende | dados (`bancoDeMensagens.js`) | Regra é de conteúdo; verificada por `validar_conteudo.py` |
| RN-06 | Golpe com exatamente 1 sinal; legítima sem sinal | Atende | `validar_conteudo.py` (`ck_mensagem_sinal`); R | Sem guarda em tempo de execução: golpe sem sinal quebraria `Partida.registrarErro` |
| RN-07 | Sem marca real | Atende | `validar_conteudo.py` | |
| RN-08 | Sem sobreposição | Atende | `Cenario.posicaoLivre` | R |
| RN-09 | +10 pontos | Atende | `CONFIG.PONTOS_POR_ACERTO`, `Partida.registrarAcerto` | R |
| RN-10 | -1 vida, sem perder pontos | Atende | `Partida.registrarErro` | R |
| RN-11 | 3 vidas | Atende | `CONFIG.VIDAS_INICIAIS` | R |
| RN-12 | 90 s | Atende | `fases.js` | |
| RN-13 | Vitória: tempo 0 com vida | Parcial | `Partida.atualizar` | Mesmo defeito de RF-35 (C-1) |
| RN-14 | Derrota: vidas 0 (após o cartão) | Atende | `Partida.verificarDerrota`, `Jogo.abrirCartao` | R |
| RN-15 | Intervalo >= 1500 ms | Atende | `fases.js` (1800 a 2400); validador | Sem guarda em tempo de execução. A 1ª mensagem aparece em `intervalo x 0,5` (0,9 a 1,2 s após o início: não é intervalo entre surgimentos) |
| RN-16 | Cartão obrigatório, <= 300 ms, não desativável | Atende | `Jogo.abrirCartao`; fechamento só depois de 600 ms | N |
| RN-17 | Sem punição agressiva | Atende | N (texto); cartão com borda tracejada vermelha, sem tela vermelha | Som suave: NV (não audível aqui) |
| RN-18 | Sem jargão | Parcial | ver RNF-08 | "Link estranho ou encurtado" |
| RN-19 | Sem linguagem condescendente | Atende | busca por "basta", "é só", "é fácil", "simples!" | "perguntas simples" aparece só dentro de uma mensagem de golpe da fase 2 |
| RN-20 | 50 partidas por jogador | Atende | `Repositorio.aplicarRetencao` | R |
| RN-21 | Top 5 por fase, desempate por data, sem abandonadas | Atende | `Repositorio.obterRanking` | R |
| RN-22 | Desempenho acumulado, sobrevive à retenção | Atende | `Repositorio.acumularDesempenho` (chave `vd_desempenho` separada) | R |
| RN-23 | Eliminação em <= 2 cliques, com confirmação | Parcial | `Repositorio.apagarTudo` | Apaga todos os perfis do aparelho, não só "os seus dados"; não existe `apagarJogador()` (B-7) |
| RN-24 | Degradação graciosa, aviso uma única vez | Parcial | `Jogo.iniciar` (`#aviso-armazenamento`) | O aviso é uma faixa permanente, não "uma única vez"; ranking segue funcionando na memória (B-6) |

### 3b. Tabelas de decisão

| ID | Descrição curta | Status | Evidência | Observação |
|---|---|---|---|---|
| TD-01 | Tratamento de colisão (R1..R4) | Parcial | `Partida.verificarColisoes`, `Jogo.abrirCartao` | R3 e R4 corretos (cartão também na última vida). A4 "registrar acerto no sinal" em colisão legítima não existe: o acerto por sinal só nasce quando um golpe expira (B-8). Mais o defeito C-1 |
| TD-02 | Validação do apelido (R1..R4) | Atende | `Jogador.validarApelido`; `Interface.mostrarErroApelido` (foca o campo, A5) | |
| TD-03 | Encerramento (vitória, derrota, abandono) | Atende | `Jogo.sairDaPartida` (abandono grava histórico e desempenho, fora do ranking), `Repositorio.obterRanking` | R (abandonada fora do ranking). A9 "voltar ao menu" vai para a escolha de fase |

---

## 4. UML

### 4a. Diagrama de classes (`uml/02-diagrama-de-classes.md`)

| Elemento | Descrição curta | Status | Evidência | Observação |
|---|---|---|---|---|
| Jogo | loop + estado | Parcial | `js/Jogo.js` | Sem `atualizar`/`desenhar` privados (há `loop`, `desenharPartida`); tem `Interface`, `CartaoEducativo`, dois `Cenario`, tutorial, imagens |
| InputManager | entrada | Atende | `js/entrada/InputManager.js` | Extras: `definir`, `emitir`, `aoAcionar` |
| FonteDeEntrada | interface | Parcial | convenção (duck typing) | Não existe como código; `conectar/desconectar` implementados nas duas fontes |
| TecladoInput | teclado | Atende | `js/entrada/TecladoInput.js` | |
| ToqueInput | toque | Parcial | `js/entrada/ToqueInput.js` | Usa Pointer Events (`aoTocar(PointerEvent)`); doc diz `TouchEvent` |
| Jogador | perfil | Parcial | `js/modelo/Jogador.js` | `validarApelido` é estático e devolve texto ou `null` (doc: instância, boolean); atributo extra `mudo`; `criadoEm` é string ISO (doc: Date) |
| Avatar | boneco | Parcial | `js/grafico/Avatar.js` | `velocidade` é número (doc: Vetor2D); `mover(direcao, dt, limites)` com 3 argumentos; `limitarAoCenario` é público; extras `escala`, `distanciaPercorrida`, `centralizar` |
| Sprite | animação | Atende | `js/grafico/Sprite.js` | `desenhar(ctx, x, y, escala)`; extras `linha`, `andando` |
| Mensagem | mensagem ativa | Atende | `js/modelo/Mensagem.js` | Extras: `remetente`, `layout`, `idade`, `envelhecer`, `medir`, `quebrar` |
| SinalDeAlerta | sinal | Atende | `js/modelo/SinalDeAlerta.js` | Extra: `indice`, `catalogo` |
| Fase | fase | Parcial | `js/modelo/Fase.js` | `sortearMensagem(idsEmUso, aleatorio)`; `bancoDeMensagens` guarda objetos de dados, não `Mensagem[]` |
| Partida | rodada | Parcial | `js/modelo/Partida.js` | `atualizar(dt, direcao)`; `verificarColisoes(eventos)`; mapas por sinal são objetos; não contém `CartaoEducativo`; extras `gerarMensagem`, `verificarDerrota`, `finalizar`, `paraRegistro` |
| DetectorColisao | AABB | Atende | `js/nucleo/DetectorColisao.js` | |
| CartaoEducativo | cartão | Parcial | `js/interface/CartaoEducativo.js` | `exibir(mensagem, vidas, aoFechar)`; sem `desenhar(ctx)` (é HTML); pertence ao `Jogo`; extra `tentarFechar` |
| Cenario | área de jogo | Parcial | `js/grafico/Cenario.js` | `posicaoLivre(largura, altura, ocupados, aleatorio)`; `desenhar(ctx, corBase)` |
| DesempenhoPorSinal | associativa | Atende | `js/modelo/DesempenhoPorSinal.js` | Extra: `paraDados`; `incrementar*(n)` |
| Repositorio | fachada | Parcial | `js/servicos/Repositorio.js` | `obterRanking(numeroFase, limite)`; `aplicarRetencao(todas, idJogador)` é público e devolve lista; `estaDisponivel` público; extras `obterJogador`, `definirPerfilAtivo`, `obterPerfilAtivo`, `acumularDesempenho` |
| GerenciadorAudio | som | Parcial | `js/servicos/GerenciadorAudio.js` | Usa `HTMLAudioElement`, não `AudioBuffer`; extra `definirMudo` |
| TipoMensagem, Direcao, Comando, EstadoJogo, ResultadoPartida | enums | Atende (5) | `js/nucleo/constantes.js` | Valores idênticos ao doc (`EstadoJogo` com os mesmos 9 nomes) |
| Vetor2D, Retangulo | tipos auxiliares | Atende (2) | `js/nucleo/Vetor2D.js`, `Retangulo.js` | `Retangulo` ganhou `expandir` |
| Não previstas no doc | — | — | `VD.Interface` (`js/interface/Interface.js`), `VD.CONFIG` | Classe de telas e constantes do motor |

Relacionamento: `Partida ◆── CartaoEducativo` — **Não atende**: o cartão pertence ao `Jogo` (`Jogo.constructor`), não à `Partida`. Os demais relacionamentos (Jogo ◆ Cenario/InputManager, Jogo ◇ Partida, Partida ◇ Jogador, Partida ◆ Avatar/Mensagem, Avatar ◆ Sprite, Mensagem -> 0..1 Sinal, associativa Jogador x Sinal) batem.

Padrões do doc: Strategy (`InputManager` + fontes), Facade (`Repositorio`), Game Loop (`Jogo.loop`), State (`EstadoJogo` + `Jogo.trocarEstado`) existem. Object Pool (opcional) não foi usado.

### 4b. Máquina de estados (`05-maquina-de-estados.md`: 13 estados, 31 transições) contra `VD.EstadoJogo` (9 estados)

| Estado do doc | Status | Equivalente real | Observação |
|---|---|---|---|
| CARREGANDO | Não atende | — | Não há estado; imagens carregam de forma assíncrona e o loop já roda |
| SELECAO_PERFIL (doc) | Parcial | `MENU` | Mesma tela (perfil), nome trocado. Em `constantes.js`: `MENU` = "tela de perfil" |
| CRIACAO_PERFIL | Não atende | — | Criação é o formulário da mesma tela; sem estado próprio (T04/T05/T07) |
| MENU (doc) | Não atende | — | Não existe menu principal intermediário; as ações estão em `SELECAO_PERFIL` (real) |
| SELECAO_FASE | Parcial | `SELECAO_PERFIL` | Nome trocado: o estado real `SELECAO_PERFIL` é a escolha de fase com perfil ativo |
| TUTORIAL | Atende | `TUTORIAL` | T15/T16 ok (vai à escolha de fase) |
| JOGANDO | Atende | `JOGANDO` | T22 ok |
| PAUSADO | Atende | `PAUSADO` | T19/T20 ok. T21 "sair" vai à escolha de fase (doc: MENU). Extra: pausa automática ao esconder a aba |
| FEEDBACK | Atende | `FEEDBACK` | T23, T24 e T25 ok (cartão na última vida) |
| FIM_DE_PARTIDA | Atende | `FIM_DE_PARTIDA` | T26 ok, salvo o defeito C-1. T27 "jogar de novo" inicia a mesma fase direto (doc: passa por SELECAO_FASE); T28 "Escolher outra fase" |
| RANKING | Atende | `RANKING` | T29: "Voltar" retorna ao estado anterior (`estadoAntesDoRanking`), não sempre ao MENU |
| DESEMPENHO | Atende | `DESEMPENHO` | |
| PRIVACIDADE | Não atende | — | O aviso é um parágrafo na tela de perfil; T13/T30 não existem. "Apagar dados" é diálogo sobre a tela de perfil e termina em `MENU` (= SELECAO_PERFIL do doc, o que bate com T30) |

### 4c. Casos de uso

| ID | Status | Observação |
|---|---|---|
| UC-01 a UC-07, UC-09 a UC-12 | Atende | Todos têm fluxo correspondente no jogo (alto nível) |
| UC-08 Aprender um sinal | Parcial | O fluxo de exibir nome/exemplo/explicação existe (tutorial e cartão), mas nada "registra exposição" ao sinal (não há dado nem campo para isso) |

### 4d. Componentes e implantação (`06-componentes-e-implantacao.md`)

| Item | Status | Evidência / observação |
|---|---|---|
| AR-01 só o InputManager registra ouvintes de teclado/toque | Parcial | `js/main.js` registra `keydown`/`pointerdown` |
| AR-02 só o Repositorio acessa localStorage | Atende | `grep` encontra só `Repositorio.js` |
| AR-03 `Partida` não toca no DOM | Atende | nenhum `document` em `Partida.js` |
| AR-04 conteúdo em arquivo de dados | Atende | `bancoDeMensagens.js` |
| AR-05 sem `fetch/XMLHttpRequest/WebSocket` | Parcial | O `grep` literal do doc retorna 1 linha: comentário em `js/servicos/GerenciadorAudio.js` ("...Web Audio com fetch()..."). Código executável está limpo |
| AR-06 sem `import/export` | Atende | `grep` vazio |
| Estrutura de pastas e nomes de arquivo | Parcial (divergência de nomes; a estrutura real está na §5 do documento de componentes) | Camadas existem, mas com outros nomes e agrupamento |
| Implantação (local, `file://`, repositório) | Atende | N abre por `file://`; sem servidor |

---

## 5. Modelagem de dados

| Item | Status | Evidência | Observação |
|---|---|---|---|
| JOGADOR (5 campos) | Atende | `Jogador.paraDados`: `id, apelido, criadoEm, tutorialVisto, mudo` | Mapeamento camelCase conforme o dicionário |
| PARTIDA (9 campos) | Atende | `Partida.paraRegistro` | `erros` limitado a 3; `duracaoSegundos` entre 1 e 300 |
| DESEMPENHO_POR_SINAL | Atende | `DesempenhoPorSinal.paraDados`; chave composta `idJogador|codigoSinal` em `Repositorio.acumularDesempenho` | |
| FASE (dado fixo) | Atende | `js/dominio/fases.js` | Campos extras `prioridade`, `sinais_predominantes`; valores diferentes dos do DDL (B-1) |
| SINAL_DE_ALERTA (dado fixo) | Atende | `js/dominio/sinaisDeAlerta.js` | Nomes e textos diferentes dos do DDL (B-2) |
| MENSAGEM (dado fixo) | Parcial | `js/dominio/bancoDeMensagens.js` | `id_mensagem` é `F1-G01` (doc: UUID, exemplo `m-f1-007`) |
| Chaves do localStorage | Atende | `vd_esquema`, `vd_jogadores`, `vd_partidas`, `vd_desempenho`, `vd_perfil_ativo` | idêntico ao §2.2 |
| Dados de domínio fora do localStorage | Atende | `Repositorio` só grava o que o jogador produz | |
| `vd_esquema` com migração | Parcial | `Repositorio.constructor` só grava "1.0" se ausente | Não há ramo "diferente -> migrar ou reiniciar" |
| Compensação: PK única verificada pelo Repositorio | Parcial | unicidade no `Jogador.validarApelido` | Ver RN-02 |
| Compensação: FK válida na gravação de partida | Não atende | `Repositorio.salvarPartida` não confere o jogador | `obterRanking` ignora partidas órfãs |
| Compensação: `apagarJogador()` em cascata | Não atende | só existe `apagarTudo()` | Ver B-7 |
| Compensação: CHECK em `regrasDeNegocio.js` | Parcial | validações em `Jogador.validarApelido` e `Partida.paraRegistro` | Arquivo citado não existe |
| Consumo de localStorage <= 1 MB | Atende | retenção de 50 partidas | Estimativa, não medida |

---

## 6. Guia de estilo, manual da marca, paleta, wireframes

| Item | Status | Evidência | Observação |
|---|---|---|---|
| 16 cores base/semânticas/cenário/arte | Atende | `css/tokens.css` = `04-paleta-e-tipografia.md` (hex e razões idênticos) | Gerado por `ferramentas/gerar_tokens.py` a partir de `design/tokens.json` |
| Fonte Atkinson Hyperlegible, local, com fallback | Atende | `tokens.css` `@font-face` (`assets/fontes/*.woff2`); `--fonte-principal`; `OFL.txt` presente | Canvas usa `VD.Mensagem.FAMILIA` com a mesma pilha |
| Escala tipográfica (40/32/28/24/24/20/18; mobile 32/26/24/22/20/18/18) | Atende | `tokens.css` | Piso de 18 px respeitado |
| `line-height` 1,6; `letter-spacing` 0,02em; 60ch | Atende | `css/jogo.css` (`body`, `.explicacao`) | |
| Alvos: primário 64/56, secundário 56/48, D-pad 64 | Atende | `tokens.css` + `jogo.css` | |
| Campo de entrada 56 px (mobile 52) | Parcial | `jogo.css` usa `--alvo-primario` (64/56) | Maior que o previsto, não menor |
| Foco 3 px sólido `--destaque`, offset 2 px | Atende | `tokens.css` | |
| Estado hover (escurece 10%) | Parcial | `.botao:hover { background: var(--cenario) }`; primário `brightness(1.15)` | Primário clareia em vez de escurecer |
| Estado pressionado (escurece 20%) | Não atende | nenhuma regra `:active` | |
| Estado desabilitado (opacidade 50% + cadeado) | Não atende | nenhuma regra `:disabled`; o botão "Próximo" do tutorial usa o visual padrão do navegador | |
| Sem piscar; transições <= 200 ms; `prefers-reduced-motion` | Atende | `tokens.css` | |
| Sprite 32x32, escala inteira 2, `image-rendering: pixelated` | Atende | `CONFIG.TAMANHO_QUADRO/ESCALA_SPRITE`; `tokens.css` | |
| Paleta por sprite <= 8 cores | Parcial | `assets/sprites/avatar.png` tem 9 cores com transparência > 0 | Os demais sprites têm 2 a 4 |
| Golpe "canto reto" | Parcial | `Mensagem.retanguloArredondado` serve às duas | Ícone e borda tracejada seguem o guia |
| Diagnóstico: ponto fraco "barra vazada + último na lista" | Parcial | `Interface.renderizarDiagnostico` | O jogo lista "Preste mais atenção" primeiro; wireframe mostra "Você reconhece bem" primeiro. Barra é a mesma para os dois |
| Logo: horizontal é o "padrão" | Parcial | `index.html` usa `simbolo.svg` 72 px + título em HTML | Símbolo cumpre o mínimo de 24 px |
| Favicon | Atende | `<link rel="icon" href="assets/marca/favicon.svg">` | |
| Wireframe Tela 1 (perfil) | Parcial | `#tela-perfil` | Tem perfis, apelido, aviso, ranking e apagar. "Meu desempenho" não está nesta tela (está em `#tela-fases`); aviso diz "neste aparelho" (wireframe: "neste computador"); mobile do wireframe pede 16 px, o jogo usa 18 px (correto) |
| Wireframe Tela 2 (tutorial) | Atende | `#tela-tutorial` | 6 passos, "Passo 1 de 6", pular visível, "Próximo" travado até andar |
| Wireframe Tela 3 (jogo) | Atende | `#tela-jogo` | HUD com vidas, tempo, pontos; Pausar; D-pad |
| Wireframe Tela 4 (cartão) | Atende | `#cartao` | Título "Esta era falsa", mensagem repetida, "O sinal era:", explicação, "Entendi", vidas |
| Wireframe Tela 5 (fim) | Atende | `#tela-fim` | Ordem pontuação, diagnóstico, ranking, como previsto. Botões: "Jogar de novo" e "Escolher outra fase" (wireframe: "Menu") |
| Telas 6 (escolha de fase), 7 (menu), 8 (privacidade) do mapa de navegação | Parcial | `#tela-fases` existe; 7 e 8 não | Ranking e desempenho existem como telas próprias (`#tela-ranking`, `#tela-desempenho`), que os wireframes não desenham |

---

## 7. Plano de testes (47 casos) contra testes automatizados

Critério: "Auto" = há verificação equivalente em `R` ou `N` (ou ferramenta de `ferramentas/`); "Parcial" = só parte do roteiro; "Sem" = nada automatizado.

| CT | Caso | Cobertura | Teste correspondente |
|---|---|---|---|
| CT-01 | Apelido (valor limite) | Parcial | R "RF-05/RN-01/RN-02" (testa 0, 1, 21 e repetido; não testa 2 e 20 como aceitos) |
| CT-02 | Múltiplos perfis | Auto | N "RF-02 dois perfis coexistem" |
| CT-03 | Troca de perfil | Parcial | N usa o botão "trocar" mas não confere ranking por perfil |
| CT-04 | Tutorial na 1ª execução | Auto | N "RF-06" |
| CT-05 | Pular tutorial | Auto | N "RF-09" |
| CT-06 | 5 sinais | Auto | N "RF-08" |
| CT-07 | Movimento por teclado | Parcial | N "RF-11" (setas); WASD sem teste |
| CT-08 | Movimento por toque | Parcial | N "RF-13" (D-pad aparece, 48 px); movimento por toque sem teste |
| CT-09 | Limites | Auto | R "RF-14" |
| CT-10 | Diagonal | Auto | R "RF-16" |
| CT-11 | Geração e classificação | Auto | R "RF-17", "Fase: proporção de golpes", "RF-29/19"; N "RF-17" |
| CT-12 | Colisão legítima | Auto | R "RF-21"; N |
| CT-13 | Colisão golpe | Auto | R "RF-22"; N |
| CT-14 | Expiração | Auto | R "RF-24" |
| CT-15 | Cartão educativo | Parcial | N "RF-25/26/27" (um sinal; os 5 não) |
| CT-16 | Sem punição agressiva | Parcial | N "RN-17" (texto); som e visual não |
| CT-17 | Cartão na última vida | Auto | R "RF-35/RN-14"; N "tres golpes = derrota" |
| CT-18 | Banco de conteúdo | Auto | R "RF-29/19" + `validar_conteudo.py` |
| CT-19 | Fases e Fase 1 completa | Auto | N "RF-31" e partida completa |
| CT-20 | Duração e cronômetro | Auto | R "RF-33/35/RN-13"; N "RF-36" |
| CT-21 | Vidas e HUD | Auto | N "RF-34", "RF-22" |
| CT-22 | Desfecho e pausa | Parcial | R, N (vitória, derrota, Esc); "Sair da partida" (abandono) sem teste |
| CT-23 | Registro da partida | Auto | R "RF-38/41"; N "RF-38" |
| CT-24 | Retenção de 50 | Auto | R "RF-39" |
| CT-25 | Ranking e desempate | Auto | R "RF-40/RN-21" |
| CT-26 | Persistência entre sessões | Auto | R; N "RF-41" |
| CT-27 | Diagnóstico por sinal | Auto | R "RF-42"; N "RF-43" |
| CT-28 | Apagar meus dados | Auto | R "RF-46"; N |
| CT-29 | Sem tráfego de rede | Auto | N "RF-48/RNF-23" |
| CT-30 | Efeitos sonoros | Sem | — |
| CT-31 | Animação por spritesheet | Sem | — |
| CT-32 | Tela de fim | Auto | N "RF-35 ... RF-53" |
| CT-33 | Contraste | Parcial | `ferramentas/gerar_tokens.py` calcula e falha se violar; não está em `testes/` |
| CT-34 | Tipografia | Parcial | `gerar_tokens.py` garante o piso de 18 px nos tokens; sem medição no navegador |
| CT-35 | Alvos táteis | Parcial | N "RNF-05" (só D-pad) |
| CT-36 | Daltonismo | Sem | — |
| CT-37 | Zoom 200% | Sem | — |
| CT-38 | Foco visível | Sem | — |
| CT-39 | Tempo de carga | Sem | — |
| CT-40 | FPS | Sem | — |
| CT-41 | Navegadores | Sem | só Chromium |
| CT-42 | Responsividade | Parcial | N "RNF-21" (320 e 375 px) |
| CT-43 | Execução offline `file://` | Auto | N "RNF-22" e "RNF-23" |
| CT-44 | localStorage indisponível | Auto | R "RF-44/RN-24" |
| CT-45 | Áudio bloqueado | Sem | — |
| CT-46 | Dados corrompidos | Auto | R "RNF-36" (doc: RNF-39) |
| CT-47 | Usuário real 50+ | Sem | Manual por natureza; sem registro no repositório |

Contagem: Auto = 26 (CT-02, 04, 05, 06, 09, 10, 11, 12, 13, 14, 17, 18, 19, 20, 21, 23, 24, 25, 26, 27, 28, 29, 32, 43, 44, 46). Parcial = 11 (CT-01, 03, 07, 08, 15, 16, 22, 33, 34, 35, 42). Sem = 10 (CT-30, 31, 36, 37, 38, 39, 40, 41, 45, 47). Soma 47.

---

## 8. Divergências classificadas

### (A) Estado desatualizado

**Corrigidos nos documentos em 02/12/2026:**

| Documento | Correção |
|---|---|
| `docs/README.md` | Estrutura por tema, data, números do projeto, links para o código e para este relatório |
| `dados/04-dicionario-de-dados.md` | Caminhos reais (`js/servicos/Repositorio.js`, `Jogador.validarApelido`, `Partida.paraRegistro`) e as compensações que não foram implementadas (FK, eliminação em cascata) |
| `regras/01-catalogo-de-regras-de-negocio.md` | "Onde vive" e a tabela de rastreabilidade com os arquivos reais |
| `uml/06-componentes-e-implantacao.md` | Nova §5 com a estrutura implementada; aviso na §3 (estrutura planejada); verificação do AR-05 |
| `testes/01-plano-de-testes.md` | Abordagem automatizada, critério de entrada cumprido e o registro de execução |
| `analise/entrevistas/E02-…`, `E03-…` | PEN-07, PEN-08 e PEN-10 resolvidas, com a evidência |
| `encerramento/03-relatorio-final-UNISUAM.md` | Checklist de entrega cumprido; o relatório entregue está em `docs/relatorio/` |
| `ferramentas/*.py`, `js/dominio/*.js` | Comentários que citavam caminhos de documento antigos |

**Dependem de confirmação do Ronivaldo (não alterados):**

| Documento | O que falta confirmar |
|---|---|
| `gestao/03-termo-de-abertura-do-projeto-TAP.md`, `04-declaracao-de-escopo.md`, `05-EAP-…` | Status "⏳ Aguardando aprovação/assinatura": aprovação é ato humano. O cronograma já marca o TAP como assinado (M0), uma contradição interna |
| `gestao/07-cronograma.md` §8 | Marcos M1 a M9 sem data real de cumprimento; o Git não traz evidência das datas |
| `gestao/13-registro-de-riscos.md`, TAP (PR-01 a PR-10), demais `PEN-xx` | Pendências e premissas com resolução prevista em marcos já vencidos |
| `encerramento/01-termo-de-encerramento.md` | Modelo a preencher: depende do aceite do orientador, da frequência e do CT-47 |
| `encerramento/02-licoes-aprendidas.md` §2 | Lições da execução em branco. Candidatas: documento e código divergiram em nomes e valores (fases, sinais, estados); o defeito C-1 só apareceu lendo o código contra a TD-01; a numeração de RNF nos comentários do código divergiu do catálogo |
| `analise/prototipos/01-wireframes.md` | "Meu desempenho" está na tela de escolha de fase; não existem as telas T7 (Menu) e T8 (Privacidade); existem Ranking e Meu desempenho; o botão da tela 5 é "Escolher outra fase" |

### (B) Divergência de decisão: o jogo faz diferente do especificado

Cada linha pede uma decisão: ajustar o documento ao jogo ou o jogo ao documento.


| # | O doc diz | O jogo faz | Observação / sugestão |
|---|---|---|---|
| B-1 | DDL (`03-modelo-fisico-e-DDL.md` seed de `fase`): intervalos 2200/1900/1600 ms e golpes 40%/50%/60%; ambientes "SMS e aplicativos de mensagem", "Feed de rede social" | `fases.js`: 2400/2000/1800 ms; 40%/45%/50%; ambientes "Aplicativo de mensagens do celular", "Mural de uma rede social", "Caixa de entrada de e-mail" | Decidir qual é a verdade. O comentário de `fases.js` diz que os valores seriam ajustados após o teste com usuário (NV: não há registro do teste). Se foi ajuste intencional, alinhar o DDL |
| B-2 | DDL, Dicionário e Wireframes: S1 "Pressa demais", S2 "Pede senha ou código", S4 "Link estranho", S5 "Quem mandou não confere" e explicações próprias. Visão e Escopo: S1 "Urgência artificial", S5 "Remetente que não confere" | `sinaisDeAlerta.js` segue a Visão/Escopo (S1 "Urgência artificial", S2 "Pedido de senha ou código", S4 "Link estranho ou encurtado", S5 "Remetente que não confere") com explicações diferentes das do DDL | Os próprios docs divergem entre si. Recomendação: tratar a Visão como autoridade e alinhar DDL e wireframes ao jogo |
| B-3 | Máquina de Estados: 13 estados (CARREGANDO, CRIACAO_PERFIL, MENU, SELECAO_FASE, PRIVACIDADE) e 31 transições; no mesmo doc a seção 5 do Diagrama de Classes lista 9 estados | `VD.EstadoJogo` com 9 estados, e nomes trocados: `MENU` = tela de perfil, `SELECAO_PERFIL` = escolha de fase | Os dois documentos já se contradizem. Decidir se a máquina de estados é atualizada para os 9 reais (recomendado) ou o código ganha os estados faltantes. T21, T27, T28, T29 também diferem (ver 4b) |
| B-4 | RN-18 proíbe "link (isolado)"; Wireframes e DDL já nomeiam o sinal "Link estranho" | S4 se chama "Link estranho ou encurtado" | Decidir: manter o termo (ele é familiar ao público) e ajustar RN-18, ou trocar para "Endereço estranho ou encurtado". Em qualquer caso, alinhar `validar_conteudo.py` à lista de RN-18 |
| B-5 | RNF-04: textos-chave (cartão, instruções) >= 24 px | Em <= 480 px a explicação do cartão cai para 22 px (o Guia de Estilo e a Paleta aceitam 22 px no mobile) | Contradição entre RNF-04 e Guia de Estilo. Decidir: relaxar o RNF para "24 px no desktop, 22 px no mobile" ou subir o token mobile para 24 px |
| B-6 | RN-24 / RF-44: sem localStorage o jogo funciona "sem ranking" e avisa "uma única vez" | Funciona com ranking e desempenho guardados na memória até fechar a aba; a faixa de aviso fica visível o tempo todo | Comportamento melhor que o especificado; ajustar o doc ou o código |
| B-7 | RN-23: "o jogador pode apagar todos os **seus** dados"; Dicionário: `apagarJogador()` com cascata | Só existe `apagarTudo()`: apaga todos os perfis do aparelho, e o botão fica só na tela de perfil | Em computador compartilhado (vários perfis) um usuário apaga os dados dos outros. Decidir: eliminação por perfil (implementar `apagarJogador`) ou eliminação total (ajustar RN-23 e o diálogo) |
| B-8 | TD-01 R2 A4: legítima coletada "registra acerto no sinal" | Acerto por sinal só nasce quando um golpe some sem ser tocado (`Partida.atualizar`); legítima não tem sinal. Está de acordo com o Dicionário ("acertos = evitou golpes") | Texto da TD-01 contradiz o Dicionário. Recomendação: corrigir a TD-01 |
| B-9 | TD-02/RN-01/RN-02: mensagens "O apelido precisa ter entre 2 e 20 letras" e "Este apelido já está sendo usado. Escolha outro." | Mensagens separadas por caso (por exemplo "Já existe alguém com esse apelido. Escolha o seu nome na lista acima ou use outro apelido."); unicidade ignora maiúsculas | Texto é decisão de UX; a regra sem distinguir maiúsculas é mais estrita que `UNIQUE(apelido)` |
| B-10 | RF-04: trocar de perfil "a qualquer momento pelo menu" | Só na tela de escolha de fase | Decidir se basta, ou se o menu de pausa deve oferecer a troca |
| B-11 | RF-09/RN-04: botão "Pular tutorial" | Rótulo "Pular instruções" (e "Ver as instruções de novo") | Provável escolha de linguagem; confirmar |
| B-12 | `Partida ◆── CartaoEducativo`; `CartaoEducativo.desenhar(ctx)` | O cartão é HTML, pertence ao `Jogo` | Decisão deliberada registrada no próprio código (acessibilidade); atualizar o diagrama |
| B-13 | RNF-32: nenhuma classe > 200 linhas | `Jogo.js` 463 linhas, `Interface.js` 275 | SHOULD. Dividir ou relaxar |
| B-14 | RNF-35: >= 1 commit por pacote da EAP | 9 commits, todos em 02/12/2026 | Ato consumado; registrar como lição ou desvio aceito |
| B-15 | RNF-33/AR-01: só o `InputManager` registra ouvintes de teclado e toque | `js/main.js` registra `keydown`/`pointerdown` para desbloquear o áudio (RF-51) | Mover para uma fonte de entrada ou aceitar a exceção no AR-01 |
| B-16 | Guia de estilo: desabilitado = opacidade 50% + cadeado; pressionado = escurece 20%; hover escurece 10%; golpe com canto reto; avatar <= 8 cores | Sem estilo de `:disabled` nem `:active`; hover do primário clareia; golpe arredondado; avatar com 9 cores | Pequenos ajustes de CSS/arte ou revisão do guia |
| B-17 | DDL/Dicionário: `id_mensagem` UUID (`m-f1-007`); `vd_esquema` com migração; FK validada ao gravar partida | `F1-G01`; sem migração; sem validação de FK | Ajustar o doc ou implementar |
| B-18 | Wireframe 5: pontos fortes primeiro, fracos depois; Guia: ponto fraco "último na lista" | `renderizarDiagnostico` lista "Preste mais atenção" primeiro | Escolha pedagógica plausível; confirmar |
| B-19 | RNF-20, 24, 07, 14, 15, RNF-09 | Sem verificação possível aqui (só Chromium; sem medição; sem teste com usuário 50+) | Pendências de validação manual, ver NV na seção 2 |

### (C) Achados adicionais (defeitos e inconsistências de rastreabilidade)

**C-1. Defeito: travamento quando o tempo zera no mesmo quadro de uma colisão com golpe**
- Onde: `js/modelo/Partida.js:atualizar` e `js/Jogo.js:tratarEventos`/`abrirCartao`.
- Mecanismo: se `verificarColisoes` devolve `ERRO` e, no mesmo passo, `vidas > 0 && tempoRestante <= 0`, a partida é finalizada com `VITORIA` e o evento `FIM` entra depois do `ERRO`. `tratarEventos` processa só o `ERRO` (abre o cartão e retorna). Ao fechar o cartão, `verificarDerrota()` devolve `false` (a partida já terminou), o jogo volta a `JOGANDO`, mas `atualizar` não emite mais evento nenhum. A tela fica parada em 0:00 e a partida não é gravada.
- Reprodução: carregar as classes de `js/` num contexto `vm` do Node, pôr um golpe sobre o avatar com `tempoRestante = 0,01` e chamar `Partida.atualizar(0,02, …)`. Resultado: eventos `['ERRO','FIM']` e resultado `VITORIA`; depois do cartão, `verificarDerrota()` devolve `false` e a próxima atualização devolve 0 eventos.
- Janela de ocorrência: um único quadro (~16 ms) no fim dos 90 s, rara mas real. Viola RF-35, RN-13, TD-01.
- Teste: `R` e `N` não cobrem essa combinação.
- Sugestão de correção: tratar o `FIM` pendente depois do cartão (por exemplo, `abrirCartao` chamar `terminarPartida` ao fechar quando `partida.terminou()`).

**C-2. Numeração de RNF nos comentários do código e no teste diverge do catálogo**
- `js/servicos/Repositorio.js`: comentário "RNF-34" para a degradação sem localStorage (catálogo: RNF-36) e "RNF-36" para JSON corrompido (catálogo: RNF-39).
- `js/servicos/GerenciadorAudio.js`: "RNF-35" para falha de áudio (catálogo: RNF-37).
- `testes/navegador.js`: rótulo "RNF-35 zero erros no console" (catálogo: RNF-38); `testes/regras.test.js`: "RNF-36" para JSON corrompido (catálogo: RNF-39).
- Efeito: a matriz de rastreabilidade não bate com o código. Corrigir os comentários e rótulos (mudança mecânica no código).

**C-3. `ferramentas/validar_conteudo.py` verifica menos do que a regra pede**
- Lista `JARGAO` = phishing, malware, ransomware, spoofing, hacker, vishing, smishing, link malicioso, criptografia, autenticacao. RN-18 lista também url, download, spam e "link (isolado)". Só `hacker` e `criptografia` coincidem.

**C-4. Integridade de dados prevista e não implementada**
- `Repositorio.salvarPartida` não confere se o jogador existe; `vd_esquema` não dispara migração; não há `apagarJogador`. (Ver B-7 e B-17.)

---
*Relatório de conformidade · v1.1 · 02/12/2026*
