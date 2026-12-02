# CRONOGRAMA DO PROJETO
## *Project Schedule* — Marcos, Rede de Precedência, Caminho Crítico e Gantt

| Campo | Valor |
|---|---|
| **Projeto** | GWM-2026.2 — Vigilante Digital |
| **Versão** | 1.0 |
| **Data** | 08/09/2026 |
| **Autor** | 🎩 `[PM]` |
| **Área PMBOK** | 3 — Gerenciamento do Cronograma (processos 6.1 a 6.5) |
| **Entrada** | EAP v1.0 + Dicionário da EAP v1.0 |
| **Recurso** | 1 pessoa (Ronivaldo), regime part-time |

---

## 📚 AULA — Como se constrói um cronograma de verdade (não é abrir o MS Project e digitar datas)

### Os 5 passos obrigatórios, na ordem

```
 1. DEFINIR ATIVIDADES ──▶ 2. SEQUENCIAR ──▶ 3. ESTIMAR DURAÇÕES ──▶ 4. DESENVOLVER ──▶ 5. CONTROLAR
    (o que fazer)           (o que vem       (quanto leva)            (montar o          (acompanhar)
    ← vem da EAP            antes do quê)                             calendário)
```

**Erro nº 1 do PM júnior:** abrir a ferramenta e começar pelo passo 4.
Sem os passos 1–3, o "cronograma" é uma lista de datas inventadas com aparência profissional.

### Conceitos que você precisa dominar

| Conceito | Definição simples | Por que importa |
|---|---|---|
| **Atividade** | O trabalho a ser feito (verbo). Vem da decomposição dos pacotes da EAP. | É a unidade do cronograma |
| **Precedência** | "B só pode começar depois que A terminar" | Define a ordem real, não a desejada |
| **Duração** | Tempo decorrido (dias) | ≠ esforço! |
| **Esforço** | Horas-pessoa de trabalho | Uma tarefa de 8h de esforço pode ter 5 dias de duração se você só trabalha 1,6h/dia |
| **Caminho Crítico** | A sequência mais longa de atividades dependentes | **Atrasou nele = atrasou o projeto** |
| **Folga (*float*)** | Quanto uma atividade pode atrasar sem atrasar o projeto | Atividade no caminho crítico tem folga **zero** |
| **Marco** | Evento de duração zero | Ponto de verificação |

> 🔥 **Duração ≠ Esforço.** Esta é a confusão que mais atrasa projeto no mundo real.
> Uma tarefa de **8 horas de esforço**, feita por alguém que dispõe de **2h por dia**, tem
> **4 dias de duração**. Se o PM anota "8h" no calendário e conta 1 dia, o projeto já nasceu atrasado.

### Tipos de dependência (notação PDM)

| Tipo | Sigla | Significado | Exemplo neste projeto |
|---|---|---|---|
| Término-Início | **TI (FS)** | B começa quando A termina | Colisão só depois da classe Mensagem existir |
| Início-Início | **II (SS)** | B começa quando A começa | Coleta de evidências começa junto com o desenvolvimento |
| Término-Término | **TT (FF)** | B termina quando A termina | Relatório termina quando os testes terminam |
| Início-Término | **IT (SF)** | Raro, quase nunca usado | — |

---

## 1. 🚨 ACHADO CRÍTICO — ERRO DETECTADO NA RECONCILIAÇÃO EAP × BUSINESS CASE

> 📚 **Por que estou mostrando meu próprio erro em vez de corrigi-lo silenciosamente:**
> porque o objetivo deste projeto é te ensinar como um profissional trabalha — e um profissional
> **encontra erros no próprio plano o tempo todo**. O que separa o profissional do amador não é
> não errar: é **detectar, documentar e corrigir com rastreabilidade**.
> Corrigir em silêncio é como apagar a prova do crime: funciona uma vez e destrói a confiança.

### 1.1. O erro

Ao sequenciar as atividades para montar o cronograma, apliquei a pergunta de controle:
*"todas as horas que eu vou gastar estão na EAP?"*

| Fonte | Item | Horas |
|---|---|---|
| Business Case v1.1 §5 | "Aulas ao vivo (11 × 3h)" | **33 h** |
| EAP v1.0 §3 | Soma dos 6 pacotes de nível 2 | 128 h |
| EAP v1.0 | Pacote correspondente às aulas | ❌ **NÃO EXISTE** |

**Conclusão:** a EAP **violou a Regra dos 100%**. Existem 33 horas de trabalho obrigatório
(participação nas aulas ao vivo) que estão no orçamento de esforço do Business Case e **não
estavam representadas na EAP**.

### 1.2. Por que isso é grave (e não "só um detalhe")

1. A **Regra 5 da EAP** diz: *"o que não está na EAP não está no projeto"*. Pela EAP v1.0, assistir
   às aulas não era trabalho do projeto — mas é **condição de sucesso OBJ-1** (frequência ≥75%),
   e sem ela o projeto **falha inteiro**.
2. O cronograma teria alocado 128h de trabalho autônomo **por cima** de 33h de aula não previstas
   → sobrecarga de 26% invisível no plano.
3. Este é **exatamente** o mecanismo pelo qual projetos "bem planejados" atrasam: não por
   incompetência técnica, mas por **trabalho real que ninguém colocou na estrutura**.

### 1.3. A correção (formal)

