# CONTROLE INTEGRADO DE MUDANÇAS

| Campo | Valor |
|---|---|
| **Projeto** | GWM-2026.2 |
| **Versão** | 1.0 |
| **Data** | 08/09/2026 |
| **Autor** | 🎩 `[PM]` |
| **Área PMBOK** | 1 — Integração (4.6) |

---

## 📚 AULA — Mudança não é inimiga. Mudança SEM CONTROLE é.

Projetos mudam. Sempre. O cliente aprende, o mercado muda, o time descobre coisas.
**Um plano que nunca muda é um plano que ninguém está usando.**

O problema nunca é a mudança — é a mudança que entra **sem passar por análise de impacto**:

```
   ❌ SEM CONTROLE                        ✅ COM CONTROLE
   "Ah, coloca também um placar online"   Solicitação de Mudança SM-005
              ↓                                     ↓
   Você faz (parece pequeno)              Análise de impacto: +14h, exige backend,
              ↓                           viola EX-01 e RE-03
   +14h não planejadas                              ↓
              ↓                           Decisão: REJEITADA (fora do escopo)
   Corta teste para compensar                       ↓
              ↓                           Registrada, justificada, comunicada
   Defeito na apresentação                          ↓
              ↓                           Prazo preservado
   💥 Projeto falha
```

### As 3 perguntas obrigatórias de toda mudança

| # | Pergunta | Se não responder |
|---|---|---|
| 1 | **Qual o impacto em prazo, escopo, custo, qualidade e risco?** | Você aceitou no escuro |
| 2 | **O que sai para isso entrar?** | Escopo cresce sem limite |
| 3 | **Quem aprova?** | Ninguém responde pela decisão |

> 🔥 **A pergunta 2 é a mais poderosa que existe em gestão de projetos.**
> Em prazo fixo, escopo é um **jogo de soma zero**: para algo entrar, algo precisa sair.
> Perguntar *"o que sai?"* transforma "seria legal ter" em uma decisão real — e, na maioria das
> vezes, o próprio solicitante retira o pedido ao perceber o que teria de abrir mão.

---

## 1. FLUXO DO PROCESSO

```
     [Alguém propõe uma mudança]
                │
                ▼
     ┌──────────────────────────┐
     │ 1. REGISTRAR             │  Preencher formulário SM-nnn
     │    (nunca decidir na hora)│  ⚠️ Jamais decidir verbalmente
     └───────────┬──────────────┘
                 ▼
     ┌──────────────────────────┐
     │ 2. CLASSIFICAR           │
     └───────────┬──────────────┘
        ┌────────┼────────┬──────────────┐
        ▼        ▼        ▼              ▼
   Correção   Melhoria  Mudança     Mudança de
   de erro    (COULD)   de escopo   linha de base
        │        │        │              │
        ▼        ▼        ▼              ▼
   Registrar  Backlog  ANÁLISE DE    ANÁLISE +
   e corrigir           IMPACTO      APROVAÇÃO DO
        │        │        │          PATROCINADOR
        └────────┴────────┴──────────────┤
                                          ▼
     ┌────────────────────────────────────────┐
     │ 3. ANALISAR IMPACTO                    │
     │    Prazo? Escopo? Custo? Qualidade?    │
     │    Risco? O QUE SAI PARA ISSO ENTRAR?  │
     └───────────────┬────────────────────────┘
                     ▼
     ┌────────────────────────────────────────┐
     │ 4. DECIDIR: Aprovar / Rejeitar / Adiar │
     └───────────────┬────────────────────────┘
                     ▼
     ┌────────────────────────────────────────┐
     │ 5. ATUALIZAR os documentos afetados    │
     │    (nova versão + histórico)           │
     └───────────────┬────────────────────────┘
                     ▼
     ┌────────────────────────────────────────┐
     │ 6. COMUNICAR e registrar no log        │
     └────────────────────────────────────────┘
```

---

## 2. CLASSIFICAÇÃO E ALÇADA

