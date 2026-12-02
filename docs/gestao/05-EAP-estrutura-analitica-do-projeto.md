# EAP — ESTRUTURA ANALÍTICA DO PROJETO
## *WBS — Work Breakdown Structure*

| Campo | Valor |
|---|---|
| **Projeto** | GWM-2026.2 — Vigilante Digital |
| **Versão** | 1.1 |
| **Data** | 08/09/2026 |
| **Autor** | 🎩 `[PM]` |
| **Área PMBOK** | 2 — Escopo · Processo 5.4 *Criar a EAP* |
| **Entrada** | Declaração de Escopo v1.0 |
| **Saída** | Linha de Base do Escopo + entrada para o Cronograma |

---

## 📚 AULA — O que é EAP e por que ela é a ferramenta mais poderosa do PM

### Definição

> **EAP** = decomposição **hierárquica** do escopo total do projeto em **entregas** cada vez menores,
> até chegar a **pacotes de trabalho** — o menor nível, aquele que já dá para estimar, atribuir e controlar.

### A analogia que resolve tudo

Imagine que eu te peço: *"quanto tempo leva construir uma casa?"*
Você não sabe. Ninguém sabe. É grande demais.

Agora eu te pergunto: *"quanto tempo leva assentar 100 tijolos?"*
Agora você sabe.

**EAP é exatamente isso: quebrar o impossível de estimar em pedaços possíveis de estimar.**

```
   Casa                          ← grande demais para estimar
    ├── Fundação                 ← ainda grande
    │    ├── Escavação           ← dá para estimar ✅
    │    └── Concretagem         ← dá para estimar ✅
    ├── Estrutura
    └── Acabamento
```

### As 5 REGRAS DE OURO da EAP (decore — cai em prova e em entrevista)

| # | Regra | O que significa | Erro que evita |
|---|---|---|---|
| 1 | **Orientada a ENTREGAS, não a atividades** | Cada caixa é um **substantivo** (um resultado), não um verbo | "Programar o jogo" ❌ · "Motor do Jogo" ✅ |
| 2 | **Regra dos 100%** | A soma dos filhos = exatamente o pai. Nem 99%, nem 101% | Escopo esquecido ou inflado |
| 3 | **Exclusão mútua** | Nada aparece em dois lugares | Trabalho contado (e pago) duas vezes |
| 4 | **Regra 8/80** | Um pacote de trabalho leva entre 8h e 80h | Pacote grande demais não se controla; pequeno demais vira microgerência |
| 5 | **O que NÃO está na EAP não está no projeto** | A EAP é a fronteira | Trabalho "extra" que ninguém planejou |

> 🔥 **A Regra 5 é a sua arma.** Quando alguém pedir algo, a pergunta é: *"em que pacote da EAP
> isso entra?"* Se não entra em nenhum, é **mudança de escopo** — e mudança de escopo tem processo,
> tem impacto de prazo e tem aprovação. Sem EAP, você não tem como nem argumentar.

### Diferença entre EAP e Cronograma (confusão comum)

| EAP | Cronograma |
|---|---|
| **O QUÊ** será entregue | **QUANDO** e **EM QUE ORDEM** |
| Hierarquia (árvore) | Sequência (linha do tempo) |
| Sem datas | Com datas |
| Substantivos | Verbos com duração |
| Vem **primeiro** | Vem **depois** |

> ⚠️ **Por isso inverti a ordem que o cliente pediu.** Fazer cronograma antes da EAP é decidir
> *quando* fazer algo que você ainda não sabe *o que* é. Isso não é planejamento, é chute com data.

---

## 1. EAP — VISÃO GRÁFICA (árvore completa)