| Ação | Detalhe |
|---|---|
| **Criar** pacote `1.1.5 Frequência e Participação` | 33 h · Entrega: *Registro de frequência ≥ 75%* |
| **Atualizar** EAP para v1.1 | Novo total: **161 h** |
| **Atualizar** Dicionário da EAP para v1.1 | Novo verbete `1.1.5.1` |
| **Atualizar** Business Case para v1.2 | Reconciliação explícita |
| **Registrar** em log de mudanças | SM-000 (correção de erro de planejamento, não mudança de escopo) |

> ⚠️ **Nota terminológica importante:** isto **não é uma mudança de escopo**. É uma **correção de
> erro de documentação** — o trabalho sempre existiu e sempre foi obrigatório; só não estava
> registrado. Mudança de escopo altera *o que será feito*; correção de erro alinha *o documento
> ao que já era verdade*. Confundir os dois é como chamar de "novo gasto" a fatura que você
> esqueceu de anotar. Classificar corretamente importa, porque mudança de escopo exige aprovação
> e correção de erro exige apenas registro.

### 1.4. Novo balanço de esforço

| Código | Pacote | v1.0 | **v1.1** | % |
|---|---|---|---|---|
| 1.1 | Gerenciamento do Projeto | 32 h | **65 h** | 40,4% |
| 1.2 | Análise e Requisitos | 18 h | 18 h | 11,2% |
| 1.3 | Design e Modelagem | 26 h | 26 h | 16,1% |
| 1.4 | Produto (Jogo) | 40 h | 40 h | 24,8% |
| 1.5 | Qualidade e Testes | 8 h | 8 h | 5,0% |
| 1.6 | Entrega e Encerramento | 4 h | 4 h | 2,5% |
| **TOTAL** | | 128 h | **161 h** | **100%** ✅ |

### 1.5. Recálculo das reservas

> 📚 **Sutileza profissional:** reserva se calcula sobre o **trabalho com incerteza**, não sobre
> tudo. As 33h de aula têm duração **fixa e conhecida** (11 × 3h, com data marcada) — não há
> incerteza de estimativa nelas. Aplicar 15% de reserva sobre elas seria inflar o plano sem motivo
> e criar folga falsa. Folga falsa é pior que nenhuma folga, porque você confia nela.

| Item | Base de cálculo | Valor |
|---|---|---|
| Trabalho com incerteza | 161 h − 33 h (aulas) | 128 h |
| Reserva de contingência (15%) | sobre 128 h | **19 h** |
| Reserva gerencial (5%) | sobre 128 h | **6 h** |
| **Esforço total autorizado** | 161 + 19 + 6 | **186 h** |

---

## 2. 🚨 SEGUNDO ACHADO — INCONSISTÊNCIA NO CALENDÁRIO DO CLIENTE

Verificação do calendário da proposta institucional contra o calendário real de 2026:

| Encontro | Data na proposta | Dia da semana real | Conforme? |
|---|---|---|---|
| Início | 19/09/2026 | sábado | ✅ |
| Aula 2 | 26/09/2026 | sábado | ✅ |
| **Aula 3** | **02/10/2026** | **🔴 SEXTA-FEIRA** | ❌ **INCONSISTENTE** |
| Aula 4 | 10/10/2026 | sábado | ✅ |
| Aula 5 | 17/10/2026 | sábado | ✅ |
| Aula 6 | 24/10/2026 | sábado | ✅ |
| Aula 7 | 31/10/2026 | sábado | ✅ |
| Aula 8 | 07/11/2026 | sábado | ✅ |
| Aula 9 | 14/11/2026 | sábado | ✅ |
| Aula 10 | 28/11/2026 | sábado | ✅ |
| Encerramento | 05/12/2026 | sábado | ✅ |

**Análise `[AS]`:** a proposta afirma no §2.2 *"Todos os sábados, das 8h às 11h"*, mas lista
02/10 — que é sexta-feira. O sábado daquela semana é **03/10/2026**. Trata-se, muito provavelmente,
de erro de digitação no documento do cliente.

**Impacto:** RE-02 exige presença ≥75%. Se o aluno comparecer no sábado 03/10 e a aula tiver
ocorrido na sexta 02/10, isso **conta como falta** — e ele só pode faltar 2 vezes.

| Ação | Detalhe |
|---|---|
| **PEN-06** *(nova pendência)* | Confirmar com o orientador se a Aula 3 é 02/10 (sexta) ou 03/10 (sábado) |
| **Dono** | ST-01 |
| **Prazo** | Aula 1 — 19/09/2026 |
| **Risco associado** | **R-14** — Falta involuntária por data incorreta na proposta |
| **Mitigação provisória** | Reservar **ambas** as datas na agenda até a confirmação |

> 📚 **Lição — por que um analista confere o calendário:**
> Ninguém te paga para conferir dia da semana. Mas o custo de conferir foi de 30 segundos, e o
> custo de **não** conferir seria uma falta em 11 encontros, num projeto onde o limite é 2.
> **Analisar é desconfiar do documento com respeito.** O cliente não errou de má-fé — ele
> simplesmente digitou. Seu trabalho é pegar isso antes que vire problema.
>
> E note **como** o erro foi encontrado: não por leitura, mas por **verificação sistemática**
> (rodar a data de cada encontro contra o calendário). Leitura atenta encontra erros óbvios;
> verificação sistemática encontra os que passam despercebidos.

---

