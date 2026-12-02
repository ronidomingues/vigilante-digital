# DICIONÁRIO DA EAP
## *WBS Dictionary*

| Campo | Valor |
|---|---|
| **Projeto** | GWM-2026.2 — Vigilante Digital |
| **Versão** | 1.1 |
| **Data** | 08/09/2026 |
| **Autor** | 🎩 `[PM]` |
| **Área PMBOK** | 2 — Escopo · Processo 5.4 |
| **Entrada** | EAP v1.0 |
| **Componente da** | Linha de Base do Escopo |

---

## 📚 AULA — Para que serve o Dicionário da EAP

### O problema que ele resolve

Na EAP está escrito: **"1.4.2.4 Detecção de colisão (AABB) + resposta"**.

Ótimo. Mas:
- O que exatamente entra aí? A colisão com a parede também? Com o inimigo?
- Como eu sei que está **pronto**?
- Quem faz?
- Quanto tempo leva?
- O que precisa estar pronto antes?

**A EAP mostra o QUE. O Dicionário mostra o QUE EXATAMENTE.**

> 🧠 **Analogia:** a EAP é o **índice do livro**. O Dicionário é o **conteúdo de cada capítulo**.
> Ninguém constrói uma casa com a planta baixa apenas — precisa do memorial descritivo.
> O Dicionário da EAP **é o memorial descritivo do projeto**.

### Por que ele é o documento que mais evita briga

Porque ele contém o **critério de aceitação de cada pacote**. Sem critério escrito antes de começar:

```
Executor: "Terminei a colisão."
Cliente:  "Mas não detecta quando o personagem entra pela diagonal!"
Executor: "Você não pediu isso."
Cliente:  "É óbvio que precisa!"
                    ↓
        💥 conflito, retrabalho, atraso
```

Com critério escrito antes:

```
Critério: "A colisão AABB é detectada em 100% de 20 tentativas, incluindo
           aproximação diagonal, com tolerância de 2px."
                    ↓
        ✅ testa, aprova ou reprova. Sem opinião. Sem briga.
```

### Campos obrigatórios de cada verbete

| Campo | Pergunta que responde |
|---|---|
| Código / Nome | Qual pacote é este? |
| Descrição | O que está incluído? |
| **Critério de aceitação** | Como sei que terminou? ← **o campo mais importante** |
| Responsável | Quem faz? |
| Esforço | Quanto tempo? |
| Predecessora | O que precisa estar pronto antes? |
| Entrega/artefato | O que sai daqui? |

---

## 1. LEGENDA

| Símbolo | Significado |
|---|---|
| 🎩 R | Responsável (todos = Ronivaldo, com o chapéu indicado) |
| ⏱️ | Esforço estimado em horas |
| ⬅️ | Pacote(s) predecessor(es) |
| 📦 | Artefato produzido |
| ✅ | Critério de aceitação |
| 🎯 | Marco associado |

---

# 1.1 — GERENCIAMENTO DO PROJETO (32h)

## 1.1.1 Iniciação (8h)

### `1.1.1.1` Business Case
- **Descrição:** análise de viabilidade com problema, objetivos SMART, alternativas (incl. "não fazer nada"), custos, benefícios, premissas e restrições.
- ✅ **Aceite:** contém ≥ 3 alternativas analisadas; ≥ 4 objetivos SMART com métrica e prazo; custo em esforço quantificado; recomendação justificada.
- 🎩 `[PM/PO]` · ⏱️ 2h · ⬅️ — · 📦 `01-business-case.md` · **Status: ✅ CONCLUÍDO**

### `1.1.1.2` Registro de Partes Interessadas
- **Descrição:** identificação, classificação (poder × interesse), postura atual e desejada, estratégia de engajamento e requisitos de comunicação.
- ✅ **Aceite:** ≥ 10 stakeholders identificados; matriz poder×interesse desenhada; estratégia definida por quadrante; riscos de governança apontados.
- 🎩 `[PM]` · ⏱️ 2h · ⬅️ — · 📦 `02-registro-partes-interessadas.md` · **Status: ✅ CONCLUÍDO**

### `1.1.1.3` Entrevista Estratégica E01
- **Descrição:** roteiro prévio com justificativa por pergunta, condução, ata com respostas literais, interpretação separada, decisões e pendências.
- ✅ **Aceite:** roteiro elaborado **antes** da entrevista; ≥ 8 perguntas com "o que destrava"; ata com respostas literais separadas da interpretação; ≥ 5 decisões numeradas.
- 🎩 `[AS]` · ⏱️ 2h · ⬅️ 1.1.1.2 · 📦 `E01-roteiro-entrevista-estrategica.md` + `E01-ata-entrevista-estrategica.md` · **Status: ✅ CONCLUÍDO**

