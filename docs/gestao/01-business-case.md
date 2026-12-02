# BUSINESS CASE (Estudo de Viabilidade / Caso de Negócio)

| Campo | Valor |
|---|---|
| **Projeto** | *(nome provisório)* Jogo Web Educativo — Projeto de Extensão UNISUAM 2026.2 |
| **Código** | GWM-2026.2 |
| **Versão** | 1.3 |
| **Data** | 08/09/2026 |
| **Autor** | 🎩 `[PM/PO]` |
| **Status** | Aprovado para prosseguir à Iniciação |
| **Origem** | `(proposta original, não publicada)` |

---

## 📚 O QUE É ESTE DOCUMENTO (aula)

O **Business Case** é o documento que responde a **uma única pergunta**:

> *"Por que a organização deveria gastar dinheiro, tempo e gente com isso — em vez de com outra coisa?"*

**Ele vem ANTES do TAP.** Ordem correta: `Business Case → decisão de investir → TAP → Planejamento`.

**Erro comum de júnior:** começar pelo TAP. Aí o projeto nasce sem justificativa e, quando o
orçamento aperta, é o primeiro a ser cortado — porque ninguém sabe defender por que ele existe.

**Regra de ouro:** um Business Case honesto **inclui a opção "não fazer nada"** e mostra por que
ela é pior. Se você não consegue mostrar isso, o projeto não deveria existir.

---

## 1. NECESSIDADE DE NEGÓCIO (o problema)

### 1.1. Contexto

Adultos e idosos com **50 anos ou mais** são o grupo mais vitimado por golpes digitais no Brasil
(Pix, WhatsApp, falso funcionário de banco, phishing). As soluções disponíveis — cartilhas de banco
e do governo, avisos genéricos, vídeos, o parente que explica — **informam**. Nenhuma **treina**.
E informação não muda comportamento sob pressão; é exatamente sob pressão que o golpe chega.

A UNISUAM oferece o Projeto de Extensão *"Desenvolvimento de Games com HTML5, CSS3 e JavaScript"*
(2026.2), cujo Objetivo Geral exige, **literalmente**, que o jogo produzido sirva a *"ação social,
letramento digital, inclusão e educação cidadã"*. O programa é, portanto, o **veículo institucional**
da intervenção: aporta prazo, orientação, restrição técnica e o compromisso extensionista.

> 🎩 **Nota `[PM]` — reenquadramento (SM-006, 13/09/2026).**
> Até a v1.2, este documento declarava a necessidade de negócio como *"o aluno não integraliza as
> horas de extensão"*. Isso descrevia uma necessidade **pessoal de um executor**, não uma necessidade
> **da organização** — e, com a passagem para execução em equipe (SM-005), deixou de cobrir os três
> integrantes. A necessidade institucional sempre esteve neste documento, mas rebaixada a P4.
> Esta versão a promove a **P1** e reposiciona as horas de extensão como **benefício** (§4, objetivo
> ON-6) e **restrição de conformidade** (RE-02). Análise completa em
> `16-controle-integrado-de-mudancas.md` §4.3.
>
> 📚 **A lição:** necessidade de negócio é da *organização*, não de quem executa. Quando o documento
> confunde as duas, a primeira pergunta difícil da banca — *"por que este projeto existe?"* — tem
> como única resposta honesta *"porque eu precisava das horas"*. É uma resposta que não sustenta
> nem o produto nem o aceite.

### 1.2. Problemas identificados

| ID | Problema | Evidência (origem) | Consequência se não resolvido |
|---|---|---|---|
| P1 | **Não existe**, no repertório da comunidade atendida, produto lúdico e acessível que **treine** o reconhecimento de golpes digitais pela prática. Tudo o que existe informa; nada exercita. | Objetivo Geral da proposta + Documento de Visão §2.2 | O público continua reconhecendo o golpe **depois** de cair nele. |
| P2 | O golpe cobra **duas vezes**: além da perda financeira, produz **retração digital** — a vítima passa a evitar banco digital, serviços públicos online e contato com a família. | Documento de Visão §2.3 | Perda de autonomia de um público que já é excluído digitalmente. |
| P3 | Existe uma exigência de entrega (**protótipo funcional + relatório com evidências**) que, sem método, vira correria de última hora e entrega reprovada. | §1.1 da proposta e Obj. Específico 10 | Reprovação; retrabalho; perda de um semestre. |
| P4 | O egresso de cursos de tecnologia chega ao mercado sabendo **codar**, mas sem saber **conduzir um projeto** (elicitar, planejar, priorizar, aceitar). | Declaração dos integrantes — objetivo de carreira PM/PO | Menor empregabilidade em vagas PM/PO/AS. |

