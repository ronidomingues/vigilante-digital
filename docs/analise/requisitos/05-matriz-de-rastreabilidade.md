# MATRIZ DE RASTREABILIDADE DE REQUISITOS
## *Requirements Traceability Matrix (RTM)*

| Campo | Valor |
|---|---|
| **Produto** | Vigilante Digital |
| **Versão** | 1.0 |
| **Data** | 08/09/2026 |
| **Autor** | 🎩 `[AS]` |
| **Pacote EAP** | 1.2.2.4 |

---

## 📚 AULA — A matriz que responde às 4 perguntas mais temidas de um projeto

| Pergunta | Quem faz | Sem a matriz | Com a matriz |
|---|---|---|---|
| *"De onde saiu esse requisito?"* | Cliente, auditor | "Acho que alguém pediu…" | `RF-25 ← DEC-13 ← Ata E02/F3` |
| *"Onde isso foi testado?"* | Avaliador, QA | "Testamos… acho" | `RF-25 → CT-14 → aprovado em 21/11` |
| *"Se eu mudar isso, o que quebra?"* | Você, ao aceitar mudança | Descobre quebrando | Lista exata de impactos |
| *"Está tudo implementado?"* | Você, no fim | Torcida | Contagem objetiva |

### As duas direções da rastreabilidade

```
   RASTREABILIDADE PARA TRÁS (backward)         RASTREABILIDADE PARA FRENTE (forward)
   "de onde veio?"                              "para onde foi?"

   Proposta UNISUAM                                       Requisito
        ↓                                                     ↓
   Entrevista / Persona                                 Caso de Uso
        ↓                                                     ↓
   Decisão (DEC-nn)                                      História
        ↓                                                     ↓
   ► REQUISITO ◄                                     Pacote da EAP
                                                          ↓
                                                     Caso de Teste
```

### 🔥 Os dois defeitos que a matriz revela

| Defeito | Definição | Por que é grave |
|---|---|---|
| **Requisito órfão** | Não rastreia para trás — ninguém pediu | É **escopo inventado**. Você está gastando horas em algo que ninguém quer |
| **Necessidade descoberta** | Uma origem que não gerou requisito nenhum | Você vai **entregar sem atender** algo que foi pedido |

> 🎯 **Meta obrigatória: ZERO órfãos e ZERO necessidades descobertas.**
> Esta é a métrica MQ-09 do Plano de Qualidade. E é a única forma de responder com honestidade
> a pergunta *"entreguei tudo?"* — porque "acho que sim" não é resposta profissional.

---

## 1. RASTREABILIDADE PARA TRÁS — origem de cada requisito

### 1.1. Requisitos originados da PROPOSTA INSTITUCIONAL (contratuais)

| Origem (Objetivo Específico) | Requisitos gerados | Natureza |
|---|---|---|
| Obj. 3 — Formulários e JavaScript | RF-01, RF-05 | Contratual |
| Obj. 4 — Canvas e animação | RF-15, RF-52 | Contratual |
| Obj. 5 — Orientação a objetos | RF-11, RF-12, RF-13, RNF-32, RNF-33 | Contratual |
| Obj. 6 — Loop e sprites | RF-15, RF-52 | Contratual |
| **Obj. 7 — Eventos do teclado** | **RF-11, RF-12** | Contratual |
| Obj. 8 — Spritesheets e áudio | RF-49, RF-50, RF-52 | Contratual |
| **Obj. 9 — Colisões e ações** | **RF-20, RF-21, RF-22, RF-25** | Contratual |
| Obj. 10 — Protótipo funcional | RF-32, RF-35, RF-53 | Contratual |
| Objetivo Geral — "inclusão", "letramento digital" | RNF-01 a RNF-13 | Contratual |
| §1.1 — Relatório com evidências | (entrega E2, fora do produto) | Contratual |
| §2.4 — Frequência ≥75% | (pacote 1.1.5, fora do produto) | Contratual |

### 1.2. Requisitos originados de DECISÕES DE ENTREVISTA

