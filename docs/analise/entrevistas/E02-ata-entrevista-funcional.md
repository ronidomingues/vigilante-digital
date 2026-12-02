# ENTREVISTA 02 — ROTEIRO E ATA (Elicitação Funcional / UX)

| Campo | Valor |
|---|---|
| **Código** | E02 |
| **Data** | 08/09/2026 |
| **Tipo** | Entrevista estruturada — nível funcional / experiência do usuário |
| **Entrevistador** | 🎩 `[AS]` |
| **Entrevistado** | ST-01 Ronivaldo (Cliente) |
| **Objetivo** | Detalhar comportamento do produto: identidade, estrutura de partida, regras de erro, estética |
| **Bloqueia** | Documento de Visão, RF/RNF, Histórias, UML, Regras de Negócio |
| **Status** | ✅ Concluída |

---

## 📚 AULA — Por que a Entrevista 2 é diferente da Entrevista 1

| | **E01 — Estratégica** | **E02 — Funcional** |
|---|---|---|
| Pergunta central | *Por que este produto existe?* | *Como este produto se comporta?* |
| Nível | Negócio | Produto |
| Erro se pular | Constrói a coisa errada | Constrói a coisa certa de um jeito errado |
| Gera | TAP, Escopo, EAP | Requisitos, Histórias, Diagramas |

**Regra do funil aplicada:** eu **não podia** ter feito estas perguntas na E01. Perguntar
"quantas vidas o jogador tem?" antes de saber quem é o jogador seria decidir detalhe sobre um
produto ainda indefinido. Cada rodada de entrevista só é possível porque a anterior fechou
o nível acima.

> 🔥 **Erro clássico de analista júnior:** fazer uma única entrevista gigante de 2 horas
> perguntando tudo. O cliente satura, responde no automático, e você sai com respostas de baixa
> qualidade sobre decisões de alto impacto. **Duas entrevistas de 30 minutos valem mais que uma
> de 60** — porque entre elas você processa, documenta, e volta com perguntas melhores.

---

## 1. ROTEIRO E RESPOSTAS

| # | Pergunta | Por que perguntei | Resposta do cliente |
|---|---|---|---|
| **F1** | Nome do produto? (PEN-04) | Nome define tom de voz, identidade visual e como o público percebe o produto antes de jogar | **"Vigilante Digital"** |
| **F2** | Estrutura da partida? | Define máquina de estados, regras de progressão e volume de conteúdo | **3 fases temáticas fixas** |
| **F3** | O que acontece ao errar? | Define as regras de negócio centrais e o tom emocional para público com medo de tecnologia | **3 vidas + cartão explicativo, sem susto** |
| **F4** | Estética visual? | Define guia de estilo, assets e esforço do pacote 1.3.5 | **Pixel art simples e colorida** |

---

## 2. INTERPRETAÇÃO DO ANALISTA

### 2.1. Sobre F1 — a escolha de "Vigilante Digital" sobre a minha recomendação

Eu havia recomendado *"NÃO CAI NESSA!"* pelo tom coloquial e memorabilidade. O cliente escolheu
**"Vigilante Digital"**. Análise honesta da escolha:

| Critério | "NÃO CAI NESSA!" | **"Vigilante Digital"** |
|---|---|---|
| Memorabilidade | ✅ Alta | 🟡 Média |
| Adequação ao público 50+ | ✅ Linguagem familiar | ✅ Compreensível e respeitosa |
| **Posicionamento do jogador** | ⚠️ **Alerta contra erro** — implica que o jogador pode cair | ✅ **Papel de competência** — o jogador *é* o vigilante |
| Adequação acadêmica | 🟡 Informal | ✅ Alinhado a "letramento digital" |
| Risco de tom condescendente | ⚠️ **Existe** | ✅ Nenhum |

