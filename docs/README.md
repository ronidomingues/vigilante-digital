# 📁 GWM-2026.2 — "VIGILANTE DIGITAL"
## Projeto de Extensão UNISUAM 2026.2 · Documentação completa de Gerenciamento de Projeto e Análise de Sistemas

> **Este repositório é, ao mesmo tempo, um projeto real e um curso prático.**
> Cada documento contém, além do conteúdo profissional, uma seção 📚 **AULA** explicando
> *o que é*, *para que serve*, *por que existe naquela posição da sequência* e *que erro comum evita*.

---

## 🎯 O projeto em 30 segundos

| | |
|---|---|
| **Produto** | Jogo web 2D (*coletor top-down*) que ensina adultos 50+ a reconhecer golpes digitais |
| **Tecnologia** | HTML5 + CSS3 + JavaScript **puro** + Canvas 2D (sem engines) |
| **Prazo** | 19/09/2026 → 05/12/2026 (fixo, inegociável) |
| **Esforço** | 161 h-pessoa + 25 h de reservas · **margem: 0,6%** |
| **Custo financeiro** | R$ 0,00 |
| **Equipe** | 3 integrantes — Ronivaldo D. de Andrade, Igor e Dantas *(nomes completos e divisão de papéis: PEN-11 e PEN-13, SM-005)* |
| **ODS** | 4 · 8 · 9 · 11 |
| **Acessibilidade** | WCAG 2.1 nível AA (requisito `MUST`, não opcional) |
| **Jogo** | Implementado: [`index.html`](../index.html), testes em [`testes/`](../testes/), documentação em [`jogo/`](jogo/) · conformidade com estes documentos: [relatório](encerramento/04-conformidade-do-jogo.md) |

---

## 🚀 Por onde começar

| Se você quer… | Leia |
|---|---|
| **Entender como um projeto real funciona** | [`AULA-00`](aulas/AULA-00-como-um-projeto-real-funciona.md) ← **comece aqui** |
| **Saber como replicar isto sozinho** | [`AULA-99 — Manual do Futuro PM/PO`](aulas/AULA-99-manual-do-futuro-PM-PO.md) |
| Entender **o produto** | [`Documento de Visão`](analise/requisitos/01-documento-de-visao.md) |
| Ver **gestão de projeto na prática** | [`TAP`](gestao/03-termo-de-abertura-do-projeto-TAP.md) → [`EAP`](gestao/05-EAP-estrutura-analitica-do-projeto.md) → [`Cronograma`](gestao/07-cronograma.md) |
| Ver **análise de sistemas na prática** | [`Entrevistas`](analise/entrevistas/) → [`Requisitos`](analise/requisitos/) → [`UML`](uml/) |
| Estudar **modelagem de dados** | [`dados/`](dados/) — 3 níveis, normalização passo a passo |
| Saber **se o jogo cumpre o que foi especificado** | [`Relatório de conformidade`](encerramento/04-conformidade-do-jogo.md) |
| Ver **o que o processo evitou** | [`Lições Aprendidas`](encerramento/02-licoes-aprendidas.md) |

---

## 📚 ÍNDICE COMPLETO

Cada documento existe em Markdown (a fonte, editável) e em PDF, com o mesmo nome, na mesma
pasta. Os PDFs são gerados por [`latex/md2tex.py`](latex/) no estilo do jogo; o deste
índice é o [`indice.pdf`](indice.pdf).

### 📄 Documento de origem
| Documento | Papel |
|---|---|
| Proposta de projeto (`.docx`) e a sua transcrição | Artefato original do cliente, com **10 achados** de leitura crítica. **Não publicados**: contêm dados pessoais da turma. Os achados são citados no Business Case |

### 📊 Gerenciamento do Projeto (PMI / PMBOK) — [`gestao/`](gestao/)

**Iniciação**
| # | Documento | Área PMBOK |
|---|---|---|
| 01 | [Business Case](gestao/01-business-case.md) v1.3 | Pré-projeto — 5 alternativas · **justificativa reenquadrada (SM-006)** |
| 02 | [Registro de Partes Interessadas](gestao/02-registro-partes-interessadas.md) v1.1 | 10 — 11 stakeholders, matriz poder×interesse |
| 03 | [**Termo de Abertura (TAP)**](gestao/03-termo-de-abertura-do-projeto-TAP.md) | 1 — Integração |

