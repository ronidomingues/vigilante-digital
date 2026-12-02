# PLANO DE TESTES E CASOS DE TESTE

| Campo | Valor |
|---|---|
| **Produto** | Vigilante Digital |
| **Versão** | 1.0 |
| **Data** | 08/09/2026 |
| **Autor** | 🎩 `[QA]` |
| **Pacote EAP** | 1.5.1 |
| **Norma** | ISO/IEC/IEEE 29119 |

---

## 📚 AULA — Teste não prova que funciona. Prova que NÃO falhou nos casos testados.

> **"Testar mostra a presença de defeitos, nunca a sua ausência."** — Edsger Dijkstra

Essa frase muda o objetivo do teste. Você não testa para se tranquilizar; você testa
**para encontrar defeito**. Um teste que passa não é sucesso — é ausência de informação.

### Os 7 princípios de teste (ISTQB) — aplicados aqui

| # | Princípio | Neste projeto |
|---|---|---|
| 1 | Teste mostra presença, não ausência de defeitos | Passar em 46 testes não garante zero bugs |
| 2 | Teste exaustivo é impossível | Não dá para testar toda posição possível do avatar. **Por isso usamos classes de equivalência** |
| 3 | Teste antecipado economiza | O critério de aceitação foi escrito **antes** do código |
| 4 | Defeitos se agrupam | A colisão (`1.4.2.4`) concentrará mais defeitos que o resto |
| 5 | Paradoxo do pesticida | Repetir os mesmos testes deixa de encontrar novos defeitos |
| 6 | Teste depende do contexto | Aqui, **acessibilidade** tem peso maior que desempenho |
| 7 | Ausência de erros é uma ilusão | Um jogo sem bug que a Marlene não consegue usar **falhou** |

### Níveis de teste

| Nível | O que testa | Neste projeto |
|---|---|---|
| **Unitário** | Uma função isolada | Critérios de aceitação de cada pacote da EAP 1.4 |
| **Integração** | Módulos conversando | Input → Partida → Repositório |
| **Sistema** | O produto inteiro | Pacote 1.5.2 |
| **Aceitação** | O usuário aprova? | **Pacote 1.5.4 — teste com usuário 50+** |

### Técnicas aplicadas

| Técnica | O que faz | Onde uso |
|---|---|---|
| **Partição de equivalência** | Agrupa entradas que se comportam igual; testa uma de cada grupo | Validação de apelido |
| **Análise de valor limite** | Testa nas fronteiras, onde os bugs se escondem | Tamanhos 1, 2, 20, 21 |
| **Tabela de decisão** | Cobre todas as combinações de condições | TD-01, TD-02, TD-03 |
| **Transição de estados** | Cobre as transições da máquina de estados | 29 transições (máquina v1.1) |

> 🎯 **Análise de valor limite é a técnica com melhor retorno que existe.**
> Bug quase nunca está no meio da faixa — está na borda. Se a regra é "2 a 20 caracteres",
> teste `1, 2, 20, 21`. **Nunca teste só `10`** — é o valor que sempre funciona.

---

## 1. ESTRATÉGIA

| Aspecto | Definição |
|---|---|
| Abordagem | Manual roteirizado para usabilidade e acessibilidade; **automatizado** para as regras (`testes/regras.test.js`, 26 testes, `node --test`) e de ponta a ponta (`testes/navegador.js`, 49 verificações no Chromium, abrindo o jogo por `file://`) |
| Ambientes | Chrome, Firefox, Edge (desktop) · Chrome Android (mobile) · janela anônima |
| Larguras | 320px, 480px, 768px, 1920px |
| Critério de entrada | MVP completo (marco M5) — cumprido: o jogo completo está no repositório desde 02/12/2026 |
| **Critério de saída** | 100% dos casos executados · **zero defeitos bloqueantes** · ≥95% aprovados |
| Registro | Tabela de execução + evidência (print) de cada reprovação |

### 1.1. Classificação de severidade

| Nível | Definição | Ação |
|---|---|---|
| 🔴 **Bloqueante** | Impede jogar ou viola requisito `MUST` | Corrige antes de M7. **Bloqueia a entrega** |
| 🟠 **Grave** | Funcionalidade `MUST` degradada | Corrige antes de M7 |
| 🟡 **Médio** | Funcionalidade `SHOULD` afetada | Corrige se houver tempo |
| 🟢 **Baixo** | Cosmético | Registra em Lições Aprendidas |

---

## 2. CASOS DE TESTE