```
                        ┌──────────────────────────────────────┐
                        │  1. PROJETO "VIGILANTE DIGITAL" (GWM)   │
                        └──────────────────┬───────────────────┘
        ┌──────────────┬──────────────┬────┴─────────┬──────────────┬──────────────┐
        │              │              │              │              │              │
 ┌──────▼─────┐ ┌──────▼─────┐ ┌──────▼─────┐ ┌──────▼─────┐ ┌──────▼─────┐ ┌──────▼─────┐
 │1.1         │ │1.2         │ │1.3         │ │1.4         │ │1.5         │ │1.6         │
 │GERENCIA-   │ │ANÁLISE E   │ │DESIGN E    │ │PRODUTO     │ │QUALIDADE E │ │ENTREGA E   │
 │MENTO DO    │ │REQUISITOS  │ │MODELAGEM   │ │(JOGO)      │ │TESTES      │ │ENCERRA-    │
 │PROJETO     │ │            │ │            │ │            │ │            │ │MENTO       │
 └──────┬─────┘ └──────┬─────┘ └──────┬─────┘ └──────┬─────┘ └──────┬─────┘ └──────┬─────┘
        │              │              │              │              │              │
 ┌──────▼──────┐┌──────▼──────┐┌──────▼──────┐┌──────▼──────┐┌──────▼──────┐┌──────▼──────┐
 │1.1.1        ││1.2.1        ││1.3.1        ││1.4.1        ││1.5.1        ││1.6.1        │
 │Iniciação    ││Elicitação   ││Modelagem    ││Fundação     ││Plano de     ││Relatório    │
 │             ││(Entrevistas)││UML          ││Técnica      ││Testes       ││Final UNISUAM│
 ├─────────────┤├─────────────┤├─────────────┤├─────────────┤├─────────────┤├─────────────┤
 │1.1.2        ││1.2.2        ││1.3.2        ││1.4.2        ││1.5.2        ││1.6.2        │
 │Planejamento ││Especificação││Modelagem    ││Mecânica     ││Testes       ││Evidências   │
 │             ││de Requisitos││de Dados     ││Central      ││Funcionais   ││(fotos/vídeo)│
 ├─────────────┤├─────────────┤├─────────────┤├─────────────┤├─────────────┤├─────────────┤
 │1.1.3        ││1.2.3        ││1.3.3        ││1.4.3        ││1.5.3        ││1.6.3        │
 │Monitoramento││Backlog do   ││Regras de    ││Camada       ││Testes de    ││Demo e       │
 │e Controle   ││Produto      ││Negócio      ││Educativa    ││Acessibili-  ││Apresentação │
 │             ││             ││             ││             ││dade        ││             │
 ├─────────────┤└─────────────┘├─────────────┤├─────────────┤├─────────────┤├─────────────┤
 │1.1.4        │               │1.3.4        ││1.4.4        ││1.5.4        ││1.6.4        │
 │Encerramento │               │Design de    ││Persistência ││Teste com    ││Encerramento │
 │             │               │Interface    ││e Ranking    ││Usuário 50+  ││Formal       │
 └─────────────┘               ├─────────────┤├─────────────┤└─────────────┘└─────────────┘
                               │1.3.5        ││1.4.5        │
                               │Assets       ││Multiplata-  │
                               │(arte/áudio) ││forma e      │
                               │             ││Acessibili-  │
                               └─────────────┘│dade         │
                                              ├─────────────┤
                                              │1.4.6        │
                                              │Polimento e  │
                                              │Empacotamento│
                                              └─────────────┘
```

---

## 2. EAP — VISÃO ANALÍTICA (lista indentada com códigos)

> 📚 **Nível 4 = pacote de trabalho.** É o menor nível controlado. Cada um tem, no Dicionário da
> EAP (documento 06): descrição, critério de aceitação, responsável, esforço e predecessoras.

