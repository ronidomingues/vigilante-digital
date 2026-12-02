# ATA DA ENTREVISTA 01 — Elicitação Estratégica

| Campo | Valor |
|---|---|
| **Código** | E01 |
| **Data / Hora** | 08/09/2026 |
| **Local** | Sessão remota assíncrona (registro escrito) |
| **Entrevistador** | 🎩 `[AS]` Analista de Sistemas |
| **Entrevistado** | ST-01 — Ronivaldo D. de Andrade (Cliente / Patrocinador) |
| **Roteiro-base** | `E01-roteiro-entrevista-estrategica.md` |
| **Status** | ✅ Concluída |
| **Rodadas** | 2 (Bloco A–C e Bloco B2/D/E) |

---

## 📚 AULA — Para que serve uma ATA (e por que ela não é "resumo de reunião")

A ata é o documento que **transforma conversa em compromisso**. Sem ata:

- ninguém lembra quem decidiu o quê;
- o cliente muda de ideia e você não tem como mostrar o que foi acordado;
- decisões viram "achismo compartilhado".

**Estrutura obrigatória de uma ata profissional:**
1. Identificação (quem, quando, onde) — se não tem, não vale nada;
2. Pergunta → Resposta **literal** (não interprete ainda);
3. **Interpretação do analista**, claramente separada da resposta;
4. **Decisões tomadas** (o que virou verdade a partir de agora);
5. **Impactos** — o que muda no plano por causa dessas decisões;
6. **Pendências** com dono e prazo;
7. Confirmação do entrevistado.

> ⚠️ **Regra de ouro:** nunca misture "o que o cliente disse" com "o que eu entendi".
> São seções diferentes. Se o cliente disser depois "eu não falei isso", a separação te salva.

---

## 1. RESPOSTAS OBTIDAS (registro literal)

| # | Pergunta | Resposta do cliente |
|---|---|---|
| **A1** | Entrega individual ou coletiva? | **Individual — só eu entrego** |
| **B1** | Qual tema social? | **Letramento digital / golpes e fake news** |
| **C1** | Qual gênero de jogo? | **Coletor top-down** |
| **C2** | Persistência de dados? | **Modelar completo (MER/DER) + implementar em `localStorage`** |
| **B2** | Quem vai jogar? | **Idosos e adultos 50+** |
| **B3** | Qual dispositivo? | **Desktop + celular (responsivo, com controles táteis)** |
| **D1** | Bibliotecas/engines permitidas? | **JavaScript puro + Canvas, sem bibliotecas** |
| **E1** | Como é a entrega final? | **Apresentação ao vivo no encerramento (05/12) + relatório** |

---

## 2. INTERPRETAÇÃO DO ANALISTA (separado das respostas)

### 2.1. 🔥 Achado principal — a decisão do cliente superou a recomendação técnica

**O que aconteceu:** eu havia registrado, **antes da resposta** (roteiro §3.1), um alerta sobre o
tema "letramento digital":

> *"⚠️ Média — tende a virar quiz, risco de não exercitar colisão"*

O cliente escolheu esse tema **e** escolheu o gênero *coletor top-down*. A combinação **anula o
risco que eu havia levantado**:

```
Tema isolado (letramento digital)  →  vira quiz  →  ❌ não exercita colisão (Obj. 9)
Gênero isolado (coletor top-down)  →  coleta genérica  →  ⚠️ fraca aderência às ODS (RE-05)

Tema + Gênero COMBINADOS:
  "coletar mensagem legítima" e "desviar de golpe"
        ↓
  classificar informação VIRA colisão física
        ↓
  ✅ cumpre Obj. 9 (colisão) E ✅ cumpre RE-05 (ODS/ação social) simultaneamente
```

**Registro honesto:** minha recomendação isolada (T1 — coleta seletiva) era mais segura, mas a
escolha do cliente é **tecnicamente superior** porque o conteúdo educativo fica *dentro* da
mecânica, não *ao lado* dela. Em design de jogos isso se chama **mecânica alinhada à mensagem**
(*serious game* bem projetado). Jogo educativo ruim é aquele em que você joga e **depois** responde
uma pergunta; jogo educativo bom é aquele em que **jogar já é aprender**.