## 3. LISTA DE ATIVIDADES E DURAÇÕES

### 3.1. Calendário de disponibilidade do recurso

| Período | Disponibilidade |
|---|---|
| Sábados 8h–11h | 3 h (aula ao vivo — bloqueado) |
| Sábados 11h–14h | até 3 h (trabalho autônomo) |
| Dias úteis (noites) | até 1,5 h/dia × 4 dias = 6 h |
| Domingos | até 3 h |
| **Capacidade semanal realista** | **≈ 12 h/semana** (sendo 3h de aula) |

### 3.2. Verificação de viabilidade

```
Esforço total (sem reservas) ............ 161 h
Período do projeto ...................... 08/09/2026 a 12/12/2026 = 13,5 semanas
Capacidade total ........................ 13,5 × 12 h = 162 h
Margem ................................... 162 − 161 = +1 h   ⚠️
```

| Veredito `[PM]` | 🔴 **VIÁVEL COM RISCO ALTO — margem de 0,6%** |
|---|---|

**Consequências obrigatórias:**
1. **Zero tolerância a retrabalho.** Qualquer erro precisa da reserva de contingência.
2. O **corte de escopo `SHOULD`** deixa de ser hipótese e vira **plano provável**.
   Escopo `SHOULD` (CA-19 níveis de dificuldade, CA-20 enciclopédia) = ≈8h de folga potencial.
3. **Gatilho automático:** se em **M4 (24/10)** o SPI < 0,90, corta-se **todo** o `SHOULD`
   sem nova análise. Decisão tomada **agora**, com a cabeça fria, não em novembro sob pressão.

> 🔥 **A técnica que acabei de usar tem nome: "decisão pré-comprometida" (*pre-commitment*).**
> Você decide *hoje*, com informação e sem pressão, o que fará *depois*, quando estiver sob
> pressão e com julgamento pior. É uma das ferramentas mais subestimadas de gestão de projeto —
> e funciona porque tira a decisão difícil do pior momento possível para tomá-la.

---

## 4. DIAGRAMA DE REDE DE PRECEDÊNCIA (caminho crítico)

> 📚 **Como ler:** cada caixa é um pacote. As setas são dependências Término-Início.
> O caminho em **🔴 vermelho** é o **caminho crítico**: a sequência mais longa. Atraso em
> qualquer caixa vermelha atrasa o projeto inteiro.

```
[INÍCIO]
    │
    ▼
🔴 1.1.2.1 Declaração de Escopo (2h)
    │
    ▼
🔴 1.1.2.2 EAP + Dicionário (3h)
    │
    ├────────────────────────────────────┐
    ▼                                    ▼
🔴 1.1.2.3 Cronograma (3h)         1.1.2.5 Plano Qualidade (2h) ─┐
    │                                                             │
    ▼                                                             │
   1.1.2.4 Custos/RACI (2h) ──▶ 1.1.2.6 Riscos/Com/Aquis (2h) ───┤
    │                                                             │
    ▼                                                             │
🎯 M1 PLANEJAMENTO CONCLUÍDO (18/09) ◀────────────────────────────┘
    │
    ▼
🎯 M2 INÍCIO DA EXTENSÃO (19/09) ── resolve PEN-01, PEN-02, PEN-06
    │
    ├──────────────────────┬─────────────────────────┐
    ▼                      ▼                         ▼
🔴 1.2.1.1 E02 (2h)   1.2.1.3 Pesquisa golpes(1h)  1.1.5 Frequência (33h, contínuo)
    │                      │
    ▼                      │
🔴 1.2.1.2 E03 (2h)        │
    │                      │
    ├──────────┬───────────┼──────────────┐
    ▼          ▼           ▼              ▼
🔴 1.2.2.2  1.2.2.3    1.2.2.1        1.3.2.1 Modelo Conceitual (2h)
   RF (2h)  RNF (2h)   Personas(2h)       │
    │          │                          ▼
    └────┬─────┘                     1.3.2.2 Lógico+Normaliz. (2h)
         ▼                                │
🔴 1.2.2.4 Matriz Rastreabilidade (2h)    ▼
         │                           1.3.2.3 Físico+DDL (2h)
         ▼                                │
🔴 1.2.3.1 Histórias de Usuário (3h)      ▼
         │                           1.3.2.4 Dicionário Dados (1h)
         ▼                                │
🔴 1.2.3.2 MoSCoW + Critérios (2h)        │
         │                                │
    ┌────┴─────┬──────────┐               │
    ▼          ▼          ▼               │
🔴 1.3.4.1  1.3.1.1    1.3.3.1            │
  Wireframes  UC(2h)   Regras(2h)         │
   (2h)        │          │               │
    │          ▼          ▼               │
    │      1.3.1.2    1.3.3.2/3.3         │
    │      Classes(2h) Decisão/BPMN(2h)   │
    │          │                          │
    ▼          ├──▶ 1.3.1.3 Sequência(2h) │
🔴 1.3.4.2     ├──▶ 1.3.1.4 Atividades(1h)│
  Guia Estilo  ├──▶ 1.3.1.5 Estados(1h)   │
   (2h)        └──▶ 1.3.1.6 Comp/Impl(1h) │
    │                                     │
    ├──▶ 1.3.5.1/1.3.5.2 Assets (2h)      │
    ▼                                     │
🔴 1.4.1.1 Estrutura HTML/CSS (2h)        │
    │                                     │
    ▼                                     │
🔴 1.4.1.2 Canvas + Loop (3h)             │
    │                                     │
    ▼                                     │
🔴 1.4.1.3 InputManager (3h) ──────┐      │
    │                              │      │
    ▼                              ▼      │
🔴 1.4.2.1 Jogador+Movimento(3h)  1.4.5.1 Responsivo+D-pad(3h)
    │                                     │
    ├──▶ 1.4.2.2 Sprites (3h)             │
    ▼                                     │
🔴 1.4.2.3 Mensagem+Spawn (3h) ◀── 1.4.3.1 Banco Conteúdo (3h)
    │                                     │
    ▼                                     ▼
🔴 1.4.2.4 Colisão AABB (3h)         1.4.4.1 Persistência (2h) ◀──┘
    │                                     │
    ▼                                     ▼
🔴 1.4.3.2 Cartão Educativo (2h)     1.4.4.2 Placar/Ranking (2h)
    │                                     │
    │                                     ▼
    │                                1.4.3.3 Tutorial (3h)
    │                                     │
    └──────────────┬──────────────────────┘
                   ▼
🎯 M3 VERTICAL SLICE JOGÁVEL (07/11)
                   │
                   ├──▶ 1.4.5.2 WCAG AA (3h)
                   ▼
🔴 1.4.6.1/1.4.6.2 Áudio + Telas + Build (2h)
                   │
                   ▼
🎯 M5 MVP COMPLETO (21/11)
                   │
                   ▼
🔴 1.5.2 Testes Funcionais (2h) ◀── 1.5.1 Plano de Testes (2h)
                   │
                   ├──▶ 1.5.3 Testes Acessibilidade (2h)
                   ▼
🔴 1.5.4 Teste com Usuário 50+ (2h)
                   │
                   ▼
🎯 M6 TESTE COM USUÁRIO (25/11)
                   │
    ┌──────────────┼──────────────┐
    ▼              ▼              ▼
1.6.1 Relatório  1.6.2 Evid.  🔴 1.6.3 Demo+Backup (1h)
  (1h)            (1h)              │
    │              │                │
    └──────────────┴────────────────┤
                   ▼                │
🎯 M7 CODE FREEZE (28/11)           │
                   │                │
                   ▼◀───────────────┘
🔴 1.6.4 Encerramento Formal (1h)
                   │
                   ▼
🎯 M8 APRESENTAÇÃO E ACEITE (05/12)
                   │
                   ▼
1.1.4.1 Termo Encerramento (2h) ──▶ 1.1.4.2 Lições Aprendidas (2h)
                   │
                   ▼
🎯 M9 ENCERRAMENTO ADMINISTRATIVO (12/12)
                   │
                   ▼
              [FIM]
```

