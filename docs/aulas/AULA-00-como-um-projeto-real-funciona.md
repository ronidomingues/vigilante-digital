# AULA 00 — Como um projeto real funciona (do zero ao encerramento)

> **Para quem é esta aula:** você, futuro formando em ADS que quer virar PM/PO.
> **Regra desta aula:** nada de jargão sem tradução. Toda sigla é explicada na primeira vez.
> **Como ler:** esta aula é o mapa. Cada documento que eu criar adiante é um ponto do mapa.

---

## 1. A confusão que 90% dos iniciantes têm

Existem **dois trabalhos diferentes** acontecendo ao mesmo tempo num projeto de software.
Muita gente acha que é um só. Não é.

| | **Gerente de Projeto (PM)** | **Analista de Sistemas (AS)** |
|---|---|---|
| Pergunta que responde | "Vamos entregar **no prazo, no custo e com qualidade**?" | "O que exatamente o sistema **precisa fazer** e **como** ele faz?" |
| Objeto de trabalho | O **projeto** (o esforço temporário) | O **produto** (o software) |
| Ferramenta principal | Cronograma, EAP, riscos, orçamento | Entrevista, requisitos, diagramas, modelo de dados |
| Documento típico | TAP, EAP, Cronograma, Registro de Riscos | Documento de Visão, Casos de Uso, DER, Histórias |
| Se falhar | Projeto atrasa, estoura custo, time desiste | Sistema fica pronto no prazo — **e errado** |
| Norma de referência | PMBOK (PMI) / Scrum Guide | BABOK (IIBA) / UML (OMG) / SWEBOK |

E o **Product Owner (PO)**? É uma terceira função, do mundo ágil:

- **PM** = responsável pelo *projeto* (prazo/custo/risco). Olha para **dentro**, para a execução.
- **PO** = responsável pelo *valor do produto*. Olha para **fora**, para o usuário e o negócio.
  Ele decide **a ordem** em que as coisas são feitas (prioriza o Backlog) e **aceita ou rejeita** a entrega.
- **AS** = quem **traduz** a necessidade do negócio em especificação técnica.

Numa empresa grande, são 3 pessoas. Numa startup, é uma pessoa só usando 3 chapéus.
**Neste projeto, eu vou usar os 3 chapéus — e vou avisar você toda vez que eu trocar de chapéu.**

> 🎩 **Convenção que usarei nos documentos:**
> `[PM]` = falando como Gerente de Projeto · `[PO]` = como Product Owner · `[AS]` = como Analista de Sistemas

---

## 2. O erro fatal que quase todo projeto comete

Olhe a proposta que você me entregou. Ela diz:

> "Finalizar um protótipo funcional de jogo."

Pergunta: **que jogo?** Para quem? Que problema resolve? Quantas fases? Tem placar? Salva progresso?
Funciona no celular? É acessível para daltônicos?

**O documento não responde nada disso.** E isso é *absolutamente normal* — é assim que chega
na sua mesa 100% das vezes na vida real. O cliente entrega **contexto** e acha que entregou **escopo**.

| Contexto | Escopo |
|---|---|
| "Preciso de um jogo web educativo" | "O jogo tem 3 fases, personagem controlado por setas, coleta 10 itens de reciclagem em 90s, salva o recorde local, roda em Chrome desktop" |
| Não dá para estimar | Dá para estimar, testar e aceitar |
| Não dá para dizer "pronto" | Dá para dizer "pronto" objetivamente |

👉 **Transformar contexto em escopo se chama ELICITAÇÃO DE REQUISITOS.** É a atividade mais
importante do Analista de Sistemas. E se faz **conversando** — por isso vou te entrevistar.

---

## 3. Por que documentar tudo? (a resposta honesta)

Não é burocracia. Documento existe para resolver 4 problemas concretos:

1. **Memória** — daqui a 6 semanas ninguém lembra por que decidiram usar `localStorage` em vez de banco.
   O documento lembra. Isso se chama **Registro de Decisões Arquiteturais (ADR)**.
2. **Alinhamento** — 49 pessoas + 3 orientadores. Se não está escrito, cada um entendeu uma coisa.
3. **Defesa** — quando alguém disser "mas eu pedi X!", você mostra a ata assinada onde X não estava.
   Isso se chama **linha de base (baseline)**.
4. **Aceite** — só dá para dizer "terminei" se estiver escrito o que era "terminar".
   Isso se chama **Critério de Aceitação**.

> ⚠️ **Documento que ninguém lê é desperdício.** A regra profissional é: *documente a decisão,
> não o óbvio.* Um documento bom cabe numa página e responde "o quê, por quê, quem, quando".

---

## 4. O ciclo de vida completo — o mapa deste projeto

O PMI (Project Management Institute) organiza qualquer projeto em **5 grupos de processos**.
Não são fases sequenciais rígidas — eles se sobrepõem e se repetem.