> 📚 **Lição para você como futuro PM/PO:** o analista recomenda, o cliente decide.
> Quando o cliente decide diferente e está certo, **documente que ele estava certo**.
> Isso constrói confiança e é o oposto de "eu avisei". E quando ele decide diferente e está
> errado, o registro prévio da sua recomendação te protege.

### 2.2. ⚠️ Conflito identificado — Mobile × Objetivo Pedagógico 7

| Elemento | Conteúdo |
|---|---|
| **Conflito** | O Objetivo Específico 7 da proposta exige *"capturar eventos do teclado para interação com o jogador"*. Celular **não tem teclado**. |
| **Escolha do cliente** | Desktop **+** celular responsivo com controles táteis. |
| **Risco** | Se o jogo fosse *mobile-only*, o Objetivo 7 **não seria cumprido** → risco de reprovação. |
| **Resolução `[AS]`** | Implementar **camada de entrada dupla** (padrão *Input Abstraction Layer*): a classe `InputManager` publica comandos abstratos (`CIMA`, `BAIXO`, `ESQUERDA`, `DIREITA`) e possui duas fontes: `KeyboardInput` (setas/WASD) e `TouchInput` (D-pad na tela). O jogo **nunca** lê tecla diretamente. |
| **Resultado** | ✅ Obj. 7 cumprido (teclado existe e é o controle primário no desktop) **e** ✅ alcance mobile garantido. |
| **Bônus arquitetural** | É exatamente a aplicação de "orientação a objetos para código organizado e reutilizável" (Objetivo Específico 5). O conflito virou evidência de bom design. |

> 📚 **Lição:** quando dois requisitos conflitam, o analista júnior escolhe um e descarta o outro.
> O analista sênior **procura o padrão de projeto que atende os dois**. Aqui, o padrão é
> *abstração de entrada* — e ele ainda cumpre um terceiro requisito de quebra.

### 2.3. 💰 Impacto de esforço das escolhas (transparência de custo)

> 📚 **Aula crítica de PM:** toda escolha do cliente tem preço. O trabalho do PM **não é** dizer
> "não". É dizer **"pode ser feito, e custa X"**. Quem só diz "não" vira obstáculo; quem só diz
> "sim" vira o culpado pelo atraso. Quem diz "sim, e custa X" vira parceiro.

| Decisão | Esforço-base (Business Case v1.0) | Delta | Novo total |
|---|---|---|---|
| Baseline (desktop, sem persistência elaborada) | 98 h | — | 98 h |
| **+ Responsivo mobile com controles táteis** | | **+12 h** | 110 h |
| **+ Modelagem de dados completa documentada (MER/DER/DDL)** | | **+6 h** | 116 h |
| **+ Acessibilidade para público 50+ (fonte, contraste, ritmo, tutorial)** | | **+8 h** | **124 h** |
| **+ Apresentação ao vivo (demo, roteiro, plano B)** | | **+4 h** | **128 h** |

**Análise de viabilidade:**

```
128 h ÷ 12 semanas (19/09 a 05/12) = 10,7 h/semana
  ├─ 3 h/semana já comprometidas na aula ao vivo (sábado 8–11h)
  └─ 7,7 h/semana de trabalho autônomo necessário
```

| Veredito `[PM]` | ⚠️ **VIÁVEL, MAS SEM FOLGA.** |
|---|---|

**Consequências obrigatórias desta constatação:**
1. **MVP inegociável.** O escopo será dividido em `MUST / SHOULD / COULD / WON'T` (MoSCoW).
   Só o `MUST` entra na linha de base. `SHOULD` e `COULD` são **escopo condicional**, liberado
   apenas se houver folga real medida.
2. **Congelamento de escopo em 24/10** (Aula 6). Depois dessa data, nenhum requisito novo entra —
   só correção. Isso vira o marco **M4** no cronograma.