### 4.1. Caminho crítico — cálculo

| Sequência | Esforço |
|---|---|
| 1.1.2.1 → 1.1.2.2 → 1.1.2.3 | 8 h |
| 1.2.1.1 → 1.2.1.2 → 1.2.2.2 → 1.2.2.4 → 1.2.3.1 → 1.2.3.2 | 13 h |
| 1.3.4.1 → 1.3.4.2 | 4 h |
| 1.4.1.1 → 1.4.1.2 → 1.4.1.3 | 8 h |
| 1.4.2.1 → 1.4.2.3 → 1.4.2.4 → 1.4.3.2 | 11 h |
| 1.4.6.1 → 1.4.6.2 | 2 h |
| 1.5.2 → 1.5.4 | 4 h |
| 1.6.3 → 1.6.4 | 2 h |
| **CAMINHO CRÍTICO TOTAL** | **52 h** |

### 4.2. 🔥 A grande sutileza deste projeto: Caminho Crítico × CADEIA CRÍTICA

> 📚 **Este é o conceito mais avançado deste cronograma. Preste atenção — poucos PMs juniores
> entendem isso, e é um diferencial enorme numa entrevista de emprego.**

O **Caminho Crítico (CPM)** clássico assume **recursos ilimitados**: se duas tarefas não dependem
uma da outra, elas acontecem **em paralelo**.

Neste projeto, o recurso é **1 pessoa**. Uma pessoa não faz duas coisas ao mesmo tempo.

```
    TEORIA (CPM, recursos ilimitados)          REALIDADE (1 recurso)
    ┌──────────┐                               ┌──────────┐
    │ Tarefa A │──┐                            │ Tarefa A │
    └──────────┘  │                            └────┬─────┘
    ┌──────────┐  ├──▶ 3h de duração                ▼
    │ Tarefa B │──┤                            ┌──────────┐
    └──────────┘  │                            │ Tarefa B │
    ┌──────────┐  │                            └────┬─────┘
    │ Tarefa C │──┘                                 ▼
    └──────────┘                                ┌──────────┐
    (3 tarefas de 3h em paralelo)               │ Tarefa C │  ──▶ 9h
                                                └──────────┘
```

| Métrica | Valor | Significado |
|---|---|---|
| Caminho crítico teórico (CPM) | **52 h** | Se houvesse equipe |
| Esforço total | **161 h** | Todo o trabalho |
| **Cadeia crítica (recurso-restrita)** | **161 h** | ⬅️ **É ESTA que vale aqui** |