> 🎯 **P1 e P2 são a razão de o projeto existir. P3 e P4 são a razão de ele ser feito COM MÉTODO.**
> Essa distinção é o que separa a justificativa (§1) da escolha de alternativa (§3): resolver P1 e P2
> exige *um jogo*; resolver P3 e P4 exige *um jogo construído com ciclo completo de gestão e análise*.

### 1.3. A dor central, em uma frase

> Existe um público vulnerável **sem ferramenta de treino**, um programa de extensão que exige
> exatamente esse tipo de intervenção, **prazo fixo e inegociável** (11 sábados, 19/09 a 05/12/2026),
> **entrega obrigatória** e **zero definição de produto**.

---

## 2. OBJETIVOS DE NEGÓCIO (SMART)

> 📚 **SMART** = *Specific, Measurable, Achievable, Relevant, Time-bound*
> (Específico, Mensurável, Atingível, Relevante, Temporal). Objetivo sem métrica e sem data é desejo.

| ID | Objetivo de negócio | Métrica (KPI) | Meta | Prazo |
|---|---|---|---|---|
| ON-1 | **Entregar ao público 50+ um produto que comprovadamente treine o reconhecimento de golpes** | Jogador 50+ consegue **nomear** sinais de alerta após jogar (métrica MP-2 do Documento de Visão) | ≥ 2 dos 5 sinais | M6 — 25/11/2026 |
| ON-2 | Entregar protótipo funcional de jogo aprovado | Aceite formal dos orientadores | 100% dos critérios de aceite atendidos | 05/12/2026 |
| ON-3 | Entregar Relatório Final com evidências | Relatório anexado na plataforma no formato exigido | 1 relatório aprovado | Até 05/12/2026 |
| ON-4 | Produzir portfólio profissional replicável de PM/PO/AS | Nº de artefatos PMI/UML versionados em Git | ≥ 30 documentos | 05/12/2026 |
| ON-5 | Cumprir o caráter extensionista (impacto social) | Tema do jogo aderente a ≥ 2 ODS declaradas + validação por 1 orientador | Aderência comprovada | Até 03/10/2026 |
| **ON-6** | Integralizar as horas de extensão dos **três integrantes** | % de presença registrada, **por integrante** | ≥ 75% (máx. 2 faltas em 11) para **cada um** | 05/12/2026 |

> 📚 **Por que ON-6 continua sendo um objetivo, se deixou de ser a justificativa?**
> Porque objetivo e justificativa são coisas diferentes. A justificativa responde *"por que existe?"*;
> o objetivo responde *"o que precisa ser verdade no fim?"*. A frequência não explica a existência do
> projeto, mas seu descumprimento **reprova o projeto inteiro** — logo é objetivo verificável, e
> permanece como tal. O que mudou foi a **posição** dela na cadeia de raciocínio, não seu peso.
>
> ⚠️ **ON-6 é medido por integrante, não pela média da equipe.** Uma equipe com 100%, 100% e 60% de
> presença **não** atinge ON-6 — ela falha para um dos três, e esse um não integraliza as horas.

---

## 3. ANÁLISE DE ALTERNATIVAS

> 📚 **Por que isto existe:** um Business Case que só apresenta uma opção não é análise, é
> justificativa retroativa de uma decisão já tomada. Profissional apresenta no mínimo 3 opções,
> sempre incluindo "não fazer nada".

| # | Alternativa | Custo (hora-aluno) | Risco | Atende ON-1..5? | Veredito |
|---|---|---|---|---|---|
| **A0** | **Não fazer nada** (não participar da extensão) | 0h | O problema social (P1, P2) permanece intacto **e** as três matrículas ficam sem extensão → **não colação de grau** | ❌ Nenhum | ❌ **Inaceitável** |
| **A1** | Participar das aulas, entregar o jogo-exemplo do professor sem projeto próprio | ~33h aula + ~10h | Baixo risco de reprovação, **zero aprendizado de gestão**; risco ético de entrega não-autoral | ON-1,2,3 parcial · ❌ ON-4, ON-5 | ⚠️ **Insuficiente** |
| **A2** | Desenvolver jogo próprio **sem** processo formal (código direto) | ~33h + ~40h | Alto: retrabalho, escopo inchado, entrega incompleta no prazo | ON-1,2,3 · ❌ ON-4 | ⚠️ **Arriscado** |
| **A3** | ✅ **Desenvolver jogo próprio COM ciclo completo PMI + Análise de Sistemas documentada** | ~33h + ~60h | Médio: exige disciplina; mitigado por MVP enxuto e time-boxing | ✅ **Todos** | ✅ **RECOMENDADA** |
| **A4** | Usar engine pronta (Phaser/Godot) para acelerar | ~33h + ~35h | **Viola restrição técnica** do curso (HTML5/CSS3/JS puro + Canvas) | ❌ ON-2 (aceite) | ❌ **Não conforme** |