### `1.1.1.4` Termo de Abertura do Projeto (TAP)
- **Descrição:** autorização formal, designação do PM, nível de autoridade, escopo de alto nível, marcos, orçamento, premissas, restrições, riscos.
- ✅ **Aceite:** contém as 5 respostas (por quê/o quê/quem/quando/quanto); nível de autoridade tabulado; ≥ 8 marcos com critério verificável; matriz de conformidade com os 10 objetivos da proposta.
- 🎩 `[PM]` · ⏱️ 2h · ⬅️ 1.1.1.1, 1.1.1.3 · 📦 `03-termo-de-abertura-do-projeto-TAP.md` · 🎯 **M0** · **Status: ✅ CONCLUÍDO**

## 1.1.2 Planejamento (14h)

### `1.1.2.1` Declaração de Escopo
- **Descrição:** escopo detalhado do produto, entregas, critérios de aceitação, **exclusões explícitas**, restrições e premissas.
- ✅ **Aceite:** ≥ 20 critérios de aceitação **mensuráveis** (sem adjetivo); ≥ 15 exclusões explícitas; tabela de rastreabilidade das decisões.
- 🎩 `[PM]` · ⏱️ 2h · ⬅️ 1.1.1.4 · 📦 `04-declaracao-de-escopo.md` · **Status: ✅ CONCLUÍDO**

### `1.1.2.2` EAP + Dicionário da EAP
- **Descrição:** decomposição hierárquica até pacotes de trabalho + memorial descritivo de cada pacote.
- ✅ **Aceite:** regra dos 100% verificada numericamente; regra 8/80 respeitada nos pacotes de nível 3; **todo** pacote de nível 4 com critério de aceitação, responsável, esforço e predecessora.
- 🎩 `[PM]` · ⏱️ 3h · ⬅️ 1.1.2.1 · 📦 `05-EAP-estrutura-analitica-do-projeto.md` + `06-dicionario-da-EAP.md`

### `1.1.2.3` Cronograma
- **Descrição:** lista de atividades, sequenciamento, diagrama de rede, caminho crítico, Gantt e marcos, ancorado no calendário institucional.
- ✅ **Aceite:** todas as atividades da EAP sequenciadas; caminho crítico identificado e destacado; folga calculada; Gantt semanal; 10 marcos posicionados; alerta do salto de 2 semanas (14/11→28/11) tratado.
- 🎩 `[PM]` · ⏱️ 3h · ⬅️ 1.1.2.2 · 📦 `07-cronograma.md` · 🎯 **M1**

### `1.1.2.4` Plano de Custos e Recursos (RACI)
- **Descrição:** orçamento em esforço, curva S, matriz RACI, calendário de disponibilidade.
- ✅ **Aceite:** orçamento reconciliado com a EAP (128h); reservas separadas; RACI com 1 único "A" por linha; curva S de valor planejado.
- 🎩 `[PM]` · ⏱️ 2h · ⬅️ 1.1.2.3 · 📦 `08-plano-de-custos.md`, `10-plano-de-recursos-e-RACI.md`

### `1.1.2.5` Plano de Qualidade
- **Descrição:** políticas, Definition of Done, Definition of Ready, métricas, checklist WCAG, estratégia de revisão.
- ✅ **Aceite:** DoD e DoR escritos; ≥ 5 métricas de qualidade com meta; checklist WCAG 2.1 AA item a item; mitigação documentada do viés de auto-aceite.
- 🎩 `[PM/PO]` · ⏱️ 2h · ⬅️ 1.1.2.1 · 📦 `09-plano-de-qualidade.md`

### `1.1.2.6` Planos de Riscos, Comunicações, Aquisições e Engajamento
- **Descrição:** os 4 planos auxiliares restantes + registro de riscos quantificado.
- ✅ **Aceite:** ≥ 12 riscos com probabilidade, impacto, exposição, resposta e dono; matriz de probabilidade×impacto; plano de comunicação com canal/frequência/responsável; plano de aquisições com política de licença de assets.
- 🎩 `[PM]` · ⏱️ 2h · ⬅️ 1.1.2.1 · 📦 docs 11 a 15

## 1.1.3 Monitoramento e Controle (6h)

### `1.1.3.1` Relatórios de Status semanais
- **Descrição:** 11 relatórios (1 por aula), com progresso, desvios, riscos ativos e próximos passos.
- ✅ **Aceite:** 1 relatório por semana de projeto; cada um com % concluído por pacote da EAP, desvio de cronograma e ações.
- 🎩 `[PM]` · ⏱️ 3h (≈16min/semana) · ⬅️ 1.1.2.3 · 📦 `testes/status/`

