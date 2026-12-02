# TERMO DE ABERTURA DO PROJETO (TAP)
## *Project Charter*

| Campo | Valor |
|---|---|
| **Nome do Projeto** | Desenvolvimento do jogo web educativo **"Vigilante Digital"** — Letramento Digital contra Golpes para o público 50+ |
| **Código** | **GWM-2026.2** |
| **Programa** | Projeto de Extensão UNISUAM 2026.2 — Desenvolvimento de Games com HTML5, CSS3 e JavaScript |
| **Versão** | 1.2 |
| **Data de emissão** | 08/09/2026 |
| **Elaborado por** | 🎩 `[PM]` Gerente do Projeto |
| **Autorizado por** | ST-01 — Ronivaldo D. de Andrade (Patrocinador) |
| **Status** | ✅ Assinado pelo Patrocinador em 08/09/2026 |
| **Classificação** | Documento controlado — alterações apenas via Controle Integrado de Mudanças |

---

## 📚 AULA — O que é o TAP e por que ele é o documento mais importante da Iniciação

**Definição PMBOK:** *"Documento emitido pelo patrocinador que autoriza formalmente a existência
de um projeto e concede ao gerente do projeto autoridade para aplicar recursos organizacionais
às atividades do projeto."*

### Traduzindo para o português:

O TAP faz **três** coisas, e só três:

| # | O que faz | Por que importa |
|---|---|---|
| 1 | **Declara que o projeto existe** | Antes do TAP, é ideia. Depois do TAP, é projeto com nome, código e data. |
| 2 | **Nomeia o Gerente do Projeto e diz o que ele pode decidir sozinho** | Sem isso, o PM tem responsabilidade sem autoridade — a pior posição possível. |
| 3 | **Fixa o escopo de alto nível, prazo, premissas e restrições** | Vira o **contrato**. Quando alguém pedir algo fora dele, você aponta o TAP. |

### As 5 perguntas que um TAP responde (decore isto):

```
   POR QUÊ?  →  Justificativa (vem do Business Case)
   O QUÊ?    →  Escopo de alto nível e entregas
   QUEM?     →  PM nomeado, patrocinador, stakeholders
   QUANDO?   →  Marcos principais
   QUANTO?   →  Orçamento e recursos
```

### ⚠️ Os 3 erros mais comuns num TAP (não cometa):

1. **TAP com escopo detalhado.** TAP é de *alto nível*. Detalhe vai na Declaração de Escopo e na EAP.
   TAP de 40 páginas é sintoma de PM que não entendeu para que ele serve.
2. **TAP sem autoridade declarada.** Se não diz o que o PM pode decidir sozinho, ele vai pedir
   permissão para tudo — e o projeto trava.
3. **TAP escrito depois do projeto começar.** Aí não autoriza nada; é ficção retroativa.
   É o equivalente a emitir a certidão de nascimento quando a pessoa já está na faculdade.

### 📌 Onde o TAP se encaixa na cadeia:

```
Proposta do cliente ──▶ Business Case ──▶ Entrevista E01 ──▶ ✅ TAP ──▶ Declaração de Escopo ──▶ EAP ──▶ Cronograma
   (contexto)            (vale a pena?)     (o que é?)       (autoriza)      (fronteira)        (quebra)   (quando)
```

---

## 1. JUSTIFICATIVA DO PROJETO (o "por quê")

### 1.1. Necessidade de negócio

Adultos e idosos com **50 anos ou mais** são o grupo mais vitimado por golpes digitais no Brasil
(Pix, WhatsApp, falso funcionário de banco, phishing). As soluções existentes — cartilhas, avisos
de banco, vídeos — **informam**; nenhuma **treina**. **Não existe, no repertório da comunidade
atendida, produto lúdico e acessível que desenvolva o reconhecimento de golpes pela prática.**

O Projeto de Extensão UNISUAM 2026.2 é o **veículo institucional** dessa intervenção: seu Objetivo
Geral exige, literalmente, que o jogo produzido sirva a *"ação social, letramento digital, inclusão
e educação cidadã"*, e fixa como entregas obrigatórias um **protótipo funcional de jogo** e um
**relatório final com evidências**.

