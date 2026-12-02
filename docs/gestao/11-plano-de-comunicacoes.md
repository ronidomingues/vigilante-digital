# PLANO DE GERENCIAMENTO DAS COMUNICAÇÕES

| Campo | Valor |
|---|---|
| **Projeto** | GWM-2026.2 |
| **Versão** | 1.0 |
| **Data** | 08/09/2026 |
| **Autor** | 🎩 `[PM]` |
| **Área PMBOK** | 7 — Comunicações (10.1 a 10.3) |

---

## 📚 AULA — 90% do tempo de um PM é comunicação. Literalmente.

O PMI estima que o gerente de projeto gasta **~90% do seu tempo se comunicando**. Não é exagero:
reunião, e-mail, status, alinhamento, negociação, escalonamento — tudo é comunicação.

### A fórmula dos canais de comunicação

> **N × (N − 1) ÷ 2**, onde N = número de pessoas.

| Pessoas | Canais |
|---|---|
| 2 | 1 |
| 5 | 10 |
| 10 | 45 |
| **49** | **1.176** |

> 🔥 Por isso, na Entrevista E01, a opção "turma inteira (49 integrantes)" foi apresentada com o
> alerta de **1.176 canais**. Não é um número decorativo: é a explicação matemática de por que
> projetos grandes precisam de estrutura hierárquica. Você não escala comunicação linearmente —
> ela cresce ao quadrado.
>
> **Neste projeto (individual):** os canais relevantes são poucos, e o risco muda de natureza —
> não é "informação demais circulando", é **"informação nenhuma circulando"**. Ver §4.

### As 3 dimensões de qualquer comunicação de projeto

| Dimensão | Pergunta |
|---|---|
| **Push** (empurrada) | Eu envio: e-mail, relatório, mensagem |
| **Pull** (puxada) | Eles buscam: repositório, wiki, quadro |
| **Interativa** | Mão dupla em tempo real: reunião, chamada |

> ⚠️ **Erro comum:** usar *pull* para informação crítica. "Está no repositório" **não é comunicar**.
> Se a informação é crítica e tem prazo, ela precisa ser **empurrada**.

---

## 1. MATRIZ DE COMUNICAÇÃO

| # | O quê | Para quem | Canal | Tipo | Frequência | Responsável | Formato |
|---|---|---|---|---|---|---|---|
| C1 | Dúvidas técnicas e de escopo | Orientadores (ST-02/03/04) | Google Meet (aula) | Interativa | Semanal, sáb. 8–11h | `[PM]` | Verbal + anotação |
| C2 | Dúvidas fora do horário de aula | Orientadores | WhatsApp do grupo | Push | Conforme necessidade | `[PM]` | Texto |
| C3 | Relatório de status | Registro próprio + orientador se solicitado | Markdown no repositório | Pull | Semanal (sábado) | `[PM]` | `status-Snn.md` |
| C4 | Validação de tema e escopo | Orientador aprovador | Meet | Interativa | Marco M2 (19/09) | `[PM]` | Ata |
| C5 | Demonstração de progresso | Orientadores | Meet | Interativa | M3 (07/11) e M5 (21/11) | `[PO]` | Demo ao vivo |
| C6 | Solicitações de mudança | Patrocinador | Documento formal | Push | Conforme ocorrer | `[PM]` | Formulário SM |
| C7 | Apresentação final | Orientadores | Meet | Interativa | M8 (05/12) | `[PO]` | Demo + slides |
| C8 | Relatório Final | Setor de Extensão (ST-05) | Plataforma UNISUAM | Push | M9 (≤12/12) | `[PM]` | Modelo institucional |
| C9 | Convite e condução do teste | Usuário 50+ (ST-08) | Presencial/telefone | Interativa | M6 (25/11) | `[QA]` | Roteiro de teste |
| C10 | Troca de experiências | Colegas (ST-07) | Grupo de WhatsApp | Interativa | Quinzenal | `[PO]` | Texto |
| C11 | Toda a documentação | Cliente/portfólio | Repositório Git | Pull | Contínuo | `[PM]` | Markdown |
| C12 | Registro de decisões | Todos | Atas em `docs/` | Pull | A cada decisão | `[PM]` | Ata numerada |