| Tipo | Definição | Quem decide | Exige análise de impacto? |
|---|---|---|---|
| **Correção de erro** | Documento não reflete a realidade já acordada | `[PM]` | Não — só registro |
| **Melhoria `COULD`** | Ideia nova sem impacto em `MUST` | `[PO]` | Leve |
| **Mudança de escopo `SHOULD`** | Altera item `SHOULD` | `[PM]` | ✅ Sim |
| **Mudança de escopo `MUST`** | Altera item `MUST` | **Patrocinador** | ✅ Sim, completa |
| **Mudança de linha de base** | Altera escopo, prazo ou custo aprovados | **Patrocinador** | ✅ Sim, completa |
| **Mudança de restrição institucional** | Altera RE-01 a RE-09 | **Escalar ao orientador** | ✅ + aprovação externa |

### 2.1. 🔒 Regra de congelamento (M4 — 24/10/2026)

Após 24/10/2026:

| Tipo de solicitação | Decisão |
|---|---|
| Correção de defeito | ✅ Aceita |
| Correção de erro de documentação | ✅ Aceita |
| Novo requisito `MUST` | ❌ **Rejeitada automaticamente** |
| Novo requisito `SHOULD`/`COULD` | ❌ **Rejeitada automaticamente** |
| Remoção de escopo (para proteger o prazo) | ✅ **Sempre aceita** |

> 🎯 Note a assimetria: após o congelamento, **tirar** escopo é sempre permitido; **pôr** nunca é.
> Isso não é rigidez — é a expressão direta do apetite a risco declarado
> (`12-plano-de-gerenciamento-dos-riscos.md §3`): *tolerância zero para prazo, tolerância alta
> para escopo `SHOULD`*. O processo apenas **executa** a política já decidida.

---

## 3. FORMULÁRIO DE SOLICITAÇÃO DE MUDANÇA

```markdown
# SOLICITAÇÃO DE MUDANÇA — SM-nnn

| Campo | Valor |
|---|---|
| Nº | SM-nnn |
| Data | dd/mm/aaaa |
| Solicitante | |
| Tipo | Correção de erro / Melhoria / Escopo SHOULD / Escopo MUST / Linha de base |

## 1. Descrição da mudança solicitada

## 2. Justificativa (por que é necessária?)

## 3. Origem (qual requisito/documento/entrevista motivou?)

## 4. ANÁLISE DE IMPACTO
| Dimensão | Impacto | Detalhe |
|---|---|---|
| Escopo | | Pacotes da EAP afetados |
| Prazo | ___ h | Afeta o caminho crítico? |
| Custo | ___ h | Consome reserva? Qual? |
| Qualidade | | Afeta algum critério CA? |
| Risco | | Cria ou agrava algum risco? |
| Documentos afetados | | Lista com nova versão de cada |

## 5. ⚖️ O QUE SAI PARA ISSO ENTRAR?
| Item removido | Horas liberadas |
|---|---|

## 6. Alternativas consideradas

## 7. DECISÃO
☐ Aprovada  ☐ Aprovada com ressalva  ☐ Rejeitada  ☐ Adiada para versão futura

**Justificativa da decisão:**

| Decisor | Assinatura | Data |
|---|---|---|
```

---

## 4. LOG DE MUDANÇAS