### 🧑 Grupo A — Identificação (CT-01 a CT-03)

#### `CT-01` — Validação do apelido (valor limite + equivalência)

**Rastreio:** RF-01, RF-05 · RN-01 · TD-02 · US-01

| # | Entrada | Classe | Resultado esperado |
|---|---|---|---|
| 1 | *(vazio)* | Inválida | *"Escreva um apelido para começar"* · foco mantido no campo |
| 2 | `"   "` (só espaços) | Inválida | Mesma mensagem (`trim` aplicado) |
| 3 | `"A"` (1 caractere) | **Limite inferior − 1** | *"O apelido precisa ter entre 2 e 20 letras"* |
| 4 | `"Ana"` (3) | Válida | Perfil criado |
| 5 | `"Ab"` (2) | **Limite inferior** | ✅ Perfil criado |
| 6 | `"12345678901234567890"` (20) | **Limite superior** | ✅ Perfil criado |
| 7 | `"123456789012345678901"` (21) | **Limite superior + 1** | Mensagem de erro |
| 8 | `"Marlene"` (já existente) | Inválida | *"Este apelido já está sendo usado."* |
| 9 | `"<script>alert(1)</script>"` | **Segurança** | Tratado como texto puro; **nenhum script executa** *(RNF-30)* |

> 🎯 **A linha 9 testa XSS.** Mesmo sem servidor, se o apelido for inserido com `innerHTML`,
> o script executa. Seria constrangedor um jogo sobre segurança digital ser vulnerável à
> injeção mais elementar que existe. Correção: usar `textContent`.

#### `CT-02` — Múltiplos perfis
**Rastreio:** RF-02, RF-03 · CA-21 · US-02, US-04
1. Criar "Marlene" → jogar 1 partida → pontuar 100
2. Voltar ao menu → trocar de jogador → criar "Antonio" → jogar → pontuar 200
3. **Esperado:** ambos aparecem na tela inicial; o ranking mostra os dois; o histórico de cada um é independente

#### `CT-03` — Troca de perfil ativo
**Rastreio:** RF-04 · US-03

---

### 🎓 Grupo B — Tutorial (CT-04 a CT-06)

#### `CT-04` — Tutorial na primeira execução
**Rastreio:** RF-06 · RN-03 · CA-09
1. Limpar o `localStorage` → recarregar → criar perfil novo
2. **Esperado:** tutorial inicia automaticamente; o primeiro passo é prático (movimento), **antes** de qualquer texto sobre golpes

#### `CT-05` — Botão "Pular tutorial"
**Rastreio:** RF-09 · RN-04 · US-07
- **Esperado:** botão visível **desde o primeiro segundo**; ao clicar, vai direto à seleção de fase e marca o tutorial como visto

#### `CT-06` — Os 5 sinais no tutorial
**Rastreio:** RF-08 · US-06 — Contar: devem ser exibidos exatamente 5, um por vez

---

### 🎮 Grupo C — Movimento e Colisão (CT-07 a CT-14)

#### `CT-07` — Movimento por teclado
**Rastreio:** RF-11, RF-12 · CA-02 · ⚠️ **Objetivo Específico 7 da ementa**

| Tecla | Esperado | Tecla | Esperado |
|---|---|---|---|
| ↑ | move para cima | W | move para cima |
| ↓ | move para baixo | S | move para baixo |
| ← | move para esquerda | A | move para esquerda |
| → | move para direita | D | move para direita |

#### `CT-08` — Movimento por toque
**Rastreio:** RF-13 · CA-03 — Em largura ≤480px, o D-pad aparece; cada direção ≥48×48px

#### `CT-09` — Limites do cenário
**Rastreio:** RF-14 — Mover contra as 4 bordas por 5s: o avatar **não** sai da área

#### `CT-10` — Movimento diagonal normalizado
**Rastreio:** RF-16
1. Cronometrar o percurso da borda esquerda à direita, na horizontal
2. Cronometrar o mesmo percurso em diagonal
3. **Esperado:** a velocidade na diagonal **não** é ~1,41× maior

> 📚 **Este teste existe porque o bug foi previsto no papel** (Diagrama de Classes §5,
> método `Vetor2D.normalizar()`). Um teste que nasce de uma decisão de projeto, não de um bug
> encontrado. **É a diferença entre testar e caçar defeito.**

#### `CT-11` — Geração e classificação de mensagens
**Rastreio:** RF-17, RF-18, RF-19 · RN-08 · CA-07