```
1. PROJETO "VIGILANTE DIGITAL" — GWM-2026.2
│
├── 1.1 GERENCIAMENTO DO PROJETO ......................................... 32h
│   ├── 1.1.1 Iniciação .................................................. 8h
│   │   ├── 1.1.1.1 Business Case                                        [2h] ✅
│   │   ├── 1.1.1.2 Registro de Partes Interessadas                      [2h] ✅
│   │   ├── 1.1.1.3 Entrevista Estratégica E01 (roteiro + ata)           [2h] ✅
│   │   └── 1.1.1.4 Termo de Abertura do Projeto (TAP)                   [2h] ✅
│   ├── 1.1.2 Planejamento .............................................. 14h
│   │   ├── 1.1.2.1 Declaração de Escopo                                 [2h] ✅
│   │   ├── 1.1.2.2 EAP + Dicionário da EAP                              [3h]
│   │   ├── 1.1.2.3 Cronograma (marcos, rede, Gantt, caminho crítico)    [3h]
│   │   ├── 1.1.2.4 Plano de Custos e Recursos (RACI)                    [2h]
│   │   ├── 1.1.2.5 Plano de Qualidade                                   [2h]
│   │   └── 1.1.2.6 Planos de Riscos, Comunicações, Aquisições, Engajam. [2h]
│   ├── 1.1.3 Monitoramento e Controle ................................... 6h
│   │   ├── 1.1.3.1 Relatórios de Status semanais (11 ocorrências)       [3h]
│   │   ├── 1.1.3.2 Controle Integrado de Mudanças (log)                 [1h]
│   │   └── 1.1.3.3 Reavaliação de riscos e medição de desempenho (EVA)  [2h]
│   └── 1.1.4 Encerramento ............................................... 4h
│       ├── 1.1.4.1 Termo de Encerramento do Projeto                     [2h]
│       └── 1.1.4.2 Lições Aprendidas                                    [2h]
│
├── 1.2 ANÁLISE E REQUISITOS ............................................. 18h
│   ├── 1.2.1 Elicitação ................................................. 5h
│   │   ├── 1.2.1.1 Entrevista E02 — Funcional/UX (roteiro + ata)        [2h]
│   │   ├── 1.2.1.2 Entrevista E03 — Técnica/Dados (roteiro + ata)       [2h]
│   │   └── 1.2.1.3 Pesquisa de conteúdo (cartilhas de golpes)           [1h]
│   ├── 1.2.2 Especificação de Requisitos ................................ 8h
│   │   ├── 1.2.2.1 Personas do público 50+                              [2h]
│   │   ├── 1.2.2.2 Requisitos Funcionais (RF)                           [2h]
│   │   ├── 1.2.2.3 Requisitos Não Funcionais (RNF)                      [2h]
│   │   └── 1.2.2.4 Matriz de Rastreabilidade de Requisitos              [2h]
│   └── 1.2.3 Backlog do Produto ......................................... 5h
│       ├── 1.2.3.1 Épicos e Histórias de Usuário                        [3h]
│       └── 1.2.3.2 Priorização MoSCoW + Critérios de Aceitação          [2h]
│
├── 1.3 DESIGN E MODELAGEM ............................................... 26h
│   ├── 1.3.1 Modelagem UML .............................................. 9h
│   │   ├── 1.3.1.1 Diagrama de Casos de Uso + especificações            [2h]
│   │   ├── 1.3.1.2 Diagrama de Classes                                  [2h]
│   │   ├── 1.3.1.3 Diagramas de Sequência                               [2h]
│   │   ├── 1.3.1.4 Diagrama de Atividades                               [1h]
│   │   ├── 1.3.1.5 Diagrama de Máquina de Estados                       [1h]
│   │   └── 1.3.1.6 Diagramas de Componentes e Implantação               [1h]
│   ├── 1.3.2 Modelagem de Dados ......................................... 7h
│   │   ├── 1.3.2.1 Modelo Conceitual (MER) + DER                        [2h]
│   │   ├── 1.3.2.2 Modelo Lógico + Normalização (1FN→3FN)               [2h]
│   │   ├── 1.3.2.3 Modelo Físico + DDL SQL                              [2h]
│   │   └── 1.3.2.4 Dicionário de Dados + mapeamento p/ localStorage     [1h]
│   ├── 1.3.3 Regras de Negócio .......................................... 4h
│   │   ├── 1.3.3.1 Catálogo de Regras de Negócio                        [2h]
│   │   ├── 1.3.3.2 Tabelas de Decisão                                   [1h]
│   │   └── 1.3.3.3 Fluxo BPMN do processo do jogo                       [1h]
│   ├── 1.3.4 Design de Interface ........................................ 4h
│   │   ├── 1.3.4.1 Wireframes das telas                                 [2h]
│   │   └── 1.3.4.2 Guia de Estilo acessível (cores, fontes, contraste)  [2h]
│   └── 1.3.5 Assets ..................................................... 2h
│       ├── 1.3.5.1 Spritesheet do avatar (4 direções)                   [1h]
│       └── 1.3.5.2 Ícones, cenário e efeitos sonoros                    [1h]
│
├── 1.4 PRODUTO (JOGO) ................................................... 40h
│   ├── 1.4.1 Fundação Técnica ........................................... 8h
│   │   ├── 1.4.1.1 Estrutura HTML5 + CSS3 + organização de pastas       [2h]
│   │   ├── 1.4.1.2 Canvas e loop de animação (requestAnimationFrame)    [3h]
│   │   └── 1.4.1.3 InputManager (KeyboardInput + TouchInput)            [3h]
│   ├── 1.4.2 Mecânica Central ........................................... 12h
│   │   ├── 1.4.2.1 Classe Jogador + movimento em 4 direções             [3h]
│   │   ├── 1.4.2.2 Sistema de Sprites e animação por spritesheet        [3h]
│   │   ├── 1.4.2.3 Classe Mensagem + geração (spawn) no cenário         [3h]
│   │   └── 1.4.2.4 Detecção de colisão (AABB) + resposta                [3h]
│   ├── 1.4.3 Camada Educativa ........................................... 8h
│   │   ├── 1.4.3.1 Banco de conteúdo (≥20 mensagens, 5 sinais)          [3h]
│   │   ├── 1.4.3.2 Cartão de feedback educativo pós-colisão             [2h]
│   │   └── 1.4.3.3 Tutorial da primeira execução                        [3h]
│   ├── 1.4.4 Persistência e Ranking ..................................... 4h
│   │   ├── 1.4.4.1 Camada de persistência (localStorage)                [2h]
│   │   └── 1.4.4.2 Placar, vidas, tempo e ranking top 5                 [2h]
│   ├── 1.4.5 Multiplataforma e Acessibilidade ........................... 6h
│   │   ├── 1.4.5.1 Layout responsivo + D-pad tátil                      [3h]
│   │   └── 1.4.5.2 Conformidade WCAG 2.1 AA                             [3h]
│   └── 1.4.6 Polimento e Empacotamento .................................. 2h
│       ├── 1.4.6.1 Integração de áudio                                  [1h]
│       └── 1.4.6.2 Telas de início, fim e build final                   [1h]
│
├── 1.5 QUALIDADE E TESTES ............................................... 8h
│   ├── 1.5.1 Plano de Testes e casos de teste                           [2h]
│   ├── 1.5.2 Testes funcionais (execução dos casos CA-01..CA-12)        [2h]
│   ├── 1.5.3 Testes de acessibilidade (CA-13..CA-17)                    [2h]
│   └── 1.5.4 Teste com usuário real 50+ (CA-18) + correções             [2h]
│
└── 1.6 ENTREGA E ENCERRAMENTO ........................................... 4h
    ├── 1.6.1 Relatório Final UNISUAM (modelo institucional)             [1h]
    ├── 1.6.2 Coleta e organização de evidências (fotos/vídeos)          [1h]
    ├── 1.6.3 Demo e roteiro de apresentação + vídeo de backup           [1h]
    └── 1.6.4 Encerramento formal (aceite + anexo na plataforma)         [1h]
```