```
┌─────────────┐   ┌─────────────┐   ┌─────────────┐   ┌─────────────┐
│ 1.INICIAÇÃO │──▶│2.PLANEJAMENTO│──▶│ 3.EXECUÇÃO  │──▶│5.ENCERRAMENTO│
└─────────────┘   └─────────────┘   └─────────────┘   └─────────────┘
                         ▲                 │
                         │   ┌─────────────▼─────────────┐
                         └───┤4.MONITORAMENTO E CONTROLE │
                             └───────────────────────────┘
                              (roda o tempo todo, em paralelo)
```

| Grupo | Pergunta que responde | O que eu vou produzir |
|---|---|---|
| **1. Iniciação** | "Vale a pena? Quem manda? Quem é afetado?" | Business Case, Registro de Partes Interessadas, **TAP** |
| **2. Planejamento** | "Como vamos fazer?" | Escopo, **EAP**, Dicionário da EAP, Cronograma, Riscos, Qualidade, Comunicações, Custos, Aquisições |
| **3. Execução** | "Fazendo." | Backlog, Sprints, Código, Atas de reunião, Evidências |
| **4. Monitoramento** | "Estamos no rumo?" | Relatórios de Status, EVA (valor agregado), Controle de Mudanças, Burndown |
| **5. Encerramento** | "Acabou mesmo? O que aprendemos?" | Termo de Encerramento, Lições Aprendidas, Relatório Final UNISUAM |

E, **em paralelo**, o trilho do Analista de Sistemas:

```
Entrevista ──▶ Requisitos ──▶ Casos de Uso ──▶ Histórias ──▶ Diagramas UML ──▶ Modelo de Dados ──▶ Regras de Negócio
   (AS)          (AS)            (AS)          (PO)            (AS)               (AS)                (AS/PO)
```

---

## 5. As 10 Áreas de Conhecimento do PMBOK (o "checklist do PM")

Todo projeto, sem exceção, precisa gerenciar 10 coisas. Decore isto — cai em entrevista de emprego:

| # | Área | Em português claro | Neste projeto |
|---|---|---|---|
| 1 | **Integração** | Costurar tudo; abrir e fechar o projeto | TAP + Termo de Encerramento |
| 2 | **Escopo** | O que está dentro e o que está fora | EAP + Dicionário |
| 3 | **Cronograma** | Quando cada coisa acontece | 11 sábados fixos |
| 4 | **Custos** | Quanto custa | R$ 0 financeiro; custo é **hora-aluno** |
| 5 | **Qualidade** | Está bom o suficiente? | Definition of Done + testes |
| 6 | **Recursos** | Quem faz | Matriz RACI |
| 7 | **Comunicações** | Quem sabe de quê e quando | Meet + WhatsApp + Git |
| 8 | **Riscos** | O que pode dar errado | Registro de Riscos |
| 9 | **Aquisições** | O que compramos/contratamos | Assets, fontes, áudio (licenças!) |
| 10 | **Partes Interessadas** | Quem é afetado e como lidar | Matriz Poder × Interesse |

---

## 6. Sequência exata que vou executar (e por quê nesta ordem)

| Passo | Artefato | Chapéu | **Por que vem nesta posição** |
|---|---|---|---|
| 1 | Transcrição do original | AS | Não se analisa o que não se lê. Rastreabilidade. |
| 2 | Business Case | PM/PO | Antes de planejar, prove que **vale a pena**. Projeto sem justificativa é hobby. |
| 3 | Registro de Partes Interessadas | PM | Você precisa saber **quem aprova** antes de perguntar qualquer coisa. |
| 4 | **Entrevista 1 — Estratégica** | AS/PO | O TAP precisa de escopo macro. Sem entrevista, o TAP é ficção. |
| 5 | **TAP** (Termo de Abertura) | PM | Documento que **autoriza formalmente** o projeto e nomeia o PM. |
| 6 | Documento de Visão | PO | Traduz o TAP para a linguagem do produto. |
| 7 | **Entrevista 2 — Funcional** | AS | Detalha o que o jogo faz. |
| 8 | Requisitos (RF/RNF) + Matriz de Rastreabilidade | AS | Requisito sem origem = escopo inventado. |
| 9 | Declaração de Escopo | PM | Fronteira formal: dentro × fora. |
| 10 | **EAP (WBS)** | PM | Quebra a entrega em pedaços gerenciáveis. **Só se faz depois do escopo definido.** |
| 11 | **Dicionário da EAP** | PM | Cada pacote da EAP ganha definição, critério de aceite e responsável. |
| 12 | Cronograma (marcos, rede, Gantt, caminho crítico) | PM | **Só se estima depois de saber O QUE fazer** (EAP). Ordem inversa é chute. |
| 13 | Planos auxiliares (Custos, Qualidade, Recursos/RACI, Comunicações, Riscos, Aquisições, Engajamento) | PM | Completam o Plano de Gerenciamento do Projeto. |
| 14 | **Entrevista 3 — Técnica/Dados** | AS | Antes de modelar dados, saber o que se persiste. |
| 15 | Diagramas UML (Casos de Uso, Classes, Sequência, Atividades, Estados, Componentes, Implantação) | AS | A "planta baixa" do sistema. |
| 16 | Modelagem de Dados (Conceitual → Lógico → Físico, DER, normalização, dicionário de dados) | AS | Estrutura da informação. |
| 17 | Regras de Negócio (catálogo + matriz de decisão + BPMN) | AS/PO | O "porquê" por trás do código. |
| 18 | Backlog do Produto + Histórias + Sprints | PO | Transforma requisito em trabalho priorizado. |
| 19 | Execução, Status Reports, Controle de Mudanças | PM | Rodando o projeto. |
| 20 | Encerramento + Lições Aprendidas + Relatório UNISUAM | PM | Fechar de verdade. |

