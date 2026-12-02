# REGISTRO DE PARTES INTERESSADAS (Stakeholder Register)

| Campo | Valor |
|---|---|
| **Projeto** | GWM-2026.2 |
| **Versão** | 1.1 |
| **Data** | 08/09/2026 |
| **Autor** | 🎩 `[PM]` |
| **Área PMBOK** | 10 — Gerenciamento das Partes Interessadas |
| **Processo** | 13.1 Identificar as Partes Interessadas |

---

## 📚 O QUE É ESTE DOCUMENTO (aula)

**Parte interessada (stakeholder)** = qualquer pessoa ou grupo que **afeta**, **é afetado por**, ou
**se percebe afetado** pelo projeto.

**Por que este é o SEGUNDO documento do projeto** (antes até do TAP):

1. Você precisa saber **quem tem poder de aprovar** antes de pedir aprovação.
2. Você precisa saber **quem pode matar o projeto** antes que ele o faça.
3. A entrevista de requisitos só funciona se você entrevistar **a pessoa certa** — entrevistar
   alguém sem autoridade gera requisitos que serão vetados depois.

> 🔥 **Estatística que todo PM deveria saber:** a causa nº 1 de fracasso de projeto **não é técnica**.
> É stakeholder mal gerenciado — alguém que não foi ouvido, ou que foi ouvido demais.

**Erro clássico de júnior:** identificar só quem está no organograma. Stakeholder inclui quem é
**afetado indiretamente** — no nosso caso, o público-alvo do jogo (a comunidade), que não está
em lugar nenhum do documento original mas é a razão de existir do caráter extensionista.

---

## 1. IDENTIFICAÇÃO DAS PARTES INTERESSADAS

### 1.1. Ficha completa

| ID | Parte Interessada | Papel no projeto | Interesse (o que quer) | Poder | Interesse | Postura atual | Postura desejada |
|---|---|---|---|---|---|---|---|
| **ST-01** | **Ronivaldo D. de Andrade** | **Cliente + Patrocinador + Executor + PM/PO/AS/Dev** | Integralizar horas, entregar protótigo aprovado e aprender gestão de projeto na prática | 🔴 Alto | 🔴 Alto | Líder | Líder |
| **ST-02** | **Prof. Leclerc Victer Caitano** | Orientador | Que o aluno cumpra objetivos pedagógicos e entregue o protótipo | 🔴 Alto | 🔴 Alto | Neutro | Apoiador |
| **ST-03** | **Prof. Rafael Dias Ribeiro** | Orientador | Idem ST-02 | 🔴 Alto | 🔴 Alto | Neutro | Apoiador |
| **ST-04** | **Prof. Rodrigo Otavio do Canto Braga** | Orientador | Idem ST-02 | 🔴 Alto | 🔴 Alto | Neutro | Apoiador |
| **ST-05** | **Setor de Extensão UNISUAM** (`extensao@unisuam.edu.br`) | Órgão regulador interno | Conformidade documental; registro de horas em ≤45 dias úteis | 🔴 Alto | 🟡 Médio | Neutro | Neutro |
| **ST-06** | **UNISUAM (Instituição)** | Organização executora | Cumprir Resolução CNE/CES 7/2018 (curricularização da extensão); indicadores de ODS | 🔴 Alto | 🟢 Baixo | Neutro | Neutro |
| **ST-07** | **Demais 48 alunos integrantes** | Pares / colaboradores | Concluir suas próprias entregas | 🟢 Baixo | 🟡 Médio | Neutro | Apoiador |
| **ST-08** | **Público-alvo do jogo** (comunidade beneficiada — *a definir na Entrevista 1*) | Usuário final / beneficiário | Que o jogo seja compreensível, acessível, divertido e útil | 🟢 Baixo | 🔴 Alto | Desconhecedor | Apoiador |
| **ST-09** | **MEC / CNE** | Regulador externo | Cumprimento da curricularização da extensão | 🔴 Alto | 🟢 Baixo | Neutro | Neutro |
| **ST-10** | **Avaliador do Relatório Final** | Aprovador da entrega | Evidências claras e relatório no formato institucional | 🔴 Alto | 🟡 Médio | Neutro | Apoiador |
| **ST-11** | **Recrutadores / futuros empregadores** | Beneficiário indireto (pós-projeto) | Portfólio demonstrável de PM/PO/AS | 🟢 Baixo | 🟡 Médio | Desconhecedor | Apoiador |

> ⚠️ **ST-08 é o stakeholder mais importante e o único ainda indefinido.** Sem ele, não existe
> "ação social" nem aderência a ODS — só um exercício de programação. **Definir na Entrevista 1.**

### 1.2. Legenda de postura (classificação PMBOK)

| Postura | Significado |
|---|---|
| **Desconhecedor** (*Unaware*) | Não sabe que o projeto existe |
| **Resistente** | Sabe e é contra |
| **Neutro** | Sabe e não se opõe nem apoia |
| **Apoiador** | Sabe e apoia ativamente |
| **Líder** | Sabe, apoia e engaja ativamente na condução |