### 3.1. Justificativa da alternativa escolhida (A3)

1. **É a única que atende aos 6 objetivos de negócio** — incluindo ON-1 (produto que de fato
   ensina) e ON-4 (formação PM/PO). As demais entregam *um jogo*; só a A3 entrega um jogo do qual
   se consegue **provar** o efeito educativo, porque só ela produz requisitos mensuráveis, teste
   com usuário real e critério de aceitação verificável por terceiro.
2. O custo incremental sobre A2 (~20h) compra **redução de risco**: escopo congelado em EAP evita
   o *scope creep*, causa provável de não-entrega em prazo fixo.
3. Os artefatos gerados têm **valor residual** após o fim do projeto (portfólio), o que A1 e A2 não têm.
4. **Descarte de A4 documentado:** a proposta lista Canvas, loop de animação, sprites e colisão como
   *objetivos de aprendizagem*. Usar engine que abstrai esses conceitos anula o objetivo pedagógico
   e provavelmente inviabiliza o aceite. Decisão a ser confirmada com o orientador (ver Risco R-07).

---

## 4. BENEFÍCIOS ESPERADOS

| Titular | Tipo | Benefício | Como será medido | Quando se realiza |
|---|---|---|---|---|
| **Comunidade 50+** | Intangível | Capacidade de reconhecer golpes **sem depender de terceiros** | MP-2: nomear ≥ 2 dos 5 sinais após jogar | M6 — 25/11/2026 |
| **Comunidade 50+** | Tangível | Produto gratuito, offline, sem cadastro, reutilizável em oficina | URL/artefato executável publicado | 05/12/2026 |
| **UNISUAM** | Intangível | Ação extensionista com aderência documentada às ODS 4, 8, 9 e 11 | Validação do orientador | 03/10/2026 |
| **Integrantes (3)** | Tangível | **Horas de extensão no histórico** | Registro acadêmico, **por integrante** | até 45 dias úteis após 05/12/2026 |
| **Integrantes (3)** | Tangível | Repositório Git com histórico completo | `git log` + 30+ documentos | contínuo |
| **Integrantes (3)** | Intangível | Domínio prático do ciclo PMBOK + UML | Capacidade de replicar o processo | contínuo |
| **Integrantes (3)** | Intangível | Diferencial em processo seletivo para vaga PM/PO | Portfólio demonstrável | pós-projeto |

> 📚 **A coluna "Titular" foi acrescentada na v1.3 e não é decoração.** Benefício sem titular
> declarado é o lugar onde projeto de extensão se perde: todo mundo assume que "a comunidade ganha
> alguma coisa" e ninguém verifica o quê. Repare que, com a coluna preenchida, fica visível que os
> dois primeiros benefícios — os únicos que justificam o projeto perante a instituição — **não têm
> como titular quem executa**. É assim que deve ser.

---

## 5. CUSTOS

> 📚 **Aula:** "custo zero" **não existe**. Se ninguém paga em dinheiro, alguém paga em **tempo**.
> PM profissional sempre converte esforço em custo, nem que seja para mostrar o que está em jogo.