3. **Reserva de contingência de 15%** no cronograma (≈ 19h), conforme prática do PMBOK para
   projetos com premissas em aberto.
4. **Risco R-01 (scope creep) sobe para 🔴 CRÍTICO** e ganha resposta ativa no Registro de Riscos.

### 2.4. Definição do stakeholder ST-08 (lacuna L1 — RESOLVIDA)

| Atributo | Valor definido |
|---|---|
| **Quem** | Adultos e idosos, 50 anos ou mais |
| **Por que este público** | É o mais vitimado por golpes digitais no Brasil (Pix, WhatsApp, falso funcionário de banco). Máximo impacto social real. |
| **ODS atendidas** | ODS 4 (Educação de Qualidade) e ODS 9 (Indústria, Inovação e Infraestrutura); tangencia ODS 8 e 11 |
| **Palavras do Objetivo Geral atendidas** | "ação social" ✅ · "letramento digital" ✅ (literal!) · "inclusão" ✅ · "educação cidadã" ✅ |
| **Nível de letramento digital presumido** | Baixo a médio — o jogo **é** a intervenção |
| **Dispositivo real de uso** | Predominantemente **celular** (justifica a escolha B3) |

> 🎯 **Observação `[PO]`:** este é o encaixe mais forte de todo o projeto. O Objetivo Geral da
> proposta usa **literalmente** a expressão "letramento digital" e "inclusão". Escolher o público
> 50+ com tema de golpes digitais não é apenas aderente — é **a leitura mais fiel possível** do
> documento do cliente institucional. Isso reduz drasticamente o Risco R-05 (orientador rejeitar
> o tema).

### 2.5. Consequências técnicas do público 50+ (viram RNFs obrigatórios)

| Característica do público | Requisito Não Funcional gerado | Prioridade |
|---|---|---|
| Presbiopia (vista cansada) comum após 45 anos | Fonte mínima 18px; textos-chave ≥ 24px | 🔴 MUST |
| Redução de sensibilidade a contraste | Contraste mínimo **4.5:1** (WCAG 2.1 AA) | 🔴 MUST |
| Tempo de reação motora maior | Ritmo lento; personagem com velocidade moderada; sem timing apertado | 🔴 MUST |
| Baixa familiaridade com convenções de jogo | Tutorial explícito na 1ª execução; nada de "descobrir sozinho" | 🔴 MUST |
| Menor precisão de toque | Alvos táteis ≥ 48×48 px (recomendação WCAG/Material) | 🔴 MUST |
| Possível daltonismo (8% dos homens) | Nunca usar **só** cor para diferenciar golpe × mensagem legítima; usar ícone + forma + texto | 🔴 MUST |
| Ansiedade com erro ("vou quebrar o computador") | Sem punição severa; erro vira aprendizado, não game over imediato | 🟠 SHOULD |

> 📚 **Lição:** repare que **nenhum destes requisitos veio do cliente**. Todos foram **derivados**
> da definição do público-alvo. Isso é análise de sistemas de verdade: o cliente te dá um fato
> ("público 50+") e você extrai dele 7 requisitos verificáveis. Um analista que só transcreve o
> que o cliente fala é um estenógrafo, não um analista.

---

## 3. DECISÕES TOMADAS (a partir de agora, isto é verdade no projeto)

