# ESPECIFICAÇÃO DE REQUISITOS FUNCIONAIS (RF)

| Campo | Valor |
|---|---|
| **Produto** | Vigilante Digital |
| **Versão** | 1.0 |
| **Data** | 08/09/2026 |
| **Autor** | 🎩 `[AS]` |
| **Pacote EAP** | 1.2.2.2 |
| **Norma de referência** | ISO/IEC/IEEE 29148:2018 |

---

## 📚 AULA — O que é (e o que NÃO é) um Requisito Funcional

### Definição

> **Requisito Funcional** = **o que o sistema FAZ**. Uma função, uma ação, um comportamento observável.

| | Requisito **Funcional** | Requisito **Não Funcional** |
|---|---|---|
| Responde | **O QUE** o sistema faz | **COMO BEM** ele faz |
| Exemplo | "O sistema exibe o ranking" | "O ranking carrega em menos de 1s" |
| Se ausente | Falta funcionalidade | Funciona, mas mal |
| Verificação | Teste funcional | Medição |

### As 6 características de um bom requisito (ISO 29148)

| # | Característica | Teste prático |
|---|---|---|
| 1 | **Necessário** | Se eu remover, alguma necessidade fica sem atender? |
| 2 | **Não ambíguo** | Duas pessoas leem e entendem a mesma coisa? |
| 3 | **Verificável** | Existe um teste que prova que foi atendido? |
| 4 | **Completo** | Está tudo ali, sem "etc." e sem "a definir"? |
| 5 | **Consistente** | Contradiz algum outro requisito? |
| 6 | **Rastreável** | Sei de onde ele veio e onde ele é testado? |

### ❌ Os 5 pecados capitais na escrita de requisitos

| Pecado | Exemplo ruim | Correção |
|---|---|---|
| **Adjetivo vago** | "O jogo deve ser rápido" | "Carrega em ≤3s a 5 Mbps" |
| **Conjunção escondida** | "Salva o placar **e** mostra o ranking" | Dois requisitos separados |
| **Solução no lugar do requisito** | "Usar um array para guardar mensagens" | "O sistema deve armazenar ≥20 mensagens" |
| **Negação vaga** | "O sistema não deve travar" | "Mantém ≥30 FPS por 5 min de jogo" |
| **Verbo fraco** | "O sistema **poderia** exibir…" | "O sistema **deve** exibir…" |

> 🔥 **A conjunção escondida é o pecado mais perigoso**, porque parece inofensivo.
> Um requisito com "e" **não pode ser aprovado pela metade**: se o placar salva mas o ranking não
> aparece, o requisito está atendido ou não? Não há resposta. **Um requisito, uma verificação.**

### Formato adotado neste projeto

> **`RF-nn` — O sistema DEVE <verbo> <objeto> <condição/restrição>.**

O verbo **DEVE** (*shall*) é normativo — indica obrigatoriedade. *Deveria* (*should*) e
*pode* (*may*) indicam recomendação e permissão. Essa gradação vem da RFC 2119 e da ISO 29148,
e **não é estilo**: é o que torna o requisito contratualmente interpretável.

---

## 1. LEGENDA

| Coluna | Significado |
|---|---|
| **ID** | Identificador único e permanente |
| **Prioridade** | 🔴 MUST · 🟠 SHOULD · 🟡 COULD · ⚫ WON'T |
| **Origem** | Rastreabilidade: decisão, ata, persona ou documento de origem |
| **Verificação** | Como se prova que foi atendido |

---

## 2. REQUISITOS FUNCIONAIS

### 🧑 Grupo A — Identificação do Jogador

| ID | Requisito | Prior. | Origem | Verificação |
|---|---|---|---|---|
| **RF-01** | O sistema DEVE exibir, na tela inicial, um formulário para o jogador informar um **apelido** com 2 a 20 caracteres. | 🔴 MUST | Obj. Esp. 3 · DEC-16 | Abrir o jogo e preencher |
| **RF-02** | O sistema DEVE permitir a criação de **múltiplos perfis de jogador** no mesmo navegador. | 🔴 MUST | DEC-16 (E03/T1) | Criar 2 apelidos e verificar coexistência |
| **RF-03** | O sistema DEVE exibir a lista de perfis já existentes para seleção, sem exigir nova digitação. | 🔴 MUST | Marlene (req. 7) | Recarregar e selecionar perfil existente |
| **RF-04** | O sistema DEVE permitir a troca de perfil ativo a qualquer momento pelo menu. | 🟠 SHOULD | DEC-16 | Trocar e verificar ranking correspondente |
| **RF-05** | O sistema DEVE rejeitar apelido vazio ou já existente, informando o motivo em linguagem cotidiana. | 🔴 MUST | Obj. Esp. 3 · Marlene (req. 5) | Tentar apelido vazio e duplicado |