---

## 2. MATRIZ PODER × INTERESSE (Grid de Poder/Interesse)

> 📚 **Como se lê:** o eixo vertical é **quanto a pessoa pode atrapalhar ou ajudar** (poder).
> O horizontal é **quanto ela se importa** (interesse). A posição define **a estratégia de trato**.

```
        ALTO │  MANTER SATISFEITO          │   GERENCIAR DE PERTO
             │  (satisfaça, mas não afogue │   (envolva em tudo, alta
             │   em detalhe)               │    frequência de contato)
             │                             │
             │  ST-06 UNISUAM              │   ST-01 Ronivaldo (você)
    P        │  ST-09 MEC/CNE              │   ST-02 Prof. Leclerc
    O        │                             │   ST-03 Prof. Rafael
    D        │  ST-05 Setor Extensão ──────┼── ST-04 Prof. Rodrigo
    E        │                             │   ST-10 Avaliador
    R        │─────────────────────────────┼──────────────────────────
             │  MONITORAR                  │   MANTER INFORMADO
             │  (esforço mínimo)           │   (informe sempre; eles se
             │                             │    importam mas não mandam)
             │                             │
             │  ST-11 Recrutadores         │   ST-07 Demais alunos
        BAIXO│                             │   ST-08 Público-alvo do jogo
             └─────────────────────────────┴──────────────────────────
              BAIXO          INTERESSE                        ALTO
```

### 2.1. Estratégia por quadrante

| Quadrante | Quem | Estratégia | Frequência de comunicação |
|---|---|---|---|
| **Gerenciar de Perto** | ST-01, ST-02, ST-03, ST-04, ST-10 | Envolver nas decisões; validar escopo; obter aceite formal | Semanal (todo sábado) |
| **Manter Satisfeito** | ST-05, ST-06, ST-09 | Cumprir conformidade documental; não gerar exceção | Marcos (início/fim) |
| **Manter Informado** | ST-07, ST-08 | Comunicar progresso; **testar o jogo com ST-08** | Quinzenal |
| **Monitorar** | ST-11 | Nenhuma ação ativa; apenas manter o repositório apresentável | Pós-projeto |

---

## 3. ANÁLISE DE PAPÉIS ACUMULADOS (risco de governança)

> 🔥 **Este é o achado mais importante do documento.**

ST-01 (você) acumula **6 papéis** que, numa empresa, seriam de 6 pessoas diferentes:

| Papel acumulado | Função natural | Conflito gerado |
|---|---|---|
| Cliente | Diz o que quer | — |
| Patrocinador | Autoriza e financia | Aprova o próprio pedido |
| Product Owner | Prioriza e **aceita** a entrega | **Aceita o próprio trabalho** ⚠️ |
| Gerente de Projeto | Controla prazo/escopo | Negocia consigo mesmo |
| Analista de Sistemas | Especifica | — |
| Desenvolvedor | Constrói | **Testa o próprio código** ⚠️ |

**Riscos gerados:**
- **Viés de auto-aceite:** quem constrói tende a achar que está bom. Sem revisor externo, defeito passa.
- **Escopo elástico:** sem alguém dizendo "não", o escopo cresce.
- **Ponto único de falha:** doença/imprevisto = projeto parado.

**Mitigações adotadas (decisão `[PM]`):**
1. **Aceite externo obrigatório:** nenhuma entrega é considerada "Pronta" sem validação de um
   orientador (ST-02/03/04). O aceite do PO interno **não basta**.
2. **Critérios de aceitação escritos ANTES de construir** — eles julgam a entrega, não a opinião.
3. **Separação temporal de chapéus:** ao especificar, não se escreve código; ao testar, testa-se
   contra o critério escrito, nunca contra a memória.
4. **Teste com usuário real:** ao menos 1 sessão de teste com pessoa do perfil ST-08.

---

## 4. MATRIZ DE INFLUÊNCIA × IMPACTO (complementar)

| Stakeholder | Pode influenciar o projeto? | É impactado pelo resultado? | Classificação |
|---|---|---|---|
| ST-01 Ronivaldo | Total | Total | **Crítico** |
| ST-02/03/04 Orientadores | Alta (aprovam/reprovam) | Baixa | **Decisor** |
| ST-05 Setor Extensão | Alta (registra horas) | Nenhuma | **Guardião de processo** |
| ST-08 Público-alvo | Nenhuma | Alta | **Beneficiário silencioso** |
| ST-07 Colegas | Baixa | Baixa | **Periférico** |

> 📚 **Aula sobre o "Beneficiário silencioso":** ST-08 não tem poder nenhum e vai receber todo o
> impacto. Ele **nunca vai reclamar na sua reunião** — vai simplesmente não usar o produto.
> Papel do PO é ser **a voz dele na mesa**. É literalmente para isso que o cargo de Product Owner
> foi inventado.