> 📌 **A lição mais importante desta tabela:** a ordem **não é decorativa**.
> `Escopo → EAP → Cronograma → Custo` é uma cadeia de dependência.
> Quem faz cronograma antes de EAP está **adivinhando prazo**. É o erro nº 1 de PM júnior.

---

## 7. Como eu vou te entrevistar (e por que isso é uma técnica, não um papo)

Elicitação tem técnicas formais. Vou usar três:

1. **Entrevista estruturada** — perguntas preparadas, com opções. Rápido, comparável, documentável.
2. **Perguntas abertas de aprofundamento** — "por quê?", "me dê um exemplo".
3. **Prototipação / storyboard** — mostrar uma tela e perguntar "é isso?".

**Regras profissionais da entrevista** (aplique na sua carreira):

- ❌ Nunca pergunte *"o que você quer?"* → o cliente descreve **solução**, não **problema**.
- ✅ Pergunte *"que problema você tem hoje?"* e *"como você faz hoje?"*
- ❌ Nunca aceite adjetivo: "rápido", "bonito", "intuitivo" **não são requisitos**.
- ✅ Force número: "rápido = carrega em menos de 3 segundos no 4G".
- ✅ **Sempre** repita a resposta com suas palavras e peça confirmação. Chama-se *espelhamento*.
- ✅ **Sempre** grave/registre. Toda entrevista vira um documento com data, participantes e decisões.
- ✅ Termine perguntando: *"o que eu deveria ter perguntado e não perguntei?"* — pergunta de ouro.

---

## 8. O que você deve observar enquanto eu trabalho

Enquanto eu gero os documentos, preste atenção em 4 coisas — é isso que separa profissional de amador:

1. **Toda afirmação tem origem.** Nenhum requisito aparece do nada; ele vem da proposta ou de uma entrevista.
2. **Toda decisão tem justificativa escrita.** "Escolhi X porque Y, e descartei Z porque W."
3. **Toda entrega tem critério de aceitação verificável.** Se não dá pra testar, não é critério.
4. **Todo risco tem dono, probabilidade, impacto e resposta.** Risco sem dono não é gerenciado.

---

## 9. Glossário mínimo (consulte sempre)

| Sigla | Nome | O que é |
|---|---|---|
| **TAP** | Termo de Abertura do Projeto | Certidão de nascimento do projeto. Autoriza formalmente e nomeia o PM. Em inglês: *Project Charter*. |
| **EAP** | Estrutura Analítica do Projeto | Decomposição hierárquica das entregas. Em inglês: *WBS (Work Breakdown Structure)*. |
| **RF / RNF** | Requisito Funcional / Não Funcional | RF = o que o sistema faz. RNF = com que qualidade faz (desempenho, segurança, usabilidade). |
| **DoD** | Definition of Done | Checklist que define "pronto". Impede o "quase pronto" eterno. |
| **DoR** | Definition of Ready | Checklist que define se um item pode entrar na Sprint. |
| **MVP** | Minimum Viable Product | Menor versão que entrega valor real e testável. |
| **DER / MER** | Diagrama / Modelo Entidade-Relacionamento | Planta baixa dos dados. |
| **UML** | Unified Modeling Language | Linguagem-padrão de diagramas de software (OMG). |
| **RACI** | Responsible, Accountable, Consulted, Informed | Matriz de quem faz, quem responde, quem é consultado, quem é informado. |
| **Baseline** | Linha de base | Versão aprovada e congelada de escopo/prazo/custo. Só muda por processo formal. |
| **Scope creep** | Inchaço de escopo | Escopo crescendo sem controle. Assassino nº 1 de projetos. |
| **ODS** | Objetivos de Desenvolvimento Sustentável | 17 metas da ONU (Agenda 2030). |

---

## 10. Próximo passo

Vou produzir agora, **antes de te entrevistar**:
- `gestao/01-business-case.md`
- `gestao/02-registro-partes-interessadas.md`

**Por que antes?** Porque essas duas peças eu consigo montar **só com o documento que você já
me deu** — e porque eu preciso saber *quem aprova o quê* antes de te fazer perguntas que
custam a sua decisão. Entrar numa reunião com o cliente sem ter mapeado os stakeholders é
amadorismo.

Depois disso: **Entrevista 1 (Estratégica)** — e aí eu preciso de você.

---
*Aula 00 · Elaborada por: Analista de Sistemas / PM / PO do projeto · 08/09/2026*