**Planejamento**
| # | Documento | Destaque |
|---|---|---|
| 04 | [Declaração de Escopo](gestao/04-declaracao-de-escopo.md) | 22 critérios de aceitação · **16 exclusões explícitas** |
| 05 | [**EAP (WBS)**](gestao/05-EAP-estrutura-analitica-do-projeto.md) v1.1 | 59 pacotes · Regra dos 100% verificada |
| 06 | [Dicionário da EAP](gestao/06-dicionario-da-EAP.md) v1.1 | Critério de aceitação em **todos** os 59 pacotes |
| 07 | [**Cronograma**](gestao/07-cronograma.md) | Rede, **cadeia crítica**, Gantt, 10 marcos, gatilhos automáticos |
| 08 | [Plano de Custos](gestao/08-plano-de-custos.md) | Curva S · **EVA/EVM com exemplo trabalhado** |
| 09 | [Plano de Qualidade](gestao/09-plano-de-qualidade.md) | DoD · DoR · checklist WCAG · mitigação do auto-aceite |
| 10 | [Recursos e RACI](gestao/10-plano-de-recursos-e-RACI.md) | 29 linhas · **o "A" do aceite é externo** |
| 11 | [Comunicações](gestao/11-plano-de-comunicacoes.md) | 12 canais · o risco de comunicação do projeto individual |
| 12 | [Plano de Riscos](gestao/12-plano-de-gerenciamento-dos-riscos.md) | Escalas · matriz P×I · apetite a risco |
| 13 | [**Registro de Riscos**](gestao/13-registro-de-riscos.md) | 18 ameaças + 2 oportunidades · mapa de calor |
| 14 | [Aquisições](gestao/14-plano-de-aquisicoes.md) | Política de licenças · *make or buy* · **decisão revista (SM-007)** |
| 15 | [Engajamento das Partes](gestao/15-plano-de-engajamento-das-partes-interessadas.md) | Matriz C→D · lacunas de engajamento |
| 16 | [Controle de Mudanças](gestao/16-controle-integrado-de-mudancas.md) | Fluxo · formulário · **log com 9 SMs processadas** · pendências da SM-005 (§4.4) |

### 🔍 Análise de Sistemas — [`analise/`](analise/)
| Documento | Destaque |
|---|---|
| [E01 — Roteiro estratégico](analise/entrevistas/E01-roteiro-entrevista-estrategica.md) | Roteiro escrito **antes** da entrevista |
| [E01 — Ata](analise/entrevistas/E01-ata-entrevista-estrategica.md) | 10 decisões · resolução de conflito de requisitos |
| [E02 — Ata funcional/UX](analise/entrevistas/E02-ata-entrevista-funcional.md) | Nome, fases, design do erro, estética |
| [E03 — Ata técnica/dados](analise/entrevistas/E03-ata-entrevista-tecnica-dados.md) | ⭐ **"O que sai para isso entrar?"** trabalhado com números |
| [Documento de Visão](analise/requisitos/01-documento-de-visao.md) | Elevator pitch · os 5 sinais de alerta |
| [Personas](analise/requisitos/02-personas.md) | 3 personas + anti-persona · **matriz de conflito** |
| [Requisitos Funcionais](analise/requisitos/03-requisitos-funcionais.md) | 53 RF · 9 grupos |
| [Requisitos Não Funcionais](analise/requisitos/04-requisitos-nao-funcionais.md) | 39 RNF · **todos com número e método de medição** |
| [**Matriz de Rastreabilidade**](analise/requisitos/05-matriz-de-rastreabilidade.md) | **0 órfãos · 0 necessidades descobertas** |
| [Backlog do Produto](analise/historias-usuario/01-backlog-do-produto.md) | 7 épicos · 26 histórias · 118 pontos · Gherkin |
| [Wireframes](analise/prototipos/01-wireframes.md) | 5 telas × 2 larguras · anotados com requisitos |
| [Guia de Estilo Acessível](analise/prototipos/02-guia-de-estilo-acessivel.md) v1.1 | Paleta com **contraste calculado e verificável por script** · tokens CSS |
| [**Manual da Marca**](analise/prototipos/03-manual-da-marca.md) | Símbolo, versões, usos proibidos, voz e tom · ⭐ **achado do §6.1** |
| [Paleta e Tipografia](analise/prototipos/04-paleta-e-tipografia.md) | ⚙️ **Gerado** de `design/tokens.json` — referência de tokens para os demais documentos |

### 📐 Diagramas UML — [`uml/`](uml/)
| Documento | Conteúdo |
|---|---|
| [Casos de Uso](uml/01-diagrama-de-casos-de-uso.md) | 12 UC · fluxos principal, alternativo e de exceção |
| [Diagrama de Classes](uml/02-diagrama-de-classes.md) | 14 classes · ⭐ **classe associativa** · 5 padrões de projeto |
| [Diagramas de Sequência](uml/03-diagramas-de-sequencia.md) | 4 cenários críticos, com caminhos de exceção |
| [Diagrama de Atividades](uml/04-diagrama-de-atividades.md) | Fluxo completo + raias |
| [Máquina de Estados](uml/05-maquina-de-estados.md) | 9 estados · 29 transições · **verificação formal** (v1.1, a máquina do jogo implementado) |
| [Componentes e Implantação](uml/06-componentes-e-implantacao.md) | **5 regras de arquitetura verificáveis por `grep`** · estrutura implementada (§5) |