> 🎯 **Conclusão prática:** com **um único recurso, TODAS as atividades estão no caminho crítico.**
> Não existe folga em lugar nenhum. Qualquer atraso, em qualquer tarefa, atrasa o projeto.
>
> Isso tem um nome: **Corrente Crítica (*Critical Chain*)**, de Eliyahu Goldratt — o caminho crítico
> **após o nivelamento de recursos**.
>
> **Consequência gerencial direta:** a pergunta "esta tarefa está no caminho crítico?" é **inútil**
> neste projeto (a resposta é sempre "sim"). A pergunta útil passa a ser: **"quantas horas eu ainda
> tenho e quantas horas de trabalho ainda restam?"** — controle por *buffer*, não por folga.
>
> 📌 **Se você levar um único conceito desta aula para a sua carreira, leve este:** o cronograma
> muda de natureza quando o recurso é escasso. Ferramenta boa aplicada ao contexto errado
> produz confiança falsa — e confiança falsa é o que faz projetos "no prazo" atrasarem de repente.

---

## 5. MARCOS — REVISÃO PÓS-SEQUENCIAMENTO

> 📚 **Aula:** os marcos do TAP foram definidos em **alto nível**, antes do sequenciamento.
> Agora, com a rede de precedência construída, eu tenho informação melhor. **Revisar o marco à
> luz do detalhe não é falha — é o processo funcionando.** Falha seria manter uma data que eu
> já sei ser impossível, só para o documento parecer consistente.

| Marco | Data no TAP | **Data revisada** | Autoridade | Justificativa |
|---|---|---|---|---|
| M0 | 08/09 | 08/09 | — | ✅ Cumprido |
| M1 | 18/09 | 18/09 | — | Mantido |
| M2 | 19/09 | 19/09 | — | Data institucional |
| **M3** Vertical Slice | 17/10 | **07/11** | ✅ TAP §10 permite | Sequenciamento mostrou que o slice exige 1.4.1 + 1.4.2 completos (19h de dev), impossíveis até 17/10 tendo a análise em paralelo |
| **M4** 🔒 Congelamento | 24/10 | **24/10** | ❌ Não alterável | **Mantido deliberadamente**. Ver §5.1 |
| **M5** MVP | 14/11 | **21/11** | ✅ TAP §10 permite | Decorrência do deslocamento de M3 |
| **M6** Teste usuário | 21/11 | **25/11** | ✅ TAP §10 permite | Após MVP; aproveita o intervalo sem aula |
| **M7** Code freeze | 28/11 | 28/11 | ✅ | Mantido — data da Aula 10 |
| **M8** Aceite | 05/12 | 05/12 | ❌ Imutável | Restrição RE-01 |
| M9 | até 12/12 | até 12/12 | — | Mantido |

### 5.1. Por que M4 (congelamento de escopo) NÃO foi adiado, mesmo com M3 adiando

Esta é a decisão mais contraintuitiva do cronograma, e é deliberada.

**O raciocínio errado (tentador):** *"Se o vertical slice atrasou de 17/10 para 07/11, então o
congelamento de escopo também deveria ir para novembro, para eu ter mais tempo de decidir."*

**Por que está errado:** congelamento de escopo não serve para "decidir com mais informação".
Serve para **parar de decidir**. Quanto mais tarde ele acontece, menos tempo sobra para
**construir** o que foi decidido.

```
   M4 em 24/10  →  restam 6 semanas para construir o escopo congelado  ✅
   M4 em 14/11  →  restam 3 semanas para construir o escopo congelado  🔴
```

> 🎯 **Princípio:** **o congelamento de escopo deve ser cedo justamente quando o projeto está
> apertado.** É contraintuitivo, e é por isso que projetos apertados costumam adiá-lo — e é por
> isso que projetos apertados costumam falhar. Em prazo fixo, a variável de ajuste é o **escopo**;
> congelar tarde significa desistir da única alavanca que você tinha.

---

## 6. GRÁFICO DE GANTT (visão semanal)

```
LEGENDA:  ███ Gerenciamento   ▓▓▓ Análise   ░░░ Design/Modelagem
          ▒▒▒ Desenvolvimento ≡≡≡ Testes    ■■■ Entrega    ◆ Marco   ⬛ Aula (3h)

SEMANA    │ S0  │ S1  │ S2  │ S3  │ S4  │ S5  │ S6  │ S7  │ S8  │ S9  │S10  │S11  │S12  │
PERÍODO   │08-18│19-25│26-01│02-09│10-16│17-23│24-30│31-06│07-13│14-20│21-27│28-04│05-12│
          │ /09 │ /09 │ /09 │ /10 │ /10 │ /10 │ /10 │ /11 │ /11 │ /11 │ /11 │ /12 │ /12 │
──────────┼─────┼─────┼─────┼─────┼─────┼─────┼─────┼─────┼─────┼─────┼─────┼─────┼─────┤
AULA      │     │ ⬛  │ ⬛  │ ⬛  │ ⬛  │ ⬛  │ ⬛  │ ⬛  │ ⬛  │ ⬛  │     │ ⬛  │ ⬛  │
MARCO     │ ◆M1 │ ◆M2 │     │     │     │     │ ◆M4 │     │ ◆M3 │     │◆M5◆M6│ ◆M7 │ ◆M8 │
──────────┼─────┼─────┼─────┼─────┼─────┼─────┼─────┼─────┼─────┼─────┼─────┼─────┼─────┤
1.1 Gerên.│█████│ ██  │ ██  │ ██  │ ██  │ ██  │ ██  │ ██  │ ██  │ ██  │ ██  │ ██  │█████│
1.2 Análi.│     │▓▓▓▓▓│▓▓▓▓▓│▓▓▓▓▓│     │     │     │     │     │     │     │     │     │
1.3 Design│     │     │░░░░░│░░░░░│░░░░░│░░░  │     │     │     │     │     │     │     │
1.4 Desen.│     │     │     │     │▒▒   │▒▒▒▒▒│▒▒▒▒▒│▒▒▒▒▒│▒▒▒▒▒│▒▒▒▒▒│▒▒   │     │     │
1.5 Testes│     │     │     │     │     │     │     │     │     │ ≡≡  │≡≡≡≡≡│≡≡   │     │
1.6 Entreg│     │     │     │     │     │     │     │     │     │     │     │■■■■■│■■■■■│
──────────┴─────┴─────┴─────┴─────┴─────┴─────┴─────┴─────┴─────┴─────┴─────┴─────┴─────┘
CARGA (h) │ 12  │10,75│11,25│13,25│12,25│13,25│13,25│13,25│12,25│12,75│12,25│8,25 │8,25 │
ACUMULADO │ 20  │30,75│ 42  │55,25│67,5 │80,75│ 94  │107,3│119,5│132,3│144,5│152,8│ 161 │
```