| # | Passo | Esperado |
|---|---|---|
| 1 | Observar 20 gerações consecutivas | Nenhuma mensagem se sobrepõe visualmente a outra *(RN-08)* |
| 2 | Inspecionar cada mensagem gerada | Toda mensagem tem `tipo` = `LEGITIMA` ou `GOLPE` *(RF-18)* |
| 3 | Inspecionar as mensagens de golpe | Toda mensagem `GOLPE` tem exatamente um sinal S1–S5 vinculado *(RF-19 · RN-06)* |
| 4 | Inspecionar as mensagens legítimas | Nenhuma tem sinal vinculado |
| 5 | Contar a proporção em 50 gerações da Fase 1 | Proporção de golpes ≈ 40% (±10 p.p.), conforme `fase.proporcao_golpes` |

#### `CT-12` — Colisão com mensagem legítima ⭐
**Rastreio:** RF-20, RF-21, RF-23 · TD-01/R2 · CA-04, CA-05 · ⚠️ **Objetivo Específico 9**
1. Encostar em mensagem legítima → **esperado:** +10 pontos, mensagem some, som de acerto
2. Repetir 20 vezes, **incluindo aproximações diagonais**
3. **Esperado:** detecção em **20/20**, sem contagem duplicada

#### `CT-13` — Colisão com golpe
**Rastreio:** RF-22 · TD-01/R3 · CA-05 — Perde exatamente 1 vida; pontos **não** diminuem (RN-10)

#### `CT-14` — Expiração de mensagem não coletada
**Rastreio:** RF-24
1. Deixar uma mensagem na tela sem encostar nela
2. **Esperado:** a mensagem desaparece após o tempo de permanência configurado, sem somar pontos nem descontar vida
3. **Esperado:** o desaparecimento não é contabilizado como acerto nem como erro no desempenho por sinal

---

### 📖 Grupo D — Camada Educativa (CT-15 a CT-18)

#### `CT-15` — Cartão educativo ⭐⭐
**Rastreio:** RF-25, RF-26, RF-27 · RN-16 · **US-14** · CA-06
**Este é o caso de teste mais importante do plano.**

| # | Passo | Esperado |
|---|---|---|
| 1 | Colidir com golpe de sinal S1 | Jogo pausa em ≤300ms |
| 2 | Observar o cartão | Exibe: "Esta era falsa" + a mensagem original + **"O sinal era: Urgência artificial"** + explicação |
| 3 | Medir a fonte da explicação | **≥24px** (RNF-04) |
| 4 | Medir o contraste | **≥4.5:1** (RNF-01) |
| 5 | Fechar com tecla | Cartão fecha, partida retoma |
| 6 | Repetir e fechar com toque | Mesmo comportamento |
| 7 | **Repetir para S2, S3, S4 e S5** | Cada um exibe **a sua** explicação, correta |

#### `CT-16` — Ausência de punição agressiva
**Rastreio:** RF-28 · RN-17 · US-15

| Verificar que **NÃO** ocorre | |
|---|---|
| ☐ Som agressivo ou estridente | ☐ Tela vermelha piscando |
| ☐ Texto "VOCÊ ERROU" ou "GAME OVER" | ☐ Qualquer linguagem de derrota |

#### `CT-17` — ⭐ Cartão exibido na ÚLTIMA vida
**Rastreio:** TD-01/R4 · RN-16
1. Perder 2 vidas → colidir com o golpe que zera as vidas
2. **Esperado:** o cartão educativo **É EXIBIDO** antes da tela de fim de partida
3. Ao fechar o cartão → vai para FIM_DE_PARTIDA com resultado DERROTA

> 🎯 **Este caso de teste existe por causa da Tabela de Decisão TD-01.**
> Sem ela, ninguém teria pensado neste cenário — e o momento pedagógico mais importante da
> partida (o último erro) seria silenciosamente perdido.
>
> 📚 **Rastreie a cadeia:** técnica de análise (tabela de decisão) → descoberta de comportamento
> → caso de teste → defeito prevenido. **É assim que documentação vira qualidade.**

#### `CT-18` — Conformidade do banco de conteúdo
**Rastreio:** RF-29, RF-30 · RN-06, RN-07 · CA-07

| Verificação | Critério |
|---|---|
| Total de mensagens | ≥ 21 |
| Golpes | ≥ 10 |
| Legítimas | ≥ 10 |
| Todo golpe tem sinal vinculado | 100% (RN-06) |
| Nenhuma legítima tem sinal | 100% |
| **Nenhuma marca real reproduzida** | 100% (RE-12) |
| Zero termos técnicos proibidos | `grep` por: phishing, malware, URL, download, spam |