| Item | Quantidade | Custo financeiro | Custo em esforço |
|---|---|---|---|
| Aulas ao vivo (11 × 3h) | 33 h | R$ 0 | 33 h-pessoa |
| Gestão do projeto (PM/PO) | ~15 h | R$ 0 | 15 h-pessoa |
| Análise e modelagem (AS) | ~15 h | R$ 0 | 15 h-pessoa |
| Desenvolvimento + testes | ~25 h | R$ 0 | 25 h-pessoa |
| Relatório final + evidências | ~5 h | R$ 0 | 5 h-pessoa |
| Ferramentas (VS Code, Git, GitHub, navegador) | — | R$ 0 (gratuitas) | — |
| Assets (arte/áudio) | ~5 h | R$ 0 (**obrigatoriamente** licença livre — ver Plano de Aquisições) | 5 h-pessoa |
| **TOTAL (v1.0 — preliminar)** | | **R$ 0,00** | ≈ 98 h-pessoa |
| **TOTAL REVISADO (v1.1 — pós-E01)** | | R$ 0,00 | ≈ 128 h-pessoa |
| **TOTAL VIGENTE (v1.2 — pós-SM-000, = linha de base da EAP v1.1)** | | **R$ 0,00** | **161 h-pessoa** |

**Custo de oportunidade:** 98h ≈ 8,2h/semana durante 12 semanas. É o recurso realmente escasso.

---

## 6. ANÁLISE CUSTO × BENEFÍCIO

- **Investimento:** **161 h-pessoa**, R$ 0,00 *(valor vigente pós-SM-000; a v1.2 ainda exibia aqui
  as 98 h da estimativa preliminar — corrigido nesta versão)*.
- **Retorno principal:** uma comunidade vulnerável passa a dispor de um instrumento de treino que
  **hoje não existe**, e que continua disponível depois de 05/12/2026 a custo zero de operação
  (RNF-22: roda offline, por duplo clique, sem servidor).
- **Retorno condicionado:** a integralização das horas dos três integrantes (ON-6), que só se
  realiza **se** o projeto for concluído e aceito.
- **ROI qualitativo:** parte do custo é **incorrida de qualquer forma** — a extensão é exigência
  curricular. O incremento de A2 para A3 é o único investimento realmente **opcional**, e é ele que
  compra ON-1 (um produto do qual se prova o efeito) e ON-4 (formação PM/PO).

> **Conclusão:** a decisão real não é "fazer ou não fazer" — a A0 deixa o problema social intacto
> **e** as três matrículas sem extensão. A decisão é **"fazer com método ou sem método"**.
> Sem método, entrega-se um jogo que **roda**; com método, entrega-se um jogo que **ensina** —
> e a diferença entre os dois é exatamente o que o Objetivo Geral da proposta pede. **Aprovado.**

---

## 7. PREMISSAS (o que assumo como verdade)

> 📚 **Premissa** = algo que assumo verdadeiro **sem ter provado**, para poder planejar.
> Toda premissa é um **risco disfarçado**: se ela cair, o plano quebra. Por isso toda premissa
> vira uma linha no Registro de Riscos.

| ID | Premissa | Se for falsa… | Risco associado |
|---|---|---|---|
| PR-01 | O cronograma de 11 sábados não será alterado pela instituição | Replanejamento completo | R-01 |
| PR-02 | O aluno terá computador e internet estáveis aos sábados 8–11h | Perda de frequência | R-02 |
| PR-03 | O projeto pode ser **individual** (não exige os 49 integrantes juntos) | Mudança total de modelo de governança | R-03 |
| PR-04 | Ferramentas gratuitas atendem 100% da necessidade | Surge custo financeiro | R-04 |
| PR-05 | O orientador aceitará tema/escopo definido pelo aluno | Retrabalho de escopo | R-05 |
| PR-06 | Não há exigência de backend/servidor — persistência local basta | Aumento significativo de esforço | R-06 |
| PR-07 | Uso de bibliotecas/engines não é permitido (JS puro + Canvas) | Oportunidade de acelerar perdida (impacto positivo) | R-07 |

⚠️ **PR-03, PR-06 e PR-07 serão validadas na Entrevista 1.** Até lá, o planejamento é *preliminar*.

---

## 8. RESTRIÇÕES (limites inegociáveis)

> 📚 **Restrição ≠ Premissa.** Premissa é hipótese (pode cair). Restrição é **fato imposto de fora**
> que você não pode mudar. Você planeja *dentro* dela.