---

## 3. VERIFICAÇÃO DA REGRA DOS 100%

> 📚 A regra dos 100% diz: **a soma dos filhos deve ser exatamente igual ao pai**.
> Se somar menos, você esqueceu trabalho (vai aparecer como atraso depois).
> Se somar mais, você contou trabalho duas vezes (vai aparecer como folga falsa).
> **Sempre confira. Sempre.**

| Código | Pacote | Esforço | % do total |
|---|---|---|---|
| 1.1 | Gerenciamento do Projeto | 32 h | 25,0% |
| 1.2 | Análise e Requisitos | 18 h | 14,1% |
| 1.3 | Design e Modelagem | 26 h | 20,3% |
| 1.4 | Produto (Jogo) | 40 h | 31,3% |
| 1.5 | Qualidade e Testes | 8 h | 6,3% |
| 1.6 | Entrega e Encerramento | 4 h | 3,1% |
| **TOTAL** | | **128 h** | **100,0%** ✅ |

### 3.1. Conferência com o TAP

| Fonte | Esforço |
|---|---|
| TAP §6 — Esforço estimado | 128 h |
| EAP — soma dos pacotes | 128 h |
| **Diferença** | **0 h ✅** |

### 3.2. Reservas (fora da EAP — importante!)

> 📚 **Reserva NÃO entra na EAP.** A EAP contém apenas o trabalho **planejado**. Reserva é
> proteção contra incerteza e fica no orçamento/cronograma, não na estrutura de escopo.
> Colocar reserva dentro da EAP é como colocar o extintor dentro do prédio na planta baixa
> como se fosse um cômodo. Ele fica no prédio, mas não é parte da estrutura.