---

### 🗺️ Grupo E — Estrutura de Fases e Partida (CT-19 a CT-22)

#### `CT-19` — Fases disponíveis e Fase 1 completa
**Rastreio:** RF-31, RF-32 · DEC-15
1. Abrir a seleção de fase
2. **Esperado:** a **Fase 1 (Mensagens)** está completa e jogável do início ao fim *(RF-32, `MUST`)*
3. **Esperado:** se implementadas, as Fases 2 e 3 aparecem e são jogáveis *(RF-31, `SHOULD`)*
4. **Esperado:** se as Fases 2 e 3 tiverem sido cortadas em M4, elas **não aparecem** — não pode haver opção que leve a tela vazia

#### `CT-20` — Duração e cronômetro
**Rastreio:** RF-33 · RN-12 · CA-08
1. Iniciar uma partida e cronometrar
2. **Esperado:** a rodada dura **90 s (±2 s)**
3. **Esperado:** o cronômetro na HUD decresce e é legível com fonte ≥18px *(RNF-03)*

#### `CT-21` — Vidas e HUD
**Rastreio:** RF-34, RF-36 · RN-11
1. Iniciar uma partida
2. **Esperado:** inicia com exatamente **3 vidas** *(RN-11)*
3. **Esperado:** a HUD exibe simultaneamente pontos, vidas e tempo restante *(RF-36)*
4. Colidir com 1 golpe → **esperado:** a HUD passa a exibir 2 vidas imediatamente

#### `CT-22` — Desfecho da partida e pausa
**Rastreio:** RF-35, RF-37 · RN-13, RN-14 · TD-03 · CA-08

| # | Cenário | Esperado |
|---|---|---|
| 1 | Tempo esgota com ≥1 vida | Resultado = **VITÓRIA** *(RN-13)* |
| 2 | Vidas chegam a zero antes do tempo | Resultado = **DERROTA** *(RN-14)* |
| 3 | Acionar pausa durante a partida | Cronômetro congela; menu de pausa aparece *(RF-37)* |
| 4 | Retomar após pausa | Cronômetro volta do ponto em que parou, sem perda de tempo |
| 5 | Sair pelo menu de pausa | Resultado = **ABANDONADA**; **não entra no ranking** *(TD-03/R5)* |

---

### 💾 Grupo F — Persistência (CT-23 a CT-29)

#### `CT-23` — Registro da partida — **Rastreio:** RF-38 · CA-22
#### `CT-24` — Retenção de 50 partidas — **Rastreio:** RF-39 · RN-20
- Simular 51 partidas → esperado: exatamente 50 registros; a mais antiga descartada
#### `CT-25` — Ranking e desempate — **Rastreio:** RF-40 · RN-21
- Jogar 6 partidas → top 5 ordenado por pontos; em empate, a **mais antiga** vem primeiro
#### `CT-26` — Persistência entre sessões — **Rastreio:** RF-41 · CA-10
- Fechar o navegador completamente → reabrir → ranking e perfis intactos
#### `CT-27` — Diagnóstico por sinal — **Rastreio:** RF-42, RF-43 · CA-23
- Errar 4× o sinal S1 e acertar todos de S4 → esperado: S1 aparece em "preste mais atenção" e S4 em "você reconhece bem"
#### `CT-28` — Apagar meus dados — **Rastreio:** RF-46 · RN-23 · CA-24
- Confirmar exclusão → `localStorage` vazio; perfis, partidas e desempenho removidos
#### `CT-29` — Ausência de tráfego de rede — **Rastreio:** RF-48 · RNF-26
- DevTools → Network, jogar 1 partida completa → **zero requisições de saída**

---

### 🔊 Grupo G — Áudio e Apresentação (CT-30 a CT-32)

#### `CT-30` — Efeitos sonoros
**Rastreio:** RF-49, RF-50, RF-51 · CA-11 · ⚠️ **Objetivo Específico 8 da ementa**
1. Coletar uma mensagem legítima → **esperado:** som de acerto
2. Colidir com um golpe → **esperado:** som **distinto** e **suave** *(RN-17 — nunca agressivo)*
3. Acionar o controle de mudo → **esperado:** nenhum som é emitido *(RF-50)*
4. Recarregar a página → **esperado:** a preferência de mudo persiste
5. Abrir o jogo e verificar o console → **esperado:** o áudio só é inicializado **após a primeira interação**, sem erro de autoplay *(RF-51 · R-16)*

