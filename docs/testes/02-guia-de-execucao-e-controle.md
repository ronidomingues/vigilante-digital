# GUIA DE EXECUÇÃO E CONTROLE
## Como rodar o projeto semana a semana

| Campo | Valor |
|---|---|
| **Projeto** | GWM-2026.2 |
| **Versão** | 1.0 |
| **Data** | 08/09/2026 |
| **Autor** | 🎩 `[PM]` |
| **Pacotes EAP** | 1.1.3.1, 1.1.3.2, 1.1.3.3 |

---

## 📚 AULA — Planejar é fácil. Executar com controle é o que separa profissional de amador.

Neste ponto do projeto, **todo o planejamento está pronto**: 161h decompostas, 92 requisitos,
47 casos de teste, 20 riscos mapeados.

E agora vem a parte em que a maioria dos projetos falha — **não por falta de plano, mas porque
ninguém volta a olhar para ele**.

```
   O ciclo de execução profissional (repete toda semana):

   ┌────────────┐
   │ 1. EXECUTAR│  fazer o trabalho planejado para a semana
   └─────┬──────┘
         ▼
   ┌────────────┐
   │ 2. MEDIR   │  quantas horas de trabalho CONCLUÍDO? (VA)
   └─────┬──────┘
         ▼
   ┌────────────┐
   │ 3. COMPARAR│  VA vs VP → calcular SPI
   └─────┬──────┘
         ▼
   ┌────────────┐
   │ 4. DECIDIR │  no rumo? seguir. Fora do rumo? agir AGORA
   └─────┬──────┘
         ▼
   ┌────────────┐
   │ 5. REGISTRAR│ relatório de status + evidências
   └────────────┘
```

> 🔥 **O passo 4 é onde os projetos morrem.**
> Todo mundo mede. Quase ninguém **age** com base na medição. O SPI cai para 0,85 e a reação é
> *"semana que vem eu corro mais"* — que é a frase que precede todo estouro de prazo.
>
> **Por isso este projeto tem gatilhos automáticos:** a decisão já foi tomada em setembro,
> com a cabeça fria. Em outubro, sob pressão, você apenas **executa** a decisão. Não a toma.

---

## 1. RITUAL SEMANAL (todo sábado, ~25 minutos)

| Horário | Atividade | Duração |
|---|---|---|
| 08:00–11:00 | ⬛ Aula ao vivo (pacote 1.1.5) | 3h |
| 11:00–11:10 | **Fechamento da semana:** marcar pacotes concluídos (com DoD verificado) | 10 min |
| 11:10–11:20 | **Medição:** calcular VA, SPI, CPI | 10 min |
| 11:20–11:25 | **Registro:** preencher o relatório de status | 5 min |

> 🎯 **25 minutos por semana. 12 semanas. Total: 5 horas.**
> É o pacote `1.1.3.1` do orçamento (3h) + `1.1.3.3` (2h). **Está no plano, não é trabalho extra.**
>
> 📚 **A lição:** controle de projeto que não está no cronograma **não acontece**. Se você não
> reservou o tempo, ele será sempre a primeira coisa a ser cortada — e aí o projeto fica sem
> instrumentos justamente quando mais precisa deles.

---

## 2. COMO CALCULAR O SPI (passo a passo, sem erro)

### Passo 1 — Valor Planejado (VP)
Consulte a tabela do Plano de Custos §5. **Exemplo — semana S6 (24/10): VP = 82 h.**

### Passo 2 — Valor Agregado (VA)
Some as horas dos pacotes **100% CONCLUÍDOS** (com DoD verificado).

> ⚠️ **A regra que impede o autoengano: pacote "quase pronto" agrega ZERO.**
>
> A tentação é contar "o pacote de 3h está 80% pronto, então agreguei 2,4h". **Não faça.**
> Software "80% pronto" costuma estar a 50% do esforço restante — os últimos 20% são
> integração, casos de borda e correção, que consomem desproporcionalmente mais tempo.
>
> 📚 Isso se chama **regra 0/100**: um pacote vale 0% ou 100%. É conservadora de propósito.
> Ela faz o SPI **cair antes** de você estar realmente em apuros — o que é exatamente o que
> você quer de um instrumento de alerta.

### Passo 3 — Custo Real (CR)
Some as horas **efetivamente trabalhadas**, concluídas ou não.

