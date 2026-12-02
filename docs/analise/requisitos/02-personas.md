# PERSONAS DO PÚBLICO-ALVO

| Campo | Valor |
|---|---|
| **Produto** | Vigilante Digital |
| **Versão** | 1.0 |
| **Data** | 08/09/2026 |
| **Autor** | 🎩 `[AS/PO]` |
| **Origem** | Ata E01 §2.4 e §2.5 (DEC-02, DEC-08) |
| **Pacote EAP** | 1.2.2.1 |

---

## 📚 AULA — Persona não é invenção. É síntese.

### O que é

**Persona** = personagem fictício que representa um segmento real de usuários, construído a partir
de características **observadas ou pesquisadas** — nunca imaginadas.

### Para que serve (o motivo real)

Para **substituir a palavra "o usuário"** — que é abstrata e permite qualquer decisão — por **um
nome e um rosto**, que forçam decisões concretas.

```
   ❌ "O usuário vai entender."           ← quem? você está falando de você mesmo
   ✅ "A dona Marlene vai entender?"      ← ela tem 63 anos, presbiopia e medo de errar.
                                             Fonte 14px? Não vai.
```

> 🔥 **A persona existe para te impedir de projetar para você mesmo.**
> Este é o viés mais forte e mais invisível do desenvolvimento de software: você tem 20-30 anos,
> letramento digital alto, visão boa e nenhum medo de errar. **Sua intuição sobre o usuário 50+
> está errada por padrão** — não por falta de empatia, mas porque intuição é feita de experiência
> própria, e você não tem essa experiência.

### ⚠️ Persona ruim × persona boa

| ❌ Persona ruim | ✅ Persona boa |
|---|---|
| "João, 60 anos, gosta de tecnologia" | "Marlene, 63, usa WhatsApp mas pede ajuda para instalar aplicativo" |
| Genérica, agradável, sem tensão | Tem **frustrações, medos e limitações concretas** |
| Não gera nenhum requisito | **Cada característica vira um requisito rastreável** |
| Serve de enfeite na apresentação | Serve para **resolver discussões de design** |

**O teste:** se a persona não te faz **mudar uma decisão de projeto**, ela é enfeite. Jogue fora.

---

## 👤 PERSONA 1 (PRIMÁRIA) — Marlene

```
   ┌──────────────────────────────────────────────────┐
   │  MARLENE APARECIDA, 63 anos                      │
   │  Costureira aposentada · Bangu, Rio de Janeiro   │
   │  Ensino Fundamental completo                     │
   │  Mora com o marido; 2 filhos e 3 netos           │
   └──────────────────────────────────────────────────┘
```

### Tecnologia no dia a dia
| Item | Realidade |
|---|---|
| Dispositivo principal | **Celular Android** (usa em ~95% do tempo) |
| Computador | Um notebook velho do filho, usa raramente |
| Aplicativos que usa | WhatsApp (muito), Facebook, YouTube, app do banco (com medo) |
| Aplicativos que evita | Qualquer coisa que peça cadastro novo |
| Como aprende algo novo | **Pergunta ao filho** — e evita perguntar de novo para não incomodar |

### Comportamento e contexto
- Recebe **8 a 12 mensagens suspeitas por semana** no WhatsApp.
- Já quase caiu num golpe do "filho com número novo" — o marido percebeu a tempo.
- **Não conta** quando recebe mensagem suspeita, por vergonha.
- Usa o celular com fonte no tamanho máximo.
- Segura o celular longe do rosto para ler.

### 😰 Frustrações e medos
| Frustração | Consequência de design |
|---|---|
| *"Tenho medo de apertar em algo errado e estragar tudo"* | Erro **não pode** punir agressivamente |
| *"Meu filho fala rápido demais e eu não entendo"* | Nada de tutorial acelerado ou texto denso |
| *"Não quero parecer burra"* | Nenhuma linguagem condescendente ("é fácil!", "simples!") |
| *"A letra é pequena, eu não enxergo"* | Fonte ≥ 18px; textos-chave ≥ 24px |
| *"Não sei o que é phishing"* | **Zero jargão técnico** — só português cotidiano |