#### `CT-31` — Animação por spritesheet
**Rastreio:** RF-52 · CA-12 · ⚠️ **Objetivos Específicos 6 e 8 da ementa**
1. Mover o avatar em cada uma das 4 direções
2. **Esperado:** a animação de caminhada roda ao mover e **para** ao parar
3. **Esperado:** o quadro exibido corresponde à direção do movimento
4. Inspecionar o código → **esperado:** os quadros vêm de uma **spritesheet recortada por índice**, não de imagens estáticas separadas
5. Inspecionar o CSS → **esperado:** `image-rendering: pixelated` aplicado *(DEC-14)*

#### `CT-32` — Tela de fim de partida
**Rastreio:** RF-53 · CA-08
1. Concluir uma partida (vitória e depois derrota)
2. **Esperado:** a tela exibe pontuação, acertos, erros e o resultado
3. **Esperado:** há opção de **jogar novamente** e de voltar ao menu, ambas funcionais
4. **Esperado:** a ordem dos blocos é pontuação → diagnóstico → ranking *(decisão de hierarquia visual, wireframe Tela 5)*

---

### ♿ Grupo H — Acessibilidade (CT-33 a CT-38)

#### `CT-33` — Contraste — **Rastreio:** RNF-01, RNF-02 · CA-13
- Medir **todas** as combinações no WebAIM → todas ≥4.5:1 (texto) e ≥3:1 (UI)
#### `CT-34` — Tipografia — **Rastreio:** RNF-03, RNF-04 · CA-14
- DevTools → nenhum texto <18px; cartão educativo ≥24px
#### `CT-35` — Alvos táteis — **Rastreio:** RNF-05 · CA-15
- Todos ≥48×48px, com ≥12px de separação
#### `CT-36` — ⭐ Daltonismo — **Rastreio:** RNF-06 · CA-16
- DevTools → Rendering → simular protanopia, deuteranopia, tritanopia e acromatopsia
- **Em cada modo, jogar 1 partida completa** e distinguir golpe de legítima em 100% dos casos
#### `CT-37` — Zoom 200% — **Rastreio:** RNF-07
#### `CT-38` — Foco visível — **Rastreio:** RNF-11
- Navegar com Tab por toda a interface: o foco é sempre visível e a ordem é lógica

---

### ⚡ Grupo I — Desempenho e Robustez (CT-39 a CT-46)

#### `CT-39` — Tempo de carga — **Rastreio:** RNF-14 · CA-17
- DevTools → Network → throttling "Fast 3G" (~5 Mbps) → carga completa ≤3s
#### `CT-40` — FPS — **Rastreio:** RNF-15
- DevTools → Performance → gravar 5 min de jogo → mínimo ≥30 FPS
#### `CT-41` — Navegadores — **Rastreio:** RNF-20 · CA-01
- Chrome, Firefox e Edge: jogo completo, **console limpo** em todos
#### `CT-42` — Responsividade — **Rastreio:** RNF-21
- 320, 480, 768 e 1920px: sem rolagem horizontal, tudo legível e alcançável
#### `CT-43` — Execução offline (`file://`) — **Rastreio:** RNF-22, RNF-23
- Desconectar a internet → abrir `index.html` por duplo clique → **jogo funciona 100%**
#### `CT-44` — `localStorage` indisponível — **Rastreio:** RF-44 · RNF-36
- Janela anônima com armazenamento bloqueado → o jogo **funciona**, com os dados só na memória, e mostra o aviso na tela inicial
#### `CT-45` — Áudio bloqueado — **Rastreio:** RF-51 · RNF-37 · R-16
#### `CT-46` — Dados corrompidos — **Rastreio:** RNF-39
- Editar o `localStorage` com JSON inválido → recarregar → o jogo reinicia os dados **sem travar**

> 🎯 **CT-43 é o teste mais importante do ponto de vista de RISCO.**
> Ele valida o **Plano B** para a apresentação de 05/12 (mitigação de R-09). Se este teste
> passar, uma falha de internet no dia da avaliação deixa de ser um problema.

---

### 👤 Grupo J — Aceitação com usuário real (CT-47)

#### `CT-47` — ⭐⭐ Teste de usabilidade com pessoa 50+
**Rastreio:** RNF-09 · CA-18 · MP-1, MP-2, MP-3 · Marco **M6**
**Este é o único teste verdadeiramente EXTERNO do projeto.**