### 🗄️ Modelagem de Dados — [`dados/`](dados/)
| Documento | Conteúdo |
|---|---|
| [Modelo Conceitual](dados/01-modelo-conceitual.md) | MER Chen + DER · teste da entidade · chave natural × artificial |
| [Modelo Lógico e Normalização](dados/02-modelo-logico-e-normalizacao.md) | **0FN → 1FN → 2FN → 3FN passo a passo** |
| [Modelo Físico e DDL](dados/03-modelo-fisico-e-DDL.md) | SQL comentado linha a linha · **3 regras descobertas** |
| [Dicionário de Dados](dados/04-dicionario-de-dados.md) | 31 campos · mapeamento → `localStorage` · conformidade LGPD |

### ⚖️ Regras de Negócio — [`regras/`](regras/)
| Documento | Conteúdo |
|---|---|
| [Catálogo](regras/01-catalogo-de-regras-de-negocio.md) | 24 regras · matriz "onde a regra vive" |
| [Tabelas de Decisão](regras/02-tabelas-de-decisao.md) | 3 tabelas · completude 8/8 · **3 defeitos descobertos** |
| [Fluxo BPMN](regras/03-fluxo-BPMN.md) | 4 pools · **o valor acontece fora do software** |

### 🎓 Aulas Didáticas — [`aulas/`](aulas/)
| Documento | Conteúdo |
|---|---|
| [**AULA 00**](aulas/AULA-00-como-um-projeto-real-funciona.md) | PM × PO × AS · ciclo de vida · 10 áreas · sequência completa |
| [**AULA 99**](aulas/AULA-99-manual-do-futuro-PM-PO.md) | Manual de replicação · 15 regras práticas · os 6 erros evitados |

### ▶️ Execução e Controle — [`testes/`](testes/)
| Documento | Conteúdo |
|---|---|
| [Plano de Testes](testes/01-plano-de-testes.md) | **47 casos de teste** · cobertura 100% · protocolo de teste com usuário |
| [Guia de Execução](testes/02-guia-de-execucao-e-controle.md) | Ritual semanal · cálculo do SPI · **checklist da 1ª aula** |
| [Status S00 (modelo)](testes/status/status-S00-MODELO.md) | Modelo preenchido de relatório semanal |

### 🏁 Encerramento — [`encerramento/`](encerramento/)
| Documento | Conteúdo |
|---|---|
| [Termo de Encerramento](encerramento/01-termo-de-encerramento.md) | Verificação por evidência · **aceite externo obrigatório** |
| [**Lições Aprendidas**](encerramento/02-licoes-aprendidas.md) | 15 lições com causa-raiz e recomendação acionável |
| [Relatório Final UNISUAM](encerramento/03-relatorio-final-UNISUAM.md) | Guia · tabela de conformidade · roteiro da apresentação |
| [**Conformidade do Jogo**](encerramento/04-conformidade-do-jogo.md) | O jogo × cada RF, RNF, RN, classe, estado e caso de teste · divergências classificadas e resolvidas · 1 defeito, corrigido |

### 📝 Relatório entregue — [`relatorio/`](relatorio/)
| Documento | Conteúdo |
|---|---|
| Relatório do aluno ([PDF](relatorio/Relat%C3%B3rio%20do%20aluno%20-%20Ronivaldo%20Domingues%20de%20Andrade.pdf) e [DOCX](relatorio/Relat%C3%B3rio%20do%20aluno%20-%20Ronivaldo%20Domingues%20de%20Andrade.docx)) | Relatório final de extensão, no modelo oficial da UNISUAM, entregue em 02/12/2026 |

### 🎮 O jogo — [`jogo/`](jogo/)
| Documento | Conteúdo |
|---|---|
| [Documentação](jogo/README.md) | O que é, como funciona, conceitos e limites |
| [Manual de uso](jogo/manual.md) ([PDF](jogo/manual.pdf)) | Como jogar, passo a passo |
| [Explicação do código](jogo/codigo.md) | O código parte por parte |
| [Vídeo de demonstração](jogo/demonstracao.mp4) | Uma partida completa da fase 1 |
| [Publicação](publicacao/README.md) ([manual](publicacao/manual.md)) | Como o jogo chega a https://andradasdev.github.io/vg-digital/ |

---

## 🔗 Cadeia de rastreabilidade

