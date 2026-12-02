# PLANO DE GERENCIAMENTO DOS RECURSOS + MATRIZ RACI

| Campo | Valor |
|---|---|
| **Projeto** | GWM-2026.2 |
| **Versão** | 1.0 |
| **Data** | 08/09/2026 |
| **Autor** | 🎩 `[PM]` |
| **Área PMBOK** | 6 — Recursos (9.1 a 9.6) |

---

## 📚 AULA — RACI: a ferramenta que acaba com "achei que você ia fazer"

**RACI** é uma matriz que cruza **atividades** (linhas) com **pessoas/papéis** (colunas), e em cada
cruzamento coloca uma letra:

| Letra | Inglês | Português | O que significa |
|---|---|---|---|
| **R** | Responsible | Executa | **Faz o trabalho.** Pode haver vários. |
| **A** | Accountable | Presta contas | **Responde pelo resultado.** Aprova. **EXATAMENTE UM por linha.** |
| **C** | Consulted | Consultado | É ouvido **antes** da decisão. Comunicação de mão dupla. |
| **I** | Informed | Informado | Fica sabendo **depois**. Comunicação de mão única. |

### As 3 regras de ouro

1. **Exatamente um "A" por linha.** Zero "A" = ninguém responde. Dois "A" = ninguém responde
   (cada um acha que é o outro).
2. **Pelo menos um "R" por linha.** Sem executor, a atividade não acontece.
3. **Cuidado com excesso de C.** Consultar todo mundo em tudo paralisa o projeto.

> 🔥 **O erro nº 1 na RACI:** confundir **R** com **A**. Quem faz (R) nem sempre é quem responde (A).
> Um estagiário pode ser R de uma tarefa cujo A é o gerente. Se der errado, quem explica para o
> cliente é o gerente, não o estagiário. Entender essa separação é entender liderança.

### 🎯 O desafio especial deste projeto

Com **uma pessoa**, a RACI parece inútil ("é tudo eu"). **Não é.** Ela deixa de mapear *pessoas*
e passa a mapear **CHAPÉUS**. E isso é valioso: ela te obriga a **trocar de mentalidade
conscientemente**, o que é a única defesa contra o viés de auto-aceite.

> 📚 **Lição para a sua carreira:** quando você for PO e desenvolvedor ao mesmo tempo (comum em
> startups), a disciplina de trocar de chapéu explicitamente é o que impede você de aprovar como
> PO aquilo que você fez como dev. Escreva no calendário: *"agora sou PO, não sou dev"*.
> Parece bobo. Funciona.

---

## 1. RECURSOS DO PROJETO

### 1.1. Recursos humanos

| Papel | Pessoa | Alocação | Competências exigidas |
|---|---|---|---|
| Gerente de Projeto `[PM]` | Ronivaldo | ~20% | PMBOK, cronograma, riscos, EVA |
| Product Owner `[PO]` | Ronivaldo | ~10% | Priorização, visão de produto, aceite |
| Analista de Sistemas `[AS]` | Ronivaldo | ~25% | Elicitação, UML, modelagem de dados |
| Desenvolvedor `[Dev]` | Ronivaldo | ~35% | HTML5, CSS3, JS, Canvas, POO |
| Testador `[QA]` | Ronivaldo | ~10% | Casos de teste, WCAG |
| Orientadores | ST-02/03/04 | Consultivo | Avaliação e aceite |
| Usuário de teste | 1 pessoa 50+ | 1 sessão | Perfil do público-alvo |

### 1.2. Recursos físicos e ferramentais

| Recurso | Finalidade | Custo |
|---|---|---|
| Computador + internet | Desenvolvimento e aulas | R$ 0 (existente) |
| Celular ou emulador | Teste mobile | R$ 0 |
| VS Code | IDE (exigido pela ementa) | R$ 0 |
| Git + GitHub | Versionamento e portfólio | R$ 0 |
| Navegadores (Chrome, Firefox, Edge) | Teste de compatibilidade | R$ 0 |
| Google Meet | Aulas | R$ 0 |
| WebAIM Contrast Checker | Verificação WCAG | R$ 0 |
| Ferramenta de captura de tela/vídeo | Evidências | R$ 0 |

---

## 2. MATRIZ RACI