**Protocolo:**

| # | Passo | Regra |
|---|---|---|
| 1 | Recrutar 1 pessoa real com 50+ anos, que **não conheça o jogo** | Sem preparação prévia |
| 2 | Abrir o jogo e entregar o dispositivo | — |
| 3 | Dizer apenas: *"Use este jogo como quiser. Vou ficar quieto observando."* | 🔇 **NÃO EXPLICAR NADA** |
| 4 | Cronometrar até a conclusão da 1ª rodada | Meta: **≤3 min** |
| 5 | **Anotar cada hesitação e cada pergunta** | ⭐ A hesitação é o dado |
| 6 | Ao final, perguntar: *"Você lembra de algum sinal de golpe que o jogo mostrou?"* | Meta: **≥2 de 5** (MP-2) |
| 7 | Perguntar: *"Você jogaria de novo?"* | MP-3 |
| 8 | Perguntar: *"O que te deixou confuso?"* | Coleta qualitativa |
| 9 | Registrar tudo; priorizar as correções no backlog | Fecha o ciclo |

> 🔇 **A regra do passo 3 é absoluta e a mais violada em testes de usabilidade.**
> No instante em que você diz *"clica ali"*, o teste acabou — você mediu **a sua explicação**,
> não o produto.
>
> **Ficar quieto enquanto alguém tem dificuldade é fisicamente desconfortável.** Todo mundo
> quer ajudar. É exatamente por isso que a regra precisa estar escrita no protocolo: para você
> resistir ao impulso.
>
> 🎯 **E o dado mais valioso não é o que a pessoa diz — é onde ela HESITA.**
> Ninguém relata *"fiquei 4 segundos procurando o botão"*. Mas você vê.

---

## 3. MATRIZ DE COBERTURA

| Origem | Total | Cobertos | % |
|---|---|---|---|
| Requisitos Funcionais (RF) | 53 | 53 | **100%** ✅ |
| Requisitos Não Funcionais (RNF) | 39 | 39 | **100%** ✅ |
| Critérios de Aceitação (CA) | 22 | 22 | **100%** ✅ |
| Regras de Negócio (RN) | 24 | 24 | **100%** ✅ |
| Tabelas de Decisão | 3 | 3 | **100%** ✅ |
| Casos de Uso | 12 | 12 | **100%** ✅ |
| **Total de casos de teste** | **47** | | |

---

## 4. REGISTRO DE EXECUÇÃO

Execução automatizada de 02/12/2026: `node --test testes/` (26 de 26) e `node testes/navegador.js`
(49 de 49, Chromium sem janela, `file://`). A cobertura de cada um dos 47 casos está no
[relatório de conformidade](../encerramento/04-conformidade-do-jogo.md) (§7 e situação v1.1): 27 automatizados,
10 parcialmente e 10 sem automação.

| CT | Descrição | Data | Ambiente | Resultado | Severidade | Evidência |
|---|---|---|---|---|---|---|
| CT-01 | Validação do apelido | 02/12/2026 | Node | ☑ Aprovado (inclui os limites 2 e 20 aceitos e as mensagens do catálogo) | — | `testes/regras.test.js` |
| CT-15 | Cartão educativo | 02/12/2026 | Chromium | ☑ Aprovado (um dos 5 sinais verificado) | — | `testes/navegador.js` |
| CT-17 | Cartão na última vida | 02/12/2026 | Node e Chromium | ☑ Aprovado | — | `testes/regras.test.js`, `testes/navegador.js` |
| CT-20 | Duração e cronômetro | 02/12/2026 | revisão de código | ❌ Reprovado no caso-limite: tempo zerando no mesmo quadro de uma colisão com golpe trava a partida | 🟠 Grave | Relatório de conformidade, C-1 |
| CT-20 | Duração e cronômetro (reteste) | 02/12/2026 | Node | ☑ Aprovado: defeito C-1 corrigido | — | `testes/regras.test.js` (golpe e fim do tempo no mesmo passo) |
| CT-36 | Daltonismo | — | — | ☐ Não executado | | |
| CT-43 | Execução offline | 02/12/2026 | Chromium, `file://` | ☑ Aprovado | — | `testes/navegador.js` |
| CT-47 | **Usuário real 50+** | — | — | ☐ Não executado (sem sessão com o público) | | |

---
*Plano de Testes · v1.0 · Pacote EAP 1.5.1 · 47 casos de teste · cobertura 100%*