A integralização das **horas de extensão curricular** dos três integrantes (Resolução CNE/CES
nº 7/2018) é **benefício** deste projeto — Business Case §4, objetivo **ON-6** — e não sua
justificativa.

> 🎩 **Nota `[PM]` — reenquadramento (SM-006, 13/09/2026).** A v1.1 deste TAP declarava a
> necessidade de negócio como a integralização de horas de um aluno nominalmente identificado.
> Com a passagem para execução em equipe (SM-005), essa redação deixou de cobrir os três
> integrantes; e, mesmo antes disso, descrevia necessidade **pessoal**, não **organizacional**.
> Ver `01-business-case.md` v1.3 §1.1 e `16-controle-integrado-de-mudancas.md` §4.3.

### 1.2. Oportunidade identificada

A mecânica exigida pela ementa e o objetivo educativo do produto são **a mesma ação**: detectar a
colisão entre o avatar e uma mensagem (objetivo técnico) **é** classificar aquela informação como
legítima ou fraudulenta (objetivo pedagógico). Ver §3.2.

Isso significa que os 10 Objetivos Específicos do curso são atendidos **sem acrescentar um único
requisito artificial** — a Matriz de Conformidade do §4.3 prova item por item.

> 🎯 O projeto converte uma obrigação acadêmica em **intervenção social real**, e é o encaixe
> mais fiel possível ao texto do Objetivo Geral — que usa literalmente a expressão
> **"letramento digital"**.
>
> 📚 **Por que isto é "oportunidade" e não "escopo":** oportunidade é a circunstância que torna o
> projeto barato de fazer e caro de recusar. Aqui, ela é o alinhamento entre o que o curso exige
> exercitar e o que a comunidade precisa aprender. Quando esses dois não coincidem, o projeto
> extensionista vira duas obrigações paralelas — e uma delas é sempre feita mal.

### 1.3. Alinhamento estratégico

| Referência | Como o projeto atende |
|---|---|
| **ODS 4** — Educação de Qualidade | Ensina competência digital crítica a público excluído |
| **ODS 9** — Indústria, Inovação e Infraestrutura | Uso de tecnologia web aberta para inovação social |
| **ODS 8** — Trabalho Decente | Formação de competências profissionais dos integrantes |
| **ODS 11** — Cidades e Comunidades Sustentáveis | Comunidade mais segura digitalmente |
| **Objetivo Geral da proposta** | "ação social" ✅ · "letramento digital" ✅ · "inclusão" ✅ · "educação cidadã" ✅ |
| **Objetivos Específicos 1–10** | Todos exercitados (ver §4.3, Matriz de Conformidade) |

### 1.4. Documento de origem

`docs/gestao/01-business-case.md` v1.1 — Alternativa **A3** aprovada.

---

## 2. OBJETIVOS E CRITÉRIOS DE SUCESSO

### 2.1. Objetivo do projeto (declaração única)

> Desenvolver e entregar, **até 05/12/2026**, um protótipo funcional de jogo web 2D do gênero
> *coletor top-down*, construído exclusivamente com **HTML5, CSS3 e JavaScript puro sobre Canvas**,
> que ensine adultos com 50 anos ou mais a **reconhecer golpes digitais**, atendendo ao nível
> **WCAG 2.1 AA** de acessibilidade, acompanhado do conjunto completo de artefatos de gerenciamento
> de projeto (PMI) e de análise de sistemas (UML + modelagem de dados), **sem custo financeiro**.

### 2.2. Objetivos SMART e critérios de sucesso