| Tipo | Base | Valor |
|---|---|---|
| Reserva de contingência (riscos conhecidos) | 15% de 128h | 19 h |
| Reserva gerencial (riscos desconhecidos) | 5% de 128h | 6 h |
| **Esforço total autorizado** | | **153 h** |

---

## 4. ANÁLISE CRÍTICA DA DISTRIBUIÇÃO

> 📚 **Um PM profissional não só monta a EAP — ele a ANALISA.** Os números contam uma história.

### 4.1. Observação: 25% do esforço é gerenciamento. Isso é normal?

**Em projeto comercial:** não. O normal é 10–15%.
**Neste projeto:** sim, e é **intencional**.

**Justificativa:** o objetivo de negócio ON-4 (Business Case) é explicitamente *"produzir portfólio
profissional replicável de PM/PO/AS"*. Aqui, a documentação de gestão **não é overhead — é entrega**
(E3 na Declaração de Escopo). Se eu reduzisse 1.1 para 15%, atenderia melhor ao cronograma e
**falharia no objetivo de negócio**.

> 🔥 **Lição de PM:** quando um indicador seu está "fora do padrão", a pergunta certa não é
> *"como conserto?"*, e sim *"o padrão se aplica ao meu contexto?"*. Um PM que otimiza o indicador
> errado entrega um projeto eficiente e inútil. Métrica sem contexto é armadilha.

### 4.2. Observação: 1.4 (Produto) é o maior pacote — 31%

Correto e esperado. É a entrega contratual principal (E1). Se `1.4` não fosse o maior pacote de
execução, haveria um problema de foco.

### 4.3. Observação: 1.5 (Testes) tem apenas 6,3%. Isso é pouco?

⚠️ **Sim, é o ponto mais frágil da EAP.** Em projeto comercial, teste costuma consumir 20–30%.

**Mitigação adotada:**
1. Testes **não** ficam só em 1.5 — cada pacote de 1.4 inclui teste unitário manual no seu próprio
   critério de aceitação (ver Dicionário da EAP).
2. `1.5` cobre apenas o teste **de sistema** e o **teste com usuário**.
3. O risco residual está registrado como **R-13** no Registro de Riscos.

> 📚 **Lição:** identificar a fraqueza da sua própria EAP e registrá-la como risco é o que separa
> um PM de um preenchedor de planilha. Todo plano tem um ponto fraco. O amador esconde; o
> profissional aponta e mitiga.

### 4.4. Distribuição visual do esforço

```
1.4 Produto        ████████████████████████████████  40h  31,3%
1.1 Gerenciamento  ██████████████████████████        32h  25,0%
1.3 Design/Model.  █████████████████████             26h  20,3%
1.2 Análise/Req.   ██████████████                    18h  14,1%
1.5 Qualidade      ██████                             8h   6,3%
1.6 Entrega        ███                                4h   3,1%
```

---

## 5. LINHA DE BASE DO ESCOPO (*Scope Baseline*)

> 📚 A **Linha de Base do Escopo** é composta por **três documentos, sempre juntos**:
>
> ```
>   Declaração de Escopo  +  EAP  +  Dicionário da EAP  =  LINHA DE BASE DO ESCOPO
> ```
>
> Depois de aprovada, ela **só muda por Solicitação de Mudança formal**. Ela é o "antes" contra o
> qual você compara tudo. Sem linha de base, você não consegue nem afirmar que houve mudança —
> porque não há um "original" para comparar.

| Componente | Documento | Status |
|---|---|---|
| Declaração de Escopo | `04-declaracao-de-escopo.md` v1.0 | ✅ Aprovada em 08/09/2026 |
| EAP | `05-EAP-estrutura-analitica-do-projeto.md` v1.0 | ✅ Aprovada em 08/09/2026 |
| Dicionário da EAP | `06-dicionario-da-EAP.md` v1.0 | ✅ Elaborado |

---

## 6. APROVAÇÃO

| Papel | Nome | Assinatura | Data |
|---|---|---|---|
| Gerente do Projeto | Ronivaldo D. de Andrade | ☑ Elaborado | 08/09/2026 |
| Patrocinador | Ronivaldo D. de Andrade | ☑ Aprovado | 08/09/2026 |

Aprovado pelo próprio autor, que é também o patrocinador: o projeto é de aprendizado em gerenciamento, planejado e aprovado pela mesma pessoa.