| Nº | Data | Descrição | Tipo | Impacto | Decisão | Docs afetados |
|---|---|---|---|---|---|---|
| **SM-000** | 08/09/2026 | Criação do pacote EAP `1.1.5 Frequência e Participação` (33 h), ausente na EAP v1.0 | **Correção de erro** | +33 h na linha de base (trabalho já existente, não registrado) | ✅ **Aprovada** — não é mudança de escopo; alinha o documento à realidade | EAP v1.1 · Dicionário v1.1 · Business Case v1.2 · Cronograma v1.0 |
| **SM-001** | 08/09/2026 | Revisão dos marcos M3 (17/10→07/11), M5 (14/11→21/11) e M6 (21/11→25/11) | **Mudança de linha de base (cronograma)** | Nenhum impacto em M8 (05/12, imutável) | ✅ **Aprovada** — dentro da autoridade do PM (TAP §10); decorre do sequenciamento detalhado | TAP §5 · Cronograma v1.0 |
| **SM-002** | 08/09/2026 | Alteração do nome do produto de "NÃO CAI NESSA!" (nome de trabalho, DEC-10) para **"Vigilante Digital"** (DEC-11) | **Mudança de linha de base (escopo — identidade do produto)** | 0 h de esforço adicional; 6 documentos exigem nova versão. Nenhum impacto em prazo, custo, qualidade ou risco | ✅ **Aprovada** — ver análise em §4.1 | TAP · Declaração de Escopo · EAP · Dicionário · Cronograma · README · Ata E01 |
| **SM-003** | 08/09/2026 | Inclusão de múltiplos perfis, histórico de partidas, rastreio de desempenho por sinal + tela de diagnóstico, e botão de apagar dados (DEC-16 a DEC-20) | **Mudança de escopo `MUST`/`SHOULD`** | **+6 h**, compensadas por **−6 h** de corte de `SHOULD` redundante (CA-19 e CA-20). Linha de base **inalterada em 161 h** | ✅ **Aprovada com compensação** — análise completa na Ata E03 §4 | Declaração de Escopo (CA-19/CA-20 removidos) · Dicionário da EAP (1.4.4) · Registro de Riscos (R-01 reduz) |
| **SM-004** | 08/09/2026 | **Auditoria de consistência da documentação** — correção de defeitos encontrados na revisão integral dos 51 documentos (ver §4.2) | **Correção de erro** | Zero impacto em escopo, prazo ou custo. Linha de base preservada em 161 h | ✅ **Aprovada** — não é mudança de escopo; alinha os documentos à realidade já acordada | 40 arquivos (ver §4.2) |
| **SM-005** | 13/09/2026 | **Modelo de execução: individual → equipe de 3** (Ronivaldo, Igor e Dantas). Materialização do risco **R-03**, registrado com probabilidade 1 e estratégia "aceitar" | **Mudança de linha de base (recursos, cronograma, governança)** | Capacidade passa de ≈12 h/sem para ≈36 h/sem; a *cadeia crítica* de 161 h deixa de valer e o caminho crítico de 52 h volta a ser a métrica real; RACI, Comunicações e Registro de Partes Interessadas exigem reconstrução | ✅ **Aprovada** — **propagação em andamento**: depende dos nomes completos e da divisão de papéis | Business Case §7 · TAP §7/§10/§11 · Registro de Partes Interessadas · RACI · Comunicações · Cronograma §3/§4/§6 · Registro de Riscos (R-03, RE-10) |
| **SM-012** | 21/09/2026 | **Dois novos entregáveis**: *Estimativa das Atividades* (PERT de três pontos) e *Diagrama de Rede* (CPM), pedidos pela disciplina. Ambos em `.tex`, `.pdf` e `.xlsx` editável com fórmulas vivas | **Ampliação de escopo (documentação)** | +2 documentos na cadeia; `cronograma` passa a derivar da rede e `planilha_de_custos` da estimativa. **Achado: o cronograma leva 18 semanas com dependências término-início puras, contra a janela de 12** — a diferença é coberta por 6 antecipações de 1 semana no caminho crítico, que agora estão declaradas | ✅ **Aprovada** | Novos `estimativa_das_atividades` e `diagrama_de_rede` · `cadeia.json` · `cronograma.tex` |
| **SM-011** | 21/09/2026 | **Correção do tamanho da logo nos entregáveis** — 11 mm de altura (32,6 mm de largura) violava o mínimo de 40 mm do Manual da Marca §4.2. Corrigido para 13,5 mm. Criado `verificar_marca.py`, que passa a falhar o build | **Correção de erro** | Zero impacto em conteúdo. Fecha a lacuna de uma regra que existia só em prosa | ✅ **Aprovada** — só registro | `gwment.sty` · `tokens.json` (bloco `marca`) · Manual da Marca §4.2 · os 17 entregáveis recompilados |
| **SM-010** | 14/09/2026 | **Tokens de design centralizados** em `design/tokens.json`, com gerador que emite `css/tokens.css`, o documento de referência `04-paleta-e-tipografia.md` e a folha de amostras. O §8 do Guia de Estilo deixa de repetir a paleta e passa a apontar para a fonte única | **Correção de erro + decisão de arquitetura de documentação** | 0 h em escopo. Remove a duplicação que causou a SM-008 e **corrige 7 valores obsoletos** que sobreviveram a ela no bloco CSS do §8 | ✅ **Aprovada** | Guia de Estilo v1.2 · novo `04-paleta-e-tipografia.md` (gerado) · README · AULA-99 |
| **SM-009** | 14/09/2026 | **Nova regra de arquitetura AR-06** — proibido módulo ES (`import`/`export`); scripts clássicos sobre o namespace global `VD`. Conteúdo educativo em `.js`, não `.json` | **Decisão de arquitetura** | 0 h (nenhum código escrito ainda). **Evita reescrita de todos os arquivos JS** ao se descobrir, em novembro, que `file://` bloqueia módulo ES e `fetch` | ✅ **Aprovada** — dentro da autoridade do PM (TAP §10, escolha de arquitetura) | Componentes e Implantação §1.2 |
| **SM-007** | 14/09/2026 | **Decisões de aquisição A5, A6 e A7 revistas**: de "obter CC0 com prioridade" para **fazer (autoral, gerado por script)**. Executa o pacote 1.3.5 antecipadamente | **Mudança de decisão de planejamento** | 0 h adicionais (dentro das 2 h do pacote); **elimina R-11** (risco de licença) e reduz R-09. Troca deliberada: menos sofisticação visual, mais conformidade verificável | ✅ **Aprovada** — análise em `14-plano-de-aquisicoes.md` §1.2 | Plano de Aquisições §1, §1.2, §3 · novo `ATTRIBUTIONS.md` · novo Manual da Marca |
| **SM-008** | 14/09/2026 | **Correção das razões de contraste** do Guia de Estilo §1.1/§1.2/§1.3 — dez valores superestimados; `--legitima` classificada como AAA quando é AA (6,98:1) | **Correção de erro** | Zero impacto em escopo, prazo, custo ou requisito. **Nenhuma combinação reprovou**: o compromisso é AA e todas passam | ✅ **Aprovada** — só registro. Prevenção: `verificar_contraste()` passa a falhar o build | Guia de Estilo Acessível v1.1 · Manual da Marca §6.1 |
| **SM-006** | 13/09/2026 | **Reenquadramento da justificativa do projeto** — a necessidade de negócio deixa de ser a integralização de horas e passa a ser a lacuna social (ausência de produto que *treine* o público 50+) | **Mudança de linha de base (escopo — justificativa e objetivos)** | 0 h de esforço adicional. Cria **ON-6** e **OBJ-8**; acrescenta 1 critério de sucesso (validação M6, já prevista no plano). Análise completa em §4.3 | ✅ **Aprovada** | Business Case v1.3 · TAP v1.2 · Termo de Encerramento |

