# PLANO DE GERENCIAMENTO DOS CUSTOS

| Campo | Valor |
|---|---|
| **Projeto** | GWM-2026.2 |
| **Versão** | 1.0 |
| **Data** | 08/09/2026 |
| **Autor** | 🎩 `[PM]` |
| **Área PMBOK** | 4 — Custos (7.1 a 7.4) |

---

## 📚 AULA — "Mas o projeto custa R$ 0. Por que existe um plano de custos?"

Esta é a pergunta certa, e a resposta ensina algo que vale para a sua carreira inteira:

> **Custo não é dinheiro. Custo é RECURSO CONSUMIDO.**

Se o recurso escasso é dinheiro, você gerencia reais. Se o recurso escasso é **tempo de pessoa**,
você gerencia horas — com **exatamente as mesmas técnicas**: orçamento, linha de base, curva S,
valor agregado, variação, índices de desempenho.

| Projeto comercial | Este projeto |
|---|---|
| Unidade: R$ | Unidade: **hora-pessoa** |
| Estourou o orçamento → pede mais verba | Estourou as horas → **não existe "mais horas"**: o prazo é fixo |
| Recurso é elástico (dá para contratar) | Recurso é **rígido** (uma pessoa, 24h/dia, prazo travado) |

> 🔥 **Este projeto é MAIS difícil de gerenciar que um projeto com dinheiro**, porque a variável
> de ajuste "aumentar o orçamento" simplesmente não existe. Quando o recurso é rígido, a única
> alavanca é **escopo**. Por isso o MoSCoW e o congelamento em M4 não são preciosismo: são a
> **única** ferramenta de controle disponível.

---

## 1. UNIDADE DE MEDIDA E POLÍTICA

| Item | Definição |
|---|---|
| Unidade de custo | **hora-pessoa (h)** |
| Custo financeiro direto | **R$ 0,00** |
| Precisão da estimativa | ± 0,25 h |
| Técnica de estimativa | **Estimativa análoga + julgamento especializado**, decomposta pela EAP (*bottom-up*) |
| Limite de controle | Variação de **± 10%** por pacote de nível 2 |
| Escalonamento | Variação > 10% → registro em relatório de status; > 20% → aciona gatilho de corte de escopo |