### `1.1.3.2` Controle Integrado de Mudanças
- **Descrição:** processo e log de solicitações de mudança com análise de impacto.
- ✅ **Aceite:** processo documentado com fluxo; formulário de SM; log com decisão registrada para cada solicitação.
- 🎩 `[PM]` · ⏱️ 1h · ⬅️ 1.1.2.2 · 📦 `16-controle-integrado-de-mudancas.md`

### `1.1.3.3` Reavaliação de riscos e medição de desempenho
- **Descrição:** revisão quinzenal do registro de riscos + cálculo de SPI (Índice de Desempenho de Prazo).
- ✅ **Aceite:** ≥ 5 reavaliações registradas; SPI calculado nos marcos M3, M4, M5 e M7; gatilho de corte de escopo acionado se SPI < 0,80.
- 🎩 `[PM]` · ⏱️ 2h · ⬅️ 1.1.2.6 · 📦 registros em `testes/`

## 1.1.4 Encerramento (4h)

### `1.1.4.1` Termo de Encerramento do Projeto
- **Descrição:** aceite formal, verificação dos critérios de sucesso, liberação de recursos.
- ✅ **Aceite:** todos os 7 objetivos do TAP verificados com evidência; assinatura de ≥1 orientador; declaração explícita de conclusão.
- 🎩 `[PM]` · ⏱️ 2h · ⬅️ 1.6.4 · 📦 `encerramento/01-termo-de-encerramento.md` · 🎯 **M9**

### `1.1.4.2` Lições Aprendidas
- **Descrição:** o que funcionou, o que não funcionou, o que faria diferente, recomendações para projetos futuros.
- ✅ **Aceite:** ≥ 10 lições categorizadas (processo/técnica/pessoas); cada uma com causa-raiz e recomendação acionável.
- 🎩 `[PM/PO/AS]` · ⏱️ 2h · ⬅️ 1.1.4.1 · 📦 `encerramento/02-licoes-aprendidas.md`

---

# 1.2 — ANÁLISE E REQUISITOS (18h)

## 1.2.1 Elicitação (5h)

### `1.2.1.1` Entrevista E02 — Funcional / UX
- **Descrição:** detalhamento do comportamento do jogo: telas, fluxo, regras de pontuação, dificuldade, identidade visual, nome do produto.
- ✅ **Aceite:** ≥ 8 perguntas com justificativa; ata com decisões numeradas; PEN-04 (nome) resolvida.
- 🎩 `[AS]` · ⏱️ 2h · ⬅️ 1.1.2.1 · 📦 `E02-ata-entrevista-funcional.md`

### `1.2.1.2` Entrevista E03 — Técnica / Dados
- **Descrição:** o que se persiste, por quanto tempo, estrutura de dados, comportamento em erro, compatibilidade.
- ✅ **Aceite:** todas as entidades de dados identificadas; regras de retenção definidas; comportamentos de exceção especificados.
- 🎩 `[AS]` · ⏱️ 2h · ⬅️ 1.2.1.1 · 📦 `E03-ata-entrevista-tecnica-dados.md`

### `1.2.1.3` Pesquisa de conteúdo sobre golpes
- **Descrição:** levantamento em fontes públicas (gov.br, CERT.br, Febraban, Procon) dos golpes mais comuns contra 50+.
- ✅ **Aceite:** ≥ 10 golpes reais catalogados com fonte citada; mapeados aos 5 sinais S1–S5; nenhuma marca real reproduzida (RE-12).
- 🎩 `[AS/PO]` · ⏱️ 1h · ⬅️ — · 📦 `analise/requisitos/06-pesquisa-conteudo-golpes.md`

## 1.2.2 Especificação de Requisitos (8h)

### `1.2.2.1` Personas do público 50+
- **Descrição:** 2 a 3 personas com nome, idade, contexto, nível de letramento digital, medos, motivações e cenário de uso.
- ✅ **Aceite:** ≥ 2 personas; cada uma com ≥ 1 citação característica e ≥ 3 necessidades que geram requisito rastreável.
- 🎩 `[AS/PO]` · ⏱️ 2h · ⬅️ 1.2.1.1 · 📦 `requisitos/02-personas.md`

### `1.2.2.2` Requisitos Funcionais (RF)
- **Descrição:** o que o sistema faz, em formato verificável.
- ✅ **Aceite:** ≥ 25 RF numerados; cada um com origem rastreável, prioridade MoSCoW e critério de verificação; nenhum RF com adjetivo não mensurável.
- 🎩 `[AS]` · ⏱️ 2h · ⬅️ 1.2.1.2 · 📦 `requisitos/03-requisitos-funcionais.md`

### `1.2.2.3` Requisitos Não Funcionais (RNF)
- **Descrição:** desempenho, usabilidade, acessibilidade, compatibilidade, portabilidade, segurança/privacidade.
- ✅ **Aceite:** ≥ 15 RNF; **todos** com métrica numérica e método de verificação; os 7 RNF derivados do público 50+ presentes.
- 🎩 `[AS]` · ⏱️ 2h · ⬅️ 1.2.1.2 · 📦 `requisitos/04-requisitos-nao-funcionais.md`