### 🎓 Grupo B — Tutorial

| ID | Requisito | Prior. | Origem | Verificação |
|---|---|---|---|---|
| **RF-06** | O sistema DEVE exibir o tutorial automaticamente na **primeira partida** de cada perfil. | 🔴 MUST | DEC-13 · Marlene (req. 6) | Criar perfil novo e observar |
| **RF-07** | O tutorial DEVE ensinar, na prática, o movimento do avatar antes de apresentar qualquer texto sobre golpes. | 🔴 MUST | Marlene (req. 6) | Executar o tutorial |
| **RF-08** | O tutorial DEVE apresentar os **5 sinais de alerta** (S1 a S5), um por vez. | 🔴 MUST | Visão §4.1 | Contar os sinais exibidos |
| **RF-09** | O sistema DEVE exibir um botão **"Pular tutorial"** visível desde o primeiro segundo. | 🔴 MUST | Antônio (req. 11) · Matriz de personas | Verificar presença e funcionamento |
| **RF-10** | O sistema DEVE permitir rever o tutorial a qualquer momento pelo menu. | 🟠 SHOULD | Marlene (req. 6) | Acessar pelo menu |

### 🎮 Grupo C — Controle e Movimento

| ID | Requisito | Prior. | Origem | Verificação |
|---|---|---|---|---|
| **RF-11** | O sistema DEVE mover o avatar nas 4 direções por meio das **setas do teclado**. | 🔴 MUST | Obj. Esp. 7 · RE-03 | Teste manual no desktop |
| **RF-12** | O sistema DEVE mover o avatar nas 4 direções por meio das teclas **W, A, S, D**. | 🔴 MUST | Obj. Esp. 7 | Teste manual |
| **RF-13** | O sistema DEVE exibir um **D-pad tátil** na tela quando detectar dispositivo de toque ou largura ≤768px. | 🔴 MUST | DEC-05 · Marlene (req. 2) | Teste em celular/emulador |
| **RF-14** | O sistema DEVE impedir que o avatar ultrapasse os limites da área de jogo. | 🔴 MUST | Derivado | Tentar sair pelas 4 bordas |
| **RF-15** | O sistema DEVE manter velocidade constante do avatar independentemente da taxa de quadros. | 🔴 MUST | Derivado (delta-time) | Comparar 30 e 60 FPS |
| **RF-16** | O sistema DEVE normalizar o movimento diagonal, para que não seja mais rápido que o ortogonal. | 🟠 SHOULD | Derivado | Cronometrar percurso diagonal |

### 📩 Grupo D — Mecânica Central (mensagens e colisão)

| ID | Requisito | Prior. | Origem | Verificação |
|---|---|---|---|---|
| **RF-17** | O sistema DEVE gerar mensagens na área de jogo em posições que não se sobreponham. | 🔴 MUST | DEC-03 | Observar 20 gerações |
| **RF-18** | Cada mensagem DEVE ser classificada como **legítima** ou **golpe**. | 🔴 MUST | DEC-02 | Inspeção do banco de conteúdo |
| **RF-19** | Toda mensagem do tipo golpe DEVE estar associada a **exatamente um** sinal de alerta (S1 a S5). | 🔴 MUST | Visão §4.1 · DEC-18 | Inspeção do banco de conteúdo |
| **RF-20** | O sistema DEVE detectar a colisão entre o avatar e uma mensagem (método AABB). | 🔴 MUST | Obj. Esp. 9 | 20 tentativas, incl. diagonais |
| **RF-21** | Ao colidir com mensagem **legítima**, o sistema DEVE **somar pontos** e remover a mensagem. | 🔴 MUST | DEC-03 | Teste manual |
| **RF-22** | Ao colidir com mensagem do tipo **golpe**, o sistema DEVE **subtrair uma vida** e remover a mensagem. | 🔴 MUST | DEC-13 | Teste manual |
| **RF-23** | O sistema DEVE impedir a contagem duplicada da mesma colisão. | 🔴 MUST | Derivado | Colidir e observar o placar |
| **RF-24** | Mensagens não coletadas DEVEM desaparecer após um tempo de permanência configurável. | 🟠 SHOULD | Derivado | Observar expiração |

### 📖 Grupo E — Camada Educativa