> 📚 **Bottom-up × Top-down:** *top-down* é estimar o todo e dividir ("o projeto leva 100h, então
> cada fase leva 20h") — rápido e impreciso. *Bottom-up* é estimar cada pacote e somar — mais
> lento e muito mais preciso. **Só é possível fazer bottom-up depois da EAP.** Mais uma razão
> pela qual a EAP vem antes.

---

## 2. ORÇAMENTO POR PACOTE (linha de base de custos)

| Código | Pacote | Esforço (h) | % |
|---|---|---|---|
| 1.1 | Gerenciamento do Projeto | 65 | 40,4% |
| 1.1.1 | ↳ Iniciação | 8 | |
| 1.1.2 | ↳ Planejamento | 14 | |
| 1.1.3 | ↳ Monitoramento e Controle | 6 | |
| 1.1.4 | ↳ Encerramento | 4 | |
| 1.1.5 | ↳ Frequência e Participação | 33 | |
| 1.2 | Análise e Requisitos | 18 | 11,2% |
| 1.3 | Design e Modelagem | 26 | 16,1% |
| 1.4 | Produto (Jogo) | 40 | 24,8% |
| 1.5 | Qualidade e Testes | 8 | 5,0% |
| 1.6 | Entrega e Encerramento | 4 | 2,5% |
| **LINHA DE BASE DE CUSTOS** | | **161** | **100%** |
| + Reserva de contingência (15% sobre 128h) | | 19 | |
| **ORÇAMENTO DO PROJETO** | | **180** | |
| + Reserva gerencial (5% sobre 128h) | | 6 | |
| **VALOR TOTAL AUTORIZADO** | | **186** | |

> 📚 **Hierarquia de orçamento (cai em prova PMP):**
> ```
> Estimativas dos pacotes  →  LINHA DE BASE DE CUSTOS  →  ORÇAMENTO  →  TOTAL AUTORIZADO
>       (161h)              (+ contingência = 180h)     (+ gerencial = 186h)
> ```
> Você mede desempenho contra a **linha de base**, não contra o total autorizado.
> Se medisse contra o total, consumiria a reserva sem perceber — e reserva consumida sem
> registro é atraso que aparece de surpresa no fim.

---

## 3. CURVA S — VALOR PLANEJADO ACUMULADO

> 📚 **Curva S** é o gráfico do custo acumulado ao longo do tempo. Chama-se "S" porque projetos
> começam devagar (planejando), aceleram no meio (executando) e desaceleram no fim (fechando).
> Serve para responder, em qualquer dia: *"quanto eu deveria ter gasto até hoje?"*

```
 h   ┌───────────────────────────────────────────────────────────────── 161
160 ─┤                                                          ╭──●━━━━
     │                                                     ╭────╯
140 ─┤                                                ╭────╯
     │                                           ╭────╯
120 ─┤                                      ╭────╯
     │                                 ╭────╯
100 ─┤                            ╭────╯
     │                       ╭────╯
 80 ─┤                  ╭────╯
     │             ╭────╯
 60 ─┤        ╭────╯
     │   ╭────╯
 40 ─┤ ╭─╯
     │╭╯
 20 ─●
     │
  0 ─┴──┬────┬────┬────┬────┬────┬────┬────┬────┬────┬────┬────┬────┬──
       S0   S1   S2   S3   S4   S5   S6   S7   S8   S9  S10  S11  S12
                                   ▲                     ▲         ▲
                                  M4                    M5/M6     M8
```

| Bloco | F0 | S0 | S1 | S2 | S3 | S4 | S5 | S6 | S7 | S8 | S9 | S10 | S11 | S12 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Planejado (h) | 8 | 12 | 10,75 | 11,25 | 13,25 | 12,25 | 13,25 | 13,25 | 13,25 | 12,25 | 12,75 | 12,25 | 8,25 | 8,25 |
| **Acumulado (VP)** | 8 | 20 | 30,75 | 42 | 55,25 | 67,5 | 80,75 | 94 | 107,25 | 119,5 | 132,25 | 144,5 | 152,75 | **161** |

---

## 4. GERENCIAMENTO DO VALOR AGREGADO (EVA/EVM)

> 📚 **A técnica mais poderosa de controle de projeto — e a mais mal compreendida.**
> Ela responde a duas perguntas que "% concluído" **não responde**:
> *estou atrasado?* e *estou gastando demais?*

### 4.1. As três variáveis

| Sigla | Nome | Pergunta | Neste projeto |
|---|---|---|---|
| **VP** (PV) | Valor Planejado | Quanto **deveria** estar pronto hoje? | Horas planejadas até hoje |
| **VA** (EV) | Valor Agregado | Quanto **está** pronto hoje? | Horas dos pacotes **concluídos** |
| **CR** (AC) | Custo Real | Quanto **custou** o que está pronto? | Horas realmente gastas |

> ⚠️ **A pegadinha do VA:** valor agregado conta apenas **trabalho CONCLUÍDO**, não trabalho
> *iniciado*. Um pacote de 3h que está "quase pronto" agrega **0 h** de valor. Por isso o
> Dicionário da EAP tem critério de aceitação em todo pacote: sem critério, "pronto" vira opinião
> — e opinião infla o VA, escondendo o atraso até que seja tarde.

### 4.2. Os índices

| Índice | Fórmula | Interpretação |
|---|---|---|
| **SPI** — Desempenho de Prazo | `VA ÷ VP` | `1,0` no prazo · `<1,0` atrasado · `>1,0` adiantado |
| **CPI** — Desempenho de Custo | `VA ÷ CR` | `1,0` no orçamento · `<1,0` gastando demais |
| **VPR** — Variação de Prazo | `VA − VP` | Negativo = atrasado (em horas) |
| **VC** — Variação de Custo | `VA − CR` | Negativo = estourou (em horas) |
| **ENT** — Estimativa no Término | `161 ÷ CPI` | Quanto o projeto vai custar no total, no ritmo atual |

### 4.3. Exemplo trabalhado (cenário hipotético em 24/10 — M4)

```
Dados:   VP = 94 h (deveria estar pronto ao fim de S6 / marco M4)
         VA = 80 h (realmente concluído, com aceite)
         CR = 89 h (horas efetivamente gastas)

SPI = 80 ÷ 94 = 0,85   🔴  Está entregando 85% do ritmo planejado
CPI = 80 ÷ 89 = 0,90   🟠  Cada hora gasta produz 0,90 h de valor (retrabalho)
VPR = 80 − 94 = −14 h  🔴  Quatorze horas de trabalho atrasadas
VC  = 80 − 89 = −9 h   🟠  Nove horas consumidas além do previsto
ENT = 161 ÷ 0,90 = 179 h  →  vai consumir 179h contra 161h de linha de base
                          →  excede em 18h  →  consome 95% da contingência (19h)

DECISÃO AUTOMÁTICA (gatilho §9 do cronograma): SPI 0,85 < 0,90
  ✂️ CORTA todo o escopo SHOULD (CA-19 níveis de dificuldade, CA-20 enciclopédia) = −8h
  ✅ Novo esforço restante: 161 − 8 = 153 h  →  volta para dentro da capacidade
```

> 🔥 **Repare no que acabou de acontecer:** três números transformaram "acho que estamos meio
> atrasados" em **uma decisão específica, tomada sem discussão e sem drama**. Isso é gerenciar.
> Sem EVA, essa mesma situação viraria "vamos correr mais na semana que vem" — que é a frase
> que precede todo projeto que estoura.

---

## 5. FORMULÁRIO DE ACOMPANHAMENTO SEMANAL

| Bloco | VP (h) | VA (h) | CR (h) | SPI | CPI | Ação |
|---|---|---|---|---|---|---|
| F0 (M0) | 8 | | | | | |
| S0 (M1) | 20 | | | | | |
| S1 (M2) | 30,75 | | | | | Resolver PEN-01, PEN-02, PEN-06 |
| S2 | 42 | | | | | |
| S3 | 55,25 | | | | | |
| S4 | 67,5 | | | | | |
| S5 | 80,75 | | | | | |
| **S6 (M4)** | **94** | | | | | **🔒 Gatilho: SPI ≥ 0,90?** |
| S7 | 107,25 | | | | | |
| **S8 (M3)** | **119,5** | | | | | **Gatilho: o slice roda?** |
| S9 | 132,25 | | | | | |
| **S10 (M5, M6)** | **144,5** | | | | | **Gatilho: MUST 100%?** |
| **S11 (M7)** | **152,75** | | | | | **Gatilho: relatório pronto?** |
| S12 (M8) | **161** | | | | | |

---

## 6. POLÍTICA DE USO DAS RESERVAS

| Reserva | Quem autoriza | Condição | Registro |
|---|---|---|---|
| Contingência — 19 h | PM (autoridade do TAP §10) | Vinculada a um risco **registrado** | Log no relatório de status da semana |
| Gerencial — 6 h | Patrocinador | Risco **não previsto** | Justificativa escrita obrigatória |

> ⚠️ **Regra anti-autoengano:** usar contingência **sem apontar o risco que a justificou** é
> proibido. Sem essa regra, a reserva vira "folga geral", é consumida em silêncio nas primeiras
> semanas, e some justamente quando o problema real aparece. Reserva sem rastreabilidade
> é reserva que não existe.

---

## 7. APROVAÇÃO

| Papel | Assinatura | Data |
|---|---|---|
| Gerente do Projeto | ☐ Elaborado | ___/___/2026 |
| Patrocinador | ☐ Aprovado (**Linha de Base de Custos**) | ___/___/2026 |