### `1.2.2.4` Matriz de Rastreabilidade de Requisitos
- **Descrição:** ligação bidirecional origem → requisito → caso de uso → história → teste.
- ✅ **Aceite:** 100% dos RF e RNF rastreados até uma origem (proposta ou entrevista) e até ≥1 caso de teste; zero requisito órfão.
- 🎩 `[AS]` · ⏱️ 2h · ⬅️ 1.2.2.2, 1.2.2.3 · 📦 `requisitos/05-matriz-de-rastreabilidade.md`

## 1.2.3 Backlog do Produto (5h)

### `1.2.3.1` Épicos e Histórias de Usuário
- **Descrição:** conversão dos requisitos em histórias no formato "Como <persona>, quero <ação>, para <benefício>".
- ✅ **Aceite:** ≥ 20 histórias; agrupadas em ≥ 4 épicos; cada história atende INVEST; estimadas em Story Points (Fibonacci).
- 🎩 `[PO]` · ⏱️ 3h · ⬅️ 1.2.2.4 · 📦 `historias-usuario/01-backlog-do-produto.md`

### `1.2.3.2` Priorização MoSCoW + Critérios de Aceitação
- **Descrição:** ordenação por valor e definição de critérios em formato Gherkin (Dado/Quando/Então).
- ✅ **Aceite:** 100% das histórias priorizadas; **toda** história `MUST` com ≥ 2 critérios em Gherkin; soma dos `MUST` ≤ capacidade disponível.
- 🎩 `[PO]` · ⏱️ 2h · ⬅️ 1.2.3.1 · 📦 `historias-usuario/01-backlog-do-produto.md §2 (critérios em Gherkin)`

---

# 1.3 — DESIGN E MODELAGEM (26h)

## 1.3.1 Modelagem UML (9h)

### `1.3.1.1` Diagrama de Casos de Uso + especificações
- **Descrição:** atores, casos de uso, relações `<<include>>`/`<<extend>>` e especificação textual (fluxo principal, alternativos, exceções).
- ✅ **Aceite:** ≥ 8 casos de uso; **todo** UC com especificação textual completa; cada UC rastreado a ≥1 RF.
- 🎩 `[AS]` · ⏱️ 2h · ⬅️ 1.2.2.4 · 📦 `uml/01-diagrama-de-casos-de-uso.md`

### `1.3.1.2` Diagrama de Classes
- **Descrição:** classes, atributos com tipo e visibilidade, métodos, relacionamentos (associação, agregação, composição, herança), multiplicidades.
- ✅ **Aceite:** ≥ 10 classes; visibilidade e tipo em todos os atributos; multiplicidade em todas as associações; padrões de projeto identificados e justificados.
- 🎩 `[AS]` · ⏱️ 2h · ⬅️ 1.3.1.1 · 📦 `uml/02-diagrama-de-classes.md`

### `1.3.1.3` Diagramas de Sequência
- **Descrição:** interações temporais dos cenários críticos (loop do jogo, colisão, salvar ranking).
- ✅ **Aceite:** ≥ 3 diagramas de sequência; cada um cobre um UC; mensagens com nome de método real do diagrama de classes.
- 🎩 `[AS]` · ⏱️ 2h · ⬅️ 1.3.1.2 · 📦 `uml/03-diagramas-de-sequencia.md`

### `1.3.1.4` Diagrama de Atividades
- **Descrição:** fluxo de uma partida completa, com decisões, paralelismo e raias.
- ✅ **Aceite:** cobre início→fim da partida; ≥ 4 nós de decisão; raias separando Jogador × Sistema.
- 🎩 `[AS]` · ⏱️ 1h · ⬅️ 1.3.1.1 · 📦 `uml/04-diagrama-de-atividades.md`

### `1.3.1.5` Diagrama de Máquina de Estados
- **Descrição:** estados do jogo (Menu, Tutorial, Jogando, Pausado, Feedback, FimDeJogo) e transições.
- ✅ **Aceite:** ≥ 6 estados; todas as transições com gatilho nomeado; estado inicial e finais marcados; nenhum estado inalcançável.
- 🎩 `[AS]` · ⏱️ 1h · ⬅️ 1.3.1.2 · 📦 `uml/05-maquina-de-estados.md`

### `1.3.1.6` Diagramas de Componentes e Implantação
- **Descrição:** organização dos módulos JS e o ambiente de execução (navegador, localStorage, hospedagem).
- ✅ **Aceite:** todos os módulos representados com interfaces; diagrama de implantação com nós e artefatos.
- 🎩 `[AS]` · ⏱️ 1h · ⬅️ 1.3.1.2 · 📦 `uml/06-componentes-e-implantacao.md`