| Decisão | Entrevista | Requisitos gerados |
|---|---|---|
| DEC-02 — tema golpes/50+ | E01/B1,B2 | RF-18, RF-19, RF-29 |
| DEC-03 — coletor top-down | E01/C1 | RF-14, RF-17, RF-20, RF-21 |
| DEC-04 — persistência local | E01/C2 | RF-38, RF-41, RNF-27 |
| DEC-05 — desktop + mobile | E01/B3 | RF-13, RF-27, RNF-21, RNF-24 |
| DEC-06 — JS puro | E01/D1 | RNF-23 |
| DEC-08 — WCAG AA | derivado E01 | RNF-01 a RNF-07, RNF-11, RNF-12 |
| DEC-12 — 3 fases | E02/F2 | RF-31, RF-32, RF-33 |
| DEC-13 — erro sem punição | E02/F3 | RF-22, RF-25, RF-26, RF-28, RF-34 |
| DEC-14 — pixel art | E02/F4 | RF-52, RNF-17 |
| DEC-15 — Fase 1 = MUST | derivado E02 | RF-32 (MUST) vs RF-31 (SHOULD) |
| DEC-16 — múltiplos perfis | E03/T1 | RF-02, RF-03, RF-04 |
| DEC-17 — histórico | E03/T2 | RF-38 |
| DEC-18 — desempenho por sinal | E03/T3 | RF-42, RF-43 |
| DEC-19 — retenção 50 partidas | derivado E03 | RF-39 |
| DEC-20 — apagar dados | E03/T4 | RF-45, RF-46, RNF-29 |

### 1.3. Requisitos originados de PERSONAS

| Persona | Característica | Requisitos gerados |
|---|---|---|
| Marlene | Presbiopia | RNF-03, RNF-04, RNF-07 |
| Marlene | Usa celular (95%) | RF-13, RNF-21 |
| Marlene | Baixa precisão de toque | RNF-05 |
| Marlene | Medo de errar | RF-25, RF-28, RNF-10 |
| Marlene | Não conhece jargão | RNF-08 |
| Marlene | Aprende praticando | RF-07 |
| Marlene | Vergonha de perguntar | RF-06, RF-08 |
| Antônio | Pouco tempo | RF-33 |
| Antônio | Competitivo | RF-40 |
| Antônio | Odeia tutorial longo | **RF-09** |
| Antônio | Excesso de autoconfiança | RF-43 |
| Antônio | Não quer ser infantilizado | **RNF-13** |
| Juliana | Precisa compartilhar | RNF-22 |
| Juliana | Não estará presente | RF-06, RF-08 |

### 1.4. Requisitos originados de RISCOS

> 📚 **Categoria que quase ninguém documenta — e que gera requisitos essenciais.**

| Risco | Requisitos gerados |
|---|---|
| **R-05** — orientador rejeita o tema | **RNF-31** (conteúdo separado do código → troca de tema custa 3h) |
| **R-09** — falha na demo ao vivo | **RNF-22, RNF-23** (roda offline por duplo clique) |
| R-16 — autoplay bloqueado | RF-51 |
| R-17 — `localStorage` indisponível | RF-44, RNF-36 |
| R-18 — desempenho no celular | RNF-15 |

### 1.5. Requisitos originados de RESTRIÇÕES E CONFORMIDADE

| Origem | Requisitos gerados |
|---|---|
| **RE-12** — sem marcas reais | **RF-30** |
| **EX-11** — sem dados pessoais (LGPD) | **RF-47, RNF-25** |
| **EX-12** — sem rastreamento | **RF-48, RNF-26, RNF-28** |
| Coerência ética do produto | RNF-30 (prevenção de XSS) |

---

## 2. VERIFICAÇÃO DE ÓRFÃOS

| Requisito | Tem origem rastreável? |
|---|---|
| RF-01 a RF-53 | ✅ **53/53** |
| RNF-01 a RNF-39 | ✅ **39/39** |
| **Requisitos órfãos** | **0** ✅ |

### 2.1. Verificação de necessidades descobertas

| Origem declarada | Gerou ao menos 1 requisito? |
|---|---|
| Objetivos Específicos 2 a 10 | ✅ 9/9 |
| Objetivo Geral (inclusão, letramento) | ✅ |
| Decisões DEC-01 a DEC-21 | ✅ 21/21 |
| Personas (16 características) | ✅ 16/16 |
| Riscos que geram requisito (5) | ✅ 5/5 |
| Restrições RE-01 a RE-12 | ✅ (RE-01/02/07/09 são de projeto, não de produto) |
| **Necessidades descobertas** | **0** ✅ |

---

## 3. RASTREABILIDADE PARA FRENTE — requisito → EAP → teste