### Passo 4 — Calcular

```
   SPI = VA ÷ VP          CPI = VA ÷ CR
   VPR = VA − VP          VC  = VA − CR
   ENT = 161 ÷ CPI        (estimativa de esforço total no ritmo atual)
```

### Passo 5 — Interpretar

| SPI | Situação | Ação |
|---|---|---|
| **≥ 1,00** | 🟢 No prazo ou adiantado | Seguir. Considerar liberar escopo `SHOULD` |
| **0,90 – 0,99** | 🟡 Leve atraso | Monitorar. Recuperar na semana seguinte |
| **0,80 – 0,89** | 🟠 Atraso relevante | ⚠️ **Se for em M4 → gatilho: cortar `SHOULD`** |
| **< 0,80** | 🔴 Atraso crítico | 🚨 Acionar contingência + escalar ao orientador |

---

## 3. GATILHOS AUTOMÁTICOS (decisões pré-comprometidas)

> 📚 Estas decisões foram tomadas em **08/09/2026**, com informação completa e sem pressão.
> Quando o gatilho disparar, **não há o que decidir — há o que executar.**

| Marco | Data | Verificação | Se falhar → ação AUTOMÁTICA |
|---|---|---|---|
| **M4** | 24/10 | SPI ≥ 0,90? | ✂️ Cortar **US-03, US-20 e RF-31** (todo o `SHOULD` = 12 pontos ≈ 4h) |
| **M3** | 07/11 | O vertical slice roda? | 🚨 Acionar contingência (19h) + reduzir o banco de conteúdo de 21 para 12 mensagens |
| **M5** | 21/11 | 100% dos `MUST` prontos? | 🚨 Escalar ao orientador; renegociar `MUST` não essenciais |
| **M7** | 28/11 | Relatório redigido? | 🚨 **Prioridade absoluta ao relatório** — o código já está congelado |

> 🎯 **Repare no gatilho de M7.** Ele parece contraintuitivo: por que priorizar o *relatório*
> sobre o *código*?
>
> Porque o relatório é **entrega contratual** (RE-04) e o código já está em *code freeze*.
> Um jogo excelente sem relatório = **reprovação**. Um jogo bom com relatório completo = aprovação.
>
> 📚 **Lição de PM:** perto do prazo, priorize pelo **critério de aceitação**, não pelo que é
> mais interessante de fazer. É quase sempre uma escolha desconfortável — e é quase sempre a certa.

---

## 4. MODELO DE RELATÓRIO DE STATUS SEMANAL

*(salvar em `docs/testes/status/status-Snn.md`)*

```markdown
# Relatório de Status — Semana Snn (dd/mm a dd/mm)
Projeto GWM-2026.2 — Vigilante Digital

## 1. Semáforo
| Escopo | Prazo | Qualidade | Riscos |
|---|---|---|---|
| 🟢/🟡/🔴 | 🟢/🟡/🔴 | 🟢/🟡/🔴 | 🟢/🟡/🔴 |

## 2. Desempenho (EVA)
| VP | VA | CR | SPI | CPI | VPR | ENT |
|---|---|---|---|---|---|---|
| __h | __h | __h | __ | __ | __h | __h |

**Interpretação:** _(1 a 2 frases sobre o que os números significam)_

## 3. Pacotes concluídos nesta semana
| Pacote EAP | Descrição | h | DoD verificado? |
|---|---|---|---|
| 1.x.x.x | | | ☐ |

## 4. Planejado para a próxima semana
| Pacote EAP | Descrição | h |
|---|---|---|

## 5. Impedimentos
| Item | Impacto | Ação | Prazo | Dono |
|---|---|---|---|---|

## 6. Riscos que mudaram de status
| ID | Antes | Agora | Motivo | Ação |
|---|---|---|---|---|

## 7. Decisões tomadas
| ID | Decisão | Justificativa |
|---|---|---|

## 8. Solicitações de mudança
| SM-nnn | Descrição | Decisão |
|---|---|---|

## 9. 📸 Evidências coletadas (mitigação de R-08)
- [ ] Print/vídeo: ______________
- [ ] Anotações da aula registradas

## 10. Aprendizado da semana (alimenta as Lições Aprendidas)
_(1 a 3 frases — o que funcionou, o que não funcionou)_
```