## 1.3.2 Modelagem de Dados (7h)

### `1.3.2.1` Modelo Conceitual (MER) + DER
- **Descrição:** entidades, atributos, relacionamentos, cardinalidades — **independente de tecnologia**.
- ✅ **Aceite:** ≥ 6 entidades; cardinalidades (mín,máx) em todos os relacionamentos; identificadores definidos; **explicação linha a linha** de cada entidade e relacionamento.
- 🎩 `[AS]` · ⏱️ 2h · ⬅️ 1.2.1.2 · 📦 `dados/01-modelo-conceitual.md`

### `1.3.2.2` Modelo Lógico + Normalização
- **Descrição:** conversão do MER em tabelas, com chaves primárias e estrangeiras, e aplicação de 1FN, 2FN e 3FN **passo a passo**.
- ✅ **Aceite:** todas as tabelas em 3FN; cada forma normal demonstrada com exemplo de "antes e depois"; toda FK com regra de integridade referencial declarada.
- 🎩 `[AS]` · ⏱️ 2h · ⬅️ 1.3.2.1 · 📦 `dados/02-modelo-logico-e-normalizacao.md`

### `1.3.2.3` Modelo Físico + DDL SQL
- **Descrição:** tipos de dado, restrições, índices e script `CREATE TABLE` executável.
- ✅ **Aceite:** DDL sintaticamente válido; tipos justificados; PK/FK/UNIQUE/CHECK/NOT NULL declarados; índices justificados por consulta prevista.
- 🎩 `[AS]` · ⏱️ 2h · ⬅️ 1.3.2.2 · 📦 `dados/03-modelo-fisico-e-DDL.md`

### `1.3.2.4` Dicionário de Dados + mapeamento para localStorage
- **Descrição:** definição de cada campo (tipo, tamanho, domínio, obrigatoriedade, exemplo) e a ponte entre o modelo relacional e a implementação em JSON.
- ✅ **Aceite:** 100% dos campos documentados; mapeamento tabela→chave JSON explicitado; justificativa da desnormalização adotada na implementação.
- 🎩 `[AS]` · ⏱️ 1h · ⬅️ 1.3.2.3 · 📦 `dados/04-dicionario-de-dados.md`

## 1.3.3 Regras de Negócio (4h)

### `1.3.3.1` Catálogo de Regras de Negócio
- **Descrição:** regras de pontuação, vidas, dificuldade, classificação de mensagem, ranking — separadas do código.
- ✅ **Aceite:** ≥ 15 regras numeradas (RN-01…); cada uma com tipo, descrição, fórmula/condição, origem e requisito relacionado.
- 🎩 `[AS/PO]` · ⏱️ 2h · ⬅️ 1.2.2.2 · 📦 `regras/01-catalogo-de-regras-de-negocio.md`

### `1.3.3.2` Tabelas de Decisão
- **Descrição:** representação tabular das regras com múltiplas condições (ex.: colisão × tipo de mensagem × estado do jogo).
- ✅ **Aceite:** ≥ 2 tabelas; todas as combinações de condição cobertas; nenhuma regra contraditória.
- 🎩 `[AS]` · ⏱️ 1h · ⬅️ 1.3.3.1 · 📦 `regras/02-tabelas-de-decisao.md`

### `1.3.3.3` Fluxo BPMN do processo do jogo
- **Descrição:** modelagem do processo de negócio "jogar uma partida" em notação BPMN.
- ✅ **Aceite:** eventos de início/fim, tarefas, gateways e raias; notação BPMN 2.0 correta.
- 🎩 `[AS]` · ⏱️ 1h · ⬅️ 1.3.3.1 · 📦 `regras/03-fluxo-BPMN.md`

## 1.3.4 Design de Interface (4h)

### `1.3.4.1` Wireframes das telas
- **Descrição:** esboço estrutural de todas as telas (início, tutorial, jogo, feedback, fim, ranking, enciclopédia), desktop e mobile.
- ✅ **Aceite:** ≥ 6 telas em ambas as larguras; elementos anotados com origem de requisito; navegação entre telas indicada.
- 🎩 `[AS/PO]` · ⏱️ 2h · ⬅️ 1.2.3.2 · 📦 `analise/prototipos/01-wireframes.md`

### `1.3.4.2` Guia de Estilo acessível
- **Descrição:** paleta com contraste validado, escala tipográfica, tamanhos de alvo tátil, espaçamentos, iconografia.
- ✅ **Aceite:** todas as combinações de cor com razão de contraste calculada e ≥ 4.5:1; escala tipográfica com base ≥18px; padrão de "não depender só de cor" definido.
- 🎩 `[AS]` · ⏱️ 2h · ⬅️ 1.2.2.3 · 📦 `prototipos/02-guia-de-estilo-acessivel.md`