*Acumulado inclui as 8 h do bloco **F0 — Iniciação** (08/09), concluído antes de S0.*
*Total planejado: **161 h** (= linha de base da EAP) · Reserva de contingência: 19 h · Total autorizado: 186 h*

> ⚠️ **ACHADO — 5 semanas acima da capacidade nominal.**
> A capacidade realista do recurso é de **≈12 h/semana** (§3.1). Após alocar **100% dos pacotes
> da EAP** (Regra dos 100% aplicada ao cronograma), as semanas **S3, S5, S6, S7 e S9** ficam entre
> 12,75 h e 13,25 h — um excedente acumulado de **≈5 h**.
>
> **Isso não é erro de cálculo: é o aperto real do projeto aparecendo.** A resposta é deliberada:
> esse excedente consome **≈26% da reserva de contingência** (5 h de 19 h), e é exatamente para
> isso que a reserva existe. As semanas **S11 (8,25 h) e S12 (8,25 h)** são deliberadamente leves
> para absorver atraso acumulado e o retrabalho vindo do teste com usuário (M6).
>
> 📚 **Lição:** um cronograma honesto mostra o aperto; um cronograma maquiado distribui as horas
> igualmente e esconde que a soma não fecha com a EAP. **Se todas as semanas do seu plano dão
> exatamente a capacidade disponível, desconfie: provavelmente falta trabalho na conta.**

---

## 7. CRONOGRAMA DETALHADO POR SEMANA

### F0 · 08/09 · **INICIAÇÃO** 🎯 M0 *(concluída)*
| Pacote | Atividade | h |
|---|---|---|
| 1.1.1.1 | Business Case | 2 ✅ |
| 1.1.1.2 | Registro de Partes Interessadas | 2 ✅ |
| 1.1.1.3 | Entrevista Estratégica E01 | 2 ✅ |
| 1.1.1.4 | Termo de Abertura do Projeto (TAP) | 2 ✅ |
| **Total** | | **8** |

### S0 · 08/09 – 18/09 · **PLANEJAMENTO** 🎯 M1
| Pacote | Atividade | h |
|---|---|---|
| 1.1.2.1 | Declaração de Escopo | 2 ✅ |
| 1.1.2.2 | EAP + Dicionário da EAP | 3 ✅ |
| 1.1.2.3 | Cronograma | 3 ✅ |
| 1.1.2.4 | Plano de Custos e Recursos (RACI) | 2 |
| 1.1.2.5 | Plano de Qualidade | 2 |
| **Total** | | **12** |

### S1 · 19/09 – 25/09 · **INÍCIO DA EXTENSÃO** 🎯 M2
| Pacote | Atividade | h |
|---|---|---|
| 1.1.5 | ⬛ Aula 1 — Início | 3 |
| 1.1.2.6 | Planos de Riscos, Comunicações, Aquisições, Engajamento | 2 |
| 1.2.1.1 | Entrevista E02 — Funcional/UX | 2 |
| 1.2.1.3 | Pesquisa de conteúdo sobre golpes | 1 |
| 1.2.2.1 | Personas do público 50+ | 2 |
| 1.1.3.1 | Relatório de Status #1 | 0,25 |
| 1.1.3.2 | **Resolver PEN-01, PEN-02, PEN-06 com o orientador** (crítico) | 0,5 |
| **Total** | | **10,75** |

### S2 · 26/09 – 01/10 · **ANÁLISE**
| Pacote | Atividade | h |
|---|---|---|
| 1.1.5 | ⬛ Aula 2 | 3 |
| 1.2.1.2 | Entrevista E03 — Técnica/Dados | 2 |
| 1.2.2.2 | Requisitos Funcionais | 2 |
| 1.2.2.3 | Requisitos Não Funcionais | 2 |
| 1.3.2.1 | Modelo Conceitual (MER + DER) | 2 |
| 1.1.3.1 | Relatório de Status #2 | 0,25 |
| **Total** | | **11,25** |

