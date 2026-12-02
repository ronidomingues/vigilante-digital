# ENTREVISTA 01 — ROTEIRO (Elicitação Estratégica)

| Campo | Valor |
|---|---|
| **Código** | E01 |
| **Tipo** | Entrevista estruturada — nível estratégico |
| **Data** | 08/09/2026 |
| **Entrevistador** | 🎩 `[AS]` Analista de Sistemas |
| **Entrevistado** | ST-01 — Ronivaldo D. de Andrade (Cliente/Patrocinador) |
| **Duração prevista** | 30 min |
| **Objetivo** | Validar premissas PR-03, PR-06, PR-07 e definir ST-08 (público-alvo), tema e gênero do jogo |
| **Bloqueia** | TAP, Documento de Visão, Declaração de Escopo, EAP |

---

## 📚 AULA — Como se prepara uma entrevista de elicitação

**Regra 1 — Nunca entre numa entrevista sem roteiro escrito.** Sem roteiro, você conversa;
com roteiro, você **elicita**. A diferença é que a conversa gera simpatia e o roteiro gera requisito.

**Regra 2 — Toda pergunta tem que ter um "porquê" declarado.** Se você não consegue escrever
*"pergunto isto porque bloqueia o artefato X"*, a pergunta é curiosidade e está roubando o
tempo do cliente. Por isso, cada pergunta abaixo tem a coluna **"O que esta pergunta destrava"**.

**Regra 3 — Sequência funil.** Comece amplo (estratégico: *por que existe?*), depois estreite
(funcional: *o que faz?*), depois desça ao chão (técnico: *como e onde guarda o dado?*).
Fazer o inverso é a receita para retrabalho — você especifica um detalhe e depois descobre
que o produto todo era outro.

**Regra 4 — Ofereça opções concretas quando o cliente não é do domínio.**
Pergunta aberta demais ("que jogo você quer?") paralisa o cliente. Isso se chama
**"síndrome da folha em branco"**. Analista experiente traz 3 ou 4 opções **viáveis e já
pré-analisadas** e deixa o cliente escolher ou rejeitar todas. Você sai da reunião com decisão,
não com "vou pensar".

**Regra 5 — A última pergunta é sempre a mesma:**
> *"O que eu deveria ter perguntado e não perguntei?"*
Essa pergunta captura o requisito que o cliente considera tão óbvio que nunca mencionaria.
É a origem de metade dos requisitos esquecidos em projetos reais.

---

## 1. ROTEIRO — RODADA 1 (Estratégica)

### Bloco A — Governança e modelo de execução

| # | Pergunta | Por que pergunto | O que esta pergunta destrava |
|---|---|---|---|
| A1 | O protótipo é entregue **individualmente** por você, ou é uma entrega **coletiva** dos 49 integrantes? | A proposta lista 49 integrantes num único projeto (achado A7). Isso muda **todo** o modelo de governança, a matriz RACI e o dimensionamento da EAP. | Valida **PR-03**. Define RACI, EAP, Plano de Recursos, tamanho do MVP. |
| A2 | Quem assina o **aceite final**? Um orientador específico, qualquer um dos três, ou é avaliação automática por entrega na plataforma? | Preciso saber quem é o *approver*. Aceite sem dono declarado = entrega em limbo. | Preenche lacuna **L3**. Define Plano de Qualidade e critérios de aceitação. |

### Bloco B — Produto: propósito e beneficiário

| # | Pergunta | Por que pergunto | O que esta pergunta destrava |
|---|---|---|---|
| B1 | **Qual tema social o jogo vai tratar?** O Objetivo Geral exige "ação social, letramento digital, inclusão e educação cidadã" + 4 ODS. Um jogo genérico (ex.: nave atirando) **não cumpre a exigência**. | Restrição **RE-05** é contratual, não sugestão. Sem tema, o projeto perde o caráter extensionista. | Define **ST-08**, o Documento de Visão, o domínio das Regras de Negócio e o conteúdo do jogo. |
| B2 | **Quem vai jogar?** (faixa etária, escolaridade, dispositivo, contexto de uso) | ST-08 é o "beneficiário silencioso" — o stakeholder de maior impacto e menor voz. Todo RNF de usabilidade e acessibilidade nasce daqui. | Define Personas, RNFs de usabilidade/acessibilidade, decisão desktop×mobile. |

### Bloco C — Escopo do produto

| # | Pergunta | Por que pergunto | O que esta pergunta destrava |
|---|---|---|---|
| C1 | **Que gênero de jogo?** A proposta exige exercitar: loop de animação, sprites, spritesheets, teclado, áudio e **detecção de colisão**. Gêneros sem colisão (ex.: quiz puro) **não cumprem os objetivos específicos 6–9**. | Restrição **RE-03** + Objetivos Específicos. O gênero determina 70% da complexidade técnica e do cronograma. | Define EAP técnica, estimativas, Diagrama de Classes, Máquina de Estados. |
| C2 | **O jogo precisa guardar informação entre sessões?** (ranking, progresso, cadastro de jogador, respostas) E se sim, **só no navegador** ou **num servidor** com banco de dados? | Valida **PR-06**. Define se existe backend. Muda o esforço em ~2× e determina se haverá modelagem de dados relacional real. | Valida PR-06. Define arquitetura, Diagrama de Componentes/Implantação e **todo o bloco de Modelagem de Dados**. |

### Bloco D — Restrições técnicas