| ID | Requisito | Prior. | Origem | Verificação |
|---|---|---|---|---|
| **RF-25** | Ao colidir com um golpe, o sistema DEVE **pausar a partida** e exibir um cartão explicativo. | 🔴 MUST | DEC-13 (E02/F3) | Teste manual |
| **RF-26** | O cartão explicativo DEVE informar **qual sinal de alerta** identificava aquele golpe. | 🔴 MUST | DEC-13 · Visão §4.1 | Testar os 5 sinais |
| **RF-27** | O cartão explicativo DEVE ser fechável por tecla **e** por toque. | 🔴 MUST | DEC-05 | Teste em ambos os dispositivos |
| **RF-28** | O sistema NÃO DEVE emitir som agressivo nem exibir tela de punição ao erro. | 🔴 MUST | DEC-13 · Marlene (req. 4) | Inspeção audiovisual |
| **RF-29** | O banco de conteúdo DEVE conter **no mínimo 21 mensagens** (≥7 por fase), sendo ao menos 10 golpes e 10 legítimas. | 🔴 MUST | DEC-12 · CA-07 | Contagem no arquivo de dados |
| **RF-30** | Nenhuma mensagem DEVE reproduzir nome, marca ou identidade visual de instituição real. | 🔴 MUST | **RE-12** | Revisão do banco de conteúdo |

### 🗺️ Grupo F — Estrutura de Fases e Partida

| ID | Requisito | Prior. | Origem | Verificação |
|---|---|---|---|---|
| **RF-31** | O sistema DEVE oferecer **3 fases temáticas**: Mensagens, Redes Sociais, E-mail e Banco. | 🟠 SHOULD¹ | DEC-12 (E02/F2) | Verificar menu |
| **RF-32** | A **Fase 1 (Mensagens)** DEVE estar completa e jogável. | 🔴 MUST | DEC-15 | Jogar do início ao fim |
| **RF-33** | Cada fase DEVE ter duração de aproximadamente **90 segundos**. | 🔴 MUST | Antônio (req. 9) | Cronometrar |
| **RF-34** | O jogador DEVE iniciar cada fase com **3 vidas**. | 🔴 MUST | DEC-13 | Observar HUD |
| **RF-35** | A fase DEVE terminar quando o tempo se esgotar (vitória) ou as vidas chegarem a zero (derrota). | 🔴 MUST | DEC-13 | Testar os dois desfechos |
| **RF-36** | O sistema DEVE exibir, durante a partida, **pontos, vidas restantes e tempo restante**. | 🔴 MUST | Derivado | Inspeção do HUD |
| **RF-37** | O sistema DEVE permitir **pausar** a partida. | 🟠 SHOULD | Marlene (contexto de uso) | Pausar e retomar |

> ¹ **RF-31 é `SHOULD` e RF-32 é `MUST`** — decorrência de DEC-15 (fatiamento vertical).
> Entregar 1 fase completa vale mais que 3 fases incompletas.

### 🏆 Grupo G — Persistência, Ranking e Diagnóstico

| ID | Requisito | Prior. | Origem | Verificação |
|---|---|---|---|---|
| **RF-38** | O sistema DEVE registrar, ao fim de cada partida, um **histórico** com jogador, fase, data/hora, pontos, acertos, erros e resultado. | 🔴 MUST | DEC-17 (E03/T2) | Jogar e inspecionar `localStorage` |
| **RF-39** | O sistema DEVE manter no máximo as **50 partidas mais recentes** por jogador, descartando as mais antigas. | 🔴 MUST | DEC-19 (RN-15) | Simular 51 partidas |
| **RF-40** | O sistema DEVE exibir um **ranking local com as 5 melhores pontuações**, identificadas por apelido. | 🔴 MUST | Antônio (req. 10) · CA-10 | Jogar 6 partidas e conferir |
| **RF-41** | O ranking DEVE persistir após o fechamento e a reabertura do navegador. | 🔴 MUST | CA-10 | Fechar e reabrir |
| **RF-42** | O sistema DEVE contabilizar **acertos e erros por sinal de alerta** (S1 a S5) para cada jogador. | 🔴 MUST | DEC-18 (E03/T3) | Jogar e inspecionar dados |
| **RF-43** | O sistema DEVE exibir uma **tela de diagnóstico** indicando em quais sinais o jogador acerta mais e em quais erra mais. | 🟠 SHOULD | DEC-18b · Antônio (req. 12) | Jogar e acessar o diagnóstico |
| **RF-44** | O sistema DEVE continuar funcionando caso o `localStorage` esteja indisponível, guardando os dados só na memória até fechar a página e avisando o jogador. | 🔴 MUST | R-17 | Testar em janela anônima |