### S3 · 02/10 – 09/10 · **REQUISITOS E DADOS** ⚠️ *data da aula a confirmar (PEN-06)*
| Pacote | Atividade | h |
|---|---|---|
| 1.1.5 | ⬛ Aula 3 (02/10 ou 03/10) | 3 |
| 1.2.2.4 | Matriz de Rastreabilidade | 2 |
| 1.3.2.2 | Modelo Lógico + Normalização | 2 |
| 1.3.2.3 | Modelo Físico + DDL SQL | 2 |
| 1.3.2.4 | Dicionário de Dados | 1 |
| 1.2.3.1 | Épicos e Histórias de Usuário (início) | 2 |
| 1.3.3.1 | Catálogo de Regras de Negócio (início) | 1 |
| 1.1.3.1 | Relatório de Status #3 | 0,25 |
| **Total** | | **13,25** |

### S4 · 10/10 – 16/10 · **BACKLOG E UML**
| Pacote | Atividade | h |
|---|---|---|
| 1.1.5 | ⬛ Aula 4 | 3 |
| 1.2.3.1 | Histórias de Usuário (conclusão) | 1 |
| 1.2.3.2 | MoSCoW + Critérios de Aceitação | 2 |
| 1.3.1.1 | Diagrama de Casos de Uso | 2 |
| 1.3.1.2 | Diagrama de Classes | 2 |
| 1.3.4.1 | Wireframes | 2 |
| 1.1.3.1 | Relatório de Status #4 | 0,25 |
| **Total** | | **12,25** |

### S5 · 17/10 – 23/10 · **DESIGN → CÓDIGO**
| Pacote | Atividade | h |
|---|---|---|
| 1.1.5 | ⬛ Aula 5 | 3 |
| 1.3.4.2 | Guia de Estilo acessível | 2 |
| 1.3.5.1/2 | Assets (spritesheet, ícones, SFX) | 2 |
| 1.4.1.1 | Estrutura HTML5 + CSS3 | 2 |
| 1.3.1.5 | Diagrama de Máquina de Estados | 1 |
| 1.4.1.2 | Canvas + loop de animação | 3 |
| 1.1.3.1 | Relatório de Status #5 | 0,25 |
| **Total** | | **13,25** |

### S6 · 24/10 – 30/10 · 🔒 **CONGELAMENTO DE ESCOPO** 🎯 M4
| Pacote | Atividade | h |
|---|---|---|
| 1.1.5 | ⬛ Aula 6 | 3 |
| 1.1.3.3 | **🔒 Congelamento formal do escopo + cálculo de SPI** | 0,5 |
| 1.1.3.2 | Registro das solicitações de mudança no log | 0,5 |
| 1.4.1.3 | InputManager (teclado + toque) | 3 |
| 1.4.2.1 | Classe Jogador + movimento | 3 |
| 1.3.1.3 | Diagramas de Sequência | 2 |
| 1.3.1.4 | Diagrama de Atividades | 1 |
| 1.1.3.1 | Relatório de Status #6 | 0,25 |
| **Total** | | **13,25** |

### S7 · 31/10 – 06/11 · **MECÂNICA CENTRAL**
| Pacote | Atividade | h |
|---|---|---|
| 1.1.5 | ⬛ Aula 7 | 3 |
| 1.4.2.2 | Sistema de Sprites | 3 |
| 1.4.3.1 | Banco de conteúdo (20 mensagens) | 3 |
| 1.3.1.6 | Diagramas de Componentes e Implantação | 1 |
| 1.4.2.3 | Classe Mensagem + spawn | 3 |
| 1.1.3.1 | Relatório de Status #7 | 0,25 |
| **Total** | | **13,25** |

### S8 · 07/11 – 13/11 · **VERTICAL SLICE** 🎯 M3
| Pacote | Atividade | h |
|---|---|---|
| 1.1.5 | ⬛ Aula 8 | 3 |
| 1.4.2.4 | Detecção de colisão AABB | 3 |
| 1.4.3.2 | Cartão de feedback educativo | 2 |
| 1.4.4.1 | Camada de persistência | 2 |
| 1.4.4.2 | Placar, vidas, tempo, ranking | 2 |
| 1.1.3.1 | Relatório de Status #8 | 0,25 |
| **Total** | | **12,25** |

### S9 · 14/11 – 20/11 · **EDUCATIVO + ACESSIBILIDADE**
| Pacote | Atividade | h |
|---|---|---|
| 1.1.5 | ⬛ Aula 9 | 3 |
| 1.4.3.3 | Tutorial da primeira execução | 3 |
| 1.4.5.1 | Layout responsivo + D-pad tátil | 3 |
| 1.5.1 | Plano de Testes e casos de teste | 2 |
| 1.3.3.1 | Catálogo de Regras de Negócio | 1 |
| 1.1.3.3 | Reavaliação quinzenal de riscos | 0,5 |
| 1.1.3.1 | Relatório de Status #9 | 0,25 |
| **Total** | | **12,75** |

### S10 · 21/11 – 27/11 · **MVP + TESTES** 🎯 M5 · 🎯 M6 · *(sem aula)*
| Pacote | Atividade | h |
|---|---|---|
| 1.4.5.2 | Conformidade WCAG 2.1 AA | 3 |
| 1.4.6.1/2 | Áudio + telas + build final | 2 |
| 1.5.2 | Testes funcionais | 2 |
| 1.5.3 | Testes de acessibilidade | 2 |
| 1.5.4 | **Teste com usuário real 50+** (sessão) | 1 |
| 1.3.3.2/3 | Tabelas de Decisão + BPMN | 2 |
| 1.1.3.1 | Relatório de Status #10 | 0,25 |
| **Total** | | **12,25** |