| # | Pergunta | Por que pergunto | O que esta pergunta destrava |
|---|---|---|---|
| D1 | O orientador permite bibliotecas/engines (Phaser, Kaboom), ou é **JavaScript puro + Canvas** obrigatoriamente? | Valida **PR-07**. Alternativa A4 do Business Case foi descartada com base nesta premissa; se ela cair, a decisão muda. | Valida PR-07. Define Plano de Aquisições e arquitetura. |

### Bloco E — Encerramento

| # | Pergunta |
|---|---|
| E1 | Como é a entrega final? Tem apresentação/banca, ou é só upload na plataforma? *(lacuna L4)* |
| E2 | **O que eu deveria ter perguntado e não perguntei?** |

---

## 2. RESPOSTAS OBTIDAS

> ⏳ *A ser preenchido durante a entrevista. Ver `E01-ata-entrevista-estrategica.md`.*

---

## 3. OPÇÕES PRÉ-ANALISADAS APRESENTADAS AO CLIENTE

> 📚 **Por que eu pré-analiso as opções?** Porque eu sou o especialista de domínio técnico e o
> cliente é o especialista de domínio de negócio. Se eu apresentar uma opção **inviável**, o
> cliente vai escolhê-la (ele não tem como saber) e o problema volta pra mim em novembro.
> **Filtrar a inviabilidade antes de perguntar é obrigação do analista.**

### 3.1. Temas candidatos (pergunta B1) — todos aderentes às ODS declaradas

| Opção | Tema | ODS atendidas | Público natural | Viabilidade técnica |
|---|---|---|---|---|
| T1 | **Coleta seletiva / cidade sustentável** — separar resíduos, limpar o bairro, evitar enchente por lixo em bueiro | 11 (Cidades) + 4 (Educação) | Crianças 8–12 e público geral | ✅ Alta — coleta de itens = colisão natural |
| T2 | **Letramento digital / segurança na internet** — identificar golpes, phishing, fake news | 4 (Educação) + 9 (Inovação) | Adultos e idosos | ⚠️ Média — tende a virar quiz, risco de não exercitar colisão |
| T3 | **Mundo do trabalho / direitos e carreira** — trilha de qualificação, decisões de carreira, direitos trabalhistas | 8 (Trabalho decente) + 4 | Jovens 16–24 | ⚠️ Média — mecânica menos óbvia |
| T4 | **Pensamento computacional / lógica de programação** — resolver desafios de lógica para avançar | 4 + 9 | Estudantes 12–18 | ⚠️ Média-baixa — puzzle exige mais design |

### 3.2. Gêneros candidatos (pergunta C1)

| Opção | Gênero | Exercita colisão? | Exercita spritesheet? | Esforço | Risco de prazo |
|---|---|---|---|---|---|
| G1 | **Coletor top-down** (personagem anda em 4 direções, coleta itens, evita obstáculos, cronômetro) | ✅ Sim | ✅ Sim | 🟢 Baixo-médio | 🟢 Baixo |
| G2 | **Plataforma 2D** (pula, gravidade, plataformas, inimigos) | ✅ Sim | ✅ Sim | 🔴 Alto (física + level design) | 🔴 Alto |
| G3 | **Runner infinito** (corre sozinho, desvia, velocidade crescente) | ✅ Sim | ✅ Sim | 🟢 Baixo | 🟢 Muito baixo |
| G4 | **Arcade de arremesso/classificação** (arrasta/atira item no recipiente correto) | ✅ Sim | ✅ Sim | 🟡 Médio | 🟡 Médio |

> ⚠️ **Recomendação técnica `[AS]` registrada antes da resposta do cliente:**
> **G1 (coletor top-down)** oferece a melhor relação *cobertura dos objetivos pedagógicos ×
> risco de prazo*. **G2 (plataforma)** é a armadilha clássica: parece simples, mas física de
> pulo + level design + câmera consomem sozinhos mais tempo do que temos.
> **Registro esta recomendação ANTES da resposta** para que, se o cliente escolher G2, fique
> documentado que o risco foi comunicado — isso se chama *dever de aconselhamento* e protege
> o analista.

### 3.3. Persistência (pergunta C2)

| Opção | Arquitetura | Modelagem de dados resultante | Esforço | Conformidade com RE-03 |
|---|---|---|---|---|
| P1 | **Sem persistência** (placar só na sessão) | Modelo apenas em memória (classes) | 🟢 Mínimo | ✅ |
| P2 | **`localStorage`** (ranking e progresso no navegador) | Modelo lógico em JSON + dicionário de dados | 🟢 Baixo | ✅ |
| P3 | **Backend + banco relacional** (Node + SQLite/Postgres) | MER/DER completo, normalização, SQL | 🔴 Alto (+40h) | ⚠️ Fora do escopo do curso |
| P4 | **Modelagem completa documentada + implementação em `localStorage`** | ✅ MER/DER completo **documentado** (conceitual→lógico→físico) e implementação leve | 🟡 Médio | ✅ |

> 💡 **Nota `[AS]`:** a opção **P4** merece atenção especial. Você pediu explicitamente
> "Diagramas de modelagem dos dados e da Regra de Negócio... construa cada modelo necessário
> linha a linha". Com **P1** não existe o que modelar. Com **P3** você estoura o prazo e sai da
> restrição RE-03. **P4 entrega o aprendizado completo de modelagem de dados sem o risco de prazo
> do backend** — e é exatamente o que se faz em projeto real quando se quer deixar o sistema
> "pronto para escalar": modela-se para o alvo, implementa-se para o hoje.

---
*Roteiro v1.0 · Elaborado antes da entrevista, conforme boa prática de elicitação (BABOK 4.0 §4.1)*