## 1.3.5 Assets (2h)

### `1.3.5.1` Spritesheet do avatar
- **Descrição:** folha de sprites do personagem com animação de caminhada nas 4 direções.
- ✅ **Aceite:** ≥ 4 direções × ≥ 2 quadros; dimensões uniformes; licença livre ou autoral documentada.
- 🎩 `[Dev]` · ⏱️ 1h · ⬅️ 1.3.4.2 · 📦 `assets/sprites/`

### `1.3.5.2` Ícones, cenário e efeitos sonoros
- **Descrição:** ícones de mensagem legítima e golpe, fundo do cenário, SFX de acerto e erro.
- ✅ **Aceite:** ícones distinguíveis sem cor (forma + símbolo); ≥ 2 SFX; licenças registradas no Plano de Aquisições.
- 🎩 `[Dev]` · ⏱️ 1h · ⬅️ 1.3.4.2 · 📦 `assets/`

---

# 1.4 — PRODUTO / JOGO (40h)

## 1.4.1 Fundação Técnica (8h)

### `1.4.1.1` Estrutura HTML5 + CSS3 + organização de pastas
- ✅ **Aceite:** HTML5 semântico válido (W3C sem erro); CSS externo; estrutura de pastas documentada; página abre sem erro no console.
- 🎩 `[Dev]` · ⏱️ 2h · ⬅️ 1.3.4.1 · 📦 `index.html`, `css/`, `js/` · *Atende Obj. Esp. 2*

### `1.4.1.2` Canvas e loop de animação
- ✅ **Aceite:** `<canvas>` renderiza; loop via `requestAnimationFrame` a ≥30 FPS estáveis; separação `update()` / `render()`; delta-time aplicado (movimento independe do FPS).
- 🎩 `[Dev]` · ⏱️ 3h · ⬅️ 1.4.1.1 · *Atende Obj. Esp. 4 e 6*

### `1.4.1.3` InputManager (KeyboardInput + TouchInput)
- ✅ **Aceite:** comandos abstratos (`CIMA/BAIXO/ESQUERDA/DIREITA/CONFIRMAR/PAUSAR`); teclado responde a setas **e** WASD; nenhuma classe de jogo lê tecla diretamente; troca de fonte de entrada sem alterar o jogo.
- 🎩 `[Dev]` · ⏱️ 3h · ⬅️ 1.4.1.2 · *Atende Obj. Esp. 5 e 7 · resolve o conflito registrado na Ata E01 §2.2*

## 1.4.2 Mecânica Central (12h)

### `1.4.2.1` Classe Jogador + movimento
- ✅ **Aceite:** movimento nas 4 direções; velocidade constante e independente do FPS; personagem não sai dos limites do cenário; movimento diagonal não é mais rápido (normalização de vetor).
- 🎩 `[Dev]` · ⏱️ 3h · ⬅️ 1.4.1.3 · *CA-02, CA-03*

### `1.4.2.2` Sistema de Sprites e animação
- ✅ **Aceite:** classe `Sprite` recorta a spritesheet por índice; animação de caminhada roda ao mover e para ao parar; direção do sprite corresponde à direção do movimento.
- 🎩 `[Dev]` · ⏱️ 3h · ⬅️ 1.4.2.1, 1.3.5.1 · *CA-12 · Atende Obj. Esp. 6 e 8*

### `1.4.2.3` Classe Mensagem + geração no cenário
- ✅ **Aceite:** mensagens surgem em posições válidas (sem sobreposição); proporção legítima/golpe configurável; cada mensagem carrega tipo, texto e sinal de alerta; remoção após colisão ou tempo.
- 🎩 `[Dev]` · ⏱️ 3h · ⬅️ 1.4.2.1, 1.4.3.1 · *CA-07*

### `1.4.2.4` Detecção de colisão (AABB) + resposta
- ✅ **Aceite:** colisão detectada em 100% de 20 tentativas, **inclusive em aproximação diagonal**, com tolerância ≤2px; mensagem legítima → +pontos; golpe → −1 vida + feedback; nenhuma dupla contagem da mesma colisão.
- 🎩 `[Dev]` · ⏱️ 3h · ⬅️ 1.4.2.3 · *CA-04, CA-05 · Atende Obj. Esp. 9*

## 1.4.3 Camada Educativa (8h)

### `1.4.3.1` Banco de conteúdo
- ✅ **Aceite:** ≥ 20 mensagens (≥10 golpes, ≥10 legítimas) em arquivo de dados separado do código; cada golpe mapeado a 1 dos 5 sinais; **nenhuma marca real** (RE-12); linguagem adequada a 50+.
- 🎩 `[PO/Dev]` · ⏱️ 3h · ⬅️ 1.2.1.3 · *CA-07*