### S11 · 28/11 – 04/12 · **CODE FREEZE E RELATÓRIO** 🎯 M7
| Pacote | Atividade | h |
|---|---|---|
| 1.1.5 | ⬛ Aula 10 | 3 |
| 1.5.4 | Correções priorizadas do teste com usuário | 1 |
| 1.6.1 | Relatório Final UNISUAM | 1 |
| 1.6.2 | Organização de evidências | 1 |
| 1.6.3 | Demo, roteiro e vídeo de backup | 1 |
| 1.1.3.3 | Reavaliação final de riscos | 1 |
| 1.1.3.1 | Relatório de Status #11 | 0,25 |
| **Total** | | **8,25** |

### S12 · 05/12 – 12/12 · **APRESENTAÇÃO E ENCERRAMENTO** 🎯 M8 · 🎯 M9
| Pacote | Atividade | h |
|---|---|---|
| 1.1.5 | ⬛ Encerramento da Extensão | 3 |
| 1.6.4 | Demo ao vivo, aceite formal e anexação do relatório na plataforma | 1 |
| 1.1.4.1 | Termo de Encerramento | 2 |
| 1.1.4.2 | Lições Aprendidas | 2 |
| 1.1.3.1 | Relatório de Status #12 (fechamento) | 0,25 |
| **Total** | | **8,25** |

---

## 8. RESUMO DOS MARCOS (linha de base do cronograma)

| Marco | Data | Descrição | Critério verificável |
|---|---|---|---|
| ✅ M0 | 08/09/2026 | Projeto autorizado | TAP assinado |
| 🎯 M1 | 18/09/2026 | Planejamento concluído | Linha de base aprovada |
| 🎯 M2 | 19/09/2026 | Início da extensão | PEN-01, 02, 06 resolvidas em ata |
| 🎯 M4 | 24/10/2026 | 🔒 Congelamento de escopo | Nenhum requisito novo aceito; SPI calculado |
| 🎯 M3 | 07/11/2026 | Vertical slice jogável | Avatar + colisão + feedback + placar funcionando |
| 🎯 M5 | 21/11/2026 | MVP completo | 100% dos `MUST` implementados |
| 🎯 M6 | 25/11/2026 | Teste com usuário 50+ | Sessão registrada; ≤3min p/ 1ª rodada |
| 🎯 M7 | 28/11/2026 | Code freeze + relatório | Só correção crítica após esta data |
| 🎯 M8 | 05/12/2026 | Apresentação e aceite | Ata assinada por orientador |
| 🎯 M9 | ≤12/12/2026 | Encerramento administrativo | Relatório anexado + lições aprendidas |

---

## 9. PONTOS DE CONTROLE E GATILHOS AUTOMÁTICOS

> 📚 **Gatilho automático** = regra decidida **hoje** que dispara **sozinha** no futuro, sem
> depender de julgamento sob pressão. É a implementação prática da decisão pré-comprometida (§3.2).

| Data | Verificação | Se falhar → ação automática |
|---|---|---|
| 24/10 (M4) | SPI ≥ 0,90? | ✂️ Corta **todo** o escopo `SHOULD` (CA-19, CA-20) |
| 07/11 (M3) | Vertical slice roda? | 🚨 Aciona reserva de contingência (19h) + reduz banco de conteúdo de 20 para 12 mensagens |
| 21/11 (M5) | 100% dos `MUST` prontos? | 🚨 Escala para orientador; renegocia critérios `MUST` não essenciais |
| 28/11 (M7) | Relatório redigido? | 🚨 Prioridade absoluta ao relatório (é entrega contratual; o código já está congelado) |

> 📚 **SPI (*Schedule Performance Index*)** = `Valor Agregado ÷ Valor Planejado`.
> Em linguagem simples: *horas de trabalho realmente concluído ÷ horas que deveriam estar concluídas*.
> `SPI = 1,0` → no prazo · `SPI < 1,0` → atrasado · `SPI > 1,0` → adiantado.
> **Exemplo:** se em 24/10 (marco M4) deveriam estar concluídas **94 h** e só **80 h** estão prontas,
> SPI = 80 ÷ 94 = **0,85** → abaixo de 0,90 → **gatilho dispara, escopo `SHOULD` é cortado.**
> Sem número, "estou meio atrasado" é opinião. Com SPI, é fato — e fato dispara ação.

---

## 10. APROVAÇÃO

| Papel | Nome | Assinatura | Data |
|---|---|---|---|
| Gerente do Projeto | Ronivaldo D. de Andrade | ☐ Elaborado | ___/___/2026 |
| Patrocinador | Ronivaldo D. de Andrade | ☐ Aprovado (**Linha de Base do Cronograma**) | ___/___/2026 |

---

## 11. HISTÓRICO DE REVISÕES

| Versão | Data | Alteração |
|---|---|---|
| 1.0 | 08/09/2026 | Emissão inicial. Detectou e corrigiu a violação da Regra dos 100% na EAP (pacote 1.1.5 ausente). Detectou inconsistência de calendário (02/10 = sexta). Revisou M3, M5 e M6. |

---
*Cronograma · GWM-2026.2 · Linha de Base do Cronograma*