| ID | Restrição | Tipo | Origem |
|---|---|---|---|
| RE-01 | Janela fixa: 19/09/2026 a 05/12/2026 | Cronograma | §2.2 |
| RE-02 | Presença mínima de 75% (máx. 2 faltas) | Conformidade | §2.4 |
| RE-03 | Tecnologia: HTML5, CSS3, JavaScript, Canvas | Técnica | §2.1 |
| RE-04 | Entregas obrigatórias: protótipo funcional **+** relatório com evidências (fotos/vídeos) | Escopo | §1.1 / Obj.10 |
| RE-05 | Tema aderente às ODS 4, 8, 9, 11 e a "ação social, letramento digital, inclusão, educação cidadã" | Escopo | Objetivo Geral |
| RE-06 | Orçamento financeiro: R$ 0,00 | Custo | Ausência de rubrica |
| RE-07 | Aulas remotas via Google Meet, sábados 8h–11h | Recurso | §2.3 |
| RE-08 | Relatório deve seguir modelo institucional e ser anexado com título "Relatório do aluno - NOME COMPLETO" | Conformidade | §1.1 |
| RE-09 | Registro de horas em até 45 dias úteis após finalização | Externa | §1.1 |

---

## 9. RISCOS DE ALTO NÍVEL (visão de iniciação)

> Detalhamento completo em `12-plano-de-gerenciamento-dos-riscos.md` e `13-registro-de-riscos.md`.

| ID | Risco | Prob. | Impacto | Exposição |
|---|---|---|---|---|
| R-01 | Escopo do jogo crescer além do prazo (*scope creep*) | Alta | Alto | 🔴 Crítico |
| R-02 | Perda de frequência > 25% | Média | Muito Alto | 🔴 Crítico |
| R-05 | Orientador rejeitar o tema/escopo escolhido | Média | Alto | 🟠 Alto |
| R-08 | Falta de evidências (fotos/vídeos) ao final | Média | Alto | 🟠 Alto |
| R-06 | Exigência tardia de backend/persistência em servidor | Baixa | Alto | 🟡 Médio |

---

## 10. CRITÉRIOS DE SUCESSO DO PROJETO

O projeto será declarado **bem-sucedido** se, e somente se, **todos** os itens abaixo forem verdadeiros em 05/12/2026:

1. ✅ Protótipo funcional executável, com aceite formal registrado em ata.
2. ✅ **Sessão de validação com usuário real 50+ realizada e registrada** (M6) — é o que torna
   ON-1 verificável em vez de declarado.
3. ✅ Relatório Final entregue no formato institucional, com evidências.
4. ✅ Tema do jogo com aderência documentada a ≥ 2 ODS declaradas.
5. ✅ Repositório Git contendo o conjunto completo de artefatos PMI + UML + modelagem de dados.
6. ✅ Presença registrada ≥ 75% para **cada um dos três integrantes**.
7. ✅ Documento de Lições Aprendidas concluído.

---

## 11. RECOMENDAÇÃO E DECISÃO

> **Recomendação `[PM/PO]`:** aprovar a **Alternativa A3** e autorizar a emissão do
> **Termo de Abertura do Projeto (TAP)**, condicionada à realização da **Entrevista 1 (Estratégica)**
> para validação das premissas PR-03, PR-06 e PR-07.

| Papel | Nome | Decisão | Data |
|---|---|---|---|
| Patrocinador / Cliente | Ronivaldo Domingues de Andrade | ☐ Aprovado ☐ Reprovado | ___/___/2026 |
| Gerente do Projeto | *(a nomear no TAP)* | — | — |

---
*Documento controlado · v1.3 · Última revisão: SM-006 (13/09/2026)*

---

## 12. HISTÓRICO DE REVISÕES

> 📚 **Por que todo documento controlado tem histórico de revisões:** sem ele, você não consegue
> responder "por que este número mudou?". Auditoria, defesa de escopo e lições aprendidas dependem
> disso. Regra: **nunca sobrescreva um documento sem registrar o que mudou e por quê.**

| Versão | Data | Autor | O que mudou | Motivo / Origem |
|---|---|---|---|---|
| 1.0 | 08/09/2026 | `[PM/PO]` | Emissão inicial | Análise da proposta original |
| **1.1** | 08/09/2026 | `[PM/PO]` | Ver §12.1 abaixo | **Ata E01** — Entrevista Estratégica |
| **1.2** | 08/09/2026 | `[PM/PO]` | Esforço 128 h → **161 h**; reconciliação com a EAP v1.1 | **SM-000** — pacote 1.1.5 ausente na EAP |
| **1.3** | 13/09/2026 | `[PM/PO]` | **§1 reenquadrada** (necessidade social passa a P1; horas de extensão viram benefício ON-6); ON-1 redefinido; A0 rejeitada por novo fundamento; §4 ganha coluna "Titular"; §6 corrigida para 161 h; §10 reordenada com validação M6 | **SM-006** — reenquadramento da justificativa |

### 12.1. Detalhamento das alterações da v1.1