---

## 7. HISTÓRICO DE REVISÕES

| Versão | Data | Alteração |
|---|---|---|
| 1.0 | 08/09/2026 | Emissão inicial — 6 entregas de nível 2, 24 de nível 3, 58 pacotes de trabalho |

---
*EAP · GWM-2026.2 · Componente da Linha de Base do Escopo*

---

## 8. ⚠️ REVISÃO v1.1 — CORREÇÃO DA VIOLAÇÃO DA REGRA DOS 100%

> **Origem:** detecção durante a elaboração do Cronograma (`07-cronograma.md` §1).
> **Natureza:** correção de erro de planejamento — **não** é mudança de escopo.
> **Registro formal:** SM-000 no log de Controle Integrado de Mudanças.

### 8.1. O erro

A EAP v1.0 somava 128 h, valor idêntico ao do TAP — o que criou a **falsa impressão de
consistência**. Porém, o Business Case v1.1 §5 previa **33 h de "Aulas ao vivo (11 × 3h)"**, e
**nenhum pacote da EAP representava esse trabalho**.

Pela **Regra 5** da EAP (*"o que não está na EAP não está no projeto"*), participar das aulas
não era trabalho do projeto — apesar de ser **condição do objetivo OBJ-1** (frequência ≥ 75%),
cujo descumprimento **reprova o projeto inteiro**.

> 📚 **Como o erro passou despercebido na v1.0:** porque os dois totais batiam (128 = 128).
> Números que batem geram confiança — e confiança impede verificação.
> **A conferência que pega este tipo de erro não é "as somas fecham?", e sim
> "toda hora que eu vou gastar tem um pacote?"** São perguntas diferentes, e só a segunda funciona.

### 8.2. Novo pacote

```
├── 1.1 GERENCIAMENTO DO PROJETO ......................................... 65h
│   ...
│   └── 1.1.5 FREQUÊNCIA E PARTICIPAÇÃO .................................. 33h
│       └── 1.1.5.1 Participação nas 11 aulas ao vivo (11 × 3h)          [33h]
```

### 8.3. Nova verificação da Regra dos 100%

| Código | Pacote | v1.0 | **v1.1** | % |
|---|---|---|---|---|
| 1.1 | Gerenciamento do Projeto | 32 h | **65 h** | 40,4% |
| 1.2 | Análise e Requisitos | 18 h | 18 h | 11,2% |
| 1.3 | Design e Modelagem | 26 h | 26 h | 16,1% |
| 1.4 | Produto (Jogo) | 40 h | 40 h | 24,8% |
| 1.5 | Qualidade e Testes | 8 h | 8 h | 5,0% |
| 1.6 | Entrega e Encerramento | 4 h | 4 h | 2,5% |
| **TOTAL** | | 128 h | **161 h** | **100,0% ✅** |

### 8.4. Nova distribuição visual

```
1.1 Gerenciamento  ████████████████████████████████████████  65h  40,4%
1.4 Produto        ████████████████████████                  40h  24,8%
1.3 Design/Model.  ████████████████                          26h  16,1%
1.2 Análise/Req.   ███████████                               18h  11,2%
1.5 Qualidade      █████                                      8h   5,0%
1.6 Entrega        ██                                         4h   2,5%
```

**Reanálise `[PM]`:** 1.1 agora representa 40,4%. Isso **não** significa excesso de burocracia —
33 das 65 horas são **presença obrigatória em aula**, imposta pela restrição RE-02, e não trabalho
gerencial. Descontando-as, o gerenciamento propriamente dito é de 32 h em 161 h = **19,9%** — valor
compatível com projeto de documentação intensiva (ON-4).

> 📚 **Lição:** ao analisar um indicador, sempre pergunte **o que está dentro dele**. "40% em
> gerenciamento" soa alarmante e é, na verdade, "20% de gestão + 20% de aula obrigatória".
> Indicador agregado sem decomposição engana — inclusive quem o construiu.

### 8.5. Histórico de revisões

| Versão | Data | Alteração |
|---|---|---|
| 1.0 | 08/09/2026 | Emissão inicial (128 h · 58 pacotes) |
| **1.1** | 08/09/2026 | **Correção da Regra dos 100%:** criado o pacote 1.1.5 (33 h). Total 161 h · 59 pacotes |