| # | Atividade / Entrega | `[PM]` | `[PO]` | `[AS]` | `[Dev]` | `[QA]` | Orient. | Usuário 50+ |
|---|---|---|---|---|---|---|---|---|
| 1 | Business Case | **A/R** | C | I | I | – | I | – |
| 2 | Registro de Partes Interessadas | **A/R** | C | C | – | – | I | – |
| 3 | Entrevistas E01/E02/E03 | I | C | **A/R** | I | – | – | – |
| 4 | TAP | **A/R** | C | C | I | I | I | – |
| 5 | Declaração de Escopo | **A/R** | C | C | I | I | C | – |
| 6 | EAP + Dicionário | **A/R** | C | C | C | C | – | – |
| 7 | Cronograma | **A/R** | C | I | C | I | I | – |
| 8 | Planos auxiliares | **A/R** | C | C | I | C | – | – |
| 9 | Requisitos (RF/RNF) | C | C | **A/R** | C | C | – | – |
| 10 | Personas | I | C | **A/R** | – | – | – | C |
| 11 | Backlog e priorização MoSCoW | C | **A/R** | C | C | – | – | – |
| 12 | Diagramas UML | I | I | **A/R** | C | – | – | – |
| 13 | Modelagem de dados | I | I | **A/R** | C | – | – | – |
| 14 | Regras de negócio | I | C | **A/R** | C | – | – | – |
| 15 | Wireframes e guia de estilo | I | C | **A/R** | C | C | – | C |
| 16 | Assets (sprites, áudio) | I | C | C | **A/R** | – | – | – |
| 17 | Fundação técnica (Canvas, Input) | I | I | C | **A/R** | C | – | – |
| 18 | Mecânica central (movimento, colisão) | I | C | C | **A/R** | C | – | – |
| 19 | Camada educativa (conteúdo, tutorial) | I | **A** | C | **R** | C | C | C |
| 20 | Persistência e ranking | I | I | C | **A/R** | C | – | – |
| 21 | Responsivo e acessibilidade | I | C | C | **A/R** | **R** | – | C |
| 22 | Plano e execução de testes | C | C | C | C | **A/R** | – | – |
| 23 | Teste com usuário 50+ | I | **A** | C | I | **R** | I | **R** |
| 24 | Relatório Final UNISUAM | **A/R** | C | C | I | I | **C** | – |
| 25 | Coleta de evidências | **A/R** | I | I | **R** | **R** | – | – |
| 26 | Demo e apresentação | **A** | **R** | I | **R** | C | **C** | – |
| 27 | **Aceite formal da entrega** | I | I | I | I | I | **A/R** ⚠️ | – |
| 28 | Termo de Encerramento | **A/R** | C | I | I | I | **C** | – |
| 29 | Lições Aprendidas | **A/R** | **R** | **R** | **R** | **R** | I | – |

### 2.1. ⚠️ A linha 27 é a mais importante da matriz

O **aceite formal** é a **única** linha em que o "A" **não pertence a nenhum chapéu do executor**.
Ele pertence aos **orientadores**.

Isso não é formalidade acadêmica: é a implementação da regra do TAP §10 — *"o PM/PO deste projeto
não pode aceitar a própria entrega"*. Toda a estrutura de qualidade deste projeto se apoia nesse
único ponto de externalidade.

> 📚 **Se você levar uma linha desta matriz para a vida profissional, leve esta:**
> em qualquer projeto, identifique **quem tem o "A" do aceite**. Se for a mesma pessoa que
> executa, o projeto não tem controle de qualidade — tem autoavaliação. E autoavaliação é
> a única forma de teste que nunca reprova.

### 2.2. Verificação da matriz

| Regra | Resultado |
|---|---|
| Exatamente um "A" por linha | ✅ 29/29 |
| Pelo menos um "R" por linha | ✅ 29/29 |
| "A" externo no aceite (linha 27) | ✅ Orientadores |
| Linhas com excesso de "C" (>4) | ✅ Nenhuma |

---

## 3. CALENDÁRIO DE DISPONIBILIDADE

| Dia | Janela | Horas | Uso típico |
|---|---|---|---|
| Sábado | 08–11h | 3,0 | ⬛ Aula ao vivo (bloqueado) |
| Sábado | 11–14h | 3,0 | Desenvolvimento (bloco longo, alta concentração) |
| Domingo | livre | 3,0 | Documentação e modelagem |
| Seg–Qui | noite | 1,5/dia = 6,0 | Tarefas curtas: testes, correções, status |
| **Total semanal** | | **≈ 12 h** | |

> 📚 **Por que alocar por tipo de tarefa e não só por hora:** trabalho criativo profundo
> (modelar, arquitetar) exige blocos de 3h; trabalho fragmentado (corrigir, testar, escrever
> status) cabe em 1,5h. Alocar modelagem numa noite de terça de 1,5h é planejar o retrabalho:
> você gasta 40min recarregando o contexto e produz meia hora de trabalho ruim.

---

## 4. RISCOS DE RECURSO

| ID | Risco | Resposta |
|---|---|---|
| R-02 | Frequência < 75% | Bloquear sábados na agenda; máx. 2 faltas |
| R-10 | Não conseguir usuário 50+ | Recrutar familiar/vizinho já em outubro |
| R-12 | Indisponibilidade de 12h/semana | Reserva de 19h + corte de `SHOULD` |
| R-15 | **Ponto único de falha** (doença/imprevisto do único recurso) | Documentação completa permite retomada; escopo `MUST` enxuto; commits frequentes |

---

## 5. APROVAÇÃO

| Papel | Assinatura | Data |
|---|---|---|
| Gerente do Projeto | ☐ Elaborado e aprovado | ___/___/2026 |