| Requisito | Pacote EAP | Caso de Teste | Critério de Aceitação |
|---|---|---|---|
| RF-01, RF-02, RF-03, RF-05 | 1.4.6.2 | CT-01, CT-02 | CA-21 |
| RF-04 | 1.4.6.2 | CT-03 | CA-21 |
| RF-06 a RF-10 | 1.4.3.3 | CT-04 a CT-06 | CA-09, CA-18 |
| RF-11, RF-12 | 1.4.1.3 | CT-07 | CA-02 |
| RF-13 | 1.4.1.3 / 1.4.5.1 | CT-08 | CA-03 |
| RF-14, RF-15, RF-16 | 1.4.2.1 | CT-09, CT-10 | CA-02 |
| RF-17, RF-18, RF-19 | 1.4.2.3 | CT-11 | CA-07 |
| RF-20, RF-21, RF-22, RF-23 | 1.4.2.4 | CT-12, CT-13 | CA-04, CA-05 |
| RF-24 | 1.4.2.3 | CT-14 | — |
| RF-25 a RF-28 | 1.4.3.2 | CT-15 a CT-17 | CA-06 |
| RF-29, RF-30 | 1.4.3.1 | CT-18 | CA-07 |
| RF-31 a RF-37 | 1.4.6.2 | CT-19 a CT-22 | CA-08 |
| RF-38 a RF-42, RF-44 | 1.4.4.1 / 1.4.4.2 | CT-23 a CT-26 | CA-10, CA-22 |
| RF-43 | 1.4.4.2 | CT-27 | CA-23 |
| RF-45 a RF-48 | 1.4.4.1 | CT-28, CT-29 | CA-24 |
| RF-49 a RF-51 | 1.4.6.1 | CT-30 | CA-11 |
| RF-52 | 1.4.2.2 | CT-31 | CA-12 |
| RF-53 | 1.4.6.2 | CT-32 | CA-08 |
| RNF-01 a RNF-13 | 1.4.5.2 / 1.3.4.2 | CT-33 a CT-38 | CA-13 a CA-16, CA-18 |
| RNF-14 a RNF-19 | 1.4.1.2 / 1.4.6.2 | CT-39, CT-40 | CA-17 |
| RNF-20 a RNF-24 | 1.4.5.1 | CT-41, CT-42 | CA-01, CA-03 |
| RNF-25 a RNF-30 | 1.4.4.1 | CT-43, CT-44 | CA-24 |
| RNF-31 a RNF-35 | transversal | revisão de código | — |
| RNF-36 a RNF-39 | 1.4.4.1 | CT-45, CT-46 | — |

---

## 4. MATRIZ DE IMPACTO DE MUDANÇA

> 📚 **Como usar:** quando alguém propuser alterar um item da coluna esquerda, esta tabela mostra
> **imediatamente** tudo que precisa ser reavaliado. É esta tabela que preenche a seção
> "Análise de Impacto" do formulário de Solicitação de Mudança.

| Se mudar isto… | …reavaliar |
|---|---|
| **Público-alvo (DEC-02)** | RNF-01..13 (13 RNF), 3 personas, todo o conteúdo, RF-33, RF-34 |
| **Gênero do jogo (DEC-03)** | RF-14, 17, 20, 21, 22 · Diagrama de Classes · toda a EAP 1.4.2 |
| **Plataforma mobile (DEC-05)** | RF-13, RF-27 · RNF-05, 21, 24 · pacote 1.4.5.1 (−3h se removido) |
| **Erro sem punição (DEC-13)** | RF-22, 25, 26, 28 · RNF-10 · toda a camada educativa |
| **Múltiplos perfis (DEC-16)** | RF-02, 03, 04 · **todo o modelo de dados** · RF-40 |
| **Desempenho por sinal (DEC-18)** | RF-42, 43 · **tabela associativa** do modelo de dados |
| **Persistência local (DEC-04)** | RF-38..44 · RNF-27, 36 · modelo físico inteiro |
| **Fases 2 e 3 (RF-31)** | ✂️ Corte economiza ~6h · **é a válvula de escape do escopo** |

---

## 5. ESTATÍSTICAS

| Indicador | Valor | Meta | Status |
|---|---|---|---|
| Total de requisitos | 92 (53 RF + 39 RNF) | — | — |
| Requisitos com origem rastreável | 92 (100%) | 100% | ✅ |
| Requisitos órfãos | 0 | 0 | ✅ |
| Necessidades descobertas | 0 | 0 | ✅ |
| Requisitos com caso de teste | 92 (100%) | 100% | ✅ |
| Requisitos MUST | 80 (87,0%) — 46 RF + 34 RNF | — | ⚠️ alto (justificado em RF §3) |
| Requisitos originados de riscos | 5 | — | ✅ boa prática |

---
*Matriz de Rastreabilidade · v1.0 · Pacote EAP 1.2.2.4*