---

## 5. DOCUMENTOS SOB CONTROLE DE CONFIGURAÇÃO

| Documento | Linha de base | Alterável por |
|---|---|---|
| TAP | Escopo | Patrocinador |
| Declaração de Escopo | **Escopo** | Patrocinador |
| EAP | **Escopo** | Patrocinador |
| Dicionário da EAP | **Escopo** | Patrocinador |
| Cronograma | **Cronograma** | PM (exceto M8) |
| Plano de Custos | **Custos** | PM (dentro das reservas) |
| Registro de Riscos | — | PM (atualização contínua) |
| Requisitos (RF/RNF) | Escopo | PM/PO conforme MoSCoW |

---

## 6. APROVAÇÃO

| Papel | Assinatura | Data |
|---|---|---|
| Gerente do Projeto | ☐ Elaborado e aprovado | ___/___/2026 |


---

## 4.1. ANÁLISE DE IMPACTO — SM-002 (exemplo trabalhado)

> 📚 **Esta seção existe como AULA.** Ela mostra como se analisa uma mudança que *parece* trivial.
> "Só trocar o nome" é a frase que precede metade dos retrabalhos de projeto.

### Descrição
Alterar o nome do produto de **"NÃO CAI NESSA!"** para **"Vigilante Digital"**.

### Justificativa
Decisão do cliente na Entrevista E02 (resposta F1). O nome anterior era explicitamente um
**nome de trabalho** (DEC-10, marcado como "a confirmar"), justamente para permitir esta troca
sem custo. **Nome de trabalho é uma técnica de gestão de risco de escopo:** você registra a
decisão como provisória para que a mudança futura seja prevista, e não uma surpresa.

### Análise de impacto — as 3 perguntas obrigatórias

**1. Qual o impacto em prazo, escopo, custo, qualidade e risco?**