| ID | Objetivo | Indicador (KPI) | Meta | Verificação |
|---|---|---|---|---|
| OBJ-1 | Cumprir a frequência exigida | % de presença nas 11 aulas | ≥ 75% (máx. 2 faltas) | Registro institucional |
| OBJ-2 | Entregar protótipo funcional | Critérios de aceitação atendidos | 100% dos `MUST` | Checklist de aceite + demo ao vivo |
| OBJ-3 | Entregar Relatório Final com evidências | Relatório anexado no formato exigido | 1, aprovado | Plataforma UNISUAM |
| OBJ-4 | Garantir acessibilidade ao público 50+ | Conformidade WCAG 2.1 AA nos itens aplicáveis | 100% dos itens MUST | Checklist WCAG + teste com usuário real |
| OBJ-5 | Validar com usuário real | Nº de sessões de teste com pessoa 50+ | ≥ 1 sessão | Registro/vídeo do teste |
| OBJ-6 | Produzir portfólio de gestão e análise | Nº de artefatos versionados em Git | ≥ 30 documentos | `git log` + índice de `docs/` |
| OBJ-7 | Não estourar prazo | Data da entrega final | ≤ 05/12/2026 | Ata de encerramento |
| **OBJ-8** | **Comprovar que o produto ensina** (objetivo de negócio ON-1) | Jogador 50+ consegue **nomear** sinais de alerta após jogar (MP-2) | ≥ 2 dos 5 sinais | Registro da sessão de teste (M6) |

### 2.3. Critério de sucesso do projeto (condição de encerramento)

O projeto será declarado **CONCLUÍDO COM SUCESSO** se, e somente se, **todos** os 8 objetivos
acima forem atingidos. Atingir 7 de 8 = **conclusão com ressalva**, exigindo registro em
Lições Aprendidas.

> ⚠️ **OBJ-1 é medido por integrante.** Presença de 100%, 100% e 60% **não** cumpre OBJ-1: cumpre
> para dois e falha para um — e quem falhou não integraliza as horas. Média não serve como medida
> de conformidade individual.

---

## 3. DESCRIÇÃO DO PRODUTO (alto nível)

### 3.1. Conceito

**"Vigilante Digital"** *(nome definitivo — DEC-11, aprovado via SM-002; PEN-04 encerrada)*

O jogador controla um avatar que percorre um ambiente digital estilizado (a "cidade digital":
caixa de entrada, feed de rede social, aplicativo de mensagens). Do cenário surgem **mensagens**:

- **Mensagens legítimas** → devem ser **coletadas** (avatar encosta nelas → ponto)
- **Golpes / fraudes / fake news** → devem ser **evitadas** (avatar encosta nelas → perde vida e
  recebe **explicação didática** de qual era o sinal do golpe)