```
Proposta UNISUAM (.docx)
    │
    ├──▶ Transcrição + 10 achados
    │        ├──▶ Business Case ────────────┐
    │        └──▶ Registro de Stakeholders ─┤
    ├──▶ Entrevista E01 ─────────────────────┤
    │        └──▶ Ata → DEC-01..DEC-10 ──────┤
    │                                        ▼
    │                                    ✅ TAP
    │                                        ▼
    │                            Declaração de Escopo
    │                                        ▼
    │                          EAP ──▶ Dicionário da EAP
    │                                        ▼
    │                          Cronograma ──▶ Custos ──▶ 9 planos auxiliares
    │
    └──▶ Entrevistas E02 / E03
             └──▶ Requisitos (RF/RNF) ──▶ Casos de Uso ──▶ Histórias
                          ├──▶ Diagramas UML
                          ├──▶ Modelagem de Dados (Conceitual→Lógico→Físico)
                          └──▶ Regras de Negócio ──▶ Tabelas de Decisão ──▶ BPMN
                                        │
                                        ▼
                          Casos de Teste ──▶ Execução ──▶ Encerramento
                                                              │
                                                              ▼
                                                    Lições Aprendidas
```

> 📚 **Leia de cima para baixo e você entende o ofício inteiro.**
> Nada aparece do nada. Todo artefato tem um pai. Requisito sem origem rastreável é
> **escopo inventado** — a causa nº 1 de projeto que atrasa.

---

## 🎩 Convenção de papéis

| Marcador | Papel | Responde por |
|---|---|---|
| `[PM]` | Gerente de Projeto | Prazo, escopo, risco, custo — **o projeto** |
| `[PO]` | Product Owner | Valor, prioridade, aceite — **o produto** |
| `[AS]` | Analista de Sistemas | Requisitos, modelagem, especificação — **a solução** |

## 📋 Convenção de identificadores

| Prefixo | Significado | Exemplo |
|---|---|---|
| `ST-nn` | Stakeholder | ST-08 = público 50+ |
| `PR-nn` / `RE-nn` | Premissa / Restrição | RE-03 = JS puro + Canvas |
| `R-nn` / `O-nn` | Risco / Oportunidade | R-01 = scope creep |
| `DEC-nn` | Decisão | DEC-18 = desempenho por sinal |
| `PEN-nn` | Pendência | PEN-06 = data da Aula 3 |
| `SM-nnn` | Solicitação de Mudança | SM-003 = compensação de escopo |
| `M-n` | Marco | M4 = congelamento de escopo |
| `RF-nn` / `RNF-nn` | Requisito Funcional / Não Funcional | RNF-06 = não depender só de cor |
| `CA-nn` | Critério de Aceitação | CA-18 = 1ª rodada em ≤3 min |
| `UC-nn` / `US-nn` | Caso de Uso / História | UC-06 = feedback educativo |
| `RN-nn` | Regra de Negócio | RN-16 = feedback obrigatório |
| `CT-nn` | Caso de Teste | CT-47 = teste com usuário 50+ |
| `TD-nn` | Tabela de Decisão | TD-01 = tratamento de colisão |
| `LA-nn` | Lição Aprendida | LA-01 = conferir cobertura, não totais |
| `E-nn` | Entrevista | E03 = técnica/dados |
| `1.2.3` | Pacote de trabalho da EAP | 1.4.2.4 = detecção de colisão |

---

## 📊 Números do projeto

| | |
|---|---|
| Documentos | **53** (52 + este índice) |
| Testes automatizados | 26 de regras + 49 verificações de ponta a ponta — todos passam |
| Decisões formais registradas | 21 |
| Solicitações de mudança processadas | 11 |
| Requisitos (RF + RNF) | 92 — **zero órfãos** |
| Casos de uso | 12 |
| Diagramas UML | 6 tipos |
| Tabelas no modelo de dados | 6 (3FN) · 24 constraints |
| Regras de negócio | 24 |
| Casos de teste | 47 planejados — 27 automatizados, 10 parciais, 10 manuais ou pendentes |
| Riscos gerenciados | 20 |
| Lições aprendidas | 15 |
| **Defeitos encontrados no papel** | **8** |

---

### 🎨 Assets do produto

| Pasta | Conteúdo |
|---|---|
| [`assets/`](../assets/) | Sprites, áudio e marca — **todos gerados por script**, licença CC0/CC BY |
| [`design/tokens.json`](../design/tokens.json) | **Fonte única** de cores, tipografia e dimensões |
| [`ferramentas/`](../ferramentas/) | `gerar_tokens.py` · `gerar_sprites.py` · `gerar_audio.py` · `gerar_marca.py` · `validar_conteudo.py` |
| [`ATTRIBUTIONS.md`](../ATTRIBUTIONS.md) | Créditos e licenças de cada ativo |

---

*Projeto GWM-2026.2 · Última atualização: 02/12/2026*