| Dimensão | Impacto | Detalhe |
|---|---|---|
| Escopo | 🟢 Nenhum funcional | Nenhum requisito, entrega ou critério de aceitação muda |
| Prazo | 🟢 Nenhum | Substituição textual; nenhum pacote da EAP é afetado em esforço |
| Custo | 🟢 ~0,25 h | Absorvido na atividade corrente; não consome reserva |
| Qualidade | 🟢 **Positivo** | Melhora o enquadramento do público (ver Ata E02 §2.1) |
| Risco | 🟢 **Reduz** R-05 | Nome com tom acadêmico reduz a chance de rejeição pelo orientador |
| Documentos afetados | 🟡 **7 arquivos** | TAP, Declaração de Escopo, EAP, Dicionário, Cronograma, README, Ata E01 |

**2. O que sai para isso entrar?**
**Nada.** Impacto de esforço desprezível e nenhuma entrega é deslocada.

**3. Quem aprova?**
Alteração de identidade do produto = mudança de linha de base de escopo → **Patrocinador**.
Aprovada, com registro.

### ⚠️ Cuidado de execução

A substituição **não** pode ser feita cegamente com "localizar e substituir" em todo o repositório.
A **Ata da Entrevista E01** contém a decisão **DEC-10** registrando o nome antigo como nome de
trabalho — esse registro é **histórico** e **não deve ser alterado**.

> 🔥 **Regra de ouro da rastreabilidade:** documento **histórico** (ata, registro, log) nunca é
> reescrito. Ele registra o que foi verdade **naquele momento**. Documento **vivo** (TAP, escopo,
> EAP) é atualizado com nova versão. Reescrever a ata para "ficar consistente" destrói a
> capacidade de responder *"por que mudou?"* — e essa é a pergunta que a auditoria faz.
>
> **Solução aplicada:** na Ata E01, o nome antigo permanece, com uma nota de rodapé apontando
> para DEC-11 e SM-002. Assim o leitor vê a decisão original **e** para onde ela evoluiu.


---

## 4.2. DETALHAMENTO DA SM-004 — auditoria de consistência

> 📚 **Por que uma auditoria vira Solicitação de Mudança:** porque ela alterou documentos que estão
> **sob controle de configuração** (§5). Alterar documento controlado sem registro é exatamente o
> que o processo existe para impedir — inclusive quando quem altera é o próprio autor.

### Defeitos corrigidos

| # | Defeito | Severidade | Documentos afetados |
|---|---|---|---|
| 1 | **101 linhas de tabela malformadas** — linhas chave-valor comprimidas dentro de tabelas de 2 colunas, que o renderizador Markdown trunca (versão, data e autor ficavam invisíveis) | 🔴 Alta | 38 |
| 2 | **Colisão de identificadores `RN-nn`** — os diagramas UML e a modelagem de dados foram escritos antes do catálogo definitivo e usavam a mesma numeração com significados diferentes | 🔴 Alta | 7 |
| 3 | **TAP não atualizado** apesar de o log declarar que SM-000 e SM-001 o afetavam (marcos M3/M5/M6 antigos; esforço 128 h e autorizado 153 h) | 🔴 Alta | 1 |
| 4 | **Cronograma violava a Regra dos 100%** — 3,5 h de pacotes da EAP subalocadas (diagramas 1.3.1.3 a 1.3.1.6 e catálogo 1.3.3.1) e 3 h de trabalho sem pacote. Bloco **F0 — Iniciação (8 h)** não existia | 🔴 Alta | 2 |
| 5 | **Plano de Testes** declarava 47 casos e especificava 38; 7 casos citados na Matriz de Rastreabilidade não existiam | 🔴 Alta | 1 |
| 6 | **Aritmética do backlog** — total 118 pts (real: 112); épico EP-03 34 pts (real: 28); MUST/SHOULD 23/3 (real: 24/2) | 🟠 Média |1 |
| 7 | **Contagem MoSCoW dos RF** — 45 MUST / 8 SHOULD (real: 46 / 7), com cascata para a Matriz (79 → 80 MUST no projeto) | 🟠 Média | 2 |
| 8 | **26 referências a arquivos com nome incorreto** (ex.: `14-registro-de-riscos.md`, que na verdade é `13-…`) | 🟠 Média | 5 |
| 9 | Caractere residual `入力` (japonês) no diagrama de raias | 🟡 Baixa | 1 |
| 10 | Contagem de documentos declarada como 49 (real: 51) | 🟡 Baixa | 2 |
| 11 | Business Case §5 — itens somavam 93 h contra total declarado de 98 h; tabela não refletia a v1.2 | 🟡 Baixa | 1 |
| 12 | Curva S e Gantt com distribuições semanais divergentes entre si e da EAP | 🟡 Baixa | 2 |
| 13 | Nome do produto em caixa alta indevida nos cabeçalhos de metadados | 🟡 Baixa | 4 |