---

## 5. REQUISITOS DE COMUNICAÇÃO (entrada para o Plano de Comunicações)

| Stakeholder | O que precisa saber | Canal | Frequência | Responsável |
|---|---|---|---|---|
| ST-02/03/04 | Progresso, decisões de escopo, dúvidas técnicas | Google Meet + WhatsApp | Semanal (sáb. 8–11h) | PM |
| ST-05 | Conclusão do projeto e entrega do relatório | E-mail institucional | Marco final | PM |
| ST-07 | Aprendizados e apoio mútuo | Grupo WhatsApp | Quinzenal | PO |
| ST-08 | Como jogar; que o jogo existe | O próprio jogo (tutorial) | Uso | PO |
| ST-10 | Evidências e relatório | Plataforma UNISUAM | Marco final | PM |
| ST-01 | Tudo | Repositório Git (`docs/`) | Contínuo | PM |

---

## 6. LACUNAS IDENTIFICADAS (a resolver na Entrevista 1)

| # | Lacuna | Pergunta que será feita |
|---|---|---|
| L1 | ST-08 não está definido | "Quem exatamente vai jogar? Idade, contexto, dispositivo?" |
| L2 | Não se sabe se o projeto é individual ou em grupo | "Você entrega sozinho ou em equipe?" |
| L3 | Não se sabe qual orientador é o aprovador principal | "Quem assina o aceite?" |
| L4 | Não se sabe se há apresentação/banca final | "Como é a entrega final? Tem apresentação?" |

---
*Documento controlado · v1.0 · Atualização obrigatória após cada entrevista*

---

## 7. ATUALIZAÇÃO v1.1 — PÓS-ENTREVISTA E01

### 7.1. ST-08 DEFINIDO (o beneficiário silencioso ganhou rosto)

| Atributo | Valor |
|---|---|
| **ID** | ST-08 |
| **Nome** | Adultos e idosos brasileiros com 50 anos ou mais |
| **Papel** | Usuário final / beneficiário da ação extensionista |
| **Interesse** | Não ser vítima de golpe digital; aprender sem se sentir burro ou exposto |
| **Poder** | 🟢 Baixo (nenhum poder formal sobre o projeto) |
| **Interesse** | 🔴 Alto (é quem recebe todo o impacto) |
| **Postura atual** | Desconhecedor |
| **Postura desejada** | Apoiador (joga e recomenda) |
| **Quadrante** | Manter Informado |
| **Como será ouvido** | Teste de usabilidade presencial com ≥ 1 pessoa real do perfil (PEN-05), até 14/11/2026 |

> 🎯 **Por que a definição de ST-08 é a coisa mais valiosa que saiu da E01:**
> antes, "acessibilidade" era uma boa intenção. Agora é um conjunto de **7 requisitos verificáveis**
> (fonte ≥18px, contraste ≥4.5:1, alvo tátil ≥48px, ritmo lento, tutorial obrigatório, não depender
> de cor, erro sem punição severa). Boa intenção não se testa. Requisito se testa.

### 7.2. Status das lacunas

| Lacuna | Status | Resolução |
|---|---|---|
| L1 — ST-08 indefinido | ✅ **FECHADA** | Adultos 50+ (DEC-02) |
| L2 — individual ou grupo | ✅ **FECHADA** | Individual (DEC-01) |
| L3 — quem assina o aceite | ⏳ **ABERTA** | Pendência PEN-01 — Aula 1 (19/09) |
| L4 — formato da entrega final | ✅ **FECHADA** | Apresentação ao vivo + relatório (DEC-07) |

### 7.3. Reclassificação de ST-02/03/04 (orientadores)

Com DEC-07 (apresentação ao vivo no encerramento), os orientadores passam de "aprovadores
documentais" para **avaliadores presenciais da demonstração**. Consequências:

1. O **risco de falha técnica ao vivo** torna-se relevante → novo risco **R-09** (demo quebra na
   apresentação). Resposta: gravar vídeo de backup e testar em máquina diferente.
2. A comunicação semanal com eles ganha um objetivo extra: **calibrar expectativa antes da
   apresentação**. Ninguém deve ser surpreendido no dia 05/12 — nem eles, nem você.

> 📚 **Princípio de gestão de stakeholders:** *"No surprises."* A apresentação final deve ser a
> **confirmação** de algo que os avaliadores já viram evoluir, nunca uma revelação. Se o avaliador
> vê o produto pela primeira vez no dia do aceite, você apostou o projeto num único lance de dados.

### 7.4. Histórico de revisões

| Versão | Data | O que mudou |
|---|---|---|
| 1.0 | 08/09/2026 | Emissão inicial (11 stakeholders identificados) |
| 1.1 | 08/09/2026 | ST-08 definido; lacunas L1/L2/L4 fechadas; ST-02/03/04 reclassificados; risco R-09 criado |