A cada golpe evitado ou sofrido, o jogo **ensina o sinal de alerta** ("link encurtado", "urgência
artificial", "erro de português", "pede senha", "promessa boa demais").

### 3.2. Mecânica central e aderência pedagógica

```
       [Objetivo pedagógico da proposta]         [Como o jogo o exercita]
  ┌──────────────────────────────────────┬────────────────────────────────────────┐
  │ Obj. 4 — Canvas e animação           │ Renderização do mundo e do HUD          │
  │ Obj. 5 — Orientação a objetos        │ Classes Jogador, Mensagem, Cenario, etc.│
  │ Obj. 6 — Loop de animação e sprites  │ requestAnimationFrame + Sprite          │
  │ Obj. 7 — Eventos do teclado          │ InputManager → KeyboardInput (setas/WASD)│
  │ Obj. 8 — Spritesheets + áudio        │ Avatar 4 direções + SFX acerto/erro     │
  │ Obj. 9 — Detecção de colisão         │ Avatar × Mensagem (AABB)                │
  │ Obj. 10 — Protótipo funcional        │ Jogo jogável do início ao fim           │
  └──────────────────────────────────────┴────────────────────────────────────────┘
```

> 🔥 **O achado de design do projeto:** *classificar informação* (o objetivo educativo) e
> *detectar colisão* (o objetivo técnico) são **a mesma ação** neste jogo. Isso significa que
> nenhum requisito foi adicionado artificialmente para "cumprir tabela". Em *serious games*,
> isso se chama **mecânica alinhada à mensagem** — jogar **é** aprender.

### 3.3. Características-chave (alto nível)

| # | Característica | Prioridade MoSCoW |
|---|---|---|
| 1 | Avatar controlável em 4 direções (teclado no desktop, D-pad tátil no mobile) | 🔴 MUST |
| 2 | Mensagens surgindo no cenário, classificadas como legítima ou golpe | 🔴 MUST |
| 3 | Detecção de colisão avatar × mensagem, com pontuação e vidas | 🔴 MUST |
| 4 | Feedback educativo ao errar (qual era o sinal do golpe) | 🔴 MUST |
| 5 | Tutorial obrigatório na primeira execução | 🔴 MUST |
| 6 | Acessibilidade WCAG 2.1 AA (fonte, contraste, alvo tátil, não-só-cor) | 🔴 MUST |
| 7 | Placar/ranking local persistido em `localStorage` | 🔴 MUST |
| 8 | Áudio (efeitos de acerto e erro) | 🔴 MUST |
| 9 | Progressão em níveis de dificuldade | 🟠 SHOULD |
| 10 | Tela de "Enciclopédia de Golpes" consultável | 🟠 SHOULD |
| 11 | Múltiplos cenários (e-mail / WhatsApp / rede social) | 🟡 COULD |
| 12 | Compartilhar pontuação | 🟡 COULD |
| 13 | Backend, ranking global, cadastro de usuário, multiplayer, IA | ⚫ **WON'T** |

> 📚 **MoSCoW:** `MUST` (sem isso não é entregável) · `SHOULD` (importante, mas o produto funciona
> sem) · `COULD` (bom se sobrar tempo) · `WON'T` (**explicitamente fora** desta versão).
> A linha `WON'T` é a mais importante e a que quase ninguém escreve. **Escopo é definido tanto
> pelo que está dentro quanto pelo que está declaradamente fora.**

---

## 4. ESCOPO DE ALTO NÍVEL

### 4.1. Entregas principais (o que o projeto produz)

| ID | Entrega | Destinatário | Obrigatória? |
|---|---|---|---|
| **E1** | Protótipo funcional do jogo (executável em navegador) | Orientadores | ✅ Contratual |
| **E2** | Relatório Final com evidências (fotos/vídeos), no modelo institucional | Setor de Extensão | ✅ Contratual |
| **E3** | Conjunto de artefatos de Gerenciamento de Projeto (PMI/PMBOK) | Cliente (aprendizado) | ✅ Business Case ON-4 |
| **E4** | Conjunto de artefatos de Análise de Sistemas (requisitos, UML, dados, regras de negócio) | Cliente (aprendizado) | ✅ Business Case ON-4 |
| **E5** | Repositório Git versionado com todo o histórico | Cliente (portfólio) | ✅ |
| **E6** | Apresentação/demonstração ao vivo em 05/12/2026 | Orientadores | ✅ DEC-07 |

### 4.2. Fronteira de escopo

| ✅ **DENTRO DO ESCOPO** | ❌ **FORA DO ESCOPO** |
|---|---|
| Jogo web 2D, gênero coletor top-down | Jogo 3D; outros gêneros |
| HTML5 + CSS3 + JavaScript puro + Canvas 2D | Frameworks, engines (Phaser, Unity, Godot), TypeScript |
| Persistência local via `localStorage` | Backend, API, servidor, banco de dados **implantado** |
| **Modelagem de dados completa documentada** (conceitual→lógico→físico, DDL SQL) | Implementação do banco relacional |
| Desktop (teclado) + mobile (toque), responsivo | Aplicativo nativo Android/iOS; publicação em lojas |
| Acessibilidade WCAG 2.1 nível AA | Nível AAA; leitor de tela completo; Libras |
| Conteúdo educativo sobre golpes digitais | Assessoria jurídica; canal de denúncia; integração com órgãos oficiais |
| Idioma: Português do Brasil | Internacionalização / múltiplos idiomas |
| Assets de licença livre ou autorais | Assets licenciados pagos |
| 1 sessão de teste com usuário real 50+ | Pesquisa acadêmica com amostragem estatística; aprovação em Comitê de Ética |
| Artefatos PMI + UML + modelagem de dados | Certificação, publicação de artigo, registro de software |

> ⚠️ **Como usar esta tabela na vida real:** quando alguém pedir algo, procure na coluna direita.
> Se estiver lá, a resposta é *"isso está declarado fora do escopo no TAP §4.2 — se quiser incluir,
> abre uma Solicitação de Mudança e avaliamos impacto em prazo"*. Essa frase salva projetos.

### 4.3. Matriz de Conformidade com a proposta institucional

> 📚 **Por que esta matriz existe:** o cliente institucional (UNISUAM) tem 10 objetivos específicos.
> Se eu não provar, **item por item**, que meu produto cumpre cada um, o aceite fica sujeito à
> opinião do avaliador no dia. Com a matriz, o aceite é objetivo. Isto se chama
> **rastreabilidade de conformidade** e é o que separa entrega de torcida.

| Obj. Esp. da proposta | Como o projeto atende | Evidência que será produzida |
|---|---|---|
| 1 — Etapas de criação de jogo + VS Code | Ciclo completo documentado; projeto organizado em VS Code | `docs/` + estrutura do repositório |
| 2 — HTML5 e CSS3 | `index.html` + folhas de estilo responsivas | Código-fonte |
| 3 — Formulários e JavaScript | Formulário de identificação do jogador (nome/apelido) | Tela inicial |
| 4 — Canvas e animação por programação | Todo o jogo renderizado em `<canvas>` | Código + demo |
| 5 — Orientação a objetos | Classes: `Jogo`, `Jogador`, `Mensagem`, `InputManager`, `Cenario`, `Placar` | Diagrama de Classes |
| 6 — Loop de animação e sprites | `requestAnimationFrame`, classe `Sprite`, `AnimationManager` | Código + Diagrama de Sequência |
| 7 — Eventos do teclado | `KeyboardInput` com setas e WASD | Código + demo |
| 8 — Spritesheets e áudio | Avatar animado em 4 direções; SFX de acerto/erro | Assets + código |
| 9 — Detecção de colisões e ações | Colisão AABB avatar × mensagem, com ação educativa | Código + Diagrama de Atividades |
| 10 — Protótipo funcional | Jogo jogável do início ao fim | Demo ao vivo 05/12 |

---

## 5. MARCOS PRINCIPAIS (*milestones*)

> 📚 **Marco = evento de duração zero.** Não é tarefa, é *ponto de verificação*. Serve para
> responder "estamos no rumo?" sem precisar abrir o cronograma inteiro.

| ID | Marco | Data | Critério de conclusão (verificável) |
|---|---|---|---|
| **M0** | Projeto autorizado (TAP assinado) | 08/09/2026 | TAP assinado pelo patrocinador |
| **M1** | Planejamento concluído (linha de base aprovada) | 18/09/2026 | EAP + Dicionário + Cronograma + Riscos aprovados |
| **M2** | Início da extensão / validação com orientador | 19/09/2026 | PEN-01 e PEN-02 resolvidas em ata |
| **M3** | **Vertical Slice** jogável (avatar + colisão + placar) | **07/11/2026** ¹ | Jogo roda do início ao fim, mesmo feio |
| **M4** | 🔒 **Congelamento do escopo** | 24/10/2026 | Nenhum requisito novo aceito após esta data |
| **M5** | MVP completo (todos os `MUST` implementados) | **21/11/2026** ¹ | Checklist de `MUST` 100% |
| **M6** | Teste com usuário real 50+ concluído | **25/11/2026** ¹ | Registro/vídeo da sessão + correções priorizadas |
| **M7** | Versão candidata + Relatório Final redigido | 28/11/2026 | *Code freeze*; só correção crítica após isto |
| **M8** | ✅ **Apresentação e aceite formal** | 05/12/2026 | Demo ao vivo + ata de aceite assinada |
| **M9** | Encerramento administrativo | até 12/12/2026 | Relatório anexado na plataforma + Lições Aprendidas |

> ¹ **Datas revisadas por SM-001** (08/09/2026), dentro da autoridade do PM declarada em §10.
> A revisão decorre do sequenciamento detalhado das atividades, que mostrou que o *vertical slice*
> exige os pacotes 1.4.1 e 1.4.2 completos (19 h de desenvolvimento), inviáveis até 17/10 com a
> análise ocorrendo em paralelo. **M4 e M8 foram deliberadamente mantidos** — ver `07-cronograma.md` §5.1.
> Datas originais do TAP v1.0: M3 = 17/10 · M5 = 14/11 · M6 = 21/11.

### 5.1. Alinhamento com o calendário institucional

| Aula | Data | Marco do projeto |
|---|---|---|
| Início da Extensão | 19/09 | **M2** |
| Aula 2 | 26/09 | — |
| Aula 3 | 02/10 ⚠️ | — *(data a confirmar — 02/10 é sexta-feira; ver PEN-06 e risco R-14)* |
| Aula 4 | 10/10 | — |
| Aula 5 | 17/10 | — |
| Aula 6 | 24/10 | **M4** — 🔒 Congelamento de escopo |
| Aula 7 | 31/10 | — |
| Aula 8 | 07/11 | **M3** — Vertical Slice |
| Aula 9 | 14/11 | — |
| *(sem aula em 21/11)* | 21/11 – 25/11 | **M5** — MVP completo (21/11) · **M6** — Teste com usuário (25/11) |
| Aula 10 | 28/11 | **M7** — Code freeze |
| Encerramento | 05/12 | **M8** — Aceite formal |

> ⚠️ **Atenção ao intervalo 14/11 → 28/11:** o calendário institucional tem um **salto de 2 semanas**
> (não há aula em 21/11). Um PM desatento lê "Aula 9 → Aula 10" e assume 1 semana. **São 2.**
> Isso é folga natural e será usada deliberadamente para o teste com usuário (M6), que exige
> agendamento com terceiro. **Ler o calendário com atenção é gestão de risco.**

---

## 6. ORÇAMENTO DE ALTO NÍVEL

| Categoria | Valor |
|---|---|
| Custo financeiro direto | **R$ 0,00** |
| Custo de licenças e ferramentas | **R$ 0,00** (VS Code, Git, GitHub, navegador — todos gratuitos) |
| Custo de assets | **R$ 0,00** (apenas licença livre CC0/CC-BY ou autoral) |
| **Esforço estimado (linha de base)** | **161 horas-pessoa** ² |
| **Reserva de contingência** | **19 horas** — 15% sobre as 128 h de trabalho com incerteza ² |
| **Reserva gerencial** | **6 horas** — 5% sobre as 128 h de trabalho com incerteza (*unknown unknowns*) |
| **Esforço total autorizado** | **186 horas-pessoa** |

> ² **Valor corrigido por SM-000** (08/09/2026). O TAP v1.0 registrava 128 h porque a EAP v1.0
> omitia o pacote **1.1.5 — Frequência e Participação** (33 h de aulas ao vivo), violando a Regra
> dos 100%. Trata-se de **correção de erro de documentação**, não de mudança de escopo: o trabalho
> sempre existiu e sempre foi obrigatório (RE-02). As reservas incidem apenas sobre as 128 h de
> trabalho com incerteza de estimativa — as 33 h de aula têm duração fixa e data marcada.
> Ver `05-EAP-estrutura-analitica-do-projeto.md` §8 e `07-cronograma.md` §1.

> 📚 **Diferença entre as duas reservas (cai em prova de certificação PMP):**
> **Reserva de contingência** cobre riscos **identificados** no registro de riscos — o PM usa
> sem pedir permissão. **Reserva gerencial** cobre o que ninguém previu — o PM precisa de
> autorização do patrocinador para usar. Aqui, PM e patrocinador são a mesma pessoa, então a
> regra vira: *usar a reserva gerencial exige registro escrito da justificativa.* Sem esse
> registro, a reserva evapora silenciosamente e o projeto atrasa "sem motivo".

---

## 7. PREMISSAS

| ID | Premissa | Status | Risco associado |
|---|---|---|---|
| PR-01 | Cronograma de 11 sábados não será alterado | ⏳ Aberta | R-01 |
| PR-02 | Haverá computador e internet estáveis aos sábados 8–11h | ⏳ Aberta | R-02 |
| PR-03 | Projeto é individual | ✅ **Confirmada (E01/A1)** | — |
| PR-04 | Ferramentas gratuitas atendem 100% | ⏳ Aberta | R-04 |
| PR-05 | Orientador aceitará o tema escolhido | ⏳ Aberta (PEN-02) | R-05 |
| PR-06 | Não há exigência de backend | ✅ **Confirmada (E01/C2)** | — |
| PR-07 | Uso de engines não é permitido | ✅ **Confirmada (E01/D1)** | — |
| PR-08 | Haverá ≥ 1 pessoa 50+ disponível para teste | ⏳ Aberta (PEN-05) | R-10 |
| PR-09 | Assets de licença livre serão suficientes | ⏳ Aberta | R-11 |
| PR-10 | Disponibilidade de ~10,7 h/semana do executor | ⏳ Aberta | R-12 |

---

## 8. RESTRIÇÕES

| ID | Restrição | Tipo | Consequência de violar |
|---|---|---|---|
| RE-01 | Janela 19/09/2026 – 05/12/2026 | Cronograma | Não integraliza horas |
| RE-02 | Presença ≥ 75% | Conformidade | Reprovação automática |
| RE-03 | HTML5 + CSS3 + JavaScript puro + Canvas | Técnica | Não atende objetivos pedagógicos |
| RE-04 | Protótipo funcional **+** relatório com evidências | Escopo | Entrega incompleta |
| RE-05 | Tema aderente às ODS e à ação social | Escopo | Descaracterização extensionista |
| RE-06 | Orçamento R$ 0,00 | Custo | Inviabilidade |
| RE-07 | Aulas remotas, sábados 8h–11h, Google Meet | Recurso | Perda de frequência |
| RE-08 | Relatório no modelo institucional, título "Relatório do aluno - NOME COMPLETO" | Conformidade | Não aceite |
| RE-09 | Registro de horas em até 45 dias úteis | Externa | Atraso na colação |
| RE-10 | Executor acumula todos os papéis (PM/PO/AS/Dev) | Recurso | Ponto único de falha |
| RE-11 | Acessibilidade WCAG 2.1 AA (autoimposta, DEC-08) | Qualidade | Perde o sentido de "inclusão" |

---

## 9. RISCOS DE ALTO NÍVEL

| ID | Risco | Prob. | Impacto | Exposição | Resposta preliminar |
|---|---|---|---|---|---|
| R-01 | *Scope creep* — escopo cresce e estoura o prazo | Alta | Alto | 🔴 Crítico | MoSCoW + congelamento em M4 |
| R-02 | Frequência abaixo de 75% | Média | Muito Alto | 🔴 Crítico | Bloquear agenda de sábado; máx. 2 faltas |
| R-05 | Orientador rejeita o tema/escopo | Média | Alto | 🟠 Alto | Validar em M2 (19/09), antes de codar |
| R-08 | Falta de evidências (fotos/vídeos) no fim | Média | Alto | 🟠 Alto | Coletar evidência **toda semana**, não no fim |
| R-09 | Falha técnica na demo ao vivo (05/12) | Média | Alto | 🟠 Alto | Vídeo de backup + teste em outra máquina |
| R-10 | Não conseguir usuário 50+ para teste | Média | Médio | 🟡 Médio | Recrutar familiar/vizinho já em outubro |
| R-12 | Indisponibilidade de ~10,7h/semana | Média | Alto | 🟠 Alto | Reserva de 15% + corte de `SHOULD` |

*Registro completo e quantificado em `13-registro-de-riscos.md`.*

---

## 10. DESIGNAÇÃO DO GERENTE DO PROJETO E NÍVEL DE AUTORIDADE

| Campo | Valor |
|---|---|
| **Gerente do Projeto designado** | Ronivaldo D. de Andrade |
| **Papéis acumulados** | PM · PO · Analista de Sistemas · Desenvolvedor · Testador |

### 10.1. Autoridade concedida

| Decisão | Pode decidir sozinho? | Condição |
|---|---|---|
| Priorizar o Backlog do Produto | ✅ Sim | — |
| Alterar escopo `COULD` e `SHOULD` | ✅ Sim | Registrar em log de mudanças |
| Alterar escopo `MUST` | ❌ Não | Exige Solicitação de Mudança formal + análise de impacto |
| Usar reserva de contingência (19h) | ✅ Sim | Vincular a risco registrado |
| Usar reserva gerencial (6h) | ⚠️ Sim, com registro escrito | Justificativa formal obrigatória |
| Escolher ferramentas e arquitetura | ✅ Sim | Dentro de RE-03 |
| Alterar datas dos marcos M3, M5, M6, M7 | ✅ Sim | Sem afetar M8 |
| Alterar **M8** (05/12) | ❌ Não | Data institucional imutável (RE-01) |
| Aceitar formalmente a entrega final | ❌ **Não** | **Exige orientador (ST-02/03/04)** — mitigação do viés de auto-aceite |

> 🔥 **A linha mais importante desta tabela é a última.** O PM/PO deste projeto **não pode aceitar
> a própria entrega**. Isso não é formalidade: é a mitigação direta do risco de governança
> identificado no Registro de Partes Interessadas §3. Sem revisor externo, o executor sempre acha
> que está bom. **Em qualquer projeto real, quem constrói nunca deve ser quem aceita.**

---

## 11. PARTES INTERESSADAS PRINCIPAIS

| ID | Nome | Papel | Quadrante |
|---|---|---|---|
| ST-01 | Ronivaldo D. de Andrade | Patrocinador / PM / PO / AS / Dev | Gerenciar de Perto |
| ST-02/03/04 | Profs. Leclerc Caitano, Rafael Ribeiro, Rodrigo Braga | Orientadores / **Aprovadores** | Gerenciar de Perto |
| ST-05 | Setor de Extensão UNISUAM | Regulador interno | Manter Satisfeito |
| ST-08 | **Adultos e idosos 50+** | **Usuário final / beneficiário** | Manter Informado |
| ST-10 | Avaliador do Relatório Final | Aprovador documental | Gerenciar de Perto |

*Registro completo: `02-registro-partes-interessadas.md` v1.1.*

---

## 12. REQUISITOS DE APROVAÇÃO DO PROJETO

O projeto será considerado **concluído e aceito** quando:

1. ✅ Demo ao vivo executada em 05/12/2026 sem falha bloqueante;
2. ✅ Checklist de critérios de aceitação `MUST` 100% atendido;
3. ✅ Ata de aceite assinada por, no mínimo, **1 orientador** (ST-02/03/04);
4. ✅ Relatório Final anexado na plataforma no formato exigido (RE-08);
5. ✅ Frequência ≥ 75% registrada;
6. ✅ Termo de Encerramento emitido e Lições Aprendidas registradas.

---

## 13. ASSINATURAS

| Papel | Nome | Assinatura | Data |
|---|---|---|---|
| **Patrocinador / Cliente** | Ronivaldo D. de Andrade | ☑ **AUTORIZO** ☐ Reprovo | 08/09/2026 |
| **Gerente do Projeto** | Ronivaldo D. de Andrade | ☑ Aceito a designação | 08/09/2026 |

Aprovado pelo próprio autor, que é também o patrocinador: o projeto é de aprendizado em gerenciamento, planejado e aprovado pela mesma pessoa.
| **Ciente — Orientação** | *(a definir — PEN-01)* | ☐ Ciente | ___/___/2026 |

> ⚖️ **A assinatura do TAP é o instante em que o projeto nasce.** A partir dela, todo pedido
> fora do §4.2 é uma **mudança**, não um "detalhezinho". É esta assinatura que dá ao PM o direito
> de dizer: *"isso não estava autorizado — vamos avaliar o impacto."*

---

## 14. HISTÓRICO DE REVISÕES

| Versão | Data | Autor | Alteração |
|---|---|---|---|
| 1.0 | 08/09/2026 | `[PM]` | Emissão inicial, baseada no Business Case v1.1 e na Ata E01 |
| **1.1** | 08/09/2026 | `[PM]` | **SM-000:** esforço 128 h → 161 h e autorizado 153 h → 186 h (§6). **SM-001:** marcos M3, M5 e M6 revisados (§5). **SM-002:** nome definitivo do produto (§3.1) |
| **1.2** | 13/09/2026 | `[PM]` | **SM-006:** §1.1 reenquadrada — a necessidade de negócio passa a ser a lacuna social; horas de extensão viram benefício (ON-6). §1.2 reescrita como oportunidade. Novo **OBJ-8** (comprovar o efeito educativo) e §2.3 ajustada para 8 objetivos |

---
*TAP · GWM-2026.2 · Documento controlado*