### Achado gerencial derivado da correção nº 4

Ao alocar **100% dos pacotes da EAP** no cronograma, cinco semanas (S3, S5, S6, S7 e S9) passaram
a somar entre 12,75 h e 13,25 h, acima da capacidade nominal de ≈12 h/semana — um excedente
acumulado de **≈5 h**, que consome **26% da reserva de contingência**.

> 🎯 **Isso não é um defeito introduzido pela correção: é um aperto real que o cronograma anterior
> escondia** ao deixar 3,5 h de trabalho fora da conta. O plano corrigido é mais desconfortável e
> mais verdadeiro. Ver `07-cronograma.md` §6.

### Verificações automatizadas após a correção

| Verificação | Resultado |
|---|---|
| Tabelas Markdown malformadas | **0** ✅ |
| Links quebrados no índice | **0** ✅ |
| Referências `RN-nn` sem correspondência no catálogo | **0** ✅ |
| Marcos divergentes entre TAP e Cronograma | **0 de 10** ✅ |
| Soma dos pacotes da EAP | **161 h** = linha de base ✅ |
| Soma das alocações semanais do cronograma | **161 h** ✅ |
| Pacotes da EAP sem alocação no cronograma | **0** ✅ |
| Casos de teste com numeração contínua | **CT-01 a CT-47** ✅ |
| Aritmética do backlog (épicos × total) | **112 pts** ✅ |
| Perda de conteúdo durante as correções | **0 caracteres** (verificação automática) ✅ |

---

## 4.3. ANÁLISE DE IMPACTO — SM-006 (reenquadramento da justificativa)

> 📚 **Esta seção existe como AULA.** A §4.1 mostrou como se analisa uma mudança que *parece*
> trivial (trocar um nome). Esta mostra o oposto: uma mudança que **parece apenas retórica** —
> "é só reescrever o parágrafo do porquê" — e que na verdade toca a raiz de onde todo o resto
> pende.

### Descrição

Alterar a **necessidade de negócio** declarada no Business Case §1 e no TAP §1.1:

```
   ANTES:  "O aluno precisa integralizar horas de extensão."
                └─▶ a extensão é o MOTIVO; o jogo é o meio.

   DEPOIS: "Não existe produto que TREINE o público 50+ contra golpes digitais."
                └─▶ a lacuna social é o MOTIVO; a extensão é o VEÍCULO;
                    as horas são BENEFÍCIO (ON-6).
```

### Justificativa

Três razões, em ordem de força:

| # | Razão | Consequência prática |
|---|---|---|
| 1 | **A redação anterior era nominal e singular** (*"o aluno Ronivaldo"*). Com a SM-005, deixou de cobrir os três integrantes. | Um TAP que justifica o projeto pela necessidade de uma pessoa **não autoriza** o trabalho das outras duas. |
| 2 | **Necessidade de negócio é da organização, não de quem executa** (PMBOK). A necessidade da UNISUAM está declarada no Objetivo Geral da proposta: *"ação social, letramento digital, inclusão e educação cidadã"*. | A justificativa correta já estava no documento — rebaixada a P4. Esta mudança apenas a coloca onde ela sempre pertenceu. |
| 3 | **A análise de alternativas estava apoiada no fundamento errado.** A A0 ("não fazer nada") era rejeitada por *"não cola grau"*. | Com o reenquadramento, a A0 é rejeitada porque **o problema social permanece intacto** — argumento que se sustenta diante de um avaliador, e que o anterior não sustentava. |

### As 3 perguntas obrigatórias

**1. Qual o impacto em prazo, escopo, custo, qualidade e risco?**