> 🎯 **A seção 9 é obrigatória em TODA semana** e é a mitigação direta do risco **R-08**
> (falta de evidências no encerramento).
>
> **Coletar evidência semanalmente custa 2 minutos. Reconstituir evidência no final é impossível** —
> não dá para fotografar o que já aconteceu. O relatório de status é o mecanismo que força esse
> hábito, e é por isso que ele tem uma seção só para isso.

---

## 5. CHECKLIST DE INÍCIO DE PROJETO (para 19/09/2026 — Marco M2)

> ⚠️ **A primeira aula é a mais importante do projeto.** É a única oportunidade de validar o
> escopo **antes** de investir 100 horas nele. Errar a direção na semana 1 custa uma semana;
> descobrir na semana 10 custa o projeto.

| # | Ação | Resolve | Por que na 1ª aula |
|---|---|---|---|
| 1 | Apresentar o **TAP e a Matriz de Conformidade** (TAP §4.3) ao orientador | Mitiga **R-05** | Prova objetivamente o atendimento aos 10 objetivos específicos |
| 2 | **Confirmar quem assina o aceite final** | **PEN-01** | Sem *approver* definido, a entrega fica em limbo |
| 3 | **Validar o tema** (golpes digitais, público 50+) | **PEN-02** · R-05 | Antes de escrever a primeira linha de código |
| 4 | ⚠️ **Confirmar a data da Aula 3** (02/10 sexta ou 03/10 sábado?) | **PEN-06** · R-14 | Uma falta indevida consome 1 das 2 permitidas |
| 5 | Confirmar o formato exato do Relatório Final | **PEN-03** | Define o pacote 1.6.1 |
| 6 | Confirmar se bibliotecas/engines são permitidas | Valida **PR-07** | Se forem, reabre a alternativa A4 do Business Case |
| 7 | Registrar tudo em **ata** | Rastreabilidade | Decisão verbal não registrada não existe |

### 5.1. Como conduzir a conversa com o orientador

> 📚 **Isto não é "puxar o saco". É reduzir o esforço de quem vai te avaliar.**

| ❌ Não diga | ✅ Diga |
|---|---|
| *"Posso fazer um jogo sobre golpes?"* | *"Preparei o escopo do meu projeto. É um jogo que ensina adultos 50+ a reconhecer golpes digitais. Mapeei cada um dos 10 objetivos específicos da ementa a um entregável — está nesta tabela. Você vê algum problema?"* |
| Pergunta aberta → resposta vaga | Proposta fundamentada → resposta objetiva |
| Deixa a decisão para o orientador | Traz a decisão pronta para **validação** |

> 🎯 **A diferença entre as duas colunas é o TAP.** Sem ele, você chega com uma ideia; com ele,
> você chega com um **projeto**. E um orientador com 49 alunos vai lembrar de quem chegou com
> um projeto — e vai querer que ele dê certo.
>
> 📚 **Isso vale para a vida inteira:** chegar numa reunião com opções analisadas em vez de
> perguntas abertas é a diferença entre ser conduzido e conduzir.

---

## 6. HIGIENE DE VERSIONAMENTO (RNF-35)

| Regra | Detalhe |
|---|---|
| 1 commit por pacote da EAP concluído | Rastreabilidade direta plano ↔ código |
| Mensagem descritiva com o código do pacote | `feat(1.4.2.4): detecção de colisão AABB` |
| Commits pequenos e frequentes | Mitiga **R-15** (ponto único de falha): se você parar, o próximo retoma |
| Documentação versionada junto do código | Um único histórico, uma única verdade |

### Convenção de mensagens

```
   feat(1.4.2.4): implementa detecção de colisão AABB
   docs(1.3.2.1): adiciona modelo conceitual de dados
   fix(1.4.3.2): corrige fonte do cartão educativo para 24px (RNF-04)
   test(1.5.2): executa CT-15 a CT-18
   chore: atualiza índice do README
```

> 🎯 **O código do pacote na mensagem de commit** permite responder, meses depois:
> *"quando foi feita a colisão?"* → `git log --grep="1.4.2.4"`.
> **Custa 8 caracteres por commit e transforma o histórico do Git em instrumento de auditoria.**

---
*Guia de Execução e Controle · v1.0 · Pacotes EAP 1.1.3.x*