### 🎯 Motivações
- Não quer dar trabalho aos filhos.
- Quer conseguir usar o app do banco **sozinha**.
- Gosta de jogos simples de celular (paciência, palavras).

### 💬 Citação característica
> *"Eu apago tudo que chega estranho. Mas às vezes vem uma que parece do banco de verdade,
> e aí eu fico sem saber. Eu ligo pro meu filho, mas ele trabalha, né? Não posso ficar ligando
> toda hora."*

### 📋 Requisitos que ESTA persona gera

| # | Característica dela | Requisito gerado |
|---|---|---|
| 1 | Presbiopia | **RNF** — fonte ≥18px, textos-chave ≥24px |
| 2 | Usa celular em 95% do tempo | **RF** — controles táteis; **RNF** — responsivo até 320px |
| 3 | Menor precisão de toque | **RNF** — alvos táteis ≥48×48px |
| 4 | Medo de errar | **RF** — erro pausa e explica, sem som agressivo (DEC-13) |
| 5 | Não conhece jargão | **RNF** — linguagem cotidiana, zero termo técnico |
| 6 | Aprende por repetição, não por leitura | **RF** — tutorial prático, não textual |
| 7 | Tem vergonha de perguntar | **RF** — o jogo explica sozinho, sem depender de ninguém |
| 8 | Recebe golpes reais toda semana | **RF** — conteúdo realista baseado em golpes reais |

---

## 👤 PERSONA 2 (PRIMÁRIA) — Seu Antônio

```
   ┌──────────────────────────────────────────────────┐
   │  ANTÔNIO CARLOS, 57 anos                         │
   │  Motorista de aplicativo · Nova Iguaçu, RJ       │
   │  Ensino Médio completo                           │
   │  Divorciado; 1 filha adulta                      │
   └──────────────────────────────────────────────────┘
```

### Tecnologia no dia a dia
| Item | Realidade |
|---|---|
| Dispositivo | **Celular** (é sua ferramenta de trabalho) e um PC em casa |
| Letramento digital | **Médio** — usa apps de trabalho, Pix, banco digital |
| Autoconfiança | **Alta** — acha que "não cai nessas coisas" |
| Tempo disponível | Pouco; joga em intervalos de 5–10 minutos |

### Comportamento e contexto
- Usa **Pix diariamente** — alto risco financeiro.
- Já clicou em link de "multa de trânsito" e só percebeu depois que pediu senha.
- **Não gosta de ser tratado como incapaz.**
- Competitivo: gosta de placar e de bater o próprio recorde.

### 😰 Frustrações
| Frustração | Consequência de design |
|---|---|
| *"Odeio esses tutoriais infinitos"* | Tutorial deve ser **pulável** |
| *"Já sei usar celular, não me trate como criança"* | Tom respeitoso, **nunca infantilizado** |
| *"Não tenho tempo pra ficar lendo"* | Rodada curta (~90s); texto mínimo |

### 🎯 Motivações
- Não quer perder dinheiro (usa Pix o dia todo).
- Gosta de desafio e de superar a própria pontuação.

### 💬 Citação característica
> *"Eu me acho esperto, sabe? Mas aquela do IPVA me pegou. Parecia real demais. Se me pegou,
> pega qualquer um."*

### 📋 Requisitos que ESTA persona gera

| # | Característica | Requisito gerado |
|---|---|---|
| 9 | Pouco tempo | **RF** — rodada de ~90s |
| 10 | Competitivo | **RF** — placar e ranking local |
| 11 | Odeia tutorial longo | **RF** — tutorial pulável |
| 12 | Excesso de autoconfiança | **RF** — diagnóstico que mostra a vulnerabilidade real (DEC-18) |
| 13 | Não quer ser infantilizado | **RNF** — tom respeitoso; estética adulta, não "jogo de criança" |