| Dimensão | Impacto | Detalhe |
|---|---|---|
| Escopo | 🟡 **Baixo, mas real** | Nenhum requisito RF/RNF muda. Surgem **ON-6** e **OBJ-8**, e §10 do Business Case ganha 1 critério de sucesso: a sessão de validação M6 deixa de ser "objetivo OBJ-5" e passa a ser **condição de encerramento**. |
| Prazo | 🟢 Nenhum | A sessão M6 já estava no cronograma (pacote 1.5.4, 25/11). Nenhum pacote da EAP muda de esforço. |
| Custo | 🟢 ~0,5 h | Absorvido na atividade corrente; não consome reserva. |
| Qualidade | 🟢 **Positivo** | Torna ON-1 **verificável**. Objetivo de negócio sem método de medição é declaração de intenção; com MP-2 medido em M6, vira critério. |
| Risco | 🟢 **Reduz R-05** | Um projeto cuja justificativa é a missão extensionista declarada pela própria instituição tem menos chance de ser rejeitado pelo orientador do que um cujo motivo declarado é a conveniência do aluno. |
| Documentos afetados | 🟡 **3 arquivos** | Business Case (v1.2 → v1.3) · TAP (v1.1 → v1.2) · Termo de Encerramento (tabela de verificação de objetivos). |

**2. O que sai para isso entrar?**

**Nada sai do escopo do produto.** O que sai é uma *posição na hierarquia de justificativa*: a
integralização de horas deixa de ocupar o topo e passa a figurar em §4 (benefícios) e como ON-6.
Nenhuma entrega é deslocada, nenhum requisito é removido.

> ⚠️ **O que NÃO foi feito, deliberadamente:** não se removeu a frequência dos objetivos. Ela
> permanece como **OBJ-1** e **ON-6**, porque seu descumprimento continua reprovando o projeto
> inteiro. Rebaixar a justificativa **não** rebaixa a restrição. Confundir essas duas coisas seria
> trocar um erro de enquadramento por um erro de conformidade — e o segundo custa mais caro.

**3. Quem aprova?**

Alteração da justificativa e dos objetivos de negócio = **mudança de linha de base de escopo** →
**Patrocinador**. Aprovada, com registro.

### ⚠️ Cuidado de execução

Os documentos **históricos** não foram reescritos. A **Ata E01** registra a resposta A1
(*"Individual — só eu entrego"*) e a decisão **DEC-01**; a **Business Case v1.1 §12.1** registra
PR-03 como confirmada. Esses registros eram verdade em 08/09/2026 e permanecem intactos.

> 🔥 **Regra de ouro da rastreabilidade (a mesma da §4.1):** documento histórico — ata, registro,
> log — **nunca** é reescrito. Quem quiser saber *por que* a justificativa mudou precisa conseguir
> ler as duas versões e o motivo da transição. Apagar a primeira destrói exatamente a informação
> que dá valor ao registro.
>
> 🎯 **E há um motivo prático:** na apresentação de 05/12, "mudamos o enquadramento em 13/09 porque
> o projeto passou a ser em equipe, e aqui está a análise de impacto" é uma resposta que demonstra
> controle. "Sempre foi assim" é uma resposta que o primeiro `git log` desmente.

---

## 4.4. PENDÊNCIAS PARA O FECHAMENTO DA SM-005

> A SM-005 está **aprovada** — a equipe de três é fato, não proposta. O que falta é **propagar** a
> mudança para os documentos de linha de base, e a propagação depende de três informações que ainda
> não temos. Elas ficam registradas aqui, com dono e prazo, para não se perderem na conversa.

> ✅ **RESOLVIDAS EM 15/09/2026.** As três pendências foram respondidas pelos **entregáveis
> oficiais da disciplina** (`entregaveis/`), que a equipe já havia preenchido. A SM-005 pode ser
> fechada e propagada.
>
> | Pendência | Resposta encontrada | Onde |
> |---|---|---|
> | **PEN-11** — nomes completos | **Gabriel Ferreira Dantas**, **Igor da Silva Sant'anna**, **Ronivaldo Domingues de Andrade** | TAP §Identificação · RACI · Canvas |
> | **PEN-12** — disponibilidade | **8 h semanais por integrante** (24 h/semana no total). Esforço planejado: **248 h** + **37 h** de reserva (15%) | TAP premissa P1 · Lista de Atividades · Canvas |
> | **PEN-13** — divisão de papéis | Ronivaldo: gerente do projeto · Dantas: análise, modelagem e testes · Igor: interface, assets e desenvolvimento · Prof. Rafael: orientação e aceite | Canvas §Equipe · Matriz RACI |
>
> 🎯 **Também ficou resolvida a PEN-01** (quem assina o aceite): **Prof. Rafael Dias Ribeiro**,
> registrado como aprovador (`A`) nas linhas 1 e 11 da Matriz RACI e signatário do TAP.
>
> ⚠️ **O que a resposta muda em relação ao que este plano supunha.** A disponibilidade real é de
> **24 h/semana** de equipe, contra as 12 h/semana de um recurso só. Em compensação, o esforço
> planejado subiu de **161 h para 248 h** — o escopo da disciplina é maior do que o que a EAP
> interna previa. A folga não é tão grande quanto a chegada de dois integrantes sugeria:
> 248 h ÷ 12 semanas ÷ 3 = **6,9 h por pessoa por semana**, contra 8 h disponíveis. Margem de
> ~14%, coerente com a reserva de 15%.