| Item | v1.0 | v1.1 | Justificativa |
|---|---|---|---|
| Esforço total | 98 h-pessoa | **128 h-pessoa** | DEC-05 (+12h mobile), DEC-04 (+6h modelagem), DEC-08 (+8h acessibilidade), DEC-07 (+4h apresentação) |
| Esforço semanal exigido | 8,2 h/sem | **10,7 h/sem** | Decorrência do acima |
| Folga do cronograma | não avaliada | **quase nula** | Exige MoSCoW + congelamento de escopo (DEC-09) |
| PR-03 (projeto individual) | premissa aberta | ✅ **CONFIRMADA** | Resposta A1 |
| PR-06 (sem backend) | premissa aberta | ✅ **CONFIRMADA** | Resposta C2 |
| PR-07 (sem engines) | premissa aberta | ✅ **CONFIRMADA** | Resposta D1 |
| Alternativa A4 (usar engine) | descartada por premissa | **descarte VALIDADO** | PR-07 confirmada pelo cliente |
| ON-5 (aderência ODS) | tema indefinido | **tema definido**: letramento digital / golpes para 50+ | DEC-02 + DEC-08 |
| Risco R-01 (scope creep) | 🔴 Crítico | 🔴 **Crítico com resposta ativa obrigatória** | Folga de cronograma quase nula |

### 12.2. Reavaliação da recomendação

A **Alternativa A3 permanece recomendada e aprovada**. O aumento de 98h → 128h **não altera a
conclusão**, porque:

1. A alternativa A0 (não fazer) continua inviável (bloqueia colação de grau).
2. O aumento decorre de escolhas do cliente que **elevam o valor entregue** (alcance mobile real
   ao público-alvo, acessibilidade, modelagem de dados como aprendizado).
3. O risco de prazo é **gerenciável por escopo**, não por esforço: o MoSCoW permite entregar um
   MVP conforme mesmo no pior cenário de disponibilidade.

> ⚠️ **Gatilho de reavaliação:** se, no marco M4 (24/10/2026), a execução estiver com desvio
> de cronograma superior a **20%** (SPI < 0,80), este Business Case deve ser reaberto e o escopo
> `SHOULD` inteiro deve ser cortado formalmente.

---

## 13. REVISÃO v1.2 — RECONCILIAÇÃO COM A EAP

| Versão | Data | Alteração | Origem |
|---|---|---|---|
| 1.2 | 08/09/2026 | Reconciliação do orçamento de esforço com a EAP v1.1 | Achado do `07-cronograma.md` §1 |

### 13.1. O que mudou

A v1.1 estimava **128 h**, mas essa estimativa **não somava corretamente**: ela listava 33 h de
aulas mais 95 h de trabalho, e o total foi arredondado para 128 h em vez de 128 h de trabalho
**+** 33 h de aula. A EAP v1.1 corrigiu a estrutura; este documento agora reflete o total real.

| Item | v1.1 | **v1.2** |
|---|---|---|
| Trabalho autônomo (gestão, análise, design, dev, testes, entrega) | — | **128 h** |
| Participação nas aulas ao vivo (11 × 3 h) | 33 h (fora da EAP) | **33 h** (pacote 1.1.5) |
| **TOTAL — Linha de Base** | 128 h | **161 h** |
| Reserva de contingência (15% sobre as 128 h com incerteza) | 19 h | 19 h |
| Reserva gerencial (5% sobre as 128 h) | 6 h | 6 h |
| **TOTAL AUTORIZADO** | 153 h | **186 h** |
| **Carga semanal exigida** | 10,7 h/sem | **≈ 12 h/sem** |

### 13.2. A recomendação muda?

**Não.** A **Alternativa A3 permanece aprovada**, mas com a viabilidade reclassificada:

| | v1.1 | **v1.2** |
|---|---|---|
| Veredito de viabilidade | ⚠️ Viável, sem folga | 🔴 **Viável com risco alto — margem de 0,6%** |
| Corte de `SHOULD` | hipótese | **plano provável**, com gatilho automático em M4 |

> 🔥 **Lição de honestidade profissional:** a conclusão do Business Case não mudou, mas o **grau de
> confiança** mudou — e isso precisa ser dito. Um PM que mantém "tudo sob controle" enquanto a
> margem cai de 20% para 0,6% não está gerenciando; está torcendo.
> **Transparência sobre o risco é o produto mais valioso que um PM entrega.**