---

## 2. MODELO DE RELATÓRIO DE STATUS SEMANAL

```markdown
# Relatório de Status — Semana Sxx (dd/mm a dd/mm)

## 1. Semáforo geral
| Escopo | Prazo | Qualidade | Riscos |
|---|---|---|---|
| 🟢/🟡/🔴 | 🟢/🟡/🔴 | 🟢/🟡/🔴 | 🟢/🟡/🔴 |

## 2. Desempenho (EVA)
VP: __ h · VA: __ h · CR: __ h · SPI: __ · CPI: __

## 3. Concluído nesta semana (com pacote da EAP)
- [x] 1.x.x.x — <pacote> (DoD atendido? ✅/❌)

## 4. Planejado para a próxima semana
- [ ] 1.x.x.x — <pacote>

## 5. Impedimentos e desvios
| Item | Impacto | Ação | Prazo |

## 6. Riscos ativos que mudaram de status
| ID | Antes | Agora | Motivo |

## 7. Decisões tomadas
| ID | Decisão | Justificativa |

## 8. Evidências coletadas
- <print/vídeo> (mitigação de R-08)
```

---

## 3. GLOSSÁRIO DE ESCALONAMENTO

| Nível | Situação | Ação | Prazo de resposta |
|---|---|---|---|
| 🟢 Normal | Dúvida comum | Aula seguinte | 7 dias |
| 🟡 Atenção | Bloqueio de ≤ 1 pacote | WhatsApp ao orientador | 48 h |
| 🟠 Alto | Bloqueio do caminho crítico | WhatsApp + solicitar chamada | 24 h |
| 🔴 Crítico | Risco de não entregar / SPI < 0,80 | Contato direto + registro escrito | Imediato |

---

## 4. 🔥 O RISCO DE COMUNICAÇÃO EXCLUSIVO DE PROJETOS INDIVIDUAIS

> 📚 **O paradoxo:** um projeto de uma pessoa parece não ter problema de comunicação
> ("é tudo eu, eu sei de tudo"). Na prática, ele tem o **pior** problema de comunicação possível:
> **ninguém de fora sabe de nada.**

| Consequência | Como se manifesta |
|---|---|
| Ninguém corrige seu rumo | Você constrói 6 semanas na direção errada e descobre no dia da apresentação |
| Ninguém contesta sua interpretação | Você entendeu o requisito de um jeito; o avaliador, de outro |
| Você vira a única fonte de verdade | Se você adoecer, o projeto morre com o seu contexto |
| **Surpresa na entrega** | O avaliador vê o produto pela primeira vez no dia do aceite |

**Contramedidas obrigatórias deste plano:**

1. **C5 — Demonstração de progresso nos marcos M3 e M5**, mesmo sem ninguém pedir.
   *Princípio "no surprises": a apresentação final deve ser confirmação, nunca revelação.*
2. **C4 — Validação de escopo com o orientador em M2 (19/09)**, antes de escrever a primeira
   linha de código. Errar a direção na semana 1 custa 1 semana; descobrir na semana 10 custa o projeto.
3. **C11 — Documentação pública no Git**, permitindo que qualquer pessoa reconstrua o contexto.
4. **C9 — Teste com usuário real**, o único canal que traz informação **genuinamente externa**.

> 🎯 **Lição de carreira:** quando você trabalhar sozinho (freelancer, projeto pessoal, TCC),
> **fabrique deliberadamente pontos de contato externos**. Sem eles, você não está sendo eficiente
> — está apenas adiando a descoberta do erro para o momento mais caro possível.

---

## 5. APROVAÇÃO

| Papel | Assinatura | Data |
|---|---|---|
| Gerente do Projeto | ☐ Elaborado e aprovado | ___/___/2026 |