| ID | Pendência | Por que bloqueia | Dono | Prazo |
|---|---|---|---|---|
| **PEN-11** | **Nomes completos de Igor e Dantas**, como constam no registro acadêmico | Alimenta o Registro de Partes Interessadas e o título do Relatório Final — a proposta exige o formato *"Relatório do aluno - NOME COMPLETO"* (RE-08). Na lista dos 49 integrantes da proposta há um **Igor da Silva Fabres Costa**, a confirmar; **"Dantas" não aparece na lista**, o que precisa ser esclarecido | ST-01 | Aula 1 — 19/09/2026 |
| **PEN-12** | **Disponibilidade semanal de cada integrante**, em horas | É o insumo do novo cálculo de capacidade. Sem ele, o cronograma revisado seria estimativa com aparência de plano. Ver `07-cronograma.md` §3.1, hoje calibrado para **um** recurso a ≈12 h/semana | `[PM]` | Aula 1 — 19/09/2026 |
| **PEN-13** | **Divisão de papéis entre os três** | Define o RACI, o Plano de Comunicações e quem assina cada artefato. Com ON-4 valendo para os três, convém que **cada integrante assine ao menos um artefato de gestão ou de análise** — do contrário, dois deles encerram o semestre com portfólio só de código | `[PM]` + equipe | Aula 1 — 19/09/2026 |

### 4.4.1. Consequências já conhecidas, à espera dos números

Estas não dependem das pendências para serem **antecipadas** — só para serem **calculadas**:

| Documento | O que muda | Natureza da mudança |
|---|---|---|
| `07-cronograma.md` §4.2 | A seção **Caminho Crítico × Cadeia Crítica** perde a premissa. Ela demonstra que, com **um** recurso, a cadeia crítica é 161 h e *"todas as atividades estão no caminho crítico"*. Com três recursos, o caminho crítico de **52 h** volta a ser a métrica real e passa a existir folga verdadeira | **Reescrita**, não remendo |
| `07-cronograma.md` §3.1/§3.2 | Capacidade de ≈12 h/semana e a margem de **0,6%** deixam de valer | Recálculo |
| `10-plano-de-recursos-e-RACI.md` | Matriz de uma coluna passa a três; o "A" do aceite continua **externo** | Reconstrução |
| `11-plano-de-comunicacoes.md` | Surge comunicação **intra-equipe**, hoje inexistente | Novos canais |
| `13-registro-de-riscos.md` | **R-03 se materializou** (sai do registro de ameaças, vira fato consumado). **RE-10** (ponto único de falha) deixa de valer. Entram riscos novos: coordenação, disponibilidade desigual, integração de código, saída de integrante | Atualização |
| `04-declaracao-de-escopo.md` | Entrega **E2** possivelmente passa de 1 para **3 relatórios individuais** — depende da confirmação da PEN-03 | Possível ampliação de escopo |

> ⚠️ **O item mais perigoso desta tabela é o último.** Três relatórios individuais não é "o mesmo
> trabalho dividido por três" — é **três vezes o trabalho de redação final**, concentrado na semana
> S11, que o cronograma já reservou deliberadamente leve. Se a PEN-03 confirmar essa leitura, é
> ampliação de escopo e precisa de análise de impacto própria.
>
> 🎯 **Por que registrar consequência antes de ter o número:** porque o esforço de *descobrir* o
> impacto é o trabalho caro, e ele já está feito. Quando os três números chegarem, a propagação
> vira aritmética. Pendência registrada com o impacto mapeado é pendência que não vira surpresa.