| ID | Decisão | Origem | Impacto |
|---|---|---|---|
| **DEC-01** | Projeto de execução **individual** | A1 | Premissa PR-03 ✅ **CONFIRMADA**. RACI simplificada. Risco de ponto único de falha mantido. |
| **DEC-02** | Tema: **golpes digitais / letramento digital** para 50+ | B1+B2 | Define domínio de negócio, conteúdo e regras de negócio |
| **DEC-03** | Gênero: **coletor top-down 2D** | C1 | Define arquitetura, classes e cronograma técnico |
| **DEC-04** | Persistência: **modelagem completa documentada + `localStorage`** | C2 | Premissa PR-06 ✅ **CONFIRMADA**. Bloco de modelagem de dados é entregável real. |
| **DEC-05** | Plataformas: **desktop (teclado) + mobile (toque)** | B3 | +12h. Exige `InputManager` com abstração de entrada. |
| **DEC-06** | Stack: **HTML5 + CSS3 + JavaScript puro + Canvas 2D**, sem engines | D1 | Premissa PR-07 ✅ **CONFIRMADA**. Alternativa A4 permanece descartada. |
| **DEC-07** | Entrega final: **apresentação ao vivo em 05/12 + relatório com evidências** | E1 | Lacuna L4 ✅ resolvida. Cria pacote de trabalho "Demo e Apresentação" na EAP. |
| **DEC-08** | Acessibilidade WCAG 2.1 nível **AA** como requisito **MUST** | Derivado de B2 | Não negociável — é o que dá sentido à palavra "inclusão" do Objetivo Geral. |
| **DEC-09** | Escopo gerenciado por **MoSCoW**, com congelamento em **24/10/2026** | Derivado de §2.3 | Resposta ao risco R-01 |
| **DEC-10** | Nome de trabalho do produto: **"NÃO CAI NESSA!"** | Proposta `[PO]` | ⚠️ **SUPERADA por DEC-11** (Ata E02) — nome definitivo: **"Vigilante Digital"**. Ver SM-002. *Registro histórico preservado: este documento é uma ata e não é reescrito.* |

---

## 4. IMPACTOS NOS DOCUMENTOS JÁ PRODUZIDOS

> 📚 **Isto se chama *análise de impacto*.** Toda decisão nova obriga a revisitar o que já foi
> escrito. Documento que não é atualizado depois de uma decisão vira mentira arquivada — e é
> pior do que não existir, porque alguém vai confiar nele.

| Documento | Alteração necessária | Nova versão |
|---|---|---|
| `01-business-case.md` | Esforço 98h → **128h**; PR-03/06/07 confirmadas; alternativa A4 permanece descartada com base validada | v1.1 |
| `02-registro-partes-interessadas.md` | ST-08 definido (adultos 50+); lacunas L1 e L4 fechadas; L2 fechada (individual) | v1.1 |
| — | Lacuna **L3** (quem assina o aceite) **permanece aberta** → Pendência PEN-01 | — |

---

## 5. PENDÊNCIAS

| ID | Pendência | Dono | Prazo | Bloqueia |
|---|---|---|---|---|
| **PEN-01** | Confirmar **qual orientador** assina o aceite formal (lacuna L3) | ST-01 | Aula 1 — 19/09/2026 | Plano de Qualidade; critérios de aceitação |
| **PEN-02** | Validar tema e escopo com o orientador (mitiga R-05) | ST-01 | Aula 1 — 19/09/2026 | Congelamento da linha de base de escopo |
| **PEN-03** | Confirmar formato exato do Relatório Final (modelo institucional) | ST-01 | Aula 2 — 26/09/2026 | Pacote 1.5 da EAP |
| **PEN-04** | Confirmar nome do produto (DEC-10) | ST-01 | Entrevista 02 | Documento de Visão; identidade visual |
| **PEN-05** | Recrutar ≥ 1 pessoa real 50+ para teste de usabilidade | ST-01 | Até 14/11/2026 | Pacote de Testes; evidências do relatório |

---

## 6. CONFIRMAÇÃO DO ENTREVISTADO

> *"Li esta ata e confirmo que as respostas registradas correspondem ao que declarei, e que as
> decisões DEC-01 a DEC-10 refletem meu entendimento."*

| Papel | Nome | Assinatura | Data |
|---|---|---|---|
| Cliente / Patrocinador | Ronivaldo D. de Andrade | ☐ Confirmado | ___/___/2026 |
| Analista de Sistemas | *(condutor da entrevista)* | ✅ Registrado | 08/09/2026 |

---
*Ata E01 · v1.0 · Este documento é entrada obrigatória para o TAP*