> 🔥 **A escolha do cliente é superior por um motivo que eu havia subestimado: DIGNIDADE.**
>
> *"Não cai nessa"* posiciona o jogador como alguém que **pode ser enganado** — e o público 50+
> já sofre esse estigma diariamente ("meu pai não entende de tecnologia"). *"Vigilante Digital"*
> posiciona a mesma pessoa como **quem protege**.
>
> Isso não é detalhe de marketing: em produto educativo para público estigmatizado,
> **o enquadramento é parte da intervenção**. Um jogo que ensina bem e humilha no título ensina
> menos, porque a pessoa desiste antes de aprender.
>
> 📚 **Lição de PO:** o cliente frequentemente sabe coisas sobre o público que não estão em
> nenhum documento. Minha análise era técnica; a dele era **empática**. Registrar quando o
> cliente acerta melhor que o analista é o que constrói confiança de verdade.

**Impacto formal:** o nome está em 6 documentos sob controle de configuração → **SM-002**.

### 2.2. Sobre F2 — as 3 fases temáticas

| Fase | Ambiente | Golpes característicos | Sinais predominantes |
|---|---|---|---|
| **1 — Mensagens** | SMS / WhatsApp | Falso Pix, falso parente pedindo dinheiro, falso banco | S1 (urgência), S5 (remetente) |
| **2 — Redes Sociais** | Feed estilizado | Promoção falsa, sorteio inexistente, fake news, perfil clonado | S3 (vantagem), S4 (link) |
| **3 — E-mail / Banco** | Caixa de entrada | Phishing bancário, falsa cobrança, falso boleto | S2 (senha), S4 (link), S5 (remetente) |

**Análise `[AS]`:** a escolha resolve **quatro problemas simultaneamente**:

1. **Pedagógica** — o jogador aprende por *contexto real de uso*, não por lista abstrata. Isso se
   chama **aprendizagem situada**: a memória do golpe fica ancorada no ambiente onde ele ocorre.
2. **De projeto** — conteúdo **finito e controlável** (≈7 mensagens por fase × 3 = 21).
   Escopo fechado é escopo estimável.
3. **De experiência** — há sensação de **conclusão**. Terminar as 3 fases é uma vitória concreta,
   diferente do "joguei até perder" do modo infinito.
4. **De risco** — as fases são **independentes**. Se o cronograma apertar, entrega-se a Fase 1
   completa e as fases 2 e 3 viram `SHOULD`. **Arquitetura de conteúdo modular é gestão de risco.**

### 2.3. Sobre F3 — o design do erro

Esta é, tecnicamente, a decisão mais sofisticada da entrevista.

```
   ERRO NO JOGO COMUM              ERRO NO "VIGILANTE DIGITAL"
   ─────────────────────          ─────────────────────────────
   Som agressivo + tela vermelha   Pausa suave
   "VOCÊ PERDEU!"                  Cartão calmo:
   Punição                         "Esta era falsa.
   ↓                                O sinal era: urgência artificial."
   Jogador se sente burro          ↓
   ↓                               Jogador APRENDE o sinal
   Abandona                        ↓
                                   Continua jogando
```

**Fundamentação:** o RNF derivado na Ata E01 §2.5 — *"ansiedade com erro ('vou quebrar o
computador')"* — estava classificado como `SHOULD`. A resposta F3 o **promove a `MUST`**, porque
o cliente escolheu deliberadamente o design não punitivo.

> 📚 **Conceito de design de jogos educativos: "erro produtivo".**
> Em jogo de entretenimento, o erro pune para aumentar a tensão. Em jogo educativo, **o erro é
> o momento de maior aprendizado** — é exatamente quando a atenção do jogador está no máximo.
> Punir esse instante é desperdiçar a única janela em que ele quer saber a resposta.
>
> 🎯 **Consequência de arquitetura:** o cartão de feedback (pacote 1.4.3.2) deixa de ser
> "tela de game over" e passa a ser **o principal veículo educativo do produto**. Isso eleva sua
> prioridade e justifica cuidado maior de redação e tipografia.

### 2.4. Sobre F4 — pixel art

Escolha **aderente à ementa**, que cita literalmente *"Criação de imagens e Pixel Art"* como
conteúdo do curso. Consequências técnicas:

| Aspecto | Impacto |
|---|---|
| Objetivo pedagógico | ✅ Atendido explicitamente |
| Tamanho dos arquivos | ✅ Pequeno → ajuda o RNF de carga ≤3s |
| Contraste (WCAG) | ✅ Paleta limitada facilita atingir 4.5:1 |
| Legibilidade para 50+ | ⚠️ **Atenção:** pixel art pode ficar ilegível em tamanho pequeno. **Regra adotada:** sprites de no mínimo 32×32 px renderizados com escala ≥2× e `image-rendering: pixelated` |
| Esforço | ✅ Baixo — produção autoral viável |

---

## 3. DECISÕES TOMADAS

| ID | Decisão | Origem | Impacto |
|---|---|---|---|
| **DEC-11** | Nome do produto: **"Vigilante Digital"** | F1 | **SM-002** — 6 documentos afetados. PEN-04 ✅ resolvida |
| **DEC-12** | Estrutura: **3 fases temáticas fixas** (Mensagens / Redes Sociais / E-mail-Banco), ~90s cada | F2 | Define máquina de estados, RN de progressão, 21 mensagens de conteúdo |
| **DEC-13** | **3 vidas por fase**; erro pausa e exibe cartão educativo; sem punição agressiva | F3 | Define RN de vidas e o cartão como veículo educativo principal |
| **DEC-14** | Estética: **pixel art**, sprites ≥32×32 px, escala ≥2×, `image-rendering: pixelated` | F4 | Define guia de estilo e pacote de assets |
| **DEC-15** | Fases 2 e 3 são **`SHOULD`**; Fase 1 é **`MUST`** | Derivada de F2 | ⚠️ Ver §3.1 |

### 3.1. 🔥 DEC-15 — a decisão que ninguém pediu e que salva o projeto

O cliente não pediu isso. **Eu propus como PM**, e é a consequência mais valiosa da E02.

**Raciocínio:** o cronograma tem margem de 0,6% (`07-cronograma.md §3.2`). Se as 3 fases forem
todas `MUST`, um atraso de 2 semanas significa **entregar zero fases completas**. Se apenas a
Fase 1 for `MUST`, o mesmo atraso significa **entregar 1 fase completa e funcional**.

```
   3 fases MUST + atraso  →  jogo incompleto  →  ❌ não aceito
   1 fase MUST + atraso   →  jogo completo com 1 fase  →  ✅ aceito
```

> 🎯 **Princípio: entregue POUCO e COMPLETO, nunca MUITO e PELA METADE.**
> Um jogo com 1 fase que funciona do início ao fim é um protótipo funcional (Obj. Específico 10).
> Um jogo com 3 fases pela metade não é nada.
>
> 📚 **Isto se chama "fatiamento vertical" (*vertical slicing*).** Você corta o produto em
> fatias que atravessam todas as camadas (entrada → lógica → dados → visual), em vez de cortar
> por camada. Cada fatia entregue **funciona sozinha**. É a diferença entre entregar um bolo
> pequeno inteiro e entregar só a massa de um bolo grande.

---

## 4. PENDÊNCIAS

| ID | Pendência | Status |
|---|---|---|
| PEN-04 | Nome do produto | ✅ **RESOLVIDA** (DEC-11) |
| PEN-07 | Definir as ~21 mensagens de conteúdo (7 por fase) | ✅ Resolvida: 24 mensagens, 8 por fase (`js/dominio/bancoDeMensagens.js`) |
| PEN-08 | Definir a paleta de cores com contraste validado | ✅ Resolvida: `design/tokens.json`, contraste calculado por `ferramentas/gerar_tokens.py` |

---

## 5. CONFIRMAÇÃO

| Papel | Nome | Assinatura | Data |
|---|---|---|---|
| Cliente | Ronivaldo D. de Andrade | ☐ Confirmado | ___/___/2026 |
| Analista de Sistemas | — | ✅ Registrado | 08/09/2026 |