### `1.4.3.2` Cartão de feedback educativo
- ✅ **Aceite:** ao colidir com golpe, o jogo pausa e exibe o sinal de alerta em ≤300ms; texto ≥24px; fechável por tecla e por toque; não exibe punição agressiva.
- 🎩 `[Dev]` · ⏱️ 2h · ⬅️ 1.4.2.4, 1.4.3.1 · *CA-06*

### `1.4.3.3` Tutorial da primeira execução
- ✅ **Aceite:** exibido automaticamente quando `localStorage` não tem a marca de "já jogou"; ensina movimento, objetivo e os 5 sinais; pulável; rejogável pelo menu.
- 🎩 `[Dev]` · ⏱️ 3h · ⬅️ 1.4.4.1 · *CA-09, CA-18*

## 1.4.4 Persistência e Ranking (4h)

### `1.4.4.1` Camada de persistência (localStorage)
- ✅ **Aceite:** módulo isolado com `salvar/carregar/limpar`; trata `localStorage` indisponível ou cheio sem quebrar o jogo; dados versionados por chave de esquema; **nenhum dado pessoal além do apelido** (EX-11).
- 🎩 `[Dev]` · ⏱️ 2h · ⬅️ 1.3.2.4 · *CA-10*

### `1.4.4.2` Placar, vidas, tempo e ranking top 5
- ✅ **Aceite:** HUD mostra pontos, vidas e tempo; ranking top 5 ordenado por pontuação e persistido; sobrevive ao fechamento do navegador.
- 🎩 `[Dev]` · ⏱️ 2h · ⬅️ 1.4.4.1 · *CA-10*

## 1.4.5 Multiplataforma e Acessibilidade (6h)

### `1.4.5.1` Layout responsivo + D-pad tátil
- ✅ **Aceite:** funciona de 320px a 1920px; canvas redimensiona sem distorcer; D-pad aparece só em toque; alvos ≥48×48px.
- 🎩 `[Dev]` · ⏱️ 3h · ⬅️ 1.4.1.3 · *CA-03, CA-15 · DEC-05*

### `1.4.5.2` Conformidade WCAG 2.1 AA
- ✅ **Aceite:** contraste ≥4.5:1 em 100% dos textos (medido); fonte base ≥18px; golpe×legítima distinguível sem cor; sem conteúdo piscante acima de 3Hz; foco visível.
- 🎩 `[Dev]` · ⏱️ 3h · ⬅️ 1.3.4.2 · *CA-13, CA-14, CA-16 · DEC-08*

## 1.4.6 Polimento e Empacotamento (2h)

### `1.4.6.1` Integração de áudio
- ✅ **Aceite:** SFX distintos para acerto e erro; controle de mudo; áudio não bloqueia o jogo se o navegador negar reprodução automática.
- 🎩 `[Dev]` · ⏱️ 1h · ⬅️ 1.3.5.2 · *CA-11 · Atende Obj. Esp. 8*

### `1.4.6.2` Telas de início, fim e build final
- ✅ **Aceite:** tela inicial com formulário de apelido (Obj. Esp. 3); tela de fim com pontuação e opção de rejogar; build executando por duplo clique em `index.html`.
- 🎩 `[Dev]` · ⏱️ 1h · ⬅️ 1.4.4.2 · 🎯 **M5** · *CA-08*

---

# 1.5 — QUALIDADE E TESTES (8h)

### `1.5.1` Plano de Testes e casos de teste
- ✅ **Aceite:** ≥ 25 casos de teste cobrindo 100% dos critérios CA-01..CA-20; cada caso com pré-condição, passos, resultado esperado e rastreio ao requisito.
- 🎩 `[QA]` · ⏱️ 2h · ⬅️ 1.2.2.4 · 📦 `testes/01-plano-de-testes.md`

### `1.5.2` Testes funcionais
- ✅ **Aceite:** 100% dos casos executados e registrados (aprovado/reprovado); defeitos registrados com severidade; zero defeito de severidade **bloqueante** em aberto.
- 🎩 `[QA]` · ⏱️ 2h · ⬅️ 1.4.6.2, 1.5.1

### `1.5.3` Testes de acessibilidade
- ✅ **Aceite:** checklist WCAG 2.1 AA aplicável 100% verificado; contraste medido em ferramenta; simulação de daltonismo executada; evidência anexada.
- 🎩 `[QA]` · ⏱️ 2h · ⬅️ 1.4.5.2, 1.5.1 · 🎯 relacionado a **M6**

### `1.5.4` Teste com usuário real 50+
- ✅ **Aceite:** ≥1 sessão com pessoa real do perfil, sem instrução verbal; tempo até concluir a 1ª rodada registrado (meta ≤3min); ≥3 observações registradas; correções priorizadas no backlog.
- 🎩 `[PO/QA]` · ⏱️ 2h · ⬅️ 1.5.2 · 🎯 **M6** · *CA-18 · resolve PEN-05*