### 🔒 Grupo H — Privacidade e Controle de Dados

| ID | Requisito | Prior. | Origem | Verificação |
|---|---|---|---|---|
| **RF-45** | O sistema DEVE exibir um **aviso de privacidade** informando que os dados ficam apenas no computador do jogador. | 🔴 MUST | DEC-20 (E03/T4) | Inspeção da tela |
| **RF-46** | O sistema DEVE oferecer um botão **"Apagar meus dados"**, com confirmação antes de executar. | 🔴 MUST | DEC-20 | Apagar e verificar `localStorage` |
| **RF-47** | O sistema NÃO DEVE coletar nome real, e-mail, telefone, CPF ou qualquer dado pessoal além do apelido. | 🔴 MUST | **EX-11** · LGPD | Revisão de código e de formulários |
| **RF-48** | O sistema NÃO DEVE transmitir dado algum pela rede. | 🔴 MUST | **EX-12** | DevTools → aba Network |

### 🔊 Grupo I — Áudio e Apresentação

| ID | Requisito | Prior. | Origem | Verificação |
|---|---|---|---|---|
| **RF-49** | O sistema DEVE emitir efeitos sonoros **distintos** para acerto e para erro. | 🔴 MUST | Obj. Esp. 8 · CA-11 | Teste auditivo |
| **RF-50** | O sistema DEVE oferecer controle para **silenciar** o áudio. | 🔴 MUST | Marlene (contexto) · WCAG 1.4.2 | Silenciar e verificar |
| **RF-51** | O áudio DEVE ser inicializado apenas após a primeira interação do usuário. | 🔴 MUST | R-16 (política de autoplay) | Abrir o jogo e verificar o console |
| **RF-52** | O avatar DEVE ser animado por **spritesheet**, com animação distinta para cada direção. | 🔴 MUST | Obj. Esp. 6 e 8 · CA-12 | Inspeção visual |
| **RF-53** | O sistema DEVE exibir tela de fim de partida com pontuação, resultado e opção de jogar novamente. | 🔴 MUST | CA-08 | Concluir uma partida |

---

## 3. RESUMO

| Prioridade | Quantidade | % |
|---|---|---|
| 🔴 MUST | 46 | 86,8% |
| 🟠 SHOULD | 7 | 13,2% |
| 🟡 COULD | 0 | 0% |
| **Total** | **53** | 100% |

> ⚠️ **Análise crítica `[AS]`: 87% de MUST é um número alto e merece atenção.**
>
> Em projeto comercial, uma proporção saudável seria ~60% MUST. Aqui a concentração se justifica
> porque:
> 1. **10 requisitos** derivam diretamente dos Objetivos Específicos da ementa — são
>    **contratuais**, não negociáveis (RF-11, RF-12, RF-20, RF-49, RF-52…).
> 2. **7 requisitos** derivam da acessibilidade (DEC-08), que é compromisso ético declarado.
> 3. **4 requisitos** derivam de privacidade/LGPD — inegociáveis por princípio.
>
> **Mas isso é um risco real:** com 87% de MUST, a válvula de escape do escopo é estreita.
> A verdadeira flexibilidade não está aqui, e sim em **RF-31** (fases 2 e 3 como `SHOULD`):
> cortá-lo economiza ~6h de conteúdo e desenvolvimento sem violar nenhum requisito `MUST`.
>
> 📌 **Registrado como observação para o gatilho de M4.** Quando o SPI disparar o corte, é
> **RF-31 e RF-43** que saem — e isso já está decidido agora, com a cabeça fria.

---

## 4. RASTREABILIDADE REVERSA — cobertura dos Objetivos Específicos da ementa

| Objetivo Específico da proposta | RF que o atende |
|---|---|
| 2 — HTML5 e CSS3 | Estrutural (todos) |
| 3 — Formulários e JavaScript | RF-01, RF-05 |
| 4 — Canvas e animação | RF-52, RF-15 |
| 5 — Orientação a objetos | RF-11/12/13 (InputManager), RF-17/18 |
| 6 — Loop de animação e sprites | RF-15, RF-52 |
| 7 — Eventos do teclado | **RF-11, RF-12** |
| 8 — Spritesheets e áudio | RF-52, RF-49, RF-50 |
| 9 — Detecção de colisões e ações | **RF-20, RF-21, RF-22, RF-25** |
| 10 — Protótipo funcional | RF-32, RF-35, RF-53 |

✅ **Cobertura: 9/9 objetivos aplicáveis** (o objetivo 1 é de processo, não de produto).

---
*Requisitos Funcionais · v1.0 · Pacote EAP 1.2.2.2*