> 🔥 **Antônio existe no documento por um motivo específico: ele é o CONTRAPONTO da Marlene.**
> Se eu só tivesse a Marlene, eu construiria um jogo lento, muito explicado e possivelmente
> condescendente — e o Antônio abandonaria em 30 segundos.
>
> **A tensão entre duas personas é o que produz bom design.** Marlene precisa de tutorial;
> Antônio precisa pular o tutorial. A solução que atende os dois — *tutorial completo, mas com
> botão "pular" visível* — só aparece porque as duas estão na mesa.
>
> 📚 **Lição de carreira:** quando alguém apresentar personas que **concordam entre si**,
> desconfie. Personas que não geram conflito de design não estão fazendo trabalho nenhum.

---

## 👥 PERSONA 3 (SECUNDÁRIA) — Juliana, a filha

```
   ┌──────────────────────────────────────────────────┐
   │  JULIANA, 34 anos · Analista administrativa      │
   │  Filha da Marlene · Letramento digital alto      │
   └──────────────────────────────────────────────────┘
```

- **Papel:** é quem vai **descobrir** o jogo e mandar para a mãe.
- **Frustração:** *"Já expliquei mil vezes e ela esquece. E quando eu explico, ela fica ofendida."*
- **Motivação:** quer ajudar sem parecer que está corrigindo a mãe.

### 📋 Requisitos que ESTA persona gera

| # | Característica | Requisito gerado |
|---|---|---|
| 14 | Precisa compartilhar facilmente | **RNF** — jogo acessível por URL, sem instalação e sem cadastro |
| 15 | Não estará presente para ajudar | **RF** — jogo 100% autoexplicativo |
| 16 | Quer saber se ajudou | **RF** — diagnóstico que a mãe pode mostrar/comentar |

> 🎯 **Por que uma persona que NÃO JOGA está aqui:** porque ela é o **canal de distribuição**.
> Se o produto for difícil de compartilhar, ele nunca chega na Marlene. Modelar quem **leva** o
> produto até o usuário é tão importante quanto modelar quem o usa — e é a parte que quase todo
> analista esquece.

---

## 🚫 ANTI-PERSONA — para quem este produto NÃO é

| Perfil | Por que não é o público |
|---|---|
| Jovem 15–25 com alto letramento digital | Já reconhece golpes; acharia o ritmo lento |
| Profissional de segurança da informação | Conteúdo elementar demais |
| Criança | Conteúdo (Pix, banco, boleto) não faz parte da realidade dela |

> 📚 **Anti-persona é uma técnica subestimada.** Ela responde à pergunta *"quando devemos dizer
> não?"*. Se alguém sugerir "adiciona um modo difícil para jovens", a resposta está aqui:
> **jovens não são o público**. Anti-persona é escopo negativo aplicado a pessoas.

---

## 📊 SÍNTESE — matriz persona × necessidade

| Necessidade | Marlene | Antônio | Juliana |
|---|---|---|---|
| Fonte grande | 🔴 Crítica | 🟡 Útil | 🟢 — |
| Tutorial completo | 🔴 Crítica | ❌ **Rejeita** | 🟢 — |
| Tutorial pulável | 🟡 Útil | 🔴 **Crítica** | 🟢 — |
| Erro sem punição | 🔴 Crítica | 🟡 Útil | 🟢 — |
| Placar/competição | 🟢 Indiferente | 🔴 Crítica | 🟢 — |
| Diagnóstico de vulnerabilidade | 🟡 Útil | 🔴 Crítica | 🔴 Crítica |
| Controle tátil | 🔴 Crítica | 🔴 Crítica | 🟢 — |
| Sem cadastro | 🔴 Crítica | 🟡 Útil | 🔴 Crítica |
| Tom respeitoso | 🔴 Crítica | 🔴 Crítica | 🟡 Útil |

> 🎯 **Leia a linha "Tutorial":** é o único conflito direto do produto (Marlene 🔴 exige,
> Antônio ❌ rejeita). Resolvido por **tutorial completo com botão "Pular" visível desde o
> primeiro segundo**. Essa decisão de design não veio de intuição nem de reunião — **veio da
> matriz**. É para isso que ela existe.

---
*Personas · v1.0 · Pacote EAP 1.2.2.1*