---

# 1.6 — ENTREGA E ENCERRAMENTO (4h)

### `1.6.1` Relatório Final UNISUAM
- ✅ **Aceite:** preenchido no modelo institucional; descrição detalhada das atividades; título do arquivo exatamente "Relatório do aluno - Ronivaldo Domingues de Andrade" (RE-08).
- 🎩 `[PM]` · ⏱️ 1h · ⬅️ 1.5.4 · 🎯 **M7**

### `1.6.2` Coleta e organização de evidências
- ✅ **Aceite:** ≥5 imagens + ≥1 vídeo demonstrando a execução; evidências coletadas **ao longo** do projeto, não apenas no fim (mitigação de R-08).
- 🎩 `[PM]` · ⏱️ 1h · ⬅️ contínuo · *CA-D2*

### `1.6.3` Demo e roteiro de apresentação
- ✅ **Aceite:** roteiro de ≤10min ensaiado; vídeo de backup gravado; jogo testado em máquina diferente da de desenvolvimento (mitigação de R-09).
- 🎩 `[PM/PO]` · ⏱️ 1h · ⬅️ 1.5.4 · 🎯 **M8**

### `1.6.4` Encerramento formal
- ✅ **Aceite:** demo executada em 05/12; ata de aceite assinada por ≥1 orientador; relatório anexado na plataforma com "salvar alterações" confirmado.
- 🎩 `[PM]` · ⏱️ 1h · ⬅️ 1.6.1, 1.6.3 · 🎯 **M8**

---

## 2. VERIFICAÇÃO FINAL

| Verificação | Resultado |
|---|---|
| Pacotes de trabalho documentados | **58** |
| Pacotes com critério de aceitação verificável | **58 / 58 ✅ (100%)** |
| Pacotes com responsável definido | **58 / 58 ✅** |
| Pacotes com esforço estimado | **58 / 58 ✅** |
| Pacotes com predecessora identificada | **58 / 58 ✅** |
| Soma dos esforços | **128 h** ✅ (= EAP = TAP) |
| Objetivos Específicos 1–10 da proposta cobertos | **10 / 10 ✅** |
| Critérios de aceitação CA-01..CA-20 endereçados | **20 / 20 ✅** |

---

## 3. APROVAÇÃO

| Papel | Nome | Assinatura | Data |
|---|---|---|---|
| Gerente do Projeto | Ronivaldo D. de Andrade | ☐ Elaborado | ___/___/2026 |
| Patrocinador | Ronivaldo D. de Andrade | ☐ Aprovado | ___/___/2026 |

> 🔒 Com a aprovação deste documento, a **LINHA DE BASE DO ESCOPO** está completa
> (Declaração de Escopo + EAP + Dicionário da EAP).

---
*Dicionário da EAP · GWM-2026.2 · Componente da Linha de Base do Escopo*

---

## 4. ADENDO v1.1 — NOVO PACOTE 1.1.5

### `1.1.5.1` Participação nas aulas ao vivo
- **Descrição:** presença e participação ativa nos 11 encontros remotos (sábados, 8h–11h, Google Meet "GameDev WEB"), incluindo anotações, dúvidas ao orientador e coleta de evidências de participação.
- ✅ **Aceite:** presença registrada em **≥ 9 dos 11 encontros** (≥ 75%, conforme RE-02); anotações de cada aula registradas em `testes/`; ≥ 3 evidências de participação (prints, anotações) coletadas ao longo do curso.
- 🎩 `[PM]` · ⏱️ 33 h (11 × 3h) · ⬅️ M2 · 📦 Registro de frequência + anotações de aula
- ⚠️ **Risco associado:** R-02 (frequência < 75%) — impacto **muito alto**, causa reprovação automática
- 📌 **Observação:** este pacote foi criado na v1.1 para corrigir violação da Regra dos 100% detectada durante a elaboração do cronograma. Ver `05-EAP-estrutura-analitica-do-projeto.md` §8 e `07-cronograma.md` §1.

### 4.1. Nova verificação final

| Verificação | v1.0 | **v1.1** |
|---|---|---|
| Pacotes de trabalho documentados | 58 | **59** |
| Pacotes com critério de aceitação verificável | 58/58 | **59/59 ✅** |
| Soma dos esforços | 128 h | **161 h** ✅ (= EAP v1.1) |

### 4.2. Histórico de revisões

| Versão | Data | Alteração |
|---|---|---|
| 1.0 | 08/09/2026 | Emissão inicial — 58 pacotes |
| 1.1 | 08/09/2026 | Adicionado verbete 1.1.5.1 (Participação nas aulas, 33 h) |
